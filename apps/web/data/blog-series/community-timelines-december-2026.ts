import { defineArticle, source } from './shared';
import type { ArticleSource, ResearchArticle } from './types';

// Monthly data post built from TrackMyOPT's own community timeline feed.
// Every number comes from data/community-snapshots/2026-12-18.json, written
// by scripts/community-snapshot.ts. That script reads the anonymised
// community table and writes aggregates only. Receipt-month cohorts with
// fewer than 15 completed cases are suppressed.

const SLUG = 'opt-stem-opt-timelines-reported-december-2026';

const methodology: ArticleSource = {
  label: 'TrackMyOPT community timeline methodology',
  publisher: 'TrackMyOPT',
  url: 'https://www.trackmyopt.com/features/community',
};

const decisionWindow: ArticleSource = {
  label: 'OPT decision window tool (public estimate)',
  publisher: 'TrackMyOPT',
  url: 'https://www.trackmyopt.com/tools/opt-decision-window',
};

const processingTimes: ArticleSource = {
  label: 'Check Case Processing Times',
  publisher: 'USCIS',
  url: 'https://egov.uscis.gov/processing-times/',
};

export const communityTimelinesDecember2026: ResearchArticle = defineArticle({
  slug: SLUG,
  title: 'OPT and STEM OPT Timelines Reported by Users: December 2026 Snapshot',
  seoTitle: 'OPT Timelines Reported by Users: December 2026 Snapshot',
  description:
    'What 6,646 completed OPT and STEM OPT cases in the TrackMyOPT community feed show on December 18, 2026: medians by case type, premium status and receipt month.',
  category: 'TrackMyOPT Data',
  tags: [
    'OPT timeline 2026',
    'OPT megathread',
    'STEM OPT timeline',
    'OPT processing time reddit',
    'community timelines',
  ],
  readTime: '6 min read',
  publishedDate: '2026-12-18',
  modifiedDate: '2026-12-18',
  hub: 'processing-times',
  showContents: true,
  cta: 'case-status',
  image: `/blog/${SLUG}.png`,
  imageAlt:
    'TrackMyOPT cover: December 2026 community timeline snapshot with the initial OPT and STEM OPT medians.',
  imageCaption:
    'Cover generated from the December 18, 2026 snapshot figures in this article. Community data, not USCIS data.',
  badgeLabel: 'Monthly data snapshot',
  reviewLabel: 'Figures computed from the community timeline feed on December 18, 2026',
  directAnswer:
    'On December 18, 2026, completed initial OPT cases in the TrackMyOPT community feed took a median of 128 calendar days from receipt to approval without premium processing and 75 days with it. STEM OPT extensions took a median of 183 days without premium and 113 days with it. These are self-reported timelines from partner trackers and public threads. They are planning context, not USCIS processing times.',
  keyTakeaways: [
    'Initial OPT, no premium: median 128 days, middle half 91 to 147 days, 1,691 completed cases.',
    'Initial OPT with premium: median 75 days, middle half 53 to 116 days, 3,424 completed cases.',
    'STEM OPT, no premium: median 183 days. With premium: median 113 days.',
    'Premium cases received from July to October 2026 finished in a median of 40 to 52 days.',
  ],
  sections: [
    {
      heading: 'The December 18 snapshot',
      paragraphs: [
        'TrackMyOPT collects anonymised timelines every day from partner trackers and public threads. It keeps the dates and the case type, and drops names and receipt numbers.',
        'The table shows every completed case in the feed, grouped by case type and premium status. Days are calendar days from the receipt date to the approval date.',
      ],
      table: {
        caption: 'Completed community cases on December 18, 2026.',
        columns: ['Case type', 'Completed cases', 'Median days', '25th percentile', '75th percentile'],
        rows: [
          ['Initial OPT, no premium', '1,691', '128', '91', '147'],
          ['Initial OPT, premium', '3,424', '75', '53', '116'],
          ['STEM OPT extension, no premium', '694', '183', '155', '192'],
          ['STEM OPT extension, premium', '837', '113', '58', '169'],
        ],
      },
      note: 'The middle half is the useful number. Half of completed non-premium initial OPT cases finished between day 91 and day 147.',
      sources: [methodology, decisionWindow],
    },
    {
      heading: 'What changed since November',
      paragraphs: [
        'Not much for initial OPT. The non-premium median moved from 126 to 128 days, with 73 more completed cases. The premium median moved from 77 to 75 days.',
        'STEM OPT shifted more. The non-premium median stayed at 183 days, but the faster quarter of cases now starts at 155 days, up from 126. The premium median rose from 86 to 113 days as 164 more cases finished, many of them slow ones from spring receipts.',
        'This is older cases finishing, not a new slowdown. A pooled median rises when slow cases from earlier months are finally approved.',
      ],
      table: {
        caption: 'Pooled medians in the November 9 and December 18 snapshots.',
        columns: ['Case type', 'November 9', 'December 18', 'Completed cases added'],
        rows: [
          ['Initial OPT, no premium', '126 days', '128 days', '73'],
          ['Initial OPT, premium', '77 days', '75 days', '231'],
          ['STEM OPT extension, no premium', '183 days', '183 days', '98'],
          ['STEM OPT extension, premium', '86 days', '113 days', '164'],
        ],
      },
      note: 'The November post quoted the public tool on November 8 (125 days, 1,546 cases). The table uses the snapshot file written the next day so both columns are computed the same way.',
      links: [
        { label: 'November 2026 snapshot', href: '/blog/opt-stem-opt-timelines-reported-november-2026' },
      ],
      sources: [methodology],
    },
    {
      heading: 'Initial OPT by receipt month',
      paragraphs: [
        'A pooled median mixes every month together. Grouping by the month USCIS received the case shows how each group fared. Months with fewer than 15 completed cases are left out.',
      ],
      table: {
        caption: 'Initial OPT, completed cases by receipt month. Median days, with the middle half in brackets.',
        columns: ['Receipt month', 'No premium', 'No-premium cases', 'Premium', 'Premium cases'],
        rows: [
          ['February 2026', '78 (73 to 83)', '229', '112 (83 to 138)', '290'],
          ['March 2026', '100 (89 to 122)', '705', '105 (88 to 136)', '642'],
          ['April 2026', '142 (132 to 156)', '601', '79 (61 to 125)', '945'],
          ['May 2026', '191 (179 to 196)', '113', '65 (53 to 102)', '652'],
          ['June 2026', 'Too few cases', '6', '52 (41 to 87)', '366'],
          ['July 2026', 'Too few cases', '3', '42 (31 to 61)', '179'],
          ['August 2026', 'Too few cases', '2', '40 (33 to 44)', '69'],
          ['September 2026', 'Too few cases', '4', '49 (43 to 63)', '141'],
          ['October 2026', 'Too few cases', '1', '52 (47 to 60)', '83'],
        ],
      },
      note: 'Read recent months with care. A month only shows the cases that have already finished, so the fastest cases appear first and the median rises as slower ones are approved. The premium figures count from the receipt date, not from the day the premium clock started.',
      sources: [methodology],
    },
    {
      heading: 'STEM OPT by receipt month',
      paragraphs: [
        'The same view for STEM OPT extensions. Remember that a timely filed STEM extension lets you keep working for up to 180 days while it is pending.',
      ],
      table: {
        caption: 'STEM OPT extension, completed cases by receipt month. Median days, with the middle half in brackets.',
        columns: ['Receipt month', 'No premium', 'No-premium cases', 'Premium', 'Premium cases'],
        rows: [
          ['January 2026', '103 (96 to 107)', '26', 'Too few cases', '13'],
          ['February 2026', '110 (109 to 113)', '103', '105 (52 to 161)', '29'],
          ['March 2026', '182 (179 to 183)', '248', '162 (111 to 189)', '103'],
          ['April 2026', '193 (187 to 204)', '297', '120 (65 to 169)', '186'],
          ['May 2026', 'Too few cases', '6', '123 (64 to 180)', '230'],
          ['June 2026', 'Too few cases', '0', '98 (53 to 161)', '135'],
          ['July 2026', 'Too few cases', '0', '58 (53 to 110)', '72'],
          ['August 2026', 'Too few cases', '0', '59 (47 to 66)', '22'],
          ['September 2026', 'Too few cases', '0', '36 (34 to 44)', '18'],
        ],
      },
      links: [
        { label: 'STEM OPT 180-day extension explained', href: '/blog/stem-opt-180-day-auto-extension-explained-2026' },
        { label: 'STEM OPT processing time', href: '/blog/stem-opt-processing-time-2026' },
      ],
      sources: [methodology],
    },
    {
      heading: 'How to use this with your own case',
      figure: {
        src: `/blog/illustrations/${SLUG}.webp`,
        alt: 'Painted illustration of a corkboard covered with rows of blank cards joined by strings, above a desk with a mug and a closed notebook.',
        caption: 'Find the row that matches your case type, premium status and receipt month. Illustration generated with AI.',
        width: 1200,
        height: 675,
      },
      paragraphs: [
        'Find the row that matches your case type, premium status and receipt month. If your case is past the upper end of the middle half, check the USCIS processing-times tool for your form and category. A case outside the posted time qualifies for an inquiry.',
        'Inside the posted time, keep your address current, watch for a biometrics or request-for-evidence notice, and do not promise an employer a start date that depends on a decision by a certain day.',
      ],
      bullets: [
        'Compare premium cases only with premium rows.',
        'Use the receipt date, not the mailing date or the biometrics date.',
        'Treat the middle half as a planning range, not a deadline USCIS owes you.',
      ],
      links: [
        { label: 'When will USCIS decide my OPT? The decision window', href: '/blog/when-will-uscis-decide-my-opt-decision-window' },
        { label: 'OPT processing time', href: '/blog/opt-processing-time-2026' },
        { label: 'OPT EAD still pending: what to do', href: '/blog/opt-ead-pending-processing-delays-2026' },
      ],
      sources: [processingTimes, source.opt],
    },
  ],
  checklist: [
    'Match your case type, premium status and receipt month.',
    'Note the number of cases next to any median you use.',
    'Use the middle half as your planning range.',
    'Keep USCIS status as the official record.',
  ],
  mistakes: [
    'Comparing a premium case with a non-premium median.',
    'Reading a recent month’s median as final while slower cases are still pending.',
    'Treating a community median as a USCIS processing time.',
  ],
  faq: [
    {
      question: 'How long is OPT taking right now according to users?',
      answer:
        'On December 18, 2026, completed initial OPT cases in the TrackMyOPT community feed had a median of 128 calendar days without premium processing (1,691 cases) and 75 days with it (3,424 cases).',
    },
    {
      question: 'How long is STEM OPT taking according to users?',
      answer:
        'A median of 183 days without premium processing (694 cases) and 113 days with it (837 cases), on the same snapshot date.',
    },
    {
      question: 'How long does premium processing take for OPT in practice?',
      answer:
        'For cases received from July to October 2026, completed premium cases took a median of 40 to 52 calendar days from receipt to approval. That counts from the receipt date, which can be earlier than the start of the premium clock.',
    },
    {
      question: 'Are these USCIS processing times?',
      answer:
        'No. They are anonymised, self-reported timelines from partner trackers and public threads. USCIS publishes its own processing times, which are the figures that matter for an inquiry.',
    },
    {
      question: 'Why are there no non-premium figures after May 2026?',
      answer:
        'Fewer than 15 completed non-premium cases were reported for each of those months, so the figures are left out. We do not show a median for a group that small.',
    },
  ],
  dataNote:
    'Snapshot date: December 18, 2026. Figures are computed by scripts/community-snapshot.ts from the anonymised community timeline table (11,739 rows read) and saved in data/community-snapshots/2026-12-18.json. Only completed cases with 7 to 400 calendar days from reported receipt to reported approval are counted. Receipt-month groups with fewer than 15 completed cases are suppressed. The feed is self-reported and partner-sourced and may contain reporting errors. No receipt numbers, names or private tracker data are used.',
  sources: [methodology, decisionWindow, processingTimes, source.opt],
  related: [
    { label: 'November 2026 snapshot', href: '/blog/opt-stem-opt-timelines-reported-november-2026' },
    { label: 'Premium processing real-case timelines', href: '/blog/opt-premium-processing-real-case-timelines-2026' },
    { label: 'OPT processing time', href: '/blog/opt-processing-time-2026' },
    { label: 'Track your USCIS case', href: '/blog/uscis-case-status-tracking-guide' },
  ],
});
