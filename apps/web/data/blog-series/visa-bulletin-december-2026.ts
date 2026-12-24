import { defineArticle, source } from './shared';
import type { ArticleSource, ArticleTable, ResearchArticle } from './types';

// December 2026 Visa Bulletin, in English and Spanish. Both articles began as
// a pre-release outlook and were rewritten on December 18, 2026 with the
// official December tables (CA/VO: November 13, 2026). The slugs keep the
// word "predictions" so existing links and rankings stay valid.

export const octoberBulletin: ArticleSource = {
  label: 'Visa Bulletin for October 2026',
  publisher: 'U.S. Department of State',
  url: 'https://travel.state.gov/content/travel/en/legal/visa-law0/visa-bulletin/2027/visa-bulletin-for-october-2026.html',
};

export const novemberBulletin: ArticleSource = {
  label: 'Visa Bulletin for November 2026',
  publisher: 'U.S. Department of State',
  url: 'https://travel.state.gov/content/travel/en/legal/visa-law0/visa-bulletin/2027/visa-bulletin-for-november-2026.html',
};

export const decemberBulletin: ArticleSource = {
  label: 'Visa Bulletin for December 2026',
  publisher: 'U.S. Department of State',
  url: 'https://travel.state.gov/content/travel/en/legal/visa-law0/visa-bulletin/2027/visa-bulletin-for-december-2026.html',
};

export const uscisCharts: ArticleSource = {
  label: 'Adjustment of Status Filing Charts from the Visa Bulletin',
  publisher: 'USCIS',
  url: 'https://www.uscis.gov/green-card/green-card-processes-and-procedures/visa-availability-priority-dates/adjustment-of-status-filing-charts-from-the-visa-bulletin',
};

const EN_SLUG = 'december-2026-visa-bulletin-predictions';
const ES_SLUG = 'boletin-de-visas-diciembre-2026-predicciones';

// Official November 2026 employment-based Final Action Dates (CA/VO: October 5, 2026).
export const novemberFinalAction: ArticleTable = {
  caption:
    'November 2026 Visa Bulletin, employment-based Final Action Dates (official). "C" = current.',
  columns: ['Category', 'All other countries', 'China', 'India', 'Mexico', 'Philippines'],
  rows: [
    ['EB-1', 'C', 'Aug 1, 2023', 'Feb 1, 2023', 'C', 'C'],
    ['EB-2', 'Apr 1, 2025', 'Oct 1, 2021', 'Nov 1, 2013', 'Apr 1, 2025', 'Apr 1, 2025'],
    ['EB-3', 'Jun 15, 2024', 'Jan 22, 2022', 'Jan 22, 2014', 'Jun 15, 2024', 'Aug 15, 2023'],
    ['EB-3 Other Workers', 'Jun 1, 2022', 'Oct 1, 2019', 'Jan 22, 2014', 'Jun 1, 2022', 'Jan 1, 2022'],
    ['EB-4', 'Dec 15, 2022', 'Dec 15, 2022', 'Dec 15, 2022', 'Dec 15, 2022', 'Dec 15, 2022'],
    ['EB-5 Unreserved', 'C', 'Dec 1, 2016', 'Dec 1, 2023', 'C', 'C'],
  ],
};

export const octoberToNovember: ArticleTable = {
  caption: 'Employment-based Final Action Dates: October 2026 vs November 2026 (official).',
  columns: ['Category', 'October 2026', 'November 2026', 'Movement'],
  rows: [
    ['EB-1 India', 'Feb 1, 2023', 'Feb 1, 2023', 'No change'],
    ['EB-2 India', 'Nov 1, 2013', 'Nov 1, 2013', 'No change'],
    ['EB-3 India', 'Jan 1, 2014', 'Jan 22, 2014', '+3 weeks'],
    ['EB-1 China', 'Jul 1, 2023', 'Aug 1, 2023', '+1 month'],
    ['EB-2 China', 'Oct 1, 2021', 'Oct 1, 2021', 'No change'],
    ['EB-3 China', 'Jan 8, 2022', 'Jan 22, 2022', '+2 weeks'],
    ['EB-2 all other countries', 'Jan 1, 2025', 'Apr 1, 2025', '+3 months'],
    ['EB-3 all other countries', 'May 15, 2024', 'Jun 15, 2024', '+1 month'],
    ['EB-3 Other Workers (other countries)', 'Jan 1, 2022', 'Jun 1, 2022', '+5 months'],
    ['EB-5 India (unreserved)', 'Dec 1, 2023', 'Dec 1, 2023', 'No change'],
  ],
};

