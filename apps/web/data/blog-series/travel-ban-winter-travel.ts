import { defineArticle, source } from './shared';
import { DECEMBER_GUIDE_DATE, decemberSources as src } from './december-guides-shared';
import type { ResearchArticle } from './types';

// The country lists come from the text of Proclamation 10998 (90 FR 59717),
// sections 2 to 5. The travel checklist comes from the DHS Study in the States
// post of December 7, 2026. A Federal Register search on December 18, 2026
// found no later proclamation amending the lists.

const SLUG = 'travel-ban-proclamation-10998-f1-opt-winter-travel';

export const travelBanWinterTravelGuide: ResearchArticle = defineArticle({
  slug: SLUG,
  // No hub: this topic's hub is already at its 15-post limit.
  title: 'Travel Ban and Winter Break Travel: What F-1 and OPT Students Should Check Before Leaving',
  seoTitle: 'Travel Ban 2026 and Winter Travel for F-1 and OPT Students',
  description:
    'Which countries’ F-1 visas are suspended under Proclamation 10998, who is exempt, and the DHS winter travel checklist for F-1 and OPT students.',
  category: 'F-1 Travel',
  tags: [
    'travel ban F-1 students',
    'Proclamation 10998',
    'winter break travel F-1',
    'OPT travel',
    'F-1 visa suspended countries',
  ],
  readTime: '7 min read',
  publishedDate: DECEMBER_GUIDE_DATE,
  modifiedDate: DECEMBER_GUIDE_DATE,
  showContents: true,
  cta: 'documents',
  image: `/blog/${SLUG}.png`,
  imageAlt:
    'TrackMyOPT cover: travel ban and winter break travel for F-1 and OPT students, with 19 countries fully suspended and 18 with F-1 visas suspended.',
  imageCaption: 'Check your visa expiration date before you book.',
  statusNote:
    'Checked December 18, 2026. Proclamation 10998 has been in effect since January 1, 2026. We found no later proclamation in the Federal Register that changes its country lists. DHS published its winter travel guidance for F and M students on December 7, 2026.',
  directAnswer:
    'If you are a national of a country listed in Proclamation 10998 and your F-1 visa has expired, leaving the United States is a serious risk. You would need a new visa to return, and the proclamation suspends F, M and J visas for those countries. The proclamation does not revoke a visa issued before it took effect. For everyone else, DHS advises a recent travel signature on your I-20, a valid visa and passport, and extra caution if an OPT application is pending.',
  keyTakeaways: [
    'Entry is fully suspended for nationals of 19 countries, and F, M and J visas are suspended for 18 more.',
    'The proclamation applies to people who were outside the United States without a valid visa on its effective date. It does not revoke visas issued earlier.',
    'An expired visa is the main risk. You cannot renew an F-1 visa inside the United States.',
    'DHS suggests staying in the United States if your OPT or STEM OPT application is pending.',
  ],
  sections: [
    {
      heading: 'Which countries are covered',
      paragraphs: [
        'Proclamation 10998 was signed on December 16, 2025 and took effect on January 1, 2026. It continues an earlier proclamation from June 2025 and adds more countries.',
        'There are two groups. For the first, entry is fully suspended. For the second, entry is suspended for immigrants and for visitors and students on B, F, M and J visas.',
      ],
      table: {
        caption: 'Countries in Proclamation 10998, sections 2 to 5.',
        columns: ['Group', 'Countries'],
        rows: [
          [
            'Full suspension',
            'Afghanistan, Burkina Faso, Burma, Chad, Republic of the Congo, Equatorial Guinea, Eritrea, Haiti, Iran, Laos, Libya, Mali, Niger, Sierra Leone, Somalia, South Sudan, Sudan, Syria, Yemen',
          ],
          [
            'F, M and J visas suspended',
            'Angola, Antigua and Barbuda, Benin, Burundi, Cote d’Ivoire, Cuba, Dominica, Gabon, The Gambia, Malawi, Mauritania, Nigeria, Senegal, Togo, Tonga, Venezuela, Zambia, Zimbabwe',
          ],
          ['Travel documents', 'People traveling on documents issued by the Palestinian Authority: full suspension'],
          ['Turkmenistan', 'The suspension of B, F, M and J visas was lifted. Immigrant entry remains suspended'],
        ],
      },
      note: 'For the second group, the proclamation also tells consular officers to reduce the validity of other nonimmigrant visas where the law allows.',
      sources: [src.proclamation10998],
    },
    {
      heading: 'Who it applies to, and who is exempt',
      paragraphs: [
        'The proclamation applies only to nationals of the listed countries who were outside the United States on its effective date and did not have a valid visa on that date.',
        'It also says that no visa issued before the effective date will be revoked under the proclamation. So a student with a valid, unexpired F-1 visa is treated differently from a student who needs a new one.',
      ],
      bullets: [
        'Lawful permanent residents are exempt.',
        'Dual nationals are exempt when they travel on a passport from a country that is not listed.',
        'Certain diplomatic and international organization visas are exempt.',
        'The Secretary of State and other officials can grant case-by-case exceptions in the national interest.',
      ],
      sources: [src.proclamation10998],
    },
    {
      heading: 'What this means if you are on F-1 or OPT',
      figure: {
        src: `/blog/illustrations/${SLUG}.webp`,
        alt: 'Painted illustration of a traveller in a winter coat, seen from behind, pulling a suitcase through a quiet airport hall with a snowy runway outside.',
        caption: 'Check your visa expiration date before you leave. Illustration generated with AI.',
        width: 1200,
        height: 675,
      },
      paragraphs: [
        'Being in the United States in valid F-1 status is not affected. Your status, your OPT and your STEM OPT continue under the usual rules.',
        'The risk comes at the border. Your visa is only an entry document, and it can expire while your status stays valid. If you leave with an expired visa, you need a new one to return. For a national of a listed country, that new visa may not be issued.',
        'If your visa is still valid, the proclamation does not revoke it. Admission is still decided by the CBP officer at the port of entry, so talk to your DSO and consider an immigration attorney before you travel.',
      ],
      links: [
        { label: 'Renewing an F-1 visa while on OPT', href: '/blog/renewing-f1-visa-on-opt' },
        { label: 'Travel on OPT: documents and questions', href: '/blog/can-you-travel-on-opt-complete-guide' },
      ],
      sources: [src.proclamation10998],
    },
    {
      heading: 'The DHS winter travel checklist',
      paragraphs: [
        'On December 7, 2026, the DHS Study in the States site published travel guidance for F and M students. It applies to every student, whatever your country.',
      ],
      numbered: [
        'Talk to your DSO before you leave, and confirm your SEVIS record is Active.',
        'Make sure your DSO signed your Form I-20 within the last year.',
        'Check your visa expiration date. If it has expired, you must get a new visa abroad before you return.',
        'Carry your passport, visa and signed I-20 by hand, not in checked luggage.',
        'Consider bringing proof of enrollment for next term and proof of funds.',
        'Leave enough time to return before classes resume, and allow for weather delays.',
      ],
      note: 'If you arrive without a required document, a CBP officer may issue Form I-515A. It admits you for 30 days while you send the missing documents to SEVP. Contact your DSO at once if that happens.',
      links: [
        { label: 'I-20 travel signature rules on OPT', href: '/blog/opt-travel-signature-i20' },
      ],
      sources: [src.winterTravel, source.sevpTravel],
    },
    {
      heading: 'If your OPT or STEM OPT application is pending',
      paragraphs: [
        'The DHS guidance says that if you have a pending practical training application, you should consider remaining in the United States. USCIS may send a request for evidence to your U.S. address while you are away.',
        'A missed request for evidence can lead to a denial. If you must travel, arrange for someone to check your mail and watch your USCIS online account.',
      ],
      links: [
        { label: 'Travel while OPT is pending', href: '/blog/travel-while-opt-pending' },
        { label: 'OPT request for evidence: how to respond', href: '/blog/opt-rfe-request-for-evidence-i765' },
      ],
      sources: [src.winterTravel],
    },
  ],
  checklist: [
    'Check whether your country is on either list.',
    'Check the expiration date on your F-1 visa.',
    'Get a travel signature on your I-20 if the last one is over a year old. On OPT, schools usually ask for one within six months.',
    'Carry your passport, visa, I-20 and EAD in your hand luggage.',
    'Ask your DSO before leaving if an OPT or STEM OPT application is pending.',
  ],
  mistakes: [
    'Assuming valid F-1 status means you can re-enter with an expired visa.',
    'Assuming the proclamation cancels a visa that is still valid.',
    'Leaving the country while an OPT application is pending without a plan for USCIS mail.',
  ],
  faq: [
    {
      question: 'Does the travel ban affect F-1 students already in the United States?',
      answer:
        'It does not end your status or your OPT. It matters when you need a new visa. Nationals of the listed countries may not be able to get a new F-1 visa, so leaving with an expired visa is a serious risk.',
    },
    {
      question: 'Will my valid F-1 visa be revoked under Proclamation 10998?',
      answer:
        'The proclamation says no visa issued before its effective date will be revoked under it. Admission at the border is still decided by CBP.',
    },
    {
      question: 'Which countries have F-1 visas suspended?',
      answer:
        'Entry is fully suspended for 19 countries, including Iran, Afghanistan, Burma, Haiti and Syria. F, M and J visas are suspended for 18 more, including Nigeria, Venezuela, Cuba and Senegal. The full lists are in the table above.',
    },
    {
      question: 'Can I travel while my OPT application is pending?',
      answer:
        'You can, but DHS suggests you consider staying. USCIS may send a request for evidence to your U.S. address, and missing it can lead to a denial.',
    },
    {
      question: 'How recent must my I-20 travel signature be?',
      answer:
        'DHS says your DSO should have signed your I-20 within the last year. Students on OPT are usually asked for a signature within the last six months, so check with your school.',
    },
  ],
  sources: [src.proclamation10998, src.winterTravel, source.sevpTravel],
  related: [
    { label: 'Travel on OPT: documents and questions', href: '/blog/can-you-travel-on-opt-complete-guide' },
    { label: 'Travel while OPT is pending', href: '/blog/travel-while-opt-pending' },
    { label: 'I-20 travel signature rules on OPT', href: '/blog/opt-travel-signature-i20' },
    { label: 'Renewing an F-1 visa while on OPT', href: '/blog/renewing-f1-visa-on-opt' },
  ],
});
