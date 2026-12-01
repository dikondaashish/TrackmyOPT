import { expect, it, vi } from 'vitest';
import type { SupabaseClient } from '@supabase/supabase-js';
import {
  approvalCurves,
  recentActivity,
  speedByMonth,
  summarizeNextStatuses,
  getCaseForecast,
  loadObservations,
  recordObservation,
  refreshForecasts,
} from './service';
import { fitCurve } from './survival';
import { MODEL_VERSION } from './types';

function database(results: Record<string, unknown[]>) {
  const calls: Array<{
    table: string;
    filters: Array<[string, unknown]>;
    operation?: string;
    payload?: unknown;
  }> = [];
  const from = vi.fn((table: string) => {
    const call: {
      table: string;
      filters: Array<[string, unknown]>;
      operation?: string;
      payload?: unknown;
    } = { table, filters: [] };
    calls.push(call);
    const finish = () =>
      Promise.resolve(results[table]?.shift() ?? { data: null, error: null });
    const q = {
      select: () => q,
      eq: (k: string, v: unknown) => {
        call.filters.push([k, v]);
        return q;
      },
      lte: () => q,
      gte: () => q,
      in: () => q,
      order: () => q,
      limit: () => q,
      range: () => q,
      insert: (payload: unknown) => {
        call.operation = 'insert';
        call.payload = payload;
        return q;
      },
      update: (payload: unknown) => {
        call.operation = 'update';
        call.payload = payload;
        return q;
      },
      single: finish,
      maybeSingle: finish,
      then: (resolve: (v: unknown) => unknown) => finish().then(resolve),
    };
    return q;
  });
  const rpc = vi.fn();
  return { db: { from, rpc } as unknown as SupabaseClient, from, rpc, calls };
}
it('does not read private observations or persist a forecast for a foreign enrollment', async () => {
  const m = database({ case_status: [{ data: null, error: null }] });
  expect(await getCaseForecast(m.db, 'case', 'owner')).toBeNull();
  expect(m.calls).toEqual([
    {
      table: 'case_status',
      filters: [
        ['id', 'case'],
        ['user_id', 'owner'],
      ],
    },
  ]);
});
it('does not read pooled data before source authorization', async () => {
  const m = database({
    opt_forecast_policy: [
      { data: { uscis_training_authorized: false }, error: null },
    ],
  });
  m.rpc.mockResolvedValue({
    data: { id: 'run', state: 'review_required' },
    error: null,
  });
  expect(
    await refreshForecasts(m.db, new Date('2026-10-13T16:15:00Z'))
  ).toMatchObject({ state: 'review_required' });
  expect(m.rpc).toHaveBeenCalledTimes(1);
  expect(m.rpc.mock.calls[0]![0]).toBe('claim_opt_forecast_run');
  expect(m.from.mock.calls.map((x) => x[0])).toEqual(['opt_forecast_policy']);
});
it('waits for incomplete daily synchronization', async () => {
  const m = database({
    opt_forecast_policy: [
      { data: { uscis_training_authorized: true }, error: null },
    ],
    case_check_jobs: [{ data: null, error: null, count: 12 }],
  });
  expect(
    await refreshForecasts(m.db, new Date('2026-10-13T16:15:00Z'))
  ).toMatchObject({ state: 'waiting_for_sync', pendingJobs: 12 });
  expect(m.rpc).not.toHaveBeenCalled();
});
it('fails closed on an observation read error instead of fitting a truncated cohort', async () => {
  const m = database({});
  m.rpc.mockResolvedValue({ data: null, error: { message: 'private' } });
  await expect(loadObservations(m.db, '2026-10-13T00:00:00Z')).rejects.toThrow(
    'OPT forecast evidence read failed'
  );
});
it('sends only allowlisted provider fields and returns deletion races honestly', async () => {
  const m = database({});
  m.rpc.mockResolvedValue({ data: false, error: null });
  expect(
    await recordObservation(
      m.db,
      'case',
      {
        receiptNumber: 'IOE0000000001',
        status: 'Case Was Received',
        caseType: 'I-765',
        receivedDate: null,
        description: 'private',
        histCaseStatus: [],
      },
      '2026-10-13T00:00:00Z'
    )
  ).toBe(false);
  const input = m.rpc.mock.calls[0]![1];
  expect(input.p_provider).toEqual({
    status: 'Case Was Received',
    form: 'I-765',
    received: null,
    events: [],
  });
});
it('forwards USCIS modifiedDate only when it was provided', async () => {
  const m = database({});
  m.rpc.mockResolvedValue({ data: true, error: null });
  await recordObservation(
    m.db,
    'case',
    {
      receiptNumber: 'MSC0000000001',
      status: 'Case Was Received',
      caseType: 'I-765',
      receivedDate: null,
      description: 'private',
      histCaseStatus: [],
      modifiedDate: '10-13-2026 09:15:00',
    },
    '2026-10-13T00:00:00Z'
  );
  expect(m.rpc.mock.calls[0]![1].p_provider.modified).toBe(
    '10-13-2026 09:15:00'
  );
});