// Official December 2026 employment-based Final Action Dates (CA/VO: November 13, 2026).
export const decemberFinalAction: ArticleTable = {
  caption:
    'December 2026 Visa Bulletin, employment-based Final Action Dates (official). "C" = current.',
  columns: ['Category', 'All other countries', 'China', 'India', 'Mexico', 'Philippines'],
  rows: [
    ['EB-1', 'C', 'Aug 1, 2023', 'Feb 1, 2023', 'C', 'C'],
    ['EB-2', 'Apr 1, 2025', 'Oct 1, 2021', 'Nov 1, 2013', 'Apr 1, 2025', 'Apr 1, 2025'],
    ['EB-3', 'Jun 15, 2024', 'Jan 22, 2022', 'Jan 22, 2014', 'Jun 15, 2024', 'Aug 15, 2023'],
    ['EB-3 Other Workers', 'Jun 1, 2022', 'Oct 1, 2019', 'Jan 22, 2014', 'Jun 1, 2022', 'Jan 1, 2022'],
    ['EB-4', 'Dec 15, 2022', 'Dec 15, 2022', 'Dec 15, 2022', 'Dec 15, 2022', 'Dec 15, 2022'],
    ['EB-5 Unreserved', 'C', 'Jan 1, 2017', 'Dec 1, 2023', 'C', 'C'],
  ],
};

export const novemberToDecember: ArticleTable = {
  caption: 'Employment-based Final Action Dates: November 2026 vs December 2026 (official).',
  columns: ['Category', 'November 2026', 'December 2026', 'Movement'],
  rows: [
    ['EB-1 India', 'Feb 1, 2023', 'Feb 1, 2023', 'No change'],
    ['EB-2 India', 'Nov 1, 2013', 'Nov 1, 2013', 'No change'],
    ['EB-3 India', 'Jan 22, 2014', 'Jan 22, 2014', 'No change'],
    ['EB-1 China', 'Aug 1, 2023', 'Aug 1, 2023', 'No change'],
    ['EB-2 China', 'Oct 1, 2021', 'Oct 1, 2021', 'No change'],
    ['EB-3 China', 'Jan 22, 2022', 'Jan 22, 2022', 'No change'],
    ['EB-2 all other countries', 'Apr 1, 2025', 'Apr 1, 2025', 'No change'],
    ['EB-3 all other countries', 'Jun 15, 2024', 'Jun 15, 2024', 'No change'],
    ['EB-3 Other Workers (other countries)', 'Jun 1, 2022', 'Jun 1, 2022', 'No change'],
    ['EB-5 China (unreserved)', 'Dec 1, 2016', 'Jan 1, 2017', '+1 month'],
    ['EB-5 India (unreserved)', 'Dec 1, 2023', 'Dec 1, 2023', 'No change'],
  ],
};

// The pre-release version of these articles showed where each category would
// land if its October-to-November step repeated. This table keeps that
// arithmetic next to the official December result.
const decemberScenarioResults: ArticleTable = {
  caption:
    'The pre-release scenario arithmetic compared with the official December 2026 Final Action Dates.',
  columns: ['Category', 'If the November step had repeated', 'December 2026 (official)', 'Result'],
  rows: [
    ['EB-1 India', 'Feb 1, 2023', 'Feb 1, 2023', 'Held, as the base case said'],
    ['EB-2 India', 'Nov 1, 2013', 'Nov 1, 2013', 'Held, as the base case said'],
    ['EB-3 India', 'About Feb 12, 2014', 'Jan 22, 2014', 'Held. The step did not repeat'],
    ['EB-1 China', 'Sep 1, 2023', 'Aug 1, 2023', 'Held. The step did not repeat'],
    ['EB-3 China', 'About Feb 5, 2022', 'Jan 22, 2022', 'Held. The step did not repeat'],
    ['EB-2 all other countries', 'Jul 1, 2025', 'Apr 1, 2025', 'Held. The step did not repeat'],
    ['EB-3 all other countries', 'Jul 15, 2024', 'Jun 15, 2024', 'Held. The step did not repeat'],
  ],
};

export const decemberDatesForFiling: ArticleTable = {
  caption: 'December 2026 Visa Bulletin, employment-based Dates for Filing (official). USCIS accepts this chart for December adjustment filings.',
  columns: ['Category', 'All other countries', 'China', 'India'],
  rows: [
    ['EB-1', 'C', 'Jul 1, 2024', 'Jul 1, 2024'],
    ['EB-2', 'Mar 15, 2026', 'Jan 1, 2023', 'Jan 15, 2015'],
    ['EB-3', 'Aug 1, 2024', 'Apr 1, 2024', 'Jan 15, 2015'],
    ['EB-3 Other Workers', 'Jul 1, 2022', 'Oct 1, 2020', 'Jan 15, 2015'],
    ['EB-5 Unreserved', 'C', 'Mar 1, 2021', 'May 1, 2024'],
  ],
};

