import { defineArticle } from './shared';
import { DECEMBER_GUIDE_DATE, decemberSources as src } from './december-guides-shared';
import type { ResearchArticle } from './types';

// S.5967 was introduced in the Senate on December 15, 2026. The description
// of what it does comes from the bill text as introduced, and its status from
// Congress.gov. It is a bill, not a law.

const SLUG = 'keep-innovators-in-america-act-opt-bill-s5967';

export const keepInnovatorsActGuide: ResearchArticle = defineArticle({
  slug: SLUG,
  hub: 'policy-news',
  title: 'Keep Innovators in America Act (S. 5967): The Senate Bill to Write OPT Into Law',
  seoTitle: 'Keep Innovators in America Act: Senate OPT Bill S. 5967',
  description:
    'A Senate bill would write OPT into immigration law and let F-1 students keep status with a pending green card petition. What it says and where it stands.',
  category: 'Visa Policy Update',
  tags: [
    'Keep Innovators in America Act',
    'S. 5967',
    'OPT bill Senate',
    'OPT codify',
    'F-1 dual intent',
  ],
  readTime: '5 min read',
  publishedDate: DECEMBER_GUIDE_DATE,
  modifiedDate: DECEMBER_GUIDE_DATE,
  showContents: true,
  cta: 'dashboard',
  image: `/blog/${SLUG}.png`,
  imageAlt:
    'TrackMyOPT cover: Keep Innovators in America Act, Senate bill S. 5967, introduced December 15, 2026.',
  imageCaption: 'Introduced, not passed. Today’s OPT rules have not changed.',
  statusNote:
    'Checked December 18, 2026. Congress.gov lists S.5967 as introduced on December 15, 2026 and referred to the Senate Judiciary Committee. It has not been voted on. OPT and STEM OPT rules are unchanged.',
  directAnswer:
    'The Keep Innovators in America Act (S. 5967) is a Senate bill introduced on December 15, 2026 by Senator Andy Kim with Senator John Hickenlooper. It would add practical training and work authorization to the F-1 definition in immigration law, with terms set by DHS. It would also let an F-1 student keep student status while a green card petition is pending or approved. It is only a bill. Nothing about OPT changes today.',
  keyTakeaways: [
    'Introduced December 15, 2026 and referred to the Senate Judiciary Committee. No vote yet.',
    'It would put OPT in the statute. Today OPT exists only in DHS regulations.',
    'DHS would still set the terms, so the bill does not lock in 12 or 24 months.',
    'This Congress ends on January 3, 2027. A bill not passed by then must be introduced again.',
  ],
  sections: [
    {
      heading: 'What the bill says',
      paragraphs: [
        'The bill is short. It amends one sentence of the Immigration and Nationality Act: the definition of an F-1 student in section 101(a)(15)(F)(i).',
        'It adds that a course of study may include practical training and employment authorization, under terms and conditions set by the Secretary of Homeland Security, if the work is related to the field of study. It says this includes work after the degree requirements are complete.',
        'It also adds that a student may maintain student status while being the beneficiary of a pending or approved immigrant petition.',
      ],
      table: {
        caption: 'What S.5967 would and would not do, based on the bill text as introduced.',
        columns: ['Question', 'Answer'],
        rows: [
          ['Does it put OPT in the law?', 'Yes. Practical training and work authorization would be part of the F-1 definition'],
          ['Does it set 12 months or the 24-month STEM extension?', 'No. DHS would set the terms and conditions'],
          ['Does it cover work after graduation?', 'Yes. The text says "including after completion of degree requirements"'],
          ['Does it help with green card petitions?', 'Yes. A pending or approved immigrant petition would not end student status'],
          ['Does it mention the proposed OPT fees?', 'No'],
        ],
      },
      sources: [src.optBillText],
    },
    {
      heading: 'Why putting OPT in the statute matters',
      paragraphs: [
        'OPT is not in the immigration statute today. DHS created it by regulation, which means DHS can change it by regulation. A statute can only be changed by Congress.',
        'The bill would not freeze the program as it is. Because DHS would still set the terms, the length of OPT, the STEM extension and the reporting rules could still change by regulation. What the bill would settle is whether F-1 students may work after graduation at all.',
      ],
      links: [
        { label: 'Is OPT ending? What the threats mean', href: '/blog/is-opt-ending-dhs-rule-2026' },
      ],
      sources: [src.optBillText, src.optBillRelease],
    },
    {
      heading: 'The green card part',
      paragraphs: [
        'F-1 is a nonimmigrant status. Students are expected to show they do not intend to stay permanently, and a green card petition can raise questions at a visa interview or at the border.',
        'The bill says a student may maintain status while a petition filed under section 204(a)(1) is pending or approved. That section covers family and employment petitions, including Form I-140.',
        'The text is about maintaining status. It does not rewrite the rules consular officers apply when they issue an F-1 visa.',
      ],
      links: [
        { label: 'OPT to green card without H-1B', href: '/blog/opt-to-green-card-without-h1b' },
      ],
      sources: [src.optBillText],
    },
    {
      heading: 'Where the bill stands and what happens next',
      figure: {
        src: `/blog/illustrations/${SLUG}.webp`,
        alt: 'Painted illustration of an empty wood-panelled committee room with leather chairs and a single closed folder on a long table.',
        caption: 'The bill is with the Senate Judiciary Committee. Illustration generated with AI.',
        width: 1200,
        height: 675,
      },
      paragraphs: [
        'Congress.gov shows one action: introduced on December 15, 2026, read twice and referred to the Senate Judiciary Committee. It has one cosponsor. The sponsors’ press release says a House version was introduced earlier in 2026 by Representatives Sam Liccardo, Jay Obernolte and Raja Krishnamoorthi.',
        'To become law, a bill must pass the Senate and the House and be signed by the President. The 119th Congress ends on January 3, 2027. Bills that have not passed by then expire, and sponsors have to introduce them again in the new Congress.',
        'So treat this as a statement of support for OPT, not a change you can plan around.',
      ],
      sources: [src.optBillCongress, src.optBillRelease],
    },
    {
      heading: 'What it does not do',
      paragraphs: [
        'It does not stop the proposed OPT fees. DHS proposed fees of $70,000 and $30,000 on schools in October 2026. That proposal is separate, its comment period has closed and no final rule exists.',
        'It does not change your filing window, your unemployment days or your reporting duties. Keep following the rules in force.',
      ],
      links: [
        { label: 'OPT fee proposal: where it stands', href: '/blog/opt-fee-proposal-70000-30000-october-2026' },
        { label: 'Where each 2026 rule change stands', href: '/blog/f1-opt-h1b-rule-changes-status-tracker' },
      ],
      sources: [src.optFeeProposal],
    },
  ],
  checklist: [
    'Keep following today’s OPT and STEM OPT rules.',
    'Check Congress.gov for action on S.5967 before you rely on it.',
    'Watch for the bill to be introduced again after January 3, 2027.',
    'Track the separate OPT fee proposal in the Federal Register.',
  ],
  mistakes: [
    'Reading an introduced bill as a new law.',
    'Assuming the bill guarantees 12 months of OPT or the STEM extension.',
    'Assuming it blocks the proposed OPT fees.',
  ],
  faq: [
    {
      question: 'Did Congress pass a law protecting OPT?',
      answer:
        'No. S.5967 was introduced in the Senate on December 15, 2026 and referred to the Judiciary Committee. It has not been voted on.',
    },
    {
      question: 'What would the Keep Innovators in America Act change?',
      answer:
        'It would add practical training and work authorization to the F-1 definition in immigration law, with terms set by DHS, and let a student keep status with a pending or approved immigrant petition.',
    },
    {
      question: 'Does the bill keep the 24-month STEM OPT extension?',
      answer:
        'The bill text does not set any length. DHS would keep setting the terms and conditions by regulation.',
    },
    {
      question: 'What happens to the bill when Congress ends?',
      answer:
        'The 119th Congress ends on January 3, 2027. A bill that has not passed by then expires and has to be introduced again.',
    },
    {
      question: 'Does the bill stop the $70,000 OPT fee proposal?',
      answer:
        'No. The bill text does not mention fees. The fee proposal is a separate DHS rulemaking that is still only proposed.',
    },
  ],
  sources: [src.optBillCongress, src.optBillText, src.optBillRelease, src.optFeeProposal],
  related: [
    { label: 'Is OPT ending? What the threats mean', href: '/blog/is-opt-ending-dhs-rule-2026' },
    { label: 'OPT fee proposal: where it stands', href: '/blog/opt-fee-proposal-70000-30000-october-2026' },
    { label: 'Earlier OPT bills in Congress', href: '/blog/opt-stem-opt-legislation-congress-2026' },
    { label: 'Where each 2026 rule change stands', href: '/blog/f1-opt-h1b-rule-changes-status-tracker' },
  ],
});
