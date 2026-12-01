import { createHash } from 'node:crypto';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { USCISStatus } from '@/lib/immigration/uscis-checker';
import { getSupabaseAdminClient } from '@/lib/supabase/admin';
import { backtest, type CommunityObservation } from './backtest';
import {
  addDays,
  classify,
  days as daysBetween,
  fatalFlags,
  isoDay,
  normalizeObservations,
  trainingRecords,
} from './normalize';
import { reconstructObservations, type CaseHistoryRow } from './retrospective';
import {
  emptyForecast,
  fitCurve,
  MIN_APPROVALS,
  MIN_CASES,
  predict,
} from './survival';
import {
  MODEL_VERSION,
  type Curve,
  type Forecast,
  type Observation,
  type SurvivalRecord,
  type Timeline,
} from './types';

/** Static errors only: caught database errors can contain applicant data. */
const STATIC_FORECAST_ERROR = /^OPT forecast [a-z ]+$/;

/**
 * The failing stage of a refresh as a static message, e.g. "OPT forecast
 * membership write failed" (TRACKMYOPT-2Y). Any other error contributes only
 * its class name, never its message.
 */
export function forecastFailureMessage(error: unknown): string {
  if (error instanceof Error && STATIC_FORECAST_ERROR.test(error.message))
    return error.message;
  const name =
    error instanceof Error && /^\w{1,40}$/.test(error.name)
      ? error.name
      : 'unknown';
  return `OPT forecast refresh failed (${name})`;
}

function checked<T>(result: { data: T; error: unknown }, operation: string): T {
  if (result.error) throw new Error(`OPT forecast ${operation} failed`);
  return result.data;
}
export async function recordObservation(
  db: SupabaseClient,
  caseId: string,
  status: USCISStatus,
  syncedAt: string
): Promise<boolean> {
  return (
    checked(
      await db.rpc('record_opt_case_observation', {
        p_case_id: caseId,
        p_synced_at: syncedAt,
        p_provider: {
          status: status.status,
          form: status.caseType,
          received: status.receivedDate,
          events: status.histCaseStatus.map((e) => ({
            date: e.date,
            status: e.completedText,
          })),
          // Only when USCIS sends it (non-IOE receipts), for the silent-update study.
          ...(status.modifiedDate ? { modified: status.modifiedDate } : {}),
        },
      }),
      'observation write'
    ) === true
  );
}
export async function loadObservations(
  db: SupabaseClient,
  cutoff: string
): Promise<Observation[]> {
  const rows: Observation[] = [];
  let after = 0;
  for (let page = 0; page < 250; page++) {
    const batch = checked(
      await db.rpc('read_opt_case_observations', {
        p_cutoff: cutoff,
        p_after: after,
        p_limit: 1000,
      }),
      'evidence read'
    ) as Observation[];
    if (!Array.isArray(batch))
      throw new Error('OPT forecast evidence shape invalid');
    rows.push(...batch);
    if (batch.length < 1000) return rows;
    after = batch.at(-1)!.id;
  }
  throw new Error('OPT forecast evidence capacity exceeded');
}
export async function loadCommunity(
  db: SupabaseClient,
  cutoff: string
): Promise<CommunityObservation[]> {
  const rows: CommunityObservation[] = [];
  let after = 0;
  for (let page = 0; page < 250; page++) {
    const batch = checked(
      await db.rpc('read_opt_community_asof', {
        p_cutoff: cutoff,
        p_after: after,
        p_limit: 1000,
      }),
      'community history read'
    ) as CommunityObservation[];
    rows.push(...batch);
    if (batch.length < 1000) return rows;
    after = batch.at(-1)!.id;
  }
  throw new Error('OPT forecast community history capacity exceeded');
}
export async function runBacktest(
  db: SupabaseClient,
  landmarks: string[],
  cutoff: string
) {
  const observations = new Map<number, Observation>();
  const community = new Map<number, CommunityObservation>();
  // Read first/last evidence AS OF EACH landmark; reading today's boundaries alone
  // would discard the intermediate daily follow-up and distort historical freshness.
  for (const asOf of [...landmarks, cutoff]) {
    for (const row of await loadObservations(db, asOf))
      observations.set(row.id, row);
    for (const row of await loadCommunity(db, asOf)) community.set(row.id, row);
  }
  return backtest({
    observations: [...observations.values()],
    community: [...community.values()],
    landmarks,
    evaluationCutoff: cutoff,
  });
}
const CASE_COLUMNS =
  'id,receipt_number,case_type,received_date,current_status,status_history,last_checked_at,filing_category,filing_category_confirmed_at,reported_filing_date,reported_premium_start,pp_start_date';
