/** Sole USCIS HTTP entry point: enrollment, shared pacing/quota, timeouts and safe errors. */
import * as Sentry from '@sentry/nextjs';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import {
  assertReceiptEnrolledByPartner,
  assertReceiptEnrolledByUser,
  type PartnerSource,
} from '@/lib/uscis/enrollment-guard';
import { UnauthorizedReceiptLookupError } from '@/lib/uscis/errors';
import type { USCISResult, USCISStatus } from '@/lib/immigration/uscis-checker';
import {
  acquireUSCISRequest,
  deferUSCISRequests,
  providerRetryAfter,
  USCISRateLimitError,
  uscisEnvironment,
} from './request-governor';

export type FetchCaseStatusInput = {
  receiptNumber: string;
  userId: string;
  callSite: string;
  supabase?: SupabaseClient;
};
let cachedToken: { token: string; expiresAt: number } | null = null;
class ProviderError extends Error {
  constructor(
    readonly code: number,
    readonly retryAfter?: number
  ) {
    super(`USCIS upstream HTTP ${code}`);
  }
}
/**
 * One grouped warning per USCIS outage. Further requests are deferred by the
 * request governor, so an outage yields few events and no per-route errors.
 */
function reportUSCISUnavailable(code: number) {
  Sentry.withScope((scope) => {
    scope.setFingerprint(['uscis-api', 'upstream-unavailable']);
    scope.setTag('uscis_status', String(code));
    Sentry.captureMessage('USCIS case-status API unavailable', 'warning');
  });
}
/** A static reason for a failure in our own code (never the raw error text). */
export function internalFailureReason(error: unknown): string {
  const message = error instanceof Error ? error.message : '';
  if (error instanceof Error && ['TimeoutError', 'AbortError'].includes(error.name))
    return 'timeout';
  if (/^Invalid USCIS (case status|history) response$/.test(message))
    return 'invalid_case_response';
  if (message === 'Invalid USCIS OAuth response') return 'invalid_oauth_response';
  if (error instanceof SyntaxError) return 'invalid_json';
  if (/request governor|allowance|cooldown/.test(message)) return 'governor';
  if (/credentials missing|endpoint/i.test(message)) return 'config';
  if (error instanceof TypeError) return 'network';
  return 'other';
}
/**
 * A failure in our own code or the connection, not a USCIS HTTP status. The
 * reason is a static code; the error itself is not sent (it may hold a URL).
 */