export const decemberFamilyMovement: ArticleTable = {
  caption: 'Family-sponsored Final Action Dates, all other countries unless noted: November 2026 vs December 2026 (official).',
  columns: ['Category', 'November 2026', 'December 2026', 'Movement'],
  rows: [
    ['F1', 'Jan 22, 2021', 'Jan 22, 2021', 'No change'],
    ['F2A', 'Oct 22, 2026', 'Nov 22, 2026', '+1 month'],
    ['F2B', 'Aug 22, 2020', 'Aug 22, 2020', 'No change'],
    ['F3', 'Oct 22, 2015', 'Oct 22, 2015', 'No change'],
    ['F4', 'Oct 22, 2012', 'Oct 22, 2012', 'No change'],
    ['F4 India', 'Dec 15, 2006', 'Feb 15, 2007', '+2 months'],
    ['F4 Mexico', 'Apr 22, 2001', 'Apr 22, 2001', 'No change'],
  ],
};

export const novemberDatesForFiling: ArticleTable = {
  caption: 'November 2026 Visa Bulletin, employment-based Dates for Filing (official). USCIS accepted this chart for November adjustment filings.',
  columns: ['Category', 'All other countries', 'China', 'India'],
  rows: [
    ['EB-1', 'C', 'Jul 1, 2024', 'Jul 1, 2024'],
    ['EB-2', 'Mar 15, 2026', 'Jan 1, 2023', 'Jan 15, 2015'],
    ['EB-3', 'Aug 1, 2024', 'Apr 1, 2024', 'Jan 15, 2015'],
    ['EB-3 Other Workers', 'Jul 1, 2022', 'Oct 1, 2020', 'Jan 15, 2015'],
    ['EB-5 Unreserved', 'C', 'Mar 1, 2021', 'May 1, 2024'],
  ],
};

export const familyMovement: ArticleTable = {
  caption: 'Family-sponsored Final Action Dates, all other countries unless noted: October 2026 vs November 2026 (official).',
  columns: ['Category', 'October 2026', 'November 2026', 'Movement'],
  rows: [
    ['F1', 'Jan 22, 2020', 'Jan 22, 2021', '+1 year'],
    ['F2A', 'Sep 22, 2026', 'Oct 22, 2026', '+1 month'],
    ['F2B', 'Aug 22, 2019', 'Aug 22, 2020', '+1 year'],
    ['F3', 'Oct 22, 2014', 'Oct 22, 2015', '+1 year'],
    ['F4', 'Oct 22, 2011', 'Oct 22, 2012', '+1 year'],
    ['F4 India', 'Dec 15, 2006', 'Dec 15, 2006', 'No change'],
    ['F4 Mexico', 'Apr 22, 2001', 'Apr 22, 2001', 'No change'],
  ],
};

export function translate(table: ArticleTable, columns: string[], caption: string): ArticleTable {
  return { ...table, columns, caption };
}

const esMovement = (value: string) =>
  value
    .replace('No change', 'Sin cambio')
    .replace('+3 weeks', '+3 semanas')
    .replace('+2 weeks', '+2 semanas')
    .replace('+1 month', '+1 mes')
    .replace('+2 months', '+2 meses')
    .replace('+3 months', '+3 meses')
    .replace('+4 months', '+4 meses')
    .replace('+5 months', '+5 meses')
    .replace('+6 months', '+6 meses')
    .replace('+9 months', '+9 meses')
    .replace('+17 months', '+17 meses')
    .replace('+1 year', '+1 año');

const ES_MONTHS: Record<string, string> = {
  Jan: 'ene', Feb: 'feb', Mar: 'mar', Apr: 'abr', May: 'may', Jun: 'jun',
  Jul: 'jul', Aug: 'ago', Sep: 'sep', Oct: 'oct', Nov: 'nov', Dec: 'dic',
};

// "Aug 1, 2023" -> "1 ago 2023"; "About Feb 12, 2014" -> "Aprox. 12 feb 2014".
const esDate = (value: string) =>
  value
    .replace(/About /g, 'Aprox. ')
    .replace(
      /\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{1,2}), (\d{4})/g,
      (_match, month: string, day: string, year: string) =>
        `${day} ${ES_MONTHS[month]} ${year}`
    );

export const esRows = (rows: string[][]) =>
  rows.map((row) => row.map((cell) => esMovement(esDate(cell))));