type CaseRow = Omit<CaseHistoryRow, 'case_id' | 'application_id'> & {
  id: string;
  receipt_number?: string | null;
};
const toHistory = (
  { id, receipt_number: _receipt, ...rest }: CaseRow,
  applicationId: string
): CaseHistoryRow => ({ ...rest, case_id: id, application_id: applicationId });

/**
 * v2 trains on each enrolled case's dated USCIS history (the method validated in
 * docs/predictions/OPT_FORECAST_RETROSPECTIVE_2026-10-13.md). Receipts stay in
 * memory and are only used, hashed, to count shared enrollments once.
 */
export async function loadCaseHistories(
  db: SupabaseClient
): Promise<CaseHistoryRow[]> {
  const rows: CaseHistoryRow[] = [];
  for (let page = 0; page < 100; page++) {
    const batch = checked(
      await db
        .from('case_status')
        .select(CASE_COLUMNS)
        .order('id')
        .range(page * 1000, page * 1000 + 999),
      'case history read'
    ) as CaseRow[] | null;
    if (!Array.isArray(batch))
      throw new Error('OPT forecast case history shape invalid');
    for (const row of batch) {
      const receipt = row.receipt_number?.trim().toUpperCase();
      if (!receipt) continue;
      rows.push(
        toHistory(
          row,
          createHash('sha256').update(receipt).digest('hex').slice(0, 32)
        )
      );
    }
    if (batch.length < 1000) return rows;
  }
  throw new Error('OPT forecast case history capacity exceeded');
}
type Policy = {
  uscis_training_authorized: boolean;
  promoted_model: string | null;
  validation: unknown;
};
async function policy(db: SupabaseClient): Promise<Policy> {
  return checked(
    await db
      .from('opt_forecast_policy')
      .select('uscis_training_authorized,promoted_model,validation')
      .eq('singleton', true)
      .single(),
    'policy read'
  ) as Policy;
}
/** No self-promotion. Validation is a locked, reviewed artifact for this exact version. */
export function isPromoted(p: Policy, cohort: string): boolean {
  const v = p.validation as {
    modelVersion?: string;
    reviewedAt?: string;
    reportReference?: string;
    cohorts?: string[];
    approved?: boolean;
  } | null;
  return (
    p.uscis_training_authorized &&
    p.promoted_model === MODEL_VERSION &&
    v?.modelVersion === MODEL_VERSION &&
    v.approved === true &&
    Boolean(v.reviewedAt && v.reportReference) &&
    Boolean(v.cohorts?.includes(cohort))
  );
}