const premiumCase = (patch: Record<string, unknown> = {}) => ({
  id: 'case',
  case_type: 'I-765',
  received_date: '2026-08-01',
  current_status: 'Case Was Changed To A Premium Processing Case',
  status_history: [
    {
      status:
        'We received your Form I-765, Application for Employment Authorization, and sent you a receipt notice.',
      date: '2026-08-01',
    },
    {
      status:
        'We started the premium-processing clock for your Form I-765, Application for Employment Authorization.',
      date: '2026-09-20',
    },
  ],
  last_checked_at: '2026-10-13T14:01:00.000Z',
  filing_category: 'initial_opt',
  filing_category_confirmed_at: null,
  reported_filing_date: null,
  reported_premium_start: null,
  pp_start_date: null,
  ...patch,
});
const promotedPolicy = {
  uscis_training_authorized: true,
  promoted_model: MODEL_VERSION,
  validation: {
    modelVersion: MODEL_VERSION,
    approved: true,
    reviewedAt: '2026-10-13',
    reportReference:
      'docs/predictions/OPT_FORECAST_RETROSPECTIVE_2026-10-13.md',
    cohorts: ['initial_opt:premium'],
  },
};
const curve = fitCurve(
  Array.from({ length: 120 }, (_, i) => ({
    id: `a${i}`,
    entry: 0,
    exit: 15 + Math.floor(i / 2),
    event: 'approval' as const,
  }))
);
it('serves a promoted cohort from the case USCIS history', async () => {
  const m = database({
    case_status: [{ data: premiumCase(), error: null }],
    opt_forecast_policy: [{ data: promotedPolicy, error: null }],
    opt_forecast_runs: [
      {
        data: {
          id: 'run',
          curves: { 'initial_opt:premium': curve },
          completed_at: '2026-10-13T16:15:00.000Z',
        },
        error: null,
      },
    ],
  });
  const f = await getCaseForecast(
    m.db,
    'case',
    'owner',
    new Date('2026-10-13T18:00:00Z')
  );
  expect(f).toMatchObject({ state: 'estimate', modelVersion: MODEL_VERSION });
  expect(f!.medianDate).not.toBeNull();
  expect(m.calls.at(-1)).toMatchObject({
    table: 'opt_case_forecasts',
    operation: 'insert',
  });
});
it('keeps unpromoted cohorts in validation', async () => {
  const m = database({
    case_status: [
      {
        data: premiumCase({
          current_status: 'USCIS Is currently Processing the Case',
          status_history: [premiumCase().status_history[0]],
        }),
        error: null,
      },
    ],
    opt_forecast_policy: [{ data: promotedPolicy, error: null }],
  });
  const f = await getCaseForecast(
    m.db,
    'case',
    'owner',
    new Date('2026-10-13T18:00:00Z')
  );
  expect(f).toMatchObject({ state: 'shadow', medianDate: null });
  expect(m.calls.map((c) => c.table)).not.toContain('opt_forecast_runs');
});

