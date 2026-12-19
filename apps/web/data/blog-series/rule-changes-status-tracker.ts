import { defineArticle } from './shared';
import { DECEMBER_GUIDE_DATE, decemberSources as src } from './december-guides-shared';
import type { ResearchArticle } from './types';

// One page that says where each 2026 rule change stands. Each row was checked
// on December 18, 2026 against the Federal Register, the court order or the
// agency page linked in the sources. Update the table, the status note and
// modifiedDate together whenever a row changes.

const SLUG = 'f1-opt-h1b-rule-changes-status-tracker';

export const ruleChangesStatusTracker: ResearchArticle = defineArticle({
  slug: SLUG,
  hub: 'policy-news',
  title: 'F-1, OPT and H-1B Rule Changes: Where Each One Stands (December 2026)',
  seoTitle: 'F-1, OPT and H-1B Rule Changes: Status Tracker (Dec 2026)',
  description:
    'Every 2026 rule change for F-1, OPT, STEM OPT and H-1B in one table: what is in effect, what a court stopped and what is only proposed.',
  category: 'Visa Policy Update',
  tags: [
    'OPT rule changes 2026',
    'F-1 rule changes',
    'H-1B rule changes 2026',
    'immigration rule tracker',
    'is the OPT rule in effect',
  ],
  readTime: '6 min read',
  publishedDate: DECEMBER_GUIDE_DATE,
  modifiedDate: DECEMBER_GUIDE_DATE,
  showContents: true,
  cta: 'dashboard',
  image: `/blog/${SLUG}.png`,
  imageAlt:
    'TrackMyOPT cover: F-1, OPT and H-1B rule changes status tracker for December 2026.',
  imageCaption: 'In effect, stopped by a court, or only proposed.',
  badgeLabel: 'Status tracker · updated when a rule changes',
  statusNote:
    'Checked December 18, 2026. Each row was compared with the Federal Register, the court order or the agency page linked below. Court cases can change quickly, so check the linked source before a filing or a trip.',
  directAnswer:
    'As of December 18, 2026, most of the 2026 changes that worried F-1 and OPT students are not in effect. A court vacated the rule ending Duration of Status, a court paused the CPT guidance, and the OPT fee proposal has no final rule. Two things are real: higher prevailing wage levels start February 9, 2027, and the travel ban has applied since January 1, 2026. The rest are proposals or bills.',
  keyTakeaways: [
    'Not in effect: the Duration of Status rule (vacated) and SEVP’s CPT guidance (paused).',
    'Only proposed: OPT fees, the $103,265 H-1B fee, PERM changes, premium processing changes and the end of the 60-day grace period for workers.',
    'In effect or scheduled: the travel ban, the weighted H-1B lottery, and higher prevailing wages from February 9, 2027.',
    'A proposed rule changes nothing until a final rule is published with an effective date.',
  ],
  sections: [
    {
      heading: 'Rules that affect F-1, OPT and STEM OPT',
      paragraphs: [
        'These are the changes that touch student status and practical training directly.',
      ],
      table: {
        caption: 'Status on December 18, 2026.',
        columns: ['Change', 'Status', 'What applies today'],
        rows: [
          [
            'Rule ending Duration of Status (fixed admission period)',
            'Vacated by a federal court on November 16, 2026. DHS may still appeal',
            'Duration of Status and the 60-day F-1 grace period',
          ],
          [
            'SEVP’s August 2026 CPT guidance',
            'Paused nationwide by a federal court on November 17, 2026 while the case continues',
            'Each school’s CPT policy. Ask your DSO',
          ],
          [
            'OPT fees of $70,000 and $30,000 on schools',
            'Proposed October 8, 2026. Comments closed November 9. No final rule',
            'No OPT fee beyond the usual Form I-765 fee',
          ],
          [
            'Premium processing clock changes',
            'Proposed December 15, 2026. Comments due February 16, 2027',
            '30 business days for OPT and STEM OPT under the current stop rules',
          ],
          [
            'Bill to write OPT into law (S. 5967)',
            'Introduced in the Senate December 15, 2026. No vote',
            'OPT continues under DHS regulations',
          ],
          [
            'Travel ban (Proclamation 10998)',
            'In effect since January 1, 2026',
            'F, M and J visas are suspended for nationals of the listed countries',
          ],
        ],
      },
      links: [
        { label: 'Duration of Status rule vacated', href: '/blog/september-2026-f1-fixed-admission-rule-opt' },
        { label: 'CPT lawsuit: court pauses SEVP guidance', href: '/blog/cpt-lawsuit-october-2026-internship-rules' },
        { label: 'OPT fee proposal', href: '/blog/opt-fee-proposal-70000-30000-october-2026' },
        { label: 'Premium processing proposal for OPT', href: '/blog/premium-processing-proposed-rule-opt-stem-opt' },
        { label: 'Senate bill to write OPT into law', href: '/blog/keep-innovators-in-america-act-opt-bill-s5967' },
        { label: 'Travel ban and winter travel', href: '/blog/travel-ban-proclamation-10998-f1-opt-winter-travel' },
      ],
      sources: [
        src.dsVacatur,
        src.cptOrder,
        src.optFeeProposal,
        src.premiumProposal,
        src.optBillCongress,
        src.proclamation10998,
      ],
    },
    {
      heading: 'Rules that affect H-1B and the green card',
      paragraphs: [
        'These matter once you move from OPT to an employer-sponsored status.',
      ],
      table: {
        caption: 'Status on December 18, 2026.',
        columns: ['Change', 'Status', 'What applies today'],
        rows: [
          [
            'Higher prevailing wage levels (Labor Department)',
            'Final rule published December 11, 2026. Effective February 9, 2027',
            'Current wage levels for filings before February 9, 2027',
          ],
          [
            'Weighted H-1B lottery by wage level',
            'Final rule from December 2025. In use',
            'One to four entries per registration, by wage level',
          ],
          [
            '$100,000 payment for certain H-1B petitions',
            'A court vacated the agency guidance on June 8, 2026. An appeals court declined to pause that order on July 24. DHS says it will comply and still plans to collect if the order is lifted',
            'USCIS is complying with the court order',
          ],
          [
            '$103,265 fee for H-1B cap petitions',
            'Proposed August 25, 2026. Comments closed September 24. No final rule',
            'No such fee',
          ],
          [
            'End of the 60-day grace period after a job ends',
            'Proposed September 11, 2026. Comments closed November 10. No final rule',
            'The grace period of up to 60 days for H-1B and similar workers',
          ],
          [
            'End of deference to earlier USCIS approvals',
            'Proposed October 14, 2026. Comments closed November 13. No final rule',
            'USCIS generally defers to a prior approval on the same facts',
          ],
          [
            'PERM recruitment and layoff changes',
            'Proposed November 17, 2026. Comments due January 19, 2027',
            'Current PERM rules',
          ],
        ],
      },
      note: 'The 60-day grace period proposal is about workers such as H-1B holders. It is separate from the 60-day grace period F-1 students get after a program or OPT ends.',
      links: [
        { label: 'DOL final rule on prevailing wages', href: '/blog/dol-prevailing-wage-hikes-h1b-impact-2026' },
        { label: 'H-1B lottery 2027 (FY2028)', href: '/blog/h1b-lottery-2027-fy2028' },
        { label: 'The $100,000 payment and F-1 students', href: '/blog/h1b-100k-fee-f1-opt-students' },
        { label: 'The $103,265 H-1B fee proposal', href: '/blog/dhs-proposes-103265-h1b-fee-2026' },
        { label: 'H-1B 60-day grace period proposal', href: '/blog/h1b-60-day-grace-period-proposal-2026' },
        { label: 'PERM proposed rule', href: '/blog/perm-proposed-rule-2026-recruitment-layoffs' },
      ],
      sources: [
        src.wageFinalRule,
        src.h1bPage,
        src.h1bFeeProposal,
        src.gracePeriodProposal,
        src.deferenceProposal,
        src.permProposal,
      ],
    },
    {
      heading: 'How to read a status',
      figure: {
        src: `/blog/illustrations/${SLUG}.webp`,
        alt: 'Painted illustration of three wooden trays of blank folders on a desk, one full, one half full and one nearly empty, beside glasses and a mug.',
        caption: 'Proposed, final, paused and vacated mean different things. Illustration generated with AI.',
        width: 1200,
        height: 675,
      },
      paragraphs: [
        'Most confusion comes from mixing up four different things.',
      ],
      bullets: [
        'Proposed rule: the agency asks for comments. Nothing changes. The final version can differ or never arrive.',
        'Final rule: published with an effective date. It applies from that date unless a court stops it.',
        'Stayed or paused: a court has stopped the rule for now while the case continues. The order can be lifted.',
        'Vacated: a court has set the rule aside. It is not in effect, but the government can appeal.',
      ],
    },
    {
      heading: 'What to do with this',
      paragraphs: [
        'Plan around the rules in force today. For most OPT students that means the usual filing windows, the 90-day and 150-day unemployment limits and the 60-day grace period.',
        'Before any filing or international trip, open the linked source for the rule that affects you and check its date. If two sources disagree, ask your DSO or an immigration attorney.',
      ],
      links: [
        { label: 'When to apply for OPT', href: '/blog/spring-graduates-opt-application-timing-2026' },
        { label: 'The 60-day F-1 grace period', href: '/blog/60-day-grace-period-f1-students' },
      ],
    },
  ],
  checklist: [
    'Find the row for the rule you are worried about.',
    'Read the status and the date before you act.',
    'Open the linked source if you are about to file or travel.',
    'Come back before your next deadline. Court orders can change.',
  ],
  mistakes: [
    'Treating a proposed rule as a rule in effect.',
    'Relying on an article written before a court order.',
    'Confusing the H-1B worker grace period with the F-1 grace period.',
  ],
  faq: [
    {
      question: 'Is the rule ending Duration of Status in effect?',
      answer:
        'No. A federal court vacated it on November 16, 2026. It never took effect. DHS can still appeal.',
    },
    {
      question: 'Is there a $70,000 OPT fee now?',
      answer:
        'No. DHS proposed fees on schools on October 8, 2026. The comment period has closed and no final rule has been published.',
    },
    {
      question: 'Did the H-1B prevailing wage increase take effect?',
      answer:
        'Not yet. The final rule was published on December 11, 2026 and takes effect on February 9, 2027.',
    },
    {
      question: 'Is the $100,000 H-1B payment being collected?',
      answer:
        'USCIS says a court vacated the guidance that implemented it, an appeals court declined to pause that order, and DHS is complying while it considers next steps. DHS says it still plans to collect the payment if the order is lifted.',
    },
    {
      question: 'Is CPT restricted to required internships?',
      answer:
        'SEVP said so in August 2026, but a federal court paused that guidance nationwide on November 17, 2026. Your school decides what it authorizes, so ask your DSO.',
    },
  ],
  sources: [
    src.dsVacatur,
    src.cptOrder,
    src.optFeeProposal,
    src.premiumProposal,
    src.optBillCongress,
    src.proclamation10998,
    src.wageFinalRule,
    src.h1bPage,
    src.h1bFeeProposal,
    src.gracePeriodProposal,
    src.deferenceProposal,
    src.permProposal,
  ],
  related: [
    { label: 'Duration of Status rule vacated', href: '/blog/september-2026-f1-fixed-admission-rule-opt' },
    { label: 'OPT fee proposal', href: '/blog/opt-fee-proposal-70000-30000-october-2026' },
    { label: 'DOL final rule on prevailing wages', href: '/blog/dol-prevailing-wage-hikes-h1b-impact-2026' },
    { label: 'Is OPT ending? What the threats mean', href: '/blog/is-opt-ending-dhs-rule-2026' },
  ],
});