/** Daily model inputs/forecasts include every enrolled plan. No email side effects. */
export async function refreshForecasts(
  db: SupabaseClient = getSupabaseAdminClient(),
  now = new Date()
) {
  const cutoff = now.toISOString();
  const asOf = cutoff.slice(0, 10) + 'T00:00:00.000Z';
  const p = await policy(db);
  if (p.uscis_training_authorized) {
    const queue = await db
      .from('case_check_jobs')
      .select('job_id', { count: 'exact', head: true })
      .gte('scheduled_for', asOf)
      .lte('scheduled_for', cutoff)
      .in('state', ['scheduling', 'queued', 'running']);
    checked(queue, 'sync coverage read');
    if (queue.count) {
      if (now.getUTCHours() >= 20)
        console.error(
          'OPT forecast refresh blocked by overdue daily synchronization'
        );
      return { ok: true, state: 'waiting_for_sync', pendingJobs: queue.count };
    }
  }
  const run = checked(
    await db.rpc('claim_opt_forecast_run', {
      p_day: cutoff.slice(0, 10),
      p_version: MODEL_VERSION,
    }),
    'run claim'
  ) as { id?: string; state: string };
  if (run.state === 'already_refreshed' || run.state === 'busy')
    return { ok: true, state: run.state };
  if (!run.id) throw new Error('OPT forecast run claim invalid');
  if (!p.uscis_training_authorized)
    return {
      ok: true,
      state: 'review_required',
      reason:
        'USCIS agreement and privacy authorization for cross-case training must be recorded first.',
    };
  try {
    const histories = await loadCaseHistories(db);
    // The stored (possibly unconfirmed) category is used, as in the validated run.
    const observations = reconstructObservations(histories, {
      landmarks: [],
      assumeCategory: true,
    });
    const timelines = normalizeObservations(observations, cutoff);
    const curves: Record<string, Curve> = {};
    for (const kind of ['initial_opt', 'stem_extension'] as const)
      for (const processing of ['regular_unconfirmed', 'premium'] as const) {
        curves[`${kind}:${processing}`] = fitCurve(
          trainingRecords(observations, cutoff, kind, processing)
        );
      }
    const landmarks = [90, 60, 30, 14, 7].map(
      (n) => addDays(cutoff, -n) + 'T23:59:59.999Z'
    );
    // Prospective archive check, kept to monitor live accuracy as outcomes arrive.
    const report = await runBacktest(db, landmarks, cutoff);
    const ids = [...new Set(observations.map((o) => o.case_id))];
    // Insert memberships BEFORE publishing curves. FK failure means deletion raced us:
    // abort the entire run, so a deleted applicant never remains in a served model.
    for (let i = 0; i < ids.length; i += 200)
      checked(
        await db.from('opt_forecast_run_cases').upsert(
          ids.slice(i, i + 200).map((case_id) => ({ run_id: run.id, case_id })),
          { onConflict: 'run_id,case_id' }
        ),
        'membership write'
      );
    // Only pending cases need a stored daily forecast; this bounds storage growth.
    const pending = timelines.filter((t) => t.outcome === 'pending');
    for (let i = 0; i < pending.length; i += 100) {
      const batch = pending.slice(i, i + 100).flatMap((t) =>
        t.caseIds.map((case_id) => ({
          case_id,
          run_id: run.id,
          calculated_at: cutoff,
          payload: {
            ...predict(t, curves[`${t.kind}:${t.processing}`] ?? null, cutoff),
            modelUpdatedAt: cutoff,
          },
        }))
      );
      if (batch.length)
        checked(
          await db.from('opt_case_forecasts').insert(batch),
          'prediction write'
        );
    }
    const done = checked(
      await db
        .from('opt_forecast_runs')
        .update({ state: 'ready', curves, report, completed_at: cutoff })
        .eq('id', run.id)
        .select('id')
        .maybeSingle(),
      'run completion'
    );
    if (!done) throw new Error('OPT forecast run invalidated during refresh');
    return {
      ok: true,
      state: 'ready',
      applications: timelines.length,
      pendingForecasts: pending.length,
      modelVersion: MODEL_VERSION,
      promotionEligible: report.promotionEligible,
    };
  } catch (error) {
    const failure = await db
      .from('opt_forecast_runs')
      .update({ state: 'error', curves: null, report: null })
      .eq('id', run.id);
    if (failure.error)
      console.error('OPT forecast failure state persistence failed');
    throw new Error(forecastFailureMessage(error));
  }
}

