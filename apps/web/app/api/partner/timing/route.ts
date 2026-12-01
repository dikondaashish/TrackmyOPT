/**
 * Private API for the partner's server (never a browser). Bearer PARTNER_API_KEY.
 *
 *   GET → daily counts behind the reviewed approval-time curves, by kind and
 *         processing, plus recent decisions, status updates per day and how
 *         long recent regular approvals took (25th/50th/75th percentile days,
 *         from at least 20 approvals) by kind, and the newest decided cases of
 *         each kind (received date, decision date, outcome). No receipt, user
 *         or case id.
 *
 * The curves are refit from the enrolled cases on each call, so the partner is
 * expected to cache the answer for several hours.
 */
import { NextRequest, NextResponse } from 'next/server';
import { withSentryApiErrors } from '@/lib/sentry/api-errors';
import { approvalCurves } from '@/lib/opt-forecast/service';
import { verifyPartnerAuth } from '@/lib/partner-cases/service';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

async function handleGET(req: NextRequest) {
  const denied = verifyPartnerAuth(req);
  if (denied) return denied;
  return NextResponse.json(
    { ok: true, ...(await approvalCurves()) },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}

export const GET = withSentryApiErrors(handleGET, '/api/partner/timing', 'GET');
