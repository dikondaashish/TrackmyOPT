import {
  isBoardGoneError,
  planListingReconciliation,
} from './job-listing-reconciliation';

describe('job listing reconciliation', () => {
  it('does not treat a retry as a second missing observation, but permits a later run', () => {
    const jobs = [
      {
        id: 'missing',
        external_job_id: 'missing',
        listing_status: 'stale' as const,
        missing_since_at: '2026-09-06T10:10:00.000Z',
      },
    ];
    expect(
      planListingReconciliation(jobs, ['seen'], {
        complete: true,
        runStartedAt: '2026-09-06T10:00:00.000Z',
      }).removedJobIds,
    ).toEqual([]);
    expect(
      planListingReconciliation(jobs, ['seen'], {
        complete: true,
        runStartedAt: '2026-09-06T11:00:00.000Z',
      }).removedJobIds,
    ).toEqual(['missing']);
  });
  const jobs = [
    {
      id: 'open-current',
      external_job_id: 'current',
      listing_status: 'open' as const,
    },
    {
      id: 'open-missing',
      external_job_id: 'missing-once',
      listing_status: 'open' as const,
    },
    {
      id: 'stale-missing',
      external_job_id: 'missing-twice',
      listing_status: 'stale' as const,
    },
    {
      id: 'stale-current',
      external_job_id: 'returned',
      listing_status: 'stale' as const,
    },
    {
      id: 'removed-current',
      external_job_id: 'relisted',
      listing_status: 'removed' as const,
    },
    {
      id: 'removed-missing',
      external_job_id: 'still-gone',
      listing_status: 'removed' as const,
    },
  ];

  it('drops a first absence as stale and confirms removal on the next absence', () => {
    expect(
      planListingReconciliation(jobs, ['current', 'returned', 'relisted'], {
        complete: true,
      }),
    ).toEqual({
      staleJobIds: ['open-missing'],
      removedJobIds: ['stale-missing'],
      reopenedJobIds: ['stale-current', 'removed-current'],
    });
  });

  it('does not transition any listing when every persisted job is still present', () => {
    expect(
      planListingReconciliation(jobs.slice(0, 1), ['current'], {
        complete: true,
      }),
    ).toEqual({
      staleJobIds: [],
      removedJobIds: [],
      reopenedJobIds: [],
    });
  });

  it('reconciles an empty response once a second consecutive run confirms it (TRACKMYOPT-27)', () => {
    const plan = planListingReconciliation(jobs, [], {
      complete: true,
      confirmedEmpty: true,
    });
    expect(plan.staleJobIds).toEqual(
      jobs.filter((job) => job.listing_status === 'open').map((job) => job.id),
    );
    expect(plan.reopenedJobIds).toEqual([]);
  });

  it('rejects an incomplete response before changing lifecycle state', () => {
    expect(() =>
      planListingReconciliation(jobs, ['current'], { complete: false }),
    ).toThrow('not complete');
  });

  it('treats an empty response against existing jobs as ambiguous', () => {
    expect(() =>
      planListingReconciliation(jobs, [], { complete: true }),
    ).toThrow('Ambiguous empty ATS response');
    expect(jobs.map((job) => job.listing_status)).toEqual([
      'open',
      'open',
      'stale',
      'stale',
      'removed',
      'removed',
    ]);
  });

  it('moves a genuinely missing listing from open to stale, then removed on the next complete board run', () => {
    const firstRun = planListingReconciliation(
      [
        {
          id: 'keep',
          external_job_id: 'keep',
          listing_status: 'open' as const,
        },
        {
          id: 'gone',
          external_job_id: 'gone',
          listing_status: 'open' as const,
        },
      ],
      ['keep'],
      { complete: true },
    );
    expect(firstRun).toEqual({
      staleJobIds: ['gone'],
      removedJobIds: [],
      reopenedJobIds: [],
    });

    const secondRun = planListingReconciliation(
      [
        {
          id: 'keep',
          external_job_id: 'keep',
          listing_status: 'open' as const,
        },
        {
          id: 'gone',
          external_job_id: 'gone',
          listing_status: 'stale' as const,
        },
      ],
      ['keep'],
      { complete: true },
    );
    expect(secondRun).toEqual({
      staleJobIds: [],
      removedJobIds: ['gone'],
      reopenedJobIds: [],
    });
  });

  it('treats a response with only non-US jobs as authoritative, not ambiguous', () => {
    const stored = [
      { id: 'a', external_job_id: 'a', listing_status: 'open' as const },
    ];
    expect(() =>
      planListingReconciliation(stored, [], { complete: true }),
    ).toThrow('Ambiguous empty ATS response');
    expect(
      planListingReconciliation(stored, [], {
        complete: true,
        nonEmptyResponse: true,
      }).staleJobIds,
    ).toEqual(['a']);
  });

  it('accepts an empty board whose listings are all already removed (TRACKMYOPT-27)', () => {
    const retired = [
      { id: 'a', external_job_id: 'A', listing_status: 'removed' as const },
      { id: 'b', external_job_id: 'B', listing_status: 'removed' as const },
    ];
    expect(planListingReconciliation(retired, [], { complete: true })).toEqual({
      staleJobIds: [],
      removedJobIds: [],
      reopenedJobIds: [],
    });
  });

  it('recognises only a board-level 404 from the public ATS APIs as a gone board', () => {
    expect(isBoardGoneError('greenhouse HTTP 404')).toBe(true);
    expect(isBoardGoneError('ashby HTTP 404')).toBe(true);
    expect(isBoardGoneError('lever HTTP 404')).toBe(true);
    expect(isBoardGoneError('greenhouse HTTP 429')).toBe(false);
    expect(isBoardGoneError('Workday HTTP 404')).toBe(false);
    expect(isBoardGoneError('greenhouse request failed: HTTP 404')).toBe(false);
    expect(isBoardGoneError(null)).toBe(false);
  });
});