export async function getCaseForecast(
  db: SupabaseClient,
  caseId: string,
  userId: string,
  now = new Date()
): Promise<Forecast | null> {
  const owned = checked(
    await db
      .from('case_status')
      .select(CASE_COLUMNS)
      .eq('id', caseId)
      .eq('user_id', userId)
      .maybeSingle(),
    'ownership read'
  ) as CaseRow | null;
  if (!owned) return null;
  const cutoff = now.toISOString();
  // Same reconstruction as the daily fit, so the case is read the way it was trained.
  const t =
    normalizeObservations(
      reconstructObservations([toHistory(owned, caseId)], {
        landmarks: [],
        assumeCategory: true,
      }),
      cutoff
    )[0] ?? null;
  let forecast = emptyForecast(
    t,
    cutoff,
    'A successful USCIS check with a confirmed receipt date and application category is needed before this case can be modeled.'
  );
  let runId: string | null = null;
  if (t) {
    forecast = predict(t, null, cutoff);
    if (t.outcome === 'pending') {
      const p = await policy(db);
      const cohort = `${t.kind}:${t.processing}`;
      if (isPromoted(p, cohort)) {
        const run = checked(
          await db
            .from('opt_forecast_runs')
            .select('id,curves,completed_at')
            .eq('model_version', MODEL_VERSION)
            .eq('state', 'ready')
            .order('as_of', { ascending: false })
            .limit(1)
            .maybeSingle(),
          'model read'
        );
        if (
          run &&
          Date.parse(cutoff) - Date.parse(run.completed_at) <=
            48 * 60 * 60 * 1000
        ) {
          forecast = {
            ...predict(
              t,
              (run.curves as Record<string, Curve>)[cohort] ?? null,
              cutoff
            ),
            modelUpdatedAt: run.completed_at,
          };
          runId = run.id;
        } else
          forecast.explanation =
            'The verified forecast model needs a fresh daily update.';
      } else if (forecast.state === 'limited_data')
        forecast = {
          ...forecast,
          state: 'shadow',
          explanation:
            'The daily verified-data prediction is being validated. The historical community comparison remains available below.',
        };
    }
  }
  // The exact delivered forecast is retained, even if tomorrow's conditional estimate changes.
  checked(
    await db.from('opt_case_forecasts').insert({
      case_id: caseId,
      run_id: runId,
      calculated_at: cutoff,
      shown_at: cutoff,
      payload: forecast,
    }),
    'shown forecast write'
  );
  return forecast;
}

export type ApprovalCurves = {
  asOf: string;
  modelVersion: string;
  /** Keyed "<kind>:<processing>". A point is [day, atRisk, riskAfter, approvals, competing]. */
  cohorts: Record<
    string,
    {
      size: number;
      approvals: number;
      points: number[][];
      /** By the month USCIS received the case, oldest first. */
      months: MonthSpeed[];
    }
  >;
  /** Keyed by a status title: where OPT and STEM OPT cases went next, as counts. */
  next: Record<string, NextStatus>;
  /** Keyed by kind: recent decisions and status updates, by USCIS's own dates, and the newest decided cases. */
  activity: Record<string, Activity>;
};

export type Activity = {
  /** Approvals per day by USCIS's date: last month, then this month so far. days[0] is the 1st. */
  pace: Array<{ month: string; days: number[] }>;
  /** Cases decided in the window, by USCIS's decision date. */
  outcomes: {
    windowDays: number;
    approved: number;
    denied: number;
    withdrawn: number;
    /** Where those cases are now, most common first (for example "Card Was Delivered To Me By The Post Office"). */
    statuses: Array<{ status: string; cases: number }>;
  };
  /** Status updates per day by USCIS's date, oldest first, the last day being today. */
  daily: {
    windowDays: number;
    days: Array<{
      date: string;
      approved: number;
      evidence: number;
      premium: number;
      other: number;
    }>;
  };
  /**
   * How long cases approved lately on regular processing took, from the day USCIS received
   * them to the approval: 25th, 50th and 75th percentile in days. The window is 30 days, or 60
   * when 30 holds too few; null when even 60 holds fewer than RECENT_MIN approvals.
   */
  recent: {
    windowDays: number;
    cases: number;
    days: [number, number, number];
  } | null;
  /**
   * The last LAST_DECIDED cases decided (approved or denied) on regular processing, whenever
   * that was: days from the day USCIS received each to its decision, shortest first. Day
   * counts only, no date or case; null when fewer have been decided.
   */
  last: { cases: number; days: number[] } | null;
  /**
   * The most recently decided cases (approved or denied), newest decision first, for regular
   * and for premium processing: the day USCIS received each, the day it decided, and how it
   * ended. `total` counts every such case, including those beyond the DECIDED_SENT listed.
   * Two dates and an outcome per case: no receipt, user or id.
   */
  decided: Record<'regular' | 'premium', DecidedCases>;
};
export type DecidedCases = {
  total: number;
  cases: Array<{
    received: string;
    decided: string;
    outcome: 'approved' | 'denied';
  }>;
};
const OUTCOME_WINDOW_DAYS = 90;
const DAILY_WINDOW_DAYS = 30;
const RECENT_WINDOWS = [30, 60];
const RECENT_MIN = 20;