const regularCases = Array.from({ length: 40 }, (_, i) => ({
  id: `c${i}`,
  receipt_number: `IOE09000000${String(i).padStart(2, '0')}`,
  case_type: 'I-765',
  received_date: '2026-03-02',
  current_status: 'Case Was Approved',
  status_history: [
    {
      status:
        'Your Form I-765, Application for Employment Authorization, has been approved.',
      date: `2026-07-${String(1 + (i % 20)).padStart(2, '0')}`,
    },
    {
      status:
        'We received your Form I-765, Application for Employment Authorization, and sent you a receipt notice.',
      date: '2026-03-02',
    },
  ],
  last_checked_at: '2026-10-13T14:01:00.000Z',
  filing_category: 'initial_opt',
  filing_category_confirmed_at: null,
  reported_filing_date: null,
  reported_premium_start: null,
  pp_start_date: null,
}));
it('returns no receipt or case id, and only promoted cohorts', async () => {
  const policyFor = (cohorts: string[]) => ({
    ...promotedPolicy,
    validation: { ...promotedPolicy.validation, cohorts },
  });
  const open = database({
    opt_forecast_policy: [
      { data: policyFor(['initial_opt:regular_unconfirmed']), error: null },
    ],
    case_status: [
      { data: [], error: null },
      { data: regularCases, error: null },
    ],
  });
  const curves = await approvalCurves(
    open.db,
    new Date('2026-10-13T18:00:00Z')
  );
  expect(Object.keys(curves.cohorts)).toEqual([
    'initial_opt:regular_unconfirmed',
  ]);
  const cohort = curves.cohorts['initial_opt:regular_unconfirmed']!;
  expect(cohort).toMatchObject({ size: 40, approvals: 40 });
  expect(cohort.points.every((p) => p.length === 5)).toBe(true);
  expect(cohort.months).toEqual([
    {
      month: '2026-03',
      cases: 40,
      approved: 40,
      switched: 0,
      median: 130,
      bands: [0, 0, 0, 0, 40, 0, 0, 0, 0, 0, 0, 0],
      bandDays: 30,
    },
  ]);
  // No receipt or case id anywhere. Decision dates appear only as the dated rows of the
  // newest decided cases, each holding two dates and an outcome and nothing else.
  expect(JSON.stringify(curves)).not.toMatch(/IOE|c\d+"/);
  const { decided, ...counts } = curves.activity.initial_opt!;
  expect(
    JSON.stringify({ ...curves, activity: { initial_opt: counts } })
  ).not.toMatch(/2026-07/);
  expect(decided.regular.total).toBe(40);
  expect(
    decided.regular.cases.every(
      (c) => Object.keys(c).sort().join() === 'decided,outcome,received'
    )
  ).toBe(true);

  const closed = database({
    opt_forecast_policy: [{ data: policyFor([]), error: null }],
  });
  expect((await approvalCurves(closed.db)).cohorts).toEqual({});
  expect(closed.calls.map((c) => c.table)).toEqual(['opt_forecast_policy']);
});

it('counts where cases went next, without small groups or case data', () => {
  const now = new Date('2026-11-29T18:00:00Z');
  const change = (to: string, date: string) => ({
    received_date: '2026-05-01',
    change_log: [
      {
        old_status: 'USCIS Is currently Processing the Case',
        new_status: to,
        date,
      },
    ],
  });
  const rows = [
    ...Array.from({ length: 25 }, (_, i) =>
      change(
        i % 2 ? 'Card Was Produced' : 'Approval Case Decision Rendered',
        '2026-11-01T14:00:00Z'
      )
    ),
    ...Array.from({ length: 12 }, () =>
      change(
        'Case Was Changed To A Premium Processing Case',
        '2026-09-01T14:00:00Z'
      )
    ),
    ...Array.from({ length: 3 }, () =>
      change('Case Was Transferred', '2026-09-01T14:00:00Z')
    ),
    change('Card Was Produced', '2026-01-01T14:00:00Z'),
  ];
  const next = summarizeNextStatuses(rows, now);
  expect(Object.keys(next)).toEqual(['USCIS Is currently Processing the Case']);
  const s = next['USCIS Is currently Processing the Case']!;
  expect(s.total).toBe(40);
  expect(s.destinations).toEqual([
    { to: 'Approved', cases: 25, days: [184, 184, 184] },
    { to: 'Premium processing', cases: 12, days: [123, 123, 123] },
  ]);
});

it('reads a month median only once half its cases are approved', () => {
  const monthOf = new Map<string, string>();
  const group = (month: string, approvedBy: number[], waiting: number) => {
    const records = [
      ...approvedBy.map((exit, i) => ({
        id: `${month}-a${i}`,
        entry: 0,
        exit,
        event: 'approval' as const,
      })),
      ...Array.from({ length: waiting }, (_, i) => ({
        id: `${month}-w${i}`,
        entry: 0,
        exit: 200,
        event: 'censored' as const,
      })),
    ];
    for (const r of records) monthOf.set(r.id, month);
    return records;
  };
  const records = [
    ...group(
      '2026-01',
      Array.from({ length: 30 }, (_, i) => 90 + i),
      10
    ),
    ...group(
      '2026-02',
      Array.from({ length: 10 }, () => 100),
      30
    ),
    ...group('2026-03', [50, 60], 5),
  ];
  expect(speedByMonth(records, monthOf)).toEqual([
    {
      month: '2026-01',
      cases: 40,
      approved: 30,
      switched: 0,
      median: 109,
      bands: [0, 0, 0, 30, 0, 0, 0, 0, 0, 0, 0, 0],
      bandDays: 30,
    },
    {
      month: '2026-02',
      cases: 40,
      approved: 10,
      switched: 0,
      median: null,
      bands: [0, 0, 0, 10, 0, 0, 0, 0, 0, 0, 0, 0],
      bandDays: 30,
    },
  ]);
});

it('counts recent decisions and updates by USCIS date, not by when we checked', () => {
  const stamp = (day: string) => day + 'T12:00:00.000Z';
  const app = (
    id: number,
    status: string,
    events: Array<{ date: string; status: string }>,
    category = 'initial_opt'
  ) => ({
    id,
    case_id: `case-${id}`,
    application_id: `app-${id}`,
    // Every case was first loaded on the same day: that must not show as a spike.
    observed_at: stamp('2026-11-20'),
    synced_at: stamp('2026-11-20'),
    provider: { status, form: 'I-765', received: '2026-06-01', events },
    reported: {
      category,
      category_confirmed_at: stamp('2026-06-01'),
      filing_date: '2026-05-30',
      premium_start: null,
    },
  });
  const received = { date: '2026-06-01', status: 'Case Was Received' };
  const rows = [
    app(1, 'Case Was Approved', [
      received,
      { date: '2026-11-03', status: 'Case Was Approved' },
    ]),
    app(2, 'Case Was Approved', [
      received,
      { date: '2026-10-20', status: 'Case Was Approved' },
    ]),
    app(3, 'Case Was Denied', [
      received,
      { date: '2026-11-10', status: 'Case Was Denied' },
    ]),
    app(4, 'Request for Evidence Was Sent', [
      received,
      { date: '2026-11-18', status: 'Request for Evidence Was Sent' },
    ]),
    app(
      5,
      'Case Was Approved',
      [received, { date: '2026-11-03', status: 'Case Was Approved' }],
      'stem_extension'
    ),
  ];
  const a = recentActivity(rows, stamp('2026-11-21'), 'initial_opt');
  expect(a.pace.map((p) => p.month)).toEqual(['2026-10', '2026-11']);
  expect(a.pace[0]!.days).toHaveLength(31);
  expect(a.pace[1]!.days).toHaveLength(21);
  expect(a.pace[0]!.days[19]).toBe(1);
  expect(a.pace[1]!.days[2]).toBe(1);
  expect(a.pace[1]!.days.reduce((n, d) => n + d, 0)).toBe(1);
  expect(a.outcomes).toMatchObject({
    approved: 2,
    denied: 1,
    withdrawn: 0,
    windowDays: 90,
  });
  expect(a.outcomes.statuses[0]).toEqual({
    status: 'Case Was Approved',
    cases: 2,
  });
  expect(a.daily.days).toHaveLength(30);
  expect(a.daily.days.at(-1)!.date).toBe('2026-11-21');
  const day = (d: string) => a.daily.days.find((x) => x.date === d)!;
  expect(day('2026-11-03').approved).toBe(1);
  expect(day('2026-11-18').evidence).toBe(1);
  expect(day('2026-11-20')).toMatchObject({
    approved: 0,
    evidence: 0,
    premium: 0,
    other: 0,
  });
});

it('gives recent approval times only with enough regular approvals', () => {
  const stamp = (day: string) => day + 'T12:00:00.000Z';
  const app = (
    id: number,
    approvedOn: string,
    premiumStart: string | null = null
  ) => ({
    id,
    case_id: `case-${id}`,
    application_id: `app-${id}`,
    observed_at: stamp('2026-11-20'),
    synced_at: stamp('2026-11-20'),
    provider: {
      status: 'Case Was Approved',
      form: 'I-765',
      received: '2026-06-01',
      events: [
        { date: '2026-06-01', status: 'Case Was Received' },
        { date: approvedOn, status: 'Case Was Approved' },
      ],
    },
    reported: {
      category: 'initial_opt',
      category_confirmed_at: stamp('2026-06-01'),
      filing_date: '2026-05-30',
      premium_start: premiumStart,
    },
  });
  // 19 regular approvals in the last 30 days: too few, so the window widens to 60.
  const inside = Array.from({ length: 19 }, (_, i) =>
    app(i + 1, `2026-11-${String(i + 1).padStart(2, '0')}`)
  );
  const older = app(30, '2026-10-05');
  const premium = app(31, '2026-11-10', '2026-11-01');
  const a = recentActivity(
    [...inside, older, premium],
    stamp('2026-11-21'),
    'initial_opt'
  );
  expect(a.recent).not.toBeNull();
  expect(a.recent!.windowDays).toBe(60);
  expect(a.recent!.cases).toBe(20);
  const [p25, p50, p75] = a.recent!.days;
  expect(p25).toBeLessThanOrEqual(p50);
  expect(p50).toBeLessThanOrEqual(p75);
  expect(p25).toBeGreaterThan(100);

  const few = recentActivity(
    inside.slice(0, 5),
    stamp('2026-11-21'),
    'initial_opt'
  );
  expect(few.recent).toBeNull();
});

it('gives the last five regular decisions, whenever they were', () => {
  const stamp = (day: string) => day + 'T12:00:00.000Z';
  const app = (
    id: number,
    decidedOn: string,
    status = 'Case Was Approved',
    premiumStart: string | null = null
  ) => ({
    id,
    case_id: `case-${id}`,
    application_id: `app-${id}`,
    observed_at: stamp('2026-11-20'),
    synced_at: stamp('2026-11-20'),
    provider: {
      status,
      form: 'I-765',
      received: '2026-06-01',
      events: [
        { date: '2026-06-01', status: 'Case Was Received' },
        { date: decidedOn, status },
      ],
    },
    reported: {
      category: 'stem_extension',
      category_confirmed_at: stamp('2026-06-01'),
      filing_date: '2026-05-30',
      premium_start: premiumStart,
    },
  });
  const rows = [
    app(1, '2026-08-01'),
    app(2, '2026-09-10'),
    app(3, '2026-10-01', 'Case Was Denied'),
    app(4, '2026-10-20'),
    app(5, '2026-11-01'),
    app(6, '2026-11-15'),
    // Premium: left out.
    app(7, '2026-11-18', 'Case Was Approved', '2026-11-01'),
  ];
  const a = recentActivity(rows, stamp('2026-11-21'), 'stem_extension');
  expect(a.last).not.toBeNull();
  expect(a.last!.cases).toBe(5);
  // The oldest decision (Aug 1, 61 days) is not among the last five.
  expect(a.last!.days[0]).toBeGreaterThan(61);
  expect([...a.last!.days].sort((x, y) => x - y)).toEqual(a.last!.days);
  expect(a.last!.days.at(-1)).toBe(167);

  expect(
    recentActivity(rows.slice(0, 4), stamp('2026-11-21'), 'stem_extension').last
  ).toBeNull();

  // The same cases as dated rows: newest decision first, regular apart from premium.
  expect(a.decided.regular.total).toBe(6);
  expect(a.decided.regular.cases.map((c) => c.decided)).toEqual([
    '2026-11-15',
    '2026-11-01',
    '2026-10-20',
    '2026-10-01',
    '2026-09-10',
    '2026-08-01',
  ]);
  expect(a.decided.regular.cases[3]).toEqual({
    received: '2026-06-01',
    decided: '2026-10-01',
    outcome: 'denied',
  });
  expect(a.decided.premium).toEqual({
    total: 1,
    // Counted from the day USCIS received it, not from the premium upgrade.
    cases: [
      { received: '2026-06-01', decided: '2026-11-18', outcome: 'approved' },
    ],
  });
  // Nothing but two dates and an outcome goes out for a case.
  expect(Object.keys(a.decided.regular.cases[0]!).sort()).toEqual([
    'decided',
    'outcome',
    'received',
  ]);
});

it('sends only the newest decided cases but counts them all', () => {
  const stamp = (day: string) => day + 'T12:00:00.000Z';
  const rows = Array.from({ length: 45 }, (_, i) => {
    const decidedOn = new Date(Date.UTC(2026, 8, 1 + i))
      .toISOString()
      .slice(0, 10);
    return {
      id: i + 1,
      case_id: `case-${i + 1}`,
      application_id: `app-${i + 1}`,
      observed_at: stamp('2026-11-20'),
      synced_at: stamp('2026-11-20'),
      provider: {
        status: 'Case Was Approved',
        form: 'I-765',
        received: '2026-06-01',
        events: [
          { date: '2026-06-01', status: 'Case Was Received' },
          { date: decidedOn, status: 'Case Was Approved' },
        ],
      },
      reported: {
        category: 'initial_opt',
        category_confirmed_at: stamp('2026-06-01'),
        filing_date: '2026-05-30',
        premium_start: null,
      },
    };
  });
  const { decided } = recentActivity(rows, stamp('2026-11-21'), 'initial_opt');
  expect(decided.regular.total).toBe(45);
  expect(decided.regular.cases).toHaveLength(40);
  expect(decided.regular.cases[0]!.decided).toBe('2026-10-15');
  expect(decided.premium).toEqual({ total: 0, cases: [] });
});
