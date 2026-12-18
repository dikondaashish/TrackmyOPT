import { premiumProposalOptGuide } from './premium-processing-proposed-rule-opt';
import { decemberGraduationOptGuide } from './december-2026-graduation-opt';
import { ruleChangesStatusTracker } from './rule-changes-status-tracker';
import { travelBanWinterTravelGuide } from './travel-ban-winter-travel';
import { keepInnovatorsActGuide } from './keep-innovators-act-opt-bill';
import { permProposalGuide } from './perm-proposed-rule-2026';
import type { ResearchArticle } from './types';

/**
 * Guides published December 18, 2026, after the November and December
 * rulings and rules: the premium processing proposal, the December graduation
 * OPT timeline, a status tracker for every 2026 rule change, the travel ban
 * and winter travel, the Senate OPT bill and the PERM proposal.
 */
export const decemberGuides2026: ResearchArticle[] = [
  premiumProposalOptGuide,
  decemberGraduationOptGuide,
  ruleChangesStatusTracker,
  travelBanWinterTravelGuide,
  keepInnovatorsActGuide,
  permProposalGuide,
];