/** Days from receipt to approval for regular-processing approvals in the last 30 (or 60) days. */
function recentApprovalTimes(
  timelines: Timeline[],
  today: string
): Activity['recent'] {
  for (const windowDays of RECENT_WINDOWS) {
    const since = addDays(today, -windowDays);
    const taken = timelines
      .filter(
        (t) =>
          t.outcome === 'approval' &&
          t.processing === 'regular_unconfirmed' &&
          !t.premiumStart &&
          t.origin &&
          t.eventDate &&
          t.eventDate > since &&
          t.eventDate <= today
      )
      .map((t) => daysBetween(t.origin!, t.eventDate!))
      .filter((d) => Number.isFinite(d) && d >= 0)
      .sort((x, y) => x - y);
    if (taken.length >= RECENT_MIN)
      return {
        windowDays,
        cases: taken.length,
        days: [
          percentile(taken, 0.25),
          percentile(taken, 0.5),
          percentile(taken, 0.75),
        ],
      };
  }
  return null;
}
const LAST_DECIDED = 5;

/** Days from receipt to decision for the most recently decided regular-processing cases. */
function lastDecisionTimes(
  timelines: Timeline[],
  today: string
): Activity['last'] {
  const decided = timelines
    .filter(
      (t) =>
        (t.outcome === 'approval' || t.outcome === 'denial') &&
        t.processing === 'regular_unconfirmed' &&
        !t.premiumStart &&
        t.origin &&
        t.eventDate &&
        t.eventDate <= today
    )
    .sort((x, y) =>
      x.eventDate! < y.eventDate! ? 1 : x.eventDate! > y.eventDate! ? -1 : 0
    )
    .map((t) => daysBetween(t.origin!, t.eventDate!))
    .filter((d) => Number.isFinite(d) && d >= 0)
    .slice(0, LAST_DECIDED);
  if (decided.length < LAST_DECIDED) return null;
  return { cases: decided.length, days: decided.sort((x, y) => x - y) };
}
const DECIDED_SENT = 40;

/** The newest decided cases on one kind of processing, by USCIS's own receipt and decision dates. */
function decidedCases(
  timelines: Timeline[],
  today: string,
  processing: Timeline['processing']
): DecidedCases {
  const decided = timelines
    .filter(
      (t) =>
        (t.outcome === 'approval' || t.outcome === 'denial') &&
        t.processing === processing &&
        // Regular means no premium upgrade at any point.
        (processing === 'premium' || !t.premiumStart) &&
        t.receiptDate &&
        t.eventDate &&
        t.eventDate <= today &&
        t.eventDate > t.receiptDate
    )
    .sort(
      (x, y) =>
        y.eventDate!.localeCompare(x.eventDate!) ||
        y.receiptDate!.localeCompare(x.receiptDate!)
    );
  return {
    total: decided.length,
    cases: decided.slice(0, DECIDED_SENT).map((t) => ({
      received: t.receiptDate!,
      decided: t.eventDate!,
      outcome: t.outcome === 'approval' ? 'approved' : 'denied',
    })),
  };
}
const STATUSES_SHOWN = 6;

function updateType(
  status: string
): 'approved' | 'evidence' | 'premium' | 'other' {
  if (
    classify(status) === 'approval' ||
    /card.*(?:produc|mail|deliver|picked up)/i.test(status)
  )
    return 'approved';
  if (/evidence|notice of intent/i.test(status)) return 'evidence';
  if (/premium/i.test(status)) return 'premium';
  return 'other';
}