export const decemberBulletinPredictions = defineArticle({
  slug: EN_SLUG,
  hub: 'visa-bulletin',
  lang: 'en',
  translations: { es: ES_SLUG },
  title:
    'December 2026 Visa Bulletin: Official Dates vs the Predictions for EB-1, EB-2 and EB-3',
  seoTitle: 'December 2026 Visa Bulletin: Official Dates vs Predictions',
  description:
    'The official December 2026 Visa Bulletin: Final Action Dates and Dates for Filing for EB-1, EB-2 and EB-3, what moved from November, the USCIS chart, and the retrogression warning.',
  category: 'Green Card Outlook',
  tags: [
    'December 2026 Visa Bulletin',
    'Visa Bulletin predictions',
    'EB-2 India',
    'EB-3 India',
    'EB-1 India',
    'Dates for Filing',
  ],
  readTime: '8 min read',
  publishedDate: '2026-11-08',
  modifiedDate: '2026-12-18',
  newsSitemapEligible: true,
  newsPublishedAt: '2026-11-08T22:00:00Z',
  cta: 'green-card',
  image: `/blog/${EN_SLUG}.png`,
  imageAlt:
    'TrackMyOPT cover: December 2026 Visa Bulletin predictions with the October to November movement for EB-2 and EB-3.',
  imageCaption:
    'Cover from the pre-release version of this page. The tables below are the official December numbers.',
  badgeLabel: 'Updated with the official bulletin',
  statusNote:
    'Updated December 18, 2026: the State Department has published the December 2026 bulletin (internal date November 13, 2026), and USCIS accepts the Dates for Filing chart for all family and employment categories in December. The tables below are the official numbers. The scenarios this page carried in November are summarised in one section. The January 2027 bulletin was not yet on the State Department index on December 18.',
  directAnswer:
    'The December 2026 Visa Bulletin holds every EB-1, EB-2 and EB-3 Final Action Date at its November position. EB-1 India stays at February 1, 2023, EB-2 India at November 1, 2013 and EB-3 India at January 22, 2014. The only employment-based change is EB-5 China, which moves one month to January 1, 2017. Dates for Filing did not change, and USCIS accepts that chart for December adjustment filings. The bulletin also warns that retrogression may be needed in the coming months.',
  keyTakeaways: [
    'No EB-1, EB-2 or EB-3 Final Action Date moved in December, for India, China or the rest of the world.',
    'USCIS accepts the Dates for Filing chart in December. India EB-2 and EB-3 applicants with priority dates before January 15, 2015 can file Form I-485.',
    'The State Department says retrogression may be necessary in the coming months and that categories can become unavailable before the fiscal year ends.',
    'None of this changes an OPT or STEM OPT EAD date. Track the I-765 and any I-140 or I-485 receipts separately.',
  ],
  sections: [
    {
      heading: 'December 2026 official Final Action Dates',
      paragraphs: [
        'These are the employment-based Final Action Dates printed in the December 2026 bulletin. A priority date must be earlier than the listed cutoff. "C" means the category is current for that country.',
      ],
      table: decemberFinalAction,
      sources: [decemberBulletin],
    },
    {
      heading: 'What changed from November to December',
      paragraphs: [
        'Almost nothing. November had moved several categories forward after the October fiscal-year reset. December holds all of them in place. The one employment-based change is EB-5 China, which advances one month.',
      ],
      table: novemberToDecember,
      sources: [novemberBulletin, decemberBulletin],
    },
    {
      heading: 'The retrogression warning in this bulletin',
      paragraphs: [
        'Section B of the December bulletin explains the hold. The State Department says immigrant visa issuance rates have decreased, and that it had advanced dates in recent months so that enough applicants could use the fiscal year 2027 visa numbers.',
        'It then warns that retrogression may be necessary in the upcoming months to keep issuances within the annual limits. It adds that categories may become unavailable before the end of the fiscal year if annual, category or per-country limits are reached.',
        'For planning, this means a date that is current today is not guaranteed to stay current. If your priority date is already before the cutoff you need, talk to your employer’s attorney about filing sooner.',
      ],
      sources: [decemberBulletin],
    },
    {
      heading: 'Dates for Filing and the USCIS chart choice',
      paragraphs: [
        'USCIS says that for December 2026 all family-sponsored and all employment-based adjustment applicants must use the Dates for Filing chart. This is the third month in a row.',
        'The December Dates for Filing are the same as November for EB-1, EB-2, EB-3, Other Workers and EB-5 in the countries shown. For India that means EB-1 at July 1, 2024 and EB-2 and EB-3 at January 15, 2015.',
        'If your priority date is earlier than the cutoff and you are otherwise eligible, your attorney can confirm whether an I-485 filing in December makes sense.',
      ],
      table: decemberDatesForFiling,
      sources: [decemberBulletin, uscisCharts],
    },
    {
      heading: 'How the pre-release scenarios compared',
      paragraphs: [
        'Before the release, this page showed where each category would land if its October-to-November step repeated. It called a hold the base case for EB-1 and EB-2 India. That is what happened.',
        'It also said a pause would be unremarkable for EB-3 India, China and the rest of the world. All of them paused. None of the repeat-the-step numbers came true.',
        'The lesson is the same as in earlier months. A specific cutoff on a prediction site is a guess until the official index shows the bulletin.',
      ],
      table: decemberScenarioResults,
      sources: [novemberBulletin, decemberBulletin],
    },
    {
      heading: 'Family-sponsored categories in December',
      paragraphs: [
        'Family categories also slowed after a strong November. F2A moved one month and F4 India moved two months. F1, F2B, F3 and F4 for most countries did not change.',
      ],
      table: decemberFamilyMovement,
      sources: [novemberBulletin, decemberBulletin],
    },
    {
      heading: 'What OPT and STEM OPT workers should do now',
      paragraphs: [
        'Green-card timing and F-1 work authorization run on separate clocks. A priority date becoming current does not extend an OPT or STEM OPT EAD, and an EAD expiring does not pause a priority date.',
      ],
      numbered: [
        'Compare your priority date against the December Dates for Filing cutoff for your category and country.',
        'If it is earlier, ask your employer’s attorney what an I-485 package would need. The retrogression warning is a reason not to wait.',
        'Track the I-765 (OPT or STEM OPT), any I-140 and any I-485 or I-131 receipts separately. An update on one is not a decision on another.',
        'Keep SEVP Portal reporting current whatever the bulletin says.',
      ],
      links: [
        { label: 'How to track an I-140 case', href: '/blog/i-140-case-status-tracking' },
        { label: 'OPT to green card paths: EB-2 NIW', href: '/blog/eb2-niw-green-card-opt' },
        { label: 'H-1B cap-gap rules', href: '/blog/h1b-cap-gap-extension' },
      ],
    },
    {
      heading: 'When the January 2027 Visa Bulletin comes out',
      paragraphs: [
        'On December 18, 2026, the State Department index did not yet list a January 2027 bulletin, and USCIS showed next month’s charts as "coming soon". Bulletins usually appear in the middle of the month before they take effect.',
        'When it is published, compare it line by line with the December tables above. Check the USCIS chart page too, because USCIS chooses the chart separately each month.',
      ],
      links: [
        { label: 'January 2027 Visa Bulletin: official dates', href: '/blog/january-2027-visa-bulletin-predictions' },
        { label: 'November 2026 Visa Bulletin: official dates vs predictions', href: '/blog/november-2026-visa-bulletin-predictions-opt-workers' },
        { label: 'October 2026 fiscal-year reset guide', href: '/blog/october-2026-visa-bulletin-fiscal-year-reset' },
      ],
      sources: [source.visaBulletin, uscisCharts],
    },
  ],
  checklist: [
    'Confirm category, chargeability and priority date from the I-140 notice.',
    'Check the December Dates for Filing cutoff, not only the Final Action Date.',
    'Bookmark the State Department index and the USCIS chart page for January.',
    'Keep OPT and STEM OPT deadlines and SEVP reporting on their own calendar.',
  ],
  mistakes: [
    'Reading the Final Action chart when USCIS accepts Dates for Filing this month.',
    'Assuming a date that is current in December will stay current after a retrogression.',
    'Assuming an I-140 approval or a current priority date authorizes work after an EAD expires.',
  ],
  faq: [
    {
      question: 'Has the December 2026 Visa Bulletin been released?',
      answer:
        'Yes. The State Department index lists the December 2026 bulletin, dated internally November 13, 2026, and USCIS has posted its December chart selection.',
    },
    {
      question: 'Did EB-2 India move in December 2026?',
      answer:
        'No. The EB-2 India Final Action Date stayed at November 1, 2013, the same as October and November. Its Date for Filing stayed at January 15, 2015.',
    },
    {
      question: 'Did EB-3 India move in December 2026?',
      answer:
        'No. The EB-3 India Final Action Date stayed at January 22, 2014, the same as November. Its Date for Filing stayed at January 15, 2015.',
    },
    {
      question: 'Which chart does USCIS accept for December 2026?',
      answer:
        'USCIS accepts the Dates for Filing chart for all family-sponsored and employment-based adjustment of status filings in December 2026.',
    },
    {
      question: 'Will dates retrogress in January 2027?',
      answer:
        'It cannot be known before publication. The December bulletin says retrogression may be necessary in the upcoming months to stay within annual limits, so a hold or a step back is possible.',
    },
    {
      question: 'Does a current priority date extend my OPT or STEM OPT?',
      answer:
        'No. OPT and STEM OPT authorization depend on the F-1 rules and the EAD dates. A pending or approved I-485 can lead to a separate EAD, but that is a different application with its own receipt.',
    },
  ],
  sources: [decemberBulletin, novemberBulletin, uscisCharts, source.visaBulletin],
  related: [
    { label: 'January 2027 Visa Bulletin: official dates', href: '/blog/january-2027-visa-bulletin-predictions' },
    { label: 'November 2026 Visa Bulletin: official dates vs predictions', href: '/blog/november-2026-visa-bulletin-predictions-opt-workers' },
    { label: 'October 2026 Visa Bulletin: fiscal-year reset', href: '/blog/october-2026-visa-bulletin-fiscal-year-reset' },
    { label: 'I-140 case status tracking', href: '/blog/i-140-case-status-tracking' },
    { label: 'Boletín de visas de diciembre 2026: fechas oficiales (en español)', href: `/blog/${ES_SLUG}` },
  ],
});

