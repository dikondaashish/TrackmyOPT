import type { ArticleSource } from './types';

// Sources shared by the guides published on December 18, 2026. Every source
// here was read on that date: the Federal Register documents through its API,
// the court orders as filed, and the USCIS, DHS and Congress.gov pages live.

export const DECEMBER_GUIDE_DATE = '2026-12-18';

const federalRegister = 'Federal Register';
const uscis = 'USCIS';

export const decemberSources = {
  premiumProposal: {
    label: 'Amending the Premium Processing Timeframe, proposed rule, 91 FR 82691 (December 15, 2026)',
    publisher: federalRegister,
    url: 'https://www.federalregister.gov/documents/2026/12/15/2026-25482/amending-the-premium-processing-timeframe',
  },
  premiumPage: {
    label: 'How Do I Request Premium Processing?',
    publisher: uscis,
    url: 'https://www.uscis.gov/forms/all-forms/how-do-i-request-premium-processing',
  },
  permProposal: {
    label:
      'Modernizing the Labor Market Test and Improving Protections for U.S. Workers in the PERM Immigrant Visa Program, proposed rule, 91 FR 73916 (November 17, 2026)',
    publisher: federalRegister,
    url: 'https://www.federalregister.gov/documents/2026/11/17/2026-23370/modernizing-the-labor-market-test-and-improving-protections-for-us-workers-in-the-perm-immigrant',
  },
  wageFinalRule: {
    label: 'Final rule on prevailing wage levels, 91 FR 82032 (December 11, 2026)',
    publisher: federalRegister,
    url: 'https://www.federalregister.gov/documents/2026/12/11/2026-25225/improving-wage-protections-for-the-temporary-and-permanent-employment-of-certain-foreign-nationals',
  },
  optBillCongress: {
    label: 'S.5967, Keep Innovators in America Act: status and actions',
    publisher: 'Congress.gov',
    url: 'https://www.congress.gov/bill/119th-congress/senate-bill/5967',
  },
  optBillText: {
    label: 'Keep Innovators in America Act: bill text as introduced',
    publisher: 'Office of Senator John Hickenlooper',
    url: 'https://www.hickenlooper.senate.gov/wp-content/uploads/2026/12/Keep-Innovators-in-America-Act.pdf',
  },
  optBillRelease: {
    label: 'Hickenlooper, Kim Introduce Bill to Boost American Innovation, Retain Global Talent (December 16, 2026)',
    publisher: 'Office of Senator John Hickenlooper',
    url: 'https://www.hickenlooper.senate.gov/press_releases/hickenlooper-kim-introduce-bill-to-boost-american-innovation-retain-global-talent/',
  },
  optFeeProposal: {
    label: 'Optional Practical Training Fees, proposed rule, 91 FR 64566 (October 8, 2026)',
    publisher: federalRegister,
    url: 'https://www.federalregister.gov/documents/2026/10/08/2026-20660/optional-practical-training-fees',
  },
  proclamation10998: {
    label:
      'Proclamation 10998, Restricting and Limiting the Entry of Foreign Nationals To Protect the Security of the United States, 90 FR 59717 (December 19, 2025)',
    publisher: federalRegister,
    url: 'https://www.federalregister.gov/documents/2025/12/19/2025-23570/restricting-and-limiting-the-entry-of-foreign-nationals-to-protect-the-security-of-the-united-states',
  },
  winterTravel: {
    label: 'Winter Break Travel: Best Practices for F and M Students (December 7, 2026)',
    publisher: 'DHS Study in the States',
    url: 'https://studyinthestates.dhs.gov/2026/12/winter-break-travel-best-practices-for-f-and-m-students',
  },
  i765Page: {
    label: 'Form I-765 page: filing location, form edition and court alerts',
    publisher: uscis,
    url: 'https://www.uscis.gov/i-765',
  },
  i765Addresses: {
    label: 'Direct Filing Addresses for Form I-765',
    publisher: uscis,
    url: 'https://www.uscis.gov/i-765-addresses',
  },
  feeSchedule: {
    label: 'Form G-1055, Fee Schedule',
    publisher: uscis,
    url: 'https://www.uscis.gov/g-1055',
  },
  optPage: {
    label: 'Optional Practical Training (OPT) for F-1 Students',
    publisher: uscis,
    url: 'https://www.uscis.gov/working-in-the-united-states/students-and-exchange-visitors/optional-practical-training-opt-for-f-1-students',
  },
  dsVacatur: {
    label: 'November 16, 2026 order vacating the Duration of Status final rule',
    publisher: 'U.S. District Court for the District of Massachusetts',
    url: 'https://www.presidentsalliance.org/wp-content/uploads/2026/11/2026-11-16-District-Judge-dckt-73_0.pdf',
  },
  cptOrder: {
    label: 'November 17, 2026 order staying SEVP’s August 2026 CPT broadcast messages',
    publisher: 'U.S. District Court for the District of Massachusetts',
    url: 'https://www.presidentsalliance.org/wp-content/uploads/2026/11/0036.-11-17-2026-District-Judge-Julia-E.-Kobick-MEMORANDUM-AND-ORDER-ON-PLAINTIFFS-MOTION-FOR-A-PRELIMINARY-INJUNCT.pdf',
  },
  h1bPage: {
    label: 'H-1B Specialty Occupations: court alert on the $100,000 payment',
    publisher: uscis,
    url: 'https://www.uscis.gov/working-in-the-united-states/h-1b-specialty-occupations',
  },
  h1bFeeProposal: {
    label: 'Fee for Certain H-1B Petitions, proposed rule, 91 FR 54817 (August 25, 2026)',
    publisher: federalRegister,
    url: 'https://www.federalregister.gov/documents/2026/08/25/2026-17324/fee-for-certain-h-1b-petitions',
  },
  gracePeriodProposal: {
    label: 'Eliminating the Discretionary 60-Day Grace Period, proposed rule, 91 FR 57807 (September 11, 2026)',
    publisher: federalRegister,
    url: 'https://www.federalregister.gov/documents/2026/09/11/2026-18631/eliminating-the-discretionary-60-day-grace-period',
  },
  deferenceProposal: {
    label: 'Removing Deference to Prior USCIS Determinations of Eligibility, proposed rule, 91 FR 65119 (October 14, 2026)',
    publisher: federalRegister,
    url: 'https://www.federalregister.gov/documents/2026/10/14/2026-20941/removing-deference-to-prior-uscis-determinations-of-eligibility',
  },
  decemberBulletin: {
    label: 'Visa Bulletin for December 2026',
    publisher: 'U.S. Department of State',
    url: 'https://travel.state.gov/content/travel/en/legal/visa-law0/visa-bulletin/2027/visa-bulletin-for-december-2026.html',
  },
} satisfies Record<string, ArticleSource>;
