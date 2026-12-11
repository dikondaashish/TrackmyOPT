export const AMBIGUOUS_EMPTY_RESPONSE = 'Ambiguous empty ATS response';

/**
 * A board-level 404 from a public ATS API: the company deleted or moved its
 * Greenhouse, Lever or Ashby board. One 404 can be an outage; two in a row
 * are treated like an empty board so the listings retire (TRACKMYOPT-27).
 */
const BOARD_GONE = /^(?:greenhouse|lever|ashby) HTTP 404$/;
export function isBoardGoneError(message: string | null | undefined): boolean {
  return BOARD_GONE.test(message ?? '');
}

export type PersistedJobListing = {
  id: string;
  external_job_id: string;
  listing_status: 'open' | 'stale' | 'removed';
  missing_since_at?: string | null;
};

export type ListingReconciliationPlan = {
  staleJobIds: string[];
  removedJobIds: string[];
  reopenedJobIds: string[];
};

/**
 * Plans lifecycle transitions after a successful, authoritative full-board fetch.
 * Missing open jobs leave the active feed immediately as stale; a second
 * consecutive absence marks them removed. Reappearing jobs return to open.
 */
export function planListingReconciliation(
  persistedJobs: PersistedJobListing[],
  currentExternalJobIds: Iterable<string>,
  response: {
    complete: boolean;
    runStartedAt?: string;
    /**
     * The ATS returned jobs, but none are eligible (all outside the US). The
     * response is not ambiguous, so it must not fail the source.
     */
    nonEmptyResponse?: boolean;
    /**
     * The previous complete fetch of this board was also empty. Two
     * consecutive empty responses mean the employer has no open (US) roles,
     * so the listings go through the normal stale -> removed lifecycle
     * instead of staying open forever (TRACKMYOPT-27).
     */
    confirmedEmpty?: boolean;
  },
): ListingReconciliationPlan {
  if (!response.complete) {
    throw new Error('ATS response is not complete; reconciliation is unsafe');
  }
  const currentIds = new Set(currentExternalJobIds);
  // Only listings still shown can be wrongly retired. Once every listing is
  // removed, an empty board is just still empty; counting removed rows here
  // failed such sources on every run after their listings were retired
  // (TRACKMYOPT-27).
  if (
    persistedJobs.some((job) => job.listing_status !== 'removed') &&
    currentIds.size === 0 &&
    !response.nonEmptyResponse &&
    !response.confirmedEmpty
  ) {
    throw new Error(
      `${AMBIGUOUS_EMPTY_RESPONSE}; existing listings were left unchanged`,
    );
  }
  const plan: ListingReconciliationPlan = {
    staleJobIds: [],
    removedJobIds: [],
    reopenedJobIds: [],
  };

  for (const job of persistedJobs) {
    if (currentIds.has(job.external_job_id)) {
      if (job.listing_status !== 'open') plan.reopenedJobIds.push(job.id);
      continue;
    }

    if (job.listing_status === 'open') plan.staleJobIds.push(job.id);
    // A retry is the same observation, not a second absence.
    if (
      job.listing_status === 'stale' &&
      (!response.runStartedAt ||
        !job.missing_since_at ||
        Date.parse(job.missing_since_at) < Date.parse(response.runStartedAt))
    )
      plan.removedJobIds.push(job.id);
  }

  return plan;
}