export const ES_COUNTRY_COLUMNS = ['Categoría', 'Resto del mundo', 'China', 'India', 'México', 'Filipinas'];

export const esCategory = (value: string) =>
  value
    .replace('all other countries', 'resto del mundo')
    .replace('Other Workers (other countries)', 'Other Workers (resto del mundo)')
    .replace('(unreserved)', '(no reservado)')
    .replace('Mexico', 'México')
    .replace('Philippines', 'Filipinas');

const esResult = (value: string) =>
  value
    .replace('Held, as the base case said', 'Se mantuvo, como decía el escenario base')
    .replace('Held. The step did not repeat', 'Se mantuvo. El paso no se repitió');

export const boletinDiciembre2026Predicciones = defineArticle({
  slug: ES_SLUG,
  hub: 'visa-bulletin',
  lang: 'es',
  translations: { en: EN_SLUG },
  title:
    'Boletín de visas de diciembre 2026: fechas oficiales frente a las predicciones para EB-1, EB-2 y EB-3',
  seoTitle: 'Boletín de visas diciembre 2026: fechas oficiales EB-1 a EB-3',
  description:
    'Boletín de visas de diciembre 2026 oficial: Final Action Dates y Dates for Filing para EB-1, EB-2 y EB-3, qué cambió desde noviembre, el gráfico de USCIS y el aviso de retroceso.',
  category: 'Boletín de visas',
  tags: [
    'boletín de visas diciembre 2026',
    'boletin de visas diciembre 2026 predicciones',
    'fechas de prioridad',
    'EB-2 India',
    'EB-3',
    'Dates for Filing',
  ],
  readTime: '8 min de lectura',
  publishedDate: '2026-11-08',
  modifiedDate: '2026-12-18',
  newsSitemapEligible: true,
  newsPublishedAt: '2026-11-08T22:00:00Z',
  cta: 'green-card',
  image: `/blog/${ES_SLUG}.png`,
  imageAlt:
    'Portada de TrackMyOPT: predicciones del Boletín de visas de diciembre 2026 con el movimiento de octubre a noviembre para EB-2 y EB-3.',
  imageCaption:
    'Portada de la versión previa a la publicación. Las tablas de abajo son las cifras oficiales de diciembre.',
  badgeLabel: 'Actualizado con el boletín oficial',
  reviewLabel: 'Revisado con las tablas oficiales del Departamento de Estado',
  statusNote:
    'Actualizado el 18 de diciembre de 2026: el Departamento de Estado publicó el boletín de diciembre 2026 (fecha interna del 13 de noviembre de 2026) y USCIS acepta el gráfico de Dates for Filing para todas las categorías familiares y por empleo en diciembre. Las tablas de abajo son las cifras oficiales. Los escenarios que esta página mostraba en noviembre se resumen en una sección. El 18 de diciembre el boletín de enero 2027 aún no aparecía en el índice del Departamento de Estado.',
  directAnswer:
    'El Boletín de visas de diciembre 2026 mantiene todas las Final Action Dates de EB-1, EB-2 y EB-3 donde estaban en noviembre. EB-1 India sigue en el 1 de febrero de 2023, EB-2 India en el 1 de noviembre de 2013 y EB-3 India en el 22 de enero de 2014. El único cambio por empleo es EB-5 China, que avanza un mes hasta el 1 de enero de 2017. Las Dates for Filing no cambiaron y USCIS acepta ese gráfico para las solicitudes de ajuste de diciembre. El boletín también advierte que puede ser necesario un retroceso en los próximos meses.',
  keyTakeaways: [
    'Ninguna Final Action Date de EB-1, EB-2 o EB-3 se movió en diciembre, ni para India, ni para China, ni para el resto del mundo.',
    'USCIS acepta el gráfico de Dates for Filing en diciembre. Quienes tienen EB-2 o EB-3 de India con fecha de prioridad anterior al 15 de enero de 2015 pueden presentar el Formulario I-485.',
    'El Departamento de Estado dice que puede ser necesario un retroceso en los próximos meses y que algunas categorías pueden quedar no disponibles antes de que termine el año fiscal.',
    'Nada de esto cambia la fecha de un EAD de OPT o STEM OPT. Sigue por separado el I-765 y cualquier recibo de I-140 o I-485.',
  ],
  sections: [
    {
      heading: 'Final Action Dates oficiales de diciembre 2026',
      paragraphs: [
        'Estas son las Final Action Dates (fechas de acción final) por empleo del boletín de diciembre 2026. La fecha de prioridad debe ser anterior a la fecha indicada. "C" significa "current" (disponible para todas las fechas).',
      ],
      table: translate(
        { ...decemberFinalAction, rows: esRows(decemberFinalAction.rows) },
        ES_COUNTRY_COLUMNS,
        'Boletín de visas de diciembre 2026, Final Action Dates por empleo (oficial). "C" = current.'
      ),
      sources: [decemberBulletin],
    },
    {
      heading: 'Qué cambió de noviembre a diciembre',
      paragraphs: [
        'Casi nada. Noviembre había avanzado varias categorías después del reinicio del año fiscal en octubre. Diciembre las mantiene todas en su lugar. El único cambio por empleo es EB-5 China, que avanza un mes.',
      ],
      table: translate(
        { ...novemberToDecember, rows: esRows(novemberToDecember.rows).map((row) => [esCategory(row[0]), ...row.slice(1)]) },
        ['Categoría', 'Noviembre 2026', 'Diciembre 2026', 'Movimiento'],
        'Final Action Dates por empleo: noviembre 2026 frente a diciembre 2026 (oficial).'
      ),
      sources: [novemberBulletin, decemberBulletin],
    },
    {
      heading: 'El aviso de retroceso de este boletín',
      paragraphs: [
        'La sección B del boletín de diciembre explica la pausa. El Departamento de Estado dice que el ritmo de emisión de visas de inmigrante ha bajado y que en los últimos meses había adelantado fechas para que suficientes solicitantes usaran los números de visa del año fiscal 2027.',
        'Después advierte que puede ser necesario un retroceso en los próximos meses para mantener las emisiones dentro de los límites anuales. Añade que algunas categorías pueden quedar no disponibles antes de que termine el año fiscal si se alcanzan los límites anuales, por categoría o por país.',
        'Para planificar, esto significa que una fecha que hoy está disponible no tiene garantía de seguir así. Si tu fecha de prioridad ya es anterior al corte que necesitas, habla con el abogado de tu empleador sobre presentar antes.',
      ],
      sources: [decemberBulletin],
    },
    {
      heading: 'Dates for Filing y la elección de gráfico de USCIS',
      paragraphs: [
        'USCIS indica que en diciembre de 2026 todas las solicitudes de ajuste familiares y por empleo deben usar el gráfico de Dates for Filing (fechas para presentar). Es el tercer mes seguido.',
        'Las Dates for Filing de diciembre son iguales a las de noviembre para EB-1, EB-2, EB-3, Other Workers y EB-5 en los países de la tabla. Para India eso significa EB-1 en el 1 de julio de 2024 y EB-2 y EB-3 en el 15 de enero de 2015.',
        'Si tu fecha de prioridad es anterior al corte y cumples los demás requisitos, tu abogado puede confirmar si conviene presentar el I-485 en diciembre.',
      ],
      table: translate(
        { ...decemberDatesForFiling, rows: esRows(decemberDatesForFiling.rows) },
        ['Categoría', 'Resto del mundo', 'China', 'India'],
        'Boletín de visas de diciembre 2026, Dates for Filing por empleo (oficial). USCIS acepta este gráfico para las solicitudes de ajuste de diciembre.'
      ),
      sources: [decemberBulletin, uscisCharts],
    },
    {
      heading: 'Cómo quedaron los escenarios previos',
      paragraphs: [
        'Antes de la publicación, esta página mostraba dónde quedaría cada categoría si se repitiera su paso de octubre a noviembre. Decía que la pausa era el escenario base para EB-1 y EB-2 India. Eso fue lo que pasó.',
        'También decía que una pausa no sorprendería en EB-3 India, China y el resto del mundo. Todas se detuvieron. Ninguna de las cifras de "si se repite el paso" se cumplió.',
        'La lección es la misma de los meses anteriores. Una fecha concreta en un sitio de predicciones es una estimación hasta que el índice oficial muestra el boletín.',
      ],
      table: translate(
        { ...decemberScenarioResults, rows: esRows(decemberScenarioResults.rows).map((row) => [esCategory(row[0]), row[1], row[2], esResult(row[3])]) },
        ['Categoría', 'Si se hubiera repetido el paso de noviembre', 'Diciembre 2026 (oficial)', 'Resultado'],
        'La aritmética de escenarios previa a la publicación frente a las Final Action Dates oficiales de diciembre 2026.'
      ),
      sources: [novemberBulletin, decemberBulletin],
    },
    {
      heading: 'Categorías familiares en diciembre',
      paragraphs: [
        'Las categorías familiares también frenaron después de un noviembre fuerte. F2A avanzó un mes y F4 India avanzó dos meses. F1, F2B, F3 y F4 para la mayoría de países no cambiaron.',
      ],
      table: translate(
        { ...decemberFamilyMovement, rows: esRows(decemberFamilyMovement.rows).map((row) => [esCategory(row[0]), ...row.slice(1)]) },
        ['Categoría', 'Noviembre 2026', 'Diciembre 2026', 'Movimiento'],
        'Final Action Dates familiares, resto del mundo salvo que se indique: noviembre 2026 frente a diciembre 2026 (oficial).'
      ),
      sources: [novemberBulletin, decemberBulletin],
    },
    {
      heading: 'Qué deben hacer ahora quienes trabajan con OPT y STEM OPT',
      paragraphs: [
        'El tiempo de la residencia permanente y la autorización de trabajo F-1 corren en relojes distintos. Que una fecha de prioridad quede "current" no extiende un EAD de OPT o STEM OPT, y que un EAD venza no pausa la fecha de prioridad.',
      ],
      numbered: [
        'Compara tu fecha de prioridad con el corte de Dates for Filing de diciembre para tu categoría y país.',
        'Si es anterior, pregunta al abogado de tu empleador qué necesitaría un paquete de I-485. El aviso de retroceso es una razón para no esperar.',
        'Sigue por separado los recibos del I-765 (OPT o STEM OPT), del I-140 y de cualquier I-485 o I-131. Una actualización en uno no es una decisión en otro.',
        'Mantén al día los reportes en el SEVP Portal diga lo que diga el boletín.',
      ],
      links: [
        { label: 'Cómo seguir un caso I-140 (en inglés)', href: '/blog/i-140-case-status-tracking' },
        { label: 'De OPT a la residencia: EB-2 NIW (en inglés)', href: '/blog/eb2-niw-green-card-opt' },
      ],
    },
    {
      heading: 'Cuándo sale el Boletín de visas de enero 2027',
      paragraphs: [
        'El 18 de diciembre de 2026, el índice del Departamento de Estado todavía no mostraba el boletín de enero 2027 y USCIS indicaba los gráficos del mes siguiente como "próximamente". Los boletines suelen aparecer a mediados del mes anterior al que corresponden.',
        'Cuando se publique, compáralo línea por línea con las tablas de diciembre de arriba. Revisa también la página de gráficos de USCIS, porque USCIS elige el gráfico por separado cada mes.',
        'La versión en inglés de esta guía contiene las mismas tablas y se actualiza al mismo tiempo.',
      ],
      links: [
        { label: 'Boletín de visas de enero 2027: fechas oficiales', href: '/blog/boletin-de-visas-enero-2027-predicciones' },
        { label: 'December 2026 Visa Bulletin: official dates (English version)', href: `/blog/${EN_SLUG}` },
        { label: 'Boletín de octubre 2026: reinicio del año fiscal (en inglés)', href: '/blog/october-2026-visa-bulletin-fiscal-year-reset' },
      ],
      sources: [source.visaBulletin, uscisCharts],
    },
  ],
  checklist: [
    'Confirma categoría, país de cargo y fecha de prioridad con el aviso del I-140.',
    'Revisa el corte de Dates for Filing de diciembre, no solo la Final Action Date.',
    'Guarda el índice del Departamento de Estado y la página de gráficos de USCIS para enero.',
    'Mantén los plazos de OPT y STEM OPT y los reportes SEVP en su propio calendario.',
  ],
  mistakes: [
    'Leer el gráfico de Final Action cuando USCIS acepta Dates for Filing este mes.',
    'Suponer que una fecha disponible en diciembre seguirá disponible después de un retroceso.',
    'Suponer que una aprobación de I-140 o una fecha de prioridad "current" autoriza a trabajar después de que vence el EAD.',
  ],
  faq: [
    {
      question: '¿Ya salió el Boletín de visas de diciembre 2026?',
      answer:
        'Sí. El índice del Departamento de Estado muestra el boletín de diciembre 2026, con fecha interna del 13 de noviembre de 2026, y USCIS ya publicó su elección de gráfico para diciembre.',
    },
    {
      question: '¿Avanzó EB-2 India en diciembre 2026?',
      answer:
        'No. La Final Action Date de EB-2 India siguió en el 1 de noviembre de 2013, igual que en octubre y noviembre. Su Date for Filing siguió en el 15 de enero de 2015.',
    },
    {
      question: '¿Avanzó EB-3 India en diciembre 2026?',
      answer:
        'No. La Final Action Date de EB-3 India siguió en el 22 de enero de 2014, igual que en noviembre. Su Date for Filing siguió en el 15 de enero de 2015.',
    },
    {
      question: '¿Qué gráfico acepta USCIS en diciembre 2026?',
      answer:
        'USCIS acepta el gráfico de Dates for Filing para todas las solicitudes de ajuste de estatus familiares y por empleo en diciembre de 2026.',
    },
    {
      question: '¿Habrá un retroceso en enero 2027?',
      answer:
        'No se puede saber antes de la publicación. El boletín de diciembre dice que puede ser necesario un retroceso en los próximos meses para respetar los límites anuales, así que una pausa o un paso atrás es posible.',
    },
    {
      question: '¿Una fecha de prioridad "current" extiende mi OPT o STEM OPT?',
      answer:
        'No. La autorización de OPT y STEM OPT depende de las reglas F-1 y de las fechas del EAD. Un I-485 pendiente o aprobado puede dar lugar a un EAD distinto, pero es otra solicitud con su propio recibo.',
    },
  ],
  sources: [decemberBulletin, novemberBulletin, uscisCharts, source.visaBulletin],
  related: [
    { label: 'Boletín de visas de enero 2027: fechas oficiales', href: '/blog/boletin-de-visas-enero-2027-predicciones' },
    { label: 'December 2026 Visa Bulletin: official dates (English)', href: `/blog/${EN_SLUG}` },
    { label: 'Boletín de noviembre 2026: fechas oficiales frente a predicciones (en inglés)', href: '/blog/november-2026-visa-bulletin-predictions-opt-workers' },
    { label: 'Cómo seguir el estado de un caso de USCIS (en inglés)', href: '/blog/uscis-case-status-tracking-guide' },
  ],
});

export const decemberBulletinArticles: ResearchArticle[] = [
  decemberBulletinPredictions,
  boletinDiciembre2026Predicciones,
];
