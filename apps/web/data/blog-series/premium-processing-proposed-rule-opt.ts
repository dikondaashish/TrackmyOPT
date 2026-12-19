import { defineArticle } from './shared';
import { DECEMBER_GUIDE_DATE, decemberSources as src } from './december-guides-shared';
import type { ResearchArticle } from './types';

// DHS proposed changes to the premium processing clock on December 15, 2026.
// Every claim here comes from the proposed rule text (91 FR 82691). It is a
// proposal: nothing changes for a filing made today.

const SLUG = 'premium-processing-proposed-rule-opt-stem-opt';

export const premiumProposalOptGuide: ResearchArticle = defineArticle({
  slug: SLUG,
  // No hub: this topic's hub is already at its 15-post limit.
  title: 'Premium Processing Proposed Rule: What Would Change for OPT and STEM OPT',
  seoTitle: 'Premium Processing Proposed Rule: OPT and STEM OPT',
  description:
    'DHS proposed stopping the premium processing clock for biometrics and interviews. What would change for OPT and STEM OPT, and what applies today.',
  category: 'USCIS Timing',
  tags: [
    'premium processing proposed rule',
    'OPT premium processing',
    'STEM OPT premium processing',
    'premium processing biometrics',
    'Form I-907',
  ],
  readTime: '6 min read',
  publishedDate: DECEMBER_GUIDE_DATE,
  modifiedDate: DECEMBER_GUIDE_DATE,
  showContents: true,
  cta: 'case-status',
  image: `/blog/${SLUG}.png`,
  imageAlt:
    'TrackMyOPT cover: premium processing proposed rule for OPT and STEM OPT, with 30 business days and a February 16, 2027 comment deadline.',
  imageCaption: 'A proposal, not a rule in effect. Comments are open until February 16, 2027.',
  statusNote:
    'Checked December 18, 2026. This is a proposed rule published on December 15, 2026. Comments are due February 16, 2027. Nothing in it applies to a request filed today, and a final rule could differ.',
  directAnswer:
    'DHS proposed changes to premium processing on December 15, 2026. For OPT and STEM OPT, the timeframe would stay at 30 business days. The main change is that the clock would stop when USCIS orders a biometrics appointment or an interview, and a new 30 business days would start after you attend. USCIS could also keep the fee in more situations. The rule is only proposed, so today’s rules still apply.',
  keyTakeaways: [
    'Proposed only. Comments close on February 16, 2027.',
    'OPT and STEM OPT would keep the 30-business-day timeframe.',
    'A biometrics or interview notice would stop the clock and start a new 30 business days after you attend.',
    'The clock would count from the day an officer records a decision, not the day the notice is issued.',
  ],
  sections: [
    {
      heading: 'What DHS proposed',
      paragraphs: [
        'The proposed rule is called "Amending the Premium Processing Timeframe". It covers every form that has premium processing, including Form I-765 for OPT and STEM OPT.',
        'DHS says about 22% of F-1 students who file Form I-765 for OPT or STEM OPT request premium processing. It estimates 68,041 premium requests a year out of 312,542 filings.',
      ],
      table: {
        caption: 'The proposal compared with the rules in force on December 18, 2026.',
        columns: ['Topic', 'Today', 'Proposed'],
        rows: [
          ['OPT and STEM OPT timeframe', '30 business days', '30 business days (no change)'],
          ['When the OPT clock starts', 'When USCIS has the form, the fee and all prerequisites', 'The same, now for every premium category'],
          ['What stops the clock', 'Approval, denial, request for evidence or notice of intent to deny', 'Also a biometrics appointment notice or an interview notice'],
          ['After biometrics or an interview', 'No new timeframe', 'A new 30 business days starts'],
          ['Which date counts', 'The day USCIS issues the notice', 'The day an officer records the decision or order'],
          ['EB-1A and EB-1B petitions', '15 business days', '30 business days'],
        ],
      },
      sources: [src.premiumProposal],
    },
    {
      heading: 'The biometrics change matters most for OPT',
      figure: {
        src: `/blog/illustrations/${SLUG}.webp`,
        alt: 'Painted illustration of a brass hourglass, a blank desk card and a tied stack of plain envelopes on a wooden desk by a window.',
        caption: 'A biometrics notice would stop the clock and start a new one. Illustration generated with AI.',
        width: 1200,
        height: 675,
      },
      paragraphs: [
        'Today, four actions stop the premium clock: an approval, a denial, a request for evidence (RFE) and a notice of intent to deny. After an RFE, a new timeframe starts when USCIS receives your response.',
        'The proposal adds two more: a notice scheduling a biometrics appointment and a notice to appear for an interview. The clock would stop when USCIS orders the notice. A new 30 business days would start once you give your biometrics or finish the interview.',
        'DHS says it cannot predict how much time this would add. It depends on how many cases need biometrics, how fast appointments are scheduled and how often people reschedule.',
      ],
      links: [
        { label: 'OPT biometrics appointment: what to expect', href: '/blog/opt-biometrics-appointment-2026' },
        { label: 'Fingerprints were taken: what the status means', href: '/blog/fingerprints-were-taken-uscis-status-i765' },
      ],
      sources: [src.premiumProposal],
    },
    {
      heading: 'The clock would follow the officer’s decision date',
      paragraphs: [
        'Today the timeframe is met when USCIS issues a notice. A notice is issued when it is generated and mailed or posted to your online account.',
        'Under the proposal, the timeframe would be met on the day an officer makes the decision, or orders the notice, and records it in the USCIS case system. You could see the notice a little later than the day the clock stopped.',
      ],
      links: [
        { label: 'Premium processing: business days or calendar days?', href: '/blog/premium-processing-business-days-or-calendar-days' },
      ],
      sources: [src.premiumProposal],
    },
    {
      heading: 'When USCIS could keep the fee',
      paragraphs: [
        'If USCIS misses the timeframe, it generally refunds the premium fee. Today the exception is a case where USCIS opens an investigation for fraud or misrepresentation.',
        'The proposal widens that exception. USCIS could keep the fee in these cases:',
      ],
      bullets: [
        'It opens an administrative or criminal investigation or audit into the applicant, petitioner or beneficiary. The reasons include fraud, criminal activity, public safety, national security or the integrity of the adjudication.',
        'The request is related to a federal investigation or prosecution, or another federal agency asks USCIS to pause the case.',
        'The request is related to a civil action by the United States against the applicant, petitioner or beneficiary.',
      ],
      sources: [src.premiumProposal],
    },
    {
      heading: 'What to do now',
      paragraphs: [
        'Nothing changes for a request you file today. The 30-business-day timeframe and the current stop rules apply until a final rule takes effect, and a final rule has to be published first.',
        'If you want to comment, use docket USCIS-2026-0562 on Regulations.gov by February 16, 2027. Comments can become public, so leave out receipt numbers and personal details.',
      ],
      numbered: [
        'Decide on premium processing using today’s rules.',
        'If USCIS schedules biometrics, attend the first appointment you can.',
        'Save every notice with its date.',
        'Check this page or the Federal Register for a final rule before you rely on the proposal.',
      ],
      links: [
        { label: 'Is the $1,780 premium fee worth it for OPT?', href: '/blog/opt-premium-processing-fee-increase-1780' },
        { label: 'OPT premium processing timeline', href: '/blog/opt-premium-processing-timeline-2026' },
      ],
      sources: [src.premiumProposal, src.premiumPage],
    },
  ],
  checklist: [
    'Treat the proposal as a possible future rule, not a current one.',
    'Keep using the 30-business-day timeframe for planning.',
    'Attend biometrics promptly if USCIS schedules it.',
    'Note February 16, 2027 if you plan to comment.',
  ],
  mistakes: [
    'Assuming the new clock rules already apply.',
    'Reading the EB-1 change from 15 to 30 business days as a change for OPT.',
    'Counting the premium timeframe in calendar days.',
  ],
  faq: [
    {
      question: 'Is the premium processing proposed rule in effect?',
      answer:
        'No. It was published as a proposal on December 15, 2026. Comments are due February 16, 2027. DHS must publish a final rule before anything changes.',
    },
    {
      question: 'Would OPT premium processing take longer than 30 business days?',
      answer:
        'The timeframe would stay at 30 business days. If USCIS orders biometrics or an interview, the clock would stop and a new 30 business days would start after you attend, so the total wait could be longer.',
    },
    {
      question: 'Does the proposal change the premium processing fee?',
      answer:
        'No. It does not change the fee. It changes when the clock starts and stops, and when USCIS may keep the fee after missing the timeframe.',
    },
    {
      question: 'Which premium categories would move from 15 to 30 business days?',
      answer:
        'Form I-140 petitions for extraordinary ability (EB-1A) and outstanding professors and researchers (EB-1B). OPT and STEM OPT are already at 30 business days.',
    },
    {
      question: 'How do I comment on the proposed rule?',
      answer:
        'Submit a comment on Regulations.gov under docket USCIS-2026-0562 by February 16, 2027.',
    },
  ],
  sources: [src.premiumProposal, src.premiumPage],
  related: [
    { label: 'OPT premium processing timeline', href: '/blog/opt-premium-processing-timeline-2026' },
    { label: 'Premium processing: business days or calendar days?', href: '/blog/premium-processing-business-days-or-calendar-days' },
    { label: 'OPT processing time', href: '/blog/opt-processing-time-2026' },
    { label: 'Where each 2026 rule change stands', href: '/blog/f1-opt-h1b-rule-changes-status-tracker' },
  ],
});
