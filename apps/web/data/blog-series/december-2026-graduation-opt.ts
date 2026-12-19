import { defineArticle, source } from './shared';
import { DECEMBER_GUIDE_DATE, decemberSources as src } from './december-guides-shared';
import type { ResearchArticle } from './types';

// Dates in the table are calendar arithmetic on the standing rules: file no
// earlier than 90 days before and no later than 60 days after the program end
// date, and within 30 days of the DSO recommendation. The filing-location
// change, the accepted form edition and the vacated 2026 rule come from the
// USCIS Form I-765 page as read on December 18, 2026.

const SLUG = 'december-2026-graduation-opt-timeline';

export const decemberGraduationOptGuide: ResearchArticle = defineArticle({
  slug: SLUG,
  // No hub: this topic's hub is already at its 15-post limit.
  title: 'December 2026 Graduation OPT Timeline: Filing Window, Start Date and Deadlines',
  seoTitle: 'December 2026 Graduation OPT Timeline and Filing Deadlines',
  description:
    'Graduating in December 2026? See your last day to file Form I-765, the latest OPT start date, the new mailing address rule and the form edition to use.',
  category: 'OPT Basics',
  tags: [
    'December graduation OPT',
    'OPT timeline December 2026',
    'OPT filing deadline',
    'OPT start date',
    'Form I-765 OPT',
  ],
  readTime: '6 min read',
  publishedDate: DECEMBER_GUIDE_DATE,
  modifiedDate: DECEMBER_GUIDE_DATE,
  showContents: true,
  cta: 'opt-apply',
  image: `/blog/${SLUG}.png`,
  imageAlt:
    'TrackMyOPT cover: December 2026 graduation OPT timeline, with 60 days after the program end date to file and 30 days from the DSO recommendation.',
  imageCaption: 'Two filing limits apply. The earlier one is your deadline.',
  statusNote:
    'Checked December 18, 2026. The 60-day filing window still applies because a court vacated the 2026 rule that would have cut it to 30 days. USCIS changed the Form I-765 mailing addresses on December 1, 2026 and accepts mail sent to an old address if postmarked by January 4, 2027.',
  directAnswer:
    'If your program ends in December 2026, USCIS must receive your OPT Form I-765 within 60 days after your program end date and within 30 days after your DSO enters the OPT recommendation in SEVIS. For a December 15 program end date, the last filing day is February 13, 2027. Your requested start date must also fall within those 60 days. Use the program end date on your I-20, not the ceremony date, and do not work until the EAD start date.',
  keyTakeaways: [
    'File within 60 days after your program end date and within 30 days of the DSO recommendation. Both limits apply.',
    'The latest OPT start date you can request is 60 days after the program end date.',
    'USCIS accepts the 08/21/25 edition of Form I-765. It is not accepting the 09/15/26 edition.',
    'If you file by mail, use the new address. Old addresses work only if postmarked by January 4, 2027.',
  ],
  sections: [
    {
      heading: 'Your filing deadline by program end date',
      paragraphs: [
        'Find the program end date on your Form I-20. The filing window opens 90 days before that date and closes 60 days after it. USCIS must receive the application inside the window.',
      ],
      table: {
        caption: 'Post-completion OPT windows for December 2026 program end dates.',
        columns: ['Program end date', 'Window opened', 'Last day USCIS can receive it', 'Latest start date you can request'],
        rows: [
          ['December 11, 2026', 'September 12, 2026', 'February 9, 2027', 'February 9, 2027'],
          ['December 12, 2026', 'September 13, 2026', 'February 10, 2027', 'February 10, 2027'],
          ['December 15, 2026', 'September 16, 2026', 'February 13, 2027', 'February 13, 2027'],
          ['December 18, 2026', 'September 19, 2026', 'February 16, 2027', 'February 16, 2027'],
          ['December 19, 2026', 'September 20, 2026', 'February 17, 2027', 'February 17, 2027'],
          ['December 22, 2026', 'September 23, 2026', 'February 20, 2027', 'February 20, 2027'],
        ],
      },
      note: 'Your date not listed? Add 60 days to your program end date. Do not plan to file on the last day. A rejected filing may not leave time to fix and refile.',
      sources: [src.optPage, source.i765],
    },
    {
      heading: 'The 30-day rule usually comes first',
      paragraphs: [
        'There is a second limit. USCIS must receive the I-765 within 30 days after your DSO enters the OPT recommendation in SEVIS. The date is on the new I-20 your school gives you.',
        'For most students this is the real deadline. If your DSO recommended OPT on December 10, you must file by January 9, 2027, even though the 60-day window is still open.',
        'If the 30 days pass, do not file with the old I-20. Ask your DSO for a new recommendation, as long as you are still inside the 60-day window.',
      ],
      links: [
        { label: 'The I-20 30-day rule for Form I-765', href: '/blog/opt-i20-30-day-rule-i765-deadline' },
      ],
      sources: [src.optPage, source.i765],
    },
    {
      heading: 'Choosing your start date',
      figure: {
        src: `/blog/illustrations/${SLUG}.webp`,
        alt: 'Painted illustration of a graduate in a winter coat, seen from behind, walking down snowy steps of a brick campus building at dusk with a rolled diploma.',
        caption: 'Your start date can be up to 60 days after your program ends. Illustration generated with AI.',
        width: 1200,
        height: 675,
      },
      paragraphs: [
        'You pick a requested start date with your DSO. It can be any date from the day after your program ends up to 60 days later.',
        'An earlier date starts your 12 months, and your 90 days of allowed unemployment, sooner. A later date gives you more time to find a job, but only if USCIS approves in time. If the approval comes after your requested date, USCIS sets the start to the approval date, and OPT must still end within 14 months of your program end date.',
      ],
      links: [
        { label: 'Choosing an OPT start date', href: '/blog/choosing-opt-start-date' },
        { label: 'The OPT 14-month rule', href: '/blog/opt-14-month-rule-delays-shorten-authorization-2026' },
        { label: 'When the unemployment clock starts', href: '/blog/when-does-opt-unemployment-clock-start' },
      ],
      sources: [src.optPage],
    },
    {
      heading: 'What changed this fall',
      paragraphs: [
        'Three things on the USCIS Form I-765 page matter for December graduates.',
      ],
      bullets: [
        'Mailing address: USCIS changed the filing location for Form I-765 on December 1, 2026. Check the Direct Filing Addresses page before you mail anything. USCIS accepts forms sent to an old address if they are postmarked on or before January 4, 2027.',
        'Form edition: USCIS continues to accept the 08/21/25 edition of Form I-765 and is not accepting the 09/15/26 edition until further notice. The edition date is at the bottom of each page.',
        'The 30-day window headline: a 2026 DHS rule would have cut the 60-day filing window to 30 days. A federal court vacated that rule on November 16, 2026, so the 60 days still apply.',
      ],
      links: [
        { label: 'Duration of Status rule vacated', href: '/blog/september-2026-f1-fixed-admission-rule-opt' },
      ],
      sources: [src.i765Page, src.i765Addresses, src.dsVacatur],
    },
    {
      heading: 'While you wait',
      paragraphs: [
        'You cannot work until USCIS approves the application and the start date on your EAD arrives. A receipt notice is not work authorization.',
        'Premium processing is available for OPT. USCIS commits to act within 30 business days, for an extra fee. As an example, 30 business days counted from January 4, 2027 end around February 17, 2027, after two federal holidays.',
        'Think carefully before winter travel. DHS suggests staying in the United States while a practical training application is pending, because USCIS may mail a request for evidence to your U.S. address.',
      ],
      numbered: [
        'Save the receipt number and check your case status.',
        'Keep your address current with your school and USCIS.',
        'Answer any request for evidence before its deadline.',
        'Report your employer in the SEVP Portal within 10 days of starting.',
      ],
      links: [
        { label: 'OPT processing time', href: '/blog/opt-processing-time-2026' },
        { label: 'Is the premium fee worth it for OPT?', href: '/blog/opt-premium-processing-fee-increase-1780' },
        { label: 'Travel ban and winter travel', href: '/blog/travel-ban-proclamation-10998-f1-opt-winter-travel' },
      ],
      sources: [src.optPage, src.premiumPage, src.winterTravel],
    },
  ],
  checklist: [
    'Confirm the program end date on your I-20.',
    'Ask your DSO for the OPT recommendation and note the date.',
    'File within 30 days of that date and within 60 days after your program ends.',
    'Use the 08/21/25 edition of Form I-765 and the current filing address.',
    'Check the fee on Form G-1055 on the day you file.',
    'Do not work before the start date on your EAD.',
  ],
  mistakes: [
    'Counting from the graduation ceremony, not the I-20 program end date.',
    'Missing the 30-day limit while watching the 60-day limit.',
    'Mailing to an old filing address after January 4, 2027.',
    'Starting work with only a receipt notice.',
  ],
  faq: [
    {
      question: 'What is the OPT deadline for December 2026 graduates?',
      answer:
        'USCIS must receive Form I-765 within 60 days after your program end date and within 30 days of your DSO’s recommendation. For a December 15, 2026 end date, the 60-day limit is February 13, 2027.',
    },
    {
      question: 'Can I still apply for OPT after I graduate in December?',
      answer:
        'Yes, if you are within 60 days after your program end date and file within 30 days of the DSO recommendation. After 60 days you can no longer apply for post-completion OPT for that degree.',
    },
    {
      question: 'What is the latest OPT start date for a December graduate?',
      answer:
        'Sixty days after your program end date. For a December 15, 2026 end date, that is February 13, 2027.',
    },
    {
      question: 'Did the OPT filing window change to 30 days in 2026?',
      answer:
        'No. A DHS rule would have shortened it, but a federal court vacated that rule on November 16, 2026. The window is still 60 days after the program end date.',
    },
    {
      question: 'Which Form I-765 edition should I use?',
      answer:
        'USCIS says it continues to accept the 08/21/25 edition and is not accepting the 09/15/26 edition until further notice. Check the form page on the day you file.',
    },
    {
      question: 'Can I travel during winter break after filing for OPT?',
      answer:
        'You can, but DHS suggests you consider staying while the application is pending. USCIS may send a request for evidence to your U.S. address while you are away.',
    },
  ],
  sources: [src.optPage, src.i765Page, src.i765Addresses, source.i765, src.dsVacatur, src.winterTravel, src.feeSchedule],
  related: [
    { label: 'When to apply for OPT', href: '/blog/spring-graduates-opt-application-timing-2026' },
    { label: 'OPT application checklist', href: '/blog/opt-application-checklist-2026' },
    { label: 'Choosing an OPT start date', href: '/blog/choosing-opt-start-date' },
    { label: 'OPT processing time', href: '/blog/opt-processing-time-2026' },
  ],
});
