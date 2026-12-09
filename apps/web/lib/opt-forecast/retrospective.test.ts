import { describe, expect, it } from 'vitest';
import { normalizeObservations } from './normalize';
import { communityAsOfLandmarks, reconstructObservations } from './retrospective';

const row = {
  case_id: 'case-1',
  application_id: 'app-1',
  case_type: 'I-765',
  received_date: '2026-03-02',
  current_status: 'Card Was Delivered To Me By The Post Office',
  status_history: [
    { status: 'Card Was Delivered To Me By The Post Office', date: '' },
    {
      status: 'Your Form I-765, Application for Employment Authorization, has been approved.',
      date: '2026-06-10',
    },
    {
      status: 'We received your Form I-765, Application for Employment Authorization, and sent you a receipt notice.',
      date: '2026-03-02',
    },
  ],
  last_checked_at: '2026-10-13T14:01:00.000Z',
  filing_category: 'initial_opt',
  filing_category_confirmed_at: null,
  reported_filing_date: null,
  reported_premium_start: null,
  pp_start_date: null,
};

describe('retrospective reconstruction', () => {
  it('shows only events dated on or before each past check', () => {
    const obs = reconstructObservations([row], {
      landmarks: ['2026-06-01T23:59:59.999Z'],
      assumeCategory: true,
    });
    const june1 = normalizeObservations(obs, '2026-06-01T23:59:59.999Z')[0]!;
    expect(june1.outcome).toBe('pending');
    expect(june1.eventDate).toBeNull();
    expect(june1.lastSyncedAt.slice(0, 10)).toBe('2026-06-01');
    const now = normalizeObservations(obs, '2026-10-14T00:00:00.000Z')[0]!;
    expect(now.outcome).toBe('approval');
    expect(now.eventDate).toBe('2026-06-10');
    expect(now.firstPendingAt?.slice(0, 10)).toBe('2026-03-02');
  });
  it('dates a just-posted decision from its wording, before the dated line appears', () => {
    const decided = {
      ...row,
      current_status: 'Approval Case Decision Rendered',
      status_history: [
        {
          status: 'Approval Case Decision Rendered',
          date: '',
          description:
            'On December 5, 2026, we approved your Form I-765, Application for Employment Authorization, Receipt Number IOE0000000000.',
        },
        row.status_history[2],
      ],
      last_checked_at: '2026-12-06T14:09:44.274Z',
    };
    const obs = reconstructObservations([decided], { landmarks: [], assumeCategory: true });
    const now = normalizeObservations(obs, '2026-12-07T00:00:00.000Z')[0]!;
    expect(now.outcome).toBe('approval');
    expect(now.eventDate).toBe('2026-12-05');
    expect(now.flags).not.toContain('missing_event_date');
    // A check before the decision day still sees the case as pending.
    const before = normalizeObservations(obs, '2026-12-04T23:59:59.999Z')[0]!;
    expect(before.outcome).toBe('pending');
  });
  it('leaves undated card steps undated even when their wording has a date', () => {
    const card = {
      ...row,
      status_history: [
        {
          status: 'Card Was Delivered To Me By The Post Office',
          date: '',
          description: 'On October 1, 2026, the Post Office delivered your new card.',
        },
        ...row.status_history.slice(1),
      ],
    };
    const obs = reconstructObservations([card], { landmarks: [], assumeCategory: true });
    expect(obs.at(-1)!.provider.events.map((e) => e.date)).toEqual(['2026-03-02', '2026-06-10']);
    expect(normalizeObservations(obs, '2026-10-14T00:00:00.000Z')[0]!.eventDate).toBe('2026-06-10');
  });
  it('does not take a date from a decision whose wording has none', () => {
    const odd = {
      ...row,
      current_status: 'Approval Case Decision Rendered',
      status_history: [
        { status: 'Approval Case Decision Rendered', date: '', description: 'We approved your case.' },
        row.status_history[2],
      ],
    };
    const obs = reconstructObservations([odd], { landmarks: [], assumeCategory: true });
    const now = normalizeObservations(obs, '2026-10-14T00:00:00.000Z')[0]!;
    expect(now.eventDate).toBeNull();
    expect(now.flags).toContain('missing_event_date');
  });
  it('keeps the unconfirmed category unless the sensitivity option is set', () => {
    const obs = reconstructObservations([row], { landmarks: [] });
    expect(
      normalizeObservations(obs, '2026-10-14T00:00:00.000Z')[0]!.flags
    ).toContain('unconfirmed_category');
  });
  it('exposes community approvals only from their approval date', () => {
    const rows = communityAsOfLandmarks(
      [
        { id: 't1', external_id: 'optt_1', case_kind: 'initial_opt', premium_processing: false, init_date: '2026-01-01', approve_date: '2026-05-15', days_to_approval: 134 },
      ],
      ['2026-05-01T23:59:59.999Z', '2026-06-01T23:59:59.999Z']
    );
    expect(rows.map((r) => r.observed_at)).toEqual(['2026-06-01T23:59:59.999Z']);
  });
});
