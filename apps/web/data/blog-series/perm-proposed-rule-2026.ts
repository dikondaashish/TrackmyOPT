import { defineArticle } from './shared';
import { DECEMBER_GUIDE_DATE, decemberSources as src } from './december-guides-shared';
import type { ResearchArticle } from './types';

// The Labor Department proposed a PERM overhaul on November 17, 2026. Every
// claim here comes from the proposed rule text (91 FR 73916). It is a
// proposal: current PERM rules apply until a final rule takes effect.

const SLUG = 'perm-proposed-rule-2026-recruitment-layoffs';

export const permProposalGuide: ResearchArticle = defineArticle({
  slug: SLUG,
  // No hub: this topic's hub is already at its 15-post limit.
  title: 'PERM Proposed Rule 2026: Longer Recruitment, Layoff Limits and What OPT Workers Should Do',
  seoTitle: 'PERM Proposed Rule 2026: Recruitment and Layoff Changes',
  description:
    'The proposed PERM rule: 90 days of recruitment, a two-year layoff check and an end to Schedule A. Comments close January 19, 2027.',
  category: 'Green Card',
  tags: [
    'PERM proposed rule 2026',
    'PERM labor certification changes',
    'PERM recruitment 90 days',
    'PERM layoffs',
    'Schedule A',
  ],
  readTime: '6 min read',
  publishedDate: DECEMBER_GUIDE_DATE,
  modifiedDate: DECEMBER_GUIDE_DATE,
  showContents: true,
  cta: 'green-card',
  image: `/blog/${SLUG}.png`,
  imageAlt:
    'TrackMyOPT cover: PERM proposed rule 2026, with 90 days of recruitment, a two-year layoff check and a January 19, 2027 comment deadline.',
  imageCaption: 'A proposal, not a rule in effect. Comments are open until January 19, 2027.',
  statusNote:
    'Checked December 18, 2026. This is a proposed rule published on November 17, 2026. Comments are due January 19, 2027. Current PERM rules apply until the Labor Department publishes a final rule, and the final text could differ.',
  directAnswer:
    'The Labor Department proposed major changes to PERM labor certification on November 17, 2026. Employers would have to recruit for at least 90 days, attest that they had no layoffs in the same or similar occupation in the past two years, and file complete applications or lose the filing date. Schedule A would end. It is a proposal with comments due January 19, 2027, so PERM cases follow the current rules today.',
  keyTakeaways: [
    'Proposed only. Comments close on January 19, 2027.',
    'Recruitment would run at least 90 calendar days and end 30 to 60 days before filing.',
    'Employers would attest to no layoffs in the same or similar occupation in the two years before filing.',
    'An incomplete application would be returned and would not keep its filing date.',
  ],
  sections: [
    {
      heading: 'What the Labor Department proposed',
      paragraphs: [
        'PERM is the labor certification most employers need before they can file an EB-2 or EB-3 green card petition. The proposal rewrites how employers test the U.S. labor market first.',
      ],
      table: {
        caption: 'Main proposals in the November 17, 2026 PERM rule.',
        columns: ['Area', 'What is proposed'],
        rows: [
          ['Recruitment length', 'At least 90 calendar days, or longer if the employer usually advertises similar jobs for longer'],
          ['Recruitment timing', 'Finished no more than 60 and no fewer than 30 calendar days before filing'],
          ['Recruitment methods', 'Employer website, job search websites, social media, job fairs and campus recruiting, replacing the print-based options'],
          ['Layoffs before filing', 'Employer attests it laid off no U.S. workers in the same or similar occupation in the area in the prior two years'],
          ['Layoffs after filing', 'Duty to consider laid-off U.S. workers runs until the I-140 is approved, with notice to the government within 5 business days of a layoff'],
          ['Schedule A', 'Ended, so those occupations would go through the same recruitment'],
          ['Incomplete applications', 'Returned unprocessed, and the filing date is not kept'],
        ],
      },
      sources: [src.permProposal],
    },
    {
      heading: 'Why the layoff rules matter for tech workers',
      figure: {
        src: `/blog/illustrations/${SLUG}.webp`,
        alt: 'Painted illustration of two colleagues at an office table looking at blank sheets of paper beside a closed laptop and a plant.',
        caption: 'Employers would have to account for recent layoffs before filing. Illustration generated with AI.',
        width: 1200,
        height: 675,
      },
      paragraphs: [
        'Today an employer that had layoffs must notify and consider its laid-off U.S. workers before filing. The proposal goes further. The employer would have to attest that it had no layoffs in the same or similar occupation, in the area of the job, in the two years before filing.',
        'The duty would also continue after filing. If a layoff happens before the I-140 is approved, the employer would have to tell the Labor Department within 5 business days, and USCIS too if an I-140 is pending.',
        'The proposal also covers staffing arrangements. A staffing company could not place the worker with another employer that is having layoffs if there are signs of an employment relationship between the worker and that employer.',
      ],
      links: [
        { label: 'Tech companies pausing PERM in 2026', href: '/blog/perm-suspension-tech-companies-october-2026' },
      ],
      sources: [src.permProposal],
    },
    {
      heading: 'Why the filing date matters',
      paragraphs: [
        'For most EB-2 and EB-3 cases, the day the Labor Department accepts the PERM application becomes your priority date. That date decides your place in the Visa Bulletin line.',
        'Under the proposal, an incomplete application would be returned without processing. The employer could file again, but the priority date would be the day the complete application is accepted. A filing mistake could cost months in a backlogged category.',
      ],
      links: [
        { label: 'December 2026 Visa Bulletin: official dates', href: '/blog/december-2026-visa-bulletin-predictions' },
      ],
      sources: [src.permProposal],
    },
    {
      heading: 'What applies today',
      paragraphs: [
        'The current PERM rules. A proposed rule does not change a case that is being prepared, filed or pending. The Labor Department has to review the comments and publish a final rule with its own effective date.',
        'A separate rule is already final. Higher prevailing wage levels take effect on February 9, 2027 for new prevailing wage requests. That affects PERM cases that have not requested a wage yet.',
      ],
      links: [
        { label: 'DOL final rule on prevailing wages', href: '/blog/dol-prevailing-wage-hikes-h1b-impact-2026' },
        { label: 'PERM labor certification: how it works', href: '/blog/perm-labor-certification-opt' },
      ],
      sources: [src.permProposal, src.wageFinalRule],
    },
    {
      heading: 'What OPT and STEM OPT workers should do',
      paragraphs: [
        'You cannot file PERM yourself. Your employer does. What you can do is ask early and keep your own work authorization on a separate calendar.',
      ],
      numbered: [
        'Ask your employer when it plans to start your PERM case and whether it has asked for a prevailing wage.',
        'Ask whether recent layoffs at the company affect that plan.',
        'Keep your OPT or STEM OPT end date, unemployment days and H-1B plans tracked separately. PERM does not extend any of them.',
        'If you want to comment, use docket ETA-2026-0133 on Regulations.gov by January 19, 2027.',
      ],
      links: [
        { label: 'OPT to green card without H-1B', href: '/blog/opt-to-green-card-without-h1b' },
        { label: 'How to track an I-140 case', href: '/blog/i-140-case-status-tracking' },
      ],
      sources: [src.permProposal],
    },
  ],
  checklist: [
    'Confirm with your employer where your PERM case stands.',
    'Note February 9, 2027 for the new prevailing wage levels.',
    'Note January 19, 2027 if you plan to comment.',
    'Track OPT, STEM OPT and H-1B dates separately from PERM.',
  ],
  mistakes: [
    'Treating the proposal as the current PERM rule.',
    'Assuming a pending PERM or I-140 extends OPT.',
    'Confusing this proposal with the prevailing wage rule, which is already final.',
  ],
  faq: [
    {
      question: 'Is the new PERM rule in effect?',
      answer:
        'No. It is a proposed rule published on November 17, 2026. Comments are due January 19, 2027. Current PERM rules apply until a final rule takes effect.',
    },
    {
      question: 'Would the proposal stop PERM at companies that had layoffs?',
      answer:
        'It would require the employer to attest that it had no layoffs of U.S. workers in the same or similar occupation, in the area of the job, in the two years before filing. Whether a specific layoff blocks a case would depend on the final text and the facts.',
    },
    {
      question: 'How long would PERM recruitment take under the proposal?',
      answer:
        'At least 90 calendar days of advertising, finished between 30 and 60 days before filing. That is longer than today’s minimum.',
    },
    {
      question: 'Does the proposal affect a PERM case that is already filed?',
      answer:
        'A proposed rule changes nothing by itself. How a final rule treats filed cases will be set out in that final rule.',
    },
    {
      question: 'What is Schedule A and what would change?',
      answer:
        'Schedule A lets certain occupations skip the labor market test. The proposal would end it, so those occupations would go through the same recruitment as other PERM cases.',
    },
  ],
  sources: [src.permProposal, src.wageFinalRule],
  related: [
    { label: 'PERM labor certification: how it works', href: '/blog/perm-labor-certification-opt' },
    { label: 'OPT to green card without H-1B', href: '/blog/opt-to-green-card-without-h1b' },
    { label: 'DOL final rule on prevailing wages', href: '/blog/dol-prevailing-wage-hikes-h1b-impact-2026' },
    { label: 'Where each 2026 rule change stands', href: '/blog/f1-opt-h1b-rule-changes-status-tracker' },
  ],
});