/**
 * Recent decisions and status updates for one kind of case, all dated by USCIS's
 * own history (never by when we happened to check, so a bulk history load shows no
 * spike). Counts, plus the dates and outcome of the newest decided cases: no receipt,
 * user or case id leaves this function.
 */
export function recentActivity(
  observations: Observation[],
  cutoff: string,
  kind: NonNullable<Timeline['kind']>
): Activity {
  const now = new Date(cutoff);
  const today = cutoff.slice(0, 10);
  const timelines = normalizeObservations(observations, cutoff).filter(
    (t) => t.kind === kind && !t.flags.some((f) => fatalFlags.has(f))
  );
  const ids = new Set(timelines.map((t) => t.applicationId));

  const thisMonth = today.slice(0, 7);
  const last = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 1, 1)
  );
  const lastMonth = last.toISOString().slice(0, 7);
  const length = (month: string) =>
    new Date(Date.UTC(+month.slice(0, 4), +month.slice(5, 7), 0)).getUTCDate();
  const pace = [lastMonth, thisMonth].map((month) => ({
    month,
    days: Array.from(
      { length: month === thisMonth ? +today.slice(8, 10) : length(month) },
      () => 0
    ),
  }));
  const since = addDays(today, -OUTCOME_WINDOW_DAYS);
  const outcomes = { approved: 0, denied: 0, withdrawn: 0 };
  const statuses = new Map<string, number>();
  for (const t of timelines) {
    const day = t.eventDate;
    if (!day || day > today) continue;
    if (t.outcome === 'approval') {
      const slot = pace.find((p) => p.month === day.slice(0, 7));
      if (slot) slot.days[+day.slice(8, 10) - 1]!++;
    }
    if (day <= since) continue;
    if (t.outcome === 'approval') outcomes.approved++;
    else if (t.outcome === 'denial') outcomes.denied++;
    else if (t.outcome === 'withdrawal') outcomes.withdrawn++;
    else continue;
    const status = t.currentStatus.trim();
    statuses.set(status, (statuses.get(status) ?? 0) + 1);
  }

  // Each application's latest history from USCIS, one count per event.
  const latest = new Map<string, Observation>();
  for (const o of observations) {
    if (!ids.has(o.application_id) || o.observed_at > cutoff) continue;
    const seen = latest.get(o.application_id);
    if (!seen || o.observed_at > seen.observed_at)
      latest.set(o.application_id, o);
  }
  const first = addDays(today, -(DAILY_WINDOW_DAYS - 1));
  const days = Array.from({ length: DAILY_WINDOW_DAYS }, (_, i) => ({
    date: addDays(first, i),
    approved: 0,
    evidence: 0,
    premium: 0,
    other: 0,
  }));
  for (const o of latest.values()) {
    const counted = new Set<string>();
    for (const e of o.provider.events ?? []) {
      const day = isoDay(e.date);
      if (!day || day < first || day > today) continue;
      const type = updateType(e.status);
      // One update per case, day and type.
      if (counted.has(day + type)) continue;
      counted.add(day + type);
      days.find((d) => d.date === day)![type]++;
    }
  }

  return {
    pace,
    outcomes: {
      windowDays: OUTCOME_WINDOW_DAYS,
      ...outcomes,
      statuses: [...statuses.entries()]
        .sort((a, b) => b[1] - a[1])
        .slice(0, STATUSES_SHOWN)
        .map(([status, cases]) => ({ status, cases })),
    },
    daily: { windowDays: DAILY_WINDOW_DAYS, days },
    recent: recentApprovalTimes(timelines, today),
    last: lastDecisionTimes(timelines, today),
    decided: {
      regular: decidedCases(timelines, today, 'regular_unconfirmed'),
      premium: decidedCases(timelines, today, 'premium'),
    },
  };
}
export type MonthSpeed = {
  /** "YYYY-MM": the month USCIS received the cases. */
  month: string;
  cases: number;
  approved: number;
  /** Left regular processing for premium before a decision. */
  switched: number;
  /** Day by which half of the month's cases were approved; null until half are. */
  median: number | null;
  /** Approvals by days taken, in `bandDays` steps: [0] is days 0 to bandDays-1; the last step holds everything from there on. */
  bands: number[];
  bandDays: number;
};
const MONTHS_SHOWN = 8;
const BANDS = 12;