function reportUSCISInternalFailure(error: unknown) {
  const reason = internalFailureReason(error);
  Sentry.withScope((scope) => {
    scope.setFingerprint(['uscis-api', 'internal-failure', reason]);
    scope.setTag('uscis_failure', reason);
    Sentry.captureMessage(`USCIS case-status request failed: ${reason}`, 'error');
  });
}
function approvedEndpoint(value: string) {
  const url = new URL(value);
  if (
    url.protocol !== 'https:' ||
    !['api.uscis.gov', 'api-int.uscis.gov'].includes(url.hostname) ||
    url.username ||
    url.password ||
    url.search ||
    url.hash
  )
    throw new Error('Invalid USCIS endpoint configuration');
  return url.toString().replace(/\/$/, '');
}
async function upstreamFetch(
  db: SupabaseClient,
  environment: string,
  url: string,
  init: RequestInit,
  { retryWithNewToken = false } = {}
) {
  await acquireUSCISRequest(db, environment);
  const response = await fetch(url, {
    ...init,
    redirect: 'error',
    signal: AbortSignal.timeout(25_000),
  });
  if (!response.ok) {
    if (response.status === 401) cachedToken = null;
    // A cached token USCIS revoked early: the caller retries once with a new
    // one instead of pausing every lookup for five minutes (TRACKMYOPT-20).
    if (response.status === 401 && retryWithNewToken)
      throw new ProviderError(401);
    const seconds = providerRetryAfter(
      response,
      response.status === 401 || response.status === 403 ? 300 : 60
    );
    if (
      response.status === 429 ||
      response.status >= 500 ||
      [401, 403].includes(response.status)
    )
      await deferUSCISRequests(db, environment, seconds);
    throw new ProviderError(response.status, seconds);
  }
  return response;
}
async function accessToken(
  db: SupabaseClient,
  environment: string,
  tokenUrl: string
) {
  if (cachedToken && cachedToken.expiresAt > Date.now())
    return cachedToken.token;
  const clientId = process.env.USCIS_CLIENT_ID;
  const clientSecret = process.env.USCIS_CLIENT_SECRET;
  if (!clientId || !clientSecret) throw new Error('USCIS credentials missing');
  const response = await upstreamFetch(db, environment, tokenUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'client_credentials',
      client_id: clientId,
      client_secret: clientSecret,
    }).toString(),
  });
  const data = await response.json();
  if (
    typeof data.access_token !== 'string' ||
    !data.access_token ||
    !Number.isFinite(Number(data.expires_in)) ||
    Number(data.expires_in) <= 0
  )
    throw new Error('Invalid USCIS OAuth response');
  cachedToken = {
    token: data.access_token,
    expiresAt: Date.now() + Math.max(1, Number(data.expires_in) - 60) * 1000,
  };
  return cachedToken.token;
}
/** Legacy and IOE responses share case_status; IOE may omit submittedDate/history. */
export function parseUSCISResponse(
  raw: unknown,
  expectedReceipt: string
): USCISStatus {
  const value = (raw as { case_status?: Record<string, unknown> } | null)
    ?.case_status;
  if (
    !value ||
    value.receiptNumber !== expectedReceipt ||
    typeof value.current_case_status_text_en !== 'string' ||
    !value.current_case_status_text_en.trim()
  )
    throw new Error('Invalid USCIS case status response');
  const history = value.hist_case_status;
  if (history != null && !Array.isArray(history))
    throw new Error('Invalid USCIS history response');
  const histCaseStatus = (
    (history as Array<Record<string, unknown>> | undefined) ?? []
  ).map((item) => {
    if (
      !item ||
      typeof item.date !== 'string' ||
      typeof item.completed_text_en !== 'string'
    )
      throw new Error('Invalid USCIS history response');
    return { date: item.date, completedText: item.completed_text_en };
  });
  const submitted =
    typeof value.submittedDate === 'string' ? value.submittedDate : '';
  // USCIS documents this as changing on public AND internal/administrative events.
  // Kept as an exact string to study later; it is not treated as a status change.
  const modified =
    typeof value.modifiedDate === 'string' &&
    /^\d{2}-\d{2}-\d{4} \d{2}:\d{2}:\d{2}$/.test(value.modifiedDate.trim())
      ? value.modifiedDate.trim()
      : null;
  const date = submitted ? new Date(submitted.split(' ')[0]) : null;
  return {
    receiptNumber: expectedReceipt,
    status: value.current_case_status_text_en,
    caseType: typeof value.formType === 'string' ? value.formType : '',
    receivedDate:
      date && Number.isFinite(date.getTime())
        ? date.toLocaleDateString('en-US', {
            month: 'long',
            day: 'numeric',
            year: 'numeric',
            timeZone: 'UTC',
          })
        : null,
    description:
      typeof value.current_case_status_desc_en === 'string'
        ? value.current_case_status_desc_en
        : '',
    histCaseStatus,
    modifiedDate: modified,
  };
}
function serviceClient(supabase?: SupabaseClient) {
  return (
    supabase ??
    createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    )
  );
}
export async function fetchCaseStatus(
  input: FetchCaseStatusInput
): Promise<USCISResult> {
  const db = serviceClient(input.supabase);
  // Authorization failure propagates to callers; credentials remain untouched.
  const receipt = await assertReceiptEnrolledByUser(db, {
    userId: input.userId,
    receiptNumber: input.receiptNumber,
    callSite: input.callSite,
  });
  return requestEnrolledCaseStatus(db, receipt);
}
/** A receipt enrolled by a signed-in user of a partner product (partner_cases). */
export async function fetchPartnerCaseStatus(input: {
  receiptNumber: string;
  source: PartnerSource;
  supabase?: SupabaseClient;
}): Promise<USCISResult> {
  const db = serviceClient(input.supabase);
  const receipt = await assertReceiptEnrolledByPartner(db, {
    source: input.source,
    receiptNumber: input.receiptNumber,
  });
  return requestEnrolledCaseStatus(db, receipt);
}
/** Only call after an enrollment guard has passed for this receipt. */
async function requestEnrolledCaseStatus(
  db: SupabaseClient,
  receipt: string
): Promise<USCISResult> {
  try {
    const baseUrl = approvedEndpoint(
      process.env.USCIS_API_BASE_URL || 'https://api.uscis.gov/case-status'
    );
    const tokenUrl = approvedEndpoint(
      process.env.USCIS_TOKEN_URL || 'https://api.uscis.gov/oauth/accesstoken'
    );
    if (new URL(baseUrl).hostname !== new URL(tokenUrl).hostname)
      throw new Error('USCIS endpoint environments differ');
    const environment = uscisEnvironment(baseUrl);
    const lookup = async (retryWithNewToken: boolean) =>
      upstreamFetch(
        db,
        environment,
        `${baseUrl}/${receipt}`,
        {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${await accessToken(db, environment, tokenUrl)}`,
            Accept: 'application/json',
          },
        },
        { retryWithNewToken }
      );
    const tokenWasCached = Boolean(
      cachedToken && cachedToken.expiresAt > Date.now()
    );
    let response: Response;
    try {
      response = await lookup(tokenWasCached);
    } catch (error) {
      if (!(tokenWasCached && error instanceof ProviderError && error.code === 401))
        throw error;
      response = await lookup(false);
    }
    return {
      success: true,
      data: parseUSCISResponse(await response.json(), receipt),
    };
  } catch (error) {
    if (error instanceof UnauthorizedReceiptLookupError) throw error;
    const code =
      error instanceof USCISRateLimitError
        ? 429
        : error instanceof ProviderError
          ? error.code
          : 500;
    const retryAfter =
      error instanceof USCISRateLimitError || error instanceof ProviderError
        ? error.retryAfter
        : undefined;
    const upstreamUnavailable = error instanceof ProviderError && code >= 500;
    if (upstreamUnavailable) reportUSCISUnavailable(code);
    else if (
      !(error instanceof ProviderError) &&
      !(error instanceof USCISRateLimitError)
    )
      reportUSCISInternalFailure(error);
    else if (![404, 422, 429].includes(code))
      console.error(`[USCIS] Case status request failed (${code})`);
    return {
      success: false,
      error: {
        code,
        retryAfter,
        upstreamUnavailable,
        message: `USCIS request failed (${code})`,
        userMessage:
          code === 404
            ? 'USCIS could not return this case. Check the receipt number; some protected cases are unavailable through the API.'
            : code === 422
              ? 'USCIS did not accept this receipt number.'
              : code === 429
                ? 'USCIS requests are temporarily paused. Please try again later.'
                : 'Unable to connect to USCIS. Please try again later.',
      },
    };
  }
}