/** How fast each receipt month's cases were approved. Counts only, and only months with enough cases. */
export function speedByMonth(
  records: SurvivalRecord[],
  monthOf: Map<string, string>,
  bandDays = 30
): MonthSpeed[] {
  const groups = new Map<string, SurvivalRecord[]>();
  for (const r of records) {
    const month = monthOf.get(r.id);
    if (!month) continue;
    const list = groups.get(month) ?? [];
    groups.set(month, list);
    list.push(r);
  }
  return [...groups.entries()]
    .filter(([, list]) => list.length >= MIN_CASES)
    .sort((a, b) => a[0].localeCompare(b[0]))
    .slice(-MONTHS_SHOWN)
    .map(([month, list]) => {
      const curve = fitCurve(list);
      const half = curve.points.find((pt) => pt.approval + 1e-12 >= 0.5);
      return {
        month,
        cases: list.length,
        approved: list.filter((r) => r.event === 'approval').length,
        switched: list.filter((r) => r.event === 'upgrade').length,
        // A median read off a handful of cases would be noise.
        median: half && half.atRisk >= MIN_APPROVALS ? half.day : null,
        bands: list.reduce(
          (bands, r) => {
            if (r.event === 'approval')
              bands[Math.min(BANDS - 1, Math.floor(r.exit / bandDays))]!++;
            return bands;
          },
          Array.from({ length: BANDS }, () => 0)
        ),
        bandDays,
      };
    });
}

export type NextStatus = {
  /** Every recorded change away from the status in the window. */
  total: number;
  windowDays: number;
  destinations: Array<{
    /** "Approved", "Premium processing", or the next status title. */
    to: string;
    cases: number;
    /** Days from USCIS receiving the case to the change: 25th, 50th, 75th percentile. */
    days: [number, number, number] | null;
  }>;
};
const NEXT_WINDOW_DAYS = 180;
const NEXT_MIN_TOTAL = 30;
const NEXT_MIN_CASES = 10;

function destination(status: string): string {
  if (
    classify(status) === 'approval' ||
    /card.*(?:produc|mail|deliver|picked up)/i.test(status)
  )
    return 'Approved';
  if (/premium/i.test(status)) return 'Premium processing';
  return status.trim();
}
const percentile = (sorted: number[], q: number) =>
  sorted[Math.min(sorted.length - 1, Math.round((sorted.length - 1) * q))]!;

/** Counts of recorded status changes, grouped by the status left. No case rows. */
export function summarizeNextStatuses(
  rows: Array<{ received_date: string | null; change_log: unknown }>,
  now: Date
): Record<string, NextStatus> {
  const since = now.getTime() - NEXT_WINDOW_DAYS * 86_400_000;
  const byStatus = new Map<string, Map<string, number[]>>();
  for (const row of rows) {
    if (!Array.isArray(row.change_log)) continue;
    const seen = new Set<string>();
    for (const e of row.change_log) {
      const from = typeof e?.old_status === 'string' ? e.old_status.trim() : '';
      const to = typeof e?.new_status === 'string' ? e.new_status.trim() : '';
      const at = Date.parse(typeof e?.date === 'string' ? e.date : '');
      if (!from || !to || from === to || !(at >= since) || at > now.getTime())
        continue;
      // One change per case and status, so a case that flips back is counted once.
      if (seen.has(from)) continue;
      seen.add(from);
      const received = Date.parse((row.received_date ?? '') + 'T00:00:00Z');
      const waited = Math.floor((at - received) / 86_400_000);
      const group = byStatus.get(from) ?? new Map<string, number[]>();
      byStatus.set(from, group);
      const key = destination(to);
      const list = group.get(key) ?? [];
      group.set(key, list);
      list.push(waited >= 0 && waited <= 1500 ? waited : NaN);
    }
  }
  const out: Record<string, NextStatus> = {};
  for (const [from, group] of byStatus) {
    const total = [...group.values()].reduce((n, l) => n + l.length, 0);
    if (total < NEXT_MIN_TOTAL) continue;
    const destinations = [...group.entries()]
      .filter(([, l]) => l.length >= NEXT_MIN_CASES)
      .sort((a, b) => b[1].length - a[1].length)
      .slice(0, 5)
      .map(([to, l]) => {
        const d = l.filter(Number.isFinite).sort((a, b) => a - b);
        return {
          to,
          cases: l.length,
          days:
            d.length >= NEXT_MIN_CASES
              ? ([
                  percentile(d, 0.25),
                  percentile(d, 0.5),
                  percentile(d, 0.75),
                ] as [number, number, number])
              : null,
        };
      });
    if (destinations.length)
      out[from] = { total, windowDays: NEXT_WINDOW_DAYS, destinations };
  }
  return out;
}

async function loadChangeLogs(db: SupabaseClient) {
  const rows: Array<{ received_date: string | null; change_log: unknown }> = [];
  for (let page = 0; page < 100; page++) {
    const batch = checked(
      await db
        .from('case_status')
        .select('received_date,change_log')
        .eq('case_type', 'I-765')
        .in('filing_category', ['initial_opt', 'stem_extension'])
        .order('id')
        .range(page * 1000, page * 1000 + 999),
      'change log read'
    ) as typeof rows | null;
    if (!Array.isArray(batch))
      throw new Error('OPT forecast change log shape invalid');
    rows.push(...batch);
    if (batch.length < 1000) return rows;
  }
  throw new Error('OPT forecast change log capacity exceeded');
}

/**
 * Daily counts behind each reviewed cohort's approval curve, for the partner API.
 * No receipt, user or case id leaves this function; the only dates tied to a case are
 * the receipt and decision dates of the newest decided ones (`activity.decided`). A
 * cohort is left out unless it is promoted in the policy and passes the support guards.
 */
export async function approvalCurves(
  db: SupabaseClient = getSupabaseAdminClient(),
  now = new Date()
): Promise<ApprovalCurves> {
  const cutoff = now.toISOString();
  const out: ApprovalCurves = {
    asOf: cutoff,
    modelVersion: MODEL_VERSION,
    cohorts: {},
    next: {},
    activity: {},
  };
  const p = await policy(db);
  const keys = (['initial_opt', 'stem_extension'] as const).flatMap((kind) =>
    (['regular_unconfirmed', 'premium'] as const).map(
      (processing) => [kind, processing] as const
    )
  );
  if (!keys.some(([k, pr]) => isPromoted(p, `${k}:${pr}`))) return out;
  out.next = summarizeNextStatuses(await loadChangeLogs(db), now);
  const observations = reconstructObservations(await loadCaseHistories(db), {
    landmarks: [],
    assumeCategory: true,
  });
  const monthOf = new Map<string, string>();
  for (const t of normalizeObservations(observations, cutoff))
    if (t.origin) monthOf.set(t.applicationId, t.origin.slice(0, 7));
  for (const kind of ['initial_opt', 'stem_extension'] as const)
    if (keys.some(([k, pr]) => k === kind && isPromoted(p, `${k}:${pr}`)))
      out.activity[kind] = recentActivity(observations, cutoff, kind);
  for (const [kind, processing] of keys) {
    const key = `${kind}:${processing}`;
    if (!isPromoted(p, key)) continue;
    const records = trainingRecords(observations, cutoff, kind, processing);
    const curve = fitCurve(records);
    const approvals = curve.points.reduce((n, pt) => n + pt.approvals, 0);
    if (curve.size < MIN_CASES || approvals < MIN_APPROVALS) continue;
    out.cohorts[key] = {
      size: curve.size,
      approvals,
      points: curve.points.map((pt) => [
        pt.day,
        pt.atRisk,
        pt.riskAfter,
        pt.approvals,
        pt.competing,
      ]),
      // Premium cases are decided within weeks, so their steps are a week.
      months: speedByMonth(records, monthOf, processing === 'premium' ? 7 : 30),
    };
  }
  return out;
}
