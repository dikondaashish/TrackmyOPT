import { defineArticle, source } from './shared';
import type { ArticleSource, ArticleTable, ResearchArticle } from './types';
import {
  ES_COUNTRY_COLUMNS,
  decemberBulletin,
  esCategory,
  esRows,
  novemberBulletin,
  translate,
  uscisCharts,
} from './visa-bulletin-december-2026';

// January 2027 Visa Bulletin, in English and Spanish. Both articles began as a
// pre-release outlook (December 19, 2026) and were rewritten on December 24,
// 2026 with the official January tables (CA/VO: December 17, 2026). The slugs
// keep the word "predictions" so existing links and rankings stay valid.

const EN_SLUG = 'january-2027-visa-bulletin-predictions';
const ES_SLUG = 'boletin-de-visas-enero-2027-predicciones';
const ILLUSTRATION = `/blog/illustrations/${EN_SLUG}.webp`;

export const januaryBulletin: ArticleSource = {
  label: 'Visa Bulletin for January 2027',
  publisher: 'U.S. Department of State',
  url: 'https://travel.state.gov/content/travel/en/legal/visa-law0/visa-bulletin/2027/visa-bulletin-for-january-2027.html',
};

// Official January 2027 employment-based Final Action Dates (CA/VO: December 17, 2026).
export const januaryFinalAction: ArticleTable = {
  caption:
    'January 2027 Visa Bulletin, employment-based Final Action Dates (official). "C" = current.',
  columns: ['Category', 'All other countries', 'China', 'India', 'Mexico', 'Philippines'],
  rows: [
    ['EB-1', 'C', 'Oct 1, 2023', 'Jun 1, 2023', 'C', 'C'],
    ['EB-2', 'Jan 1, 2026', 'Apr 1, 2022', 'Mar 1, 2014', 'Jan 1, 2026', 'Jan 1, 2026'],
    ['EB-3', 'Aug 15, 2024', 'Jun 22, 2023', 'May 22, 2014', 'Aug 15, 2024', 'Nov 15, 2023'],
    ['EB-3 Other Workers', 'Jun 1, 2022', 'Oct 1, 2019', 'May 22, 2014', 'Jun 1, 2022', 'Jan 1, 2022'],
    ['EB-4', 'Dec 15, 2022', 'Dec 15, 2022', 'Dec 15, 2022', 'Dec 15, 2022', 'Dec 15, 2022'],
    ['EB-5 Unreserved', 'C', 'Jun 1, 2017', 'May 1, 2024', 'C', 'C'],
  ],
};

export const decemberToJanuary: ArticleTable = {
  caption: 'Employment-based Final Action Dates: December 2026 vs January 2027 (official).',
  columns: ['Category', 'December 2026', 'January 2027', 'Movement'],
  rows: [
    ['EB-1 India', 'Feb 1, 2023', 'Jun 1, 2023', '+4 months'],
    ['EB-2 India', 'Nov 1, 2013', 'Mar 1, 2014', '+4 months'],
    ['EB-3 India', 'Jan 22, 2014', 'May 22, 2014', '+4 months'],
    ['EB-1 China', 'Aug 1, 2023', 'Oct 1, 2023', '+2 months'],
    ['EB-2 China', 'Oct 1, 2021', 'Apr 1, 2022', '+6 months'],
    ['EB-3 China', 'Jan 22, 2022', 'Jun 22, 2023', '+17 months'],
    ['EB-2 all other countries', 'Apr 1, 2025', 'Jan 1, 2026', '+9 months'],
    ['EB-3 all other countries', 'Jun 15, 2024', 'Aug 15, 2024', '+2 months'],
    ['EB-3 Philippines', 'Aug 15, 2023', 'Nov 15, 2023', '+3 months'],
    ['EB-3 Other Workers (other countries)', 'Jun 1, 2022', 'Jun 1, 2022', 'No change'],
    ['EB-4 all countries', 'Dec 15, 2022', 'Dec 15, 2022', 'No change'],
    ['EB-5 China (unreserved)', 'Jan 1, 2017', 'Jun 1, 2017', '+5 months'],
    ['EB-5 India (unreserved)', 'Dec 1, 2023', 'May 1, 2024', '+5 months'],
  ],
};

export const januaryDatesForFiling: ArticleTable = {
  caption:
    'January 2027 Visa Bulletin, employment-based Dates for Filing (official). USCIS accepts this chart for January adjustment filings.',
  columns: ['Category', 'All other countries', 'China', 'India', 'Mexico', 'Philippines'],
  rows: [
    ['EB-1', 'C', 'Jul 1, 2024', 'Jul 1, 2024', 'C', 'C'],
    ['EB-2', 'Aug 15, 2026', 'Jan 1, 2023', 'Jan 15, 2015', 'Aug 15, 2026', 'Aug 15, 2026'],
    ['EB-3', 'Nov 1, 2024', 'Apr 1, 2024', 'Jan 15, 2015', 'Nov 1, 2024', 'Jan 1, 2024'],
    ['EB-3 Other Workers', 'Sep 1, 2022', 'Oct 1, 2020', 'Jan 15, 2015', 'Sep 1, 2022', 'Jun 1, 2022'],
    ['EB-4', 'Jan 1, 2025', 'Jan 1, 2025', 'Jan 1, 2025', 'Jan 1, 2025', 'Jan 1, 2025'],
    ['EB-5 Unreserved', 'C', 'Mar 1, 2021', 'May 1, 2025', 'C', 'C'],
  ],
};

export const januaryFamilyMovement: ArticleTable = {
  caption:
    'Family-sponsored Final Action Dates, all other countries unless noted: December 2026 vs January 2027 (official).',
  columns: ['Category', 'December 2026', 'January 2027', 'Movement'],
  rows: [
    ['F1', 'Jan 22, 2021', 'Jan 22, 2021', 'No change'],
    ['F1 Mexico', 'Sep 22, 2008', 'Sep 22, 2008', 'No change'],
    ['F2A', 'Nov 22, 2026', 'Dec 22, 2026', '+1 month'],
    ['F2A Mexico', 'May 22, 2026', 'Jun 22, 2026', '+1 month'],
    ['F2B', 'Aug 22, 2020', 'Aug 22, 2020', 'No change'],
    ['F2B Mexico', 'May 15, 2010', 'May 15, 2010', 'No change'],
    ['F3', 'Oct 22, 2015', 'Oct 22, 2015', 'No change'],
    ['F3 Mexico', 'Jul 15, 2002', 'Jul 15, 2002', 'No change'],
    ['F4', 'Oct 22, 2012', 'Oct 22, 2012', 'No change'],
    ['F4 India', 'Feb 15, 2007', 'Feb 15, 2007', 'No change'],
    ['F4 Mexico', 'Apr 22, 2001', 'Apr 22, 2001', 'No change'],
  ],
};

// The scenario table as published on December 19, 2026, before the release.
const januaryScenarios: ArticleTable = {
  caption:
    'Published December 19, before the release. Scenario arithmetic only: where each Final Action Date would land if its last forward step this fiscal year repeated.',
  columns: ['Category', 'December 2026 (official)', 'If the last forward step repeats', 'What to watch'],
  rows: [
    ['EB-1 India', 'Feb 1, 2023', 'Feb 1, 2023 (no step to repeat)', 'Held since the October reset. A hold is the base case'],
    ['EB-2 India', 'Nov 1, 2013', 'Nov 1, 2013 (no step to repeat)', 'Held in October, November and December'],
    ['EB-3 India', 'Jan 22, 2014', 'About Feb 12, 2014', 'Moved 3 weeks in November, then paused'],
    ['EB-1 China', 'Aug 1, 2023', 'Sep 1, 2023', 'Moved 1 month in November, then paused'],
    ['EB-2 China', 'Oct 1, 2021', 'Oct 1, 2021 (no step to repeat)', 'Held in October, November and December'],
    ['EB-3 China', 'Jan 22, 2022', 'About Feb 5, 2022', 'Moved 2 weeks in November, then paused'],
    ['EB-2 all other countries', 'Apr 1, 2025', 'Jul 1, 2025', 'Moved 3 months in November, then paused'],
    ['EB-3 all other countries', 'Jun 15, 2024', 'Jul 15, 2024', 'Moved 1 month in November, then paused'],
    ['EB-5 China (unreserved)', 'Jan 1, 2017', 'Feb 1, 2017', 'The only category that moved in December'],
  ],
};

const januaryScenarioResults: ArticleTable = {
  caption:
    'The pre-release scenario arithmetic compared with the official January 2027 Final Action Dates.',
  columns: ['Category', 'Scenario', 'January 2027 (official)', 'Result'],
  rows: [
    ['EB-1 India', 'Feb 1, 2023', 'Jun 1, 2023', 'Moved. The base case was a hold'],
    ['EB-2 India', 'Nov 1, 2013', 'Mar 1, 2014', 'Moved. The base case was a hold'],
    ['EB-3 India', 'About Feb 12, 2014', 'May 22, 2014', 'Moved further than the scenario'],
    ['EB-1 China', 'Sep 1, 2023', 'Oct 1, 2023', 'Moved further than the scenario'],
    ['EB-2 China', 'Oct 1, 2021', 'Apr 1, 2022', 'Moved. The scenario showed no step'],
    ['EB-3 China', 'About Feb 5, 2022', 'Jun 22, 2023', 'Moved further than the scenario'],
    ['EB-2 all other countries', 'Jul 1, 2025', 'Jan 1, 2026', 'Moved further than the scenario'],
    ['EB-3 all other countries', 'Jul 15, 2024', 'Aug 15, 2024', 'Moved further than the scenario'],
    ['EB-5 China (unreserved)', 'Feb 1, 2017', 'Jun 1, 2017', 'Moved further than the scenario'],
  ],
};

const ES_PHRASES: Record<string, string> = {
  'Held since the October reset. A hold is the base case':
    'Sin cambio desde el reinicio de octubre. La pausa es el escenario base',
  'Held in October, November and December': 'Sin cambio en octubre, noviembre y diciembre',
  'Moved 3 weeks in November, then paused': 'Avanzó 3 semanas en noviembre y luego se detuvo',
  'Moved 1 month in November, then paused': 'Avanzó 1 mes en noviembre y luego se detuvo',
  'Moved 2 weeks in November, then paused': 'Avanzó 2 semanas en noviembre y luego se detuvo',
  'Moved 3 months in November, then paused': 'Avanzó 3 meses en noviembre y luego se detuvo',
  'The only category that moved in December': 'La única categoría que avanzó en diciembre',
  'Moved. The base case was a hold': 'Avanzó. El escenario base era una pausa',
  'Moved. The scenario showed no step': 'Avanzó. El escenario no mostraba ningún paso',
  'Moved further than the scenario': 'Avanzó más que el escenario',
};

const esCategoryRows = (table: ArticleTable) =>
  esRows(table.rows).map((row) => [
    esCategory(row[0]).replace('all countries', 'todos los países'),
    row[1],
    row[2].replace('(no step to repeat)', '(sin paso que repetir)'),
    ES_PHRASES[row[3]] ?? row[3],
  ]);

export const januaryBulletinPredictions = defineArticle({
  slug: EN_SLUG,
  hub: 'visa-bulletin',
  lang: 'en',
  translations: { es: ES_SLUG },
  title:
    'January 2027 Visa Bulletin: Official Dates vs the Predictions for EB-1, EB-2 and EB-3',
  seoTitle: 'January 2027 Visa Bulletin: Official Dates vs Predictions',
  description:
    'The official January 2027 Visa Bulletin: EB-1, EB-2 and EB-3 India move four months. See the Final Action Dates, Dates for Filing, changes from December and the USCIS chart.',
  category: 'Green Card Outlook',
  tags: [
    'January 2027 Visa Bulletin',
    'Visa Bulletin predictions',
    'EB-2 India',
    'EB-3 India',
    'EB-1 India',
    'Dates for Filing',
  ],
  readTime: '8 min read',
  publishedDate: '2026-12-19',
  modifiedDate: '2026-12-24',
  newsSitemapEligible: true,
  newsPublishedAt: '2026-12-19T17:30:00Z',
  cta: 'green-card',
  image: `/blog/${EN_SLUG}.png`,
  imageAlt:
    'TrackMyOPT cover: January 2027 Visa Bulletin predictions with the December holds for EB-2 and EB-3 India.',
  imageCaption:
    'Cover from the pre-release version of this page. The tables below are the official January numbers.',
  badgeLabel: 'Updated with the official bulletin',
  statusNote:
    'Updated December 24, 2026: the State Department has published the January 2027 bulletin (internal date December 17, 2026). USCIS says all family and employment categories must use the Dates for Filing chart in January. The tables below are the official numbers. The scenarios this page carried before the release are kept in one section.',
  directAnswer:
    'The January 2027 Visa Bulletin moves EB-1, EB-2 and EB-3 forward. India advances four months in all three: EB-1 to June 1, 2023, EB-2 to March 1, 2014 and EB-3 to May 22, 2014. EB-2 for all other countries moves nine months to January 1, 2026, and EB-3 China moves 17 months to June 22, 2023. USCIS accepts the Dates for Filing chart for January adjustment filings. The India EB-2 and EB-3 Dates for Filing stay at January 15, 2015. The bulletin repeats the warning that retrogression may be needed in the coming months.',
  keyTakeaways: [
    'EB-1, EB-2 and EB-3 India each move four months in the Final Action chart.',
    'EB-2 for all other countries moves nine months to January 1, 2026. EB-3 China moves 17 months, the largest step in the employment table.',
    'USCIS accepts the Dates for Filing chart in January. That is the fourth month in a row.',
    'The State Department again says retrogression may be necessary in the coming months. These dates are not guaranteed to last.',
    'None of this changes an OPT or STEM OPT EAD date. Track the I-765 and any I-140 or I-485 receipts separately.',
  ],
  sections: [
    {
      heading: 'January 2027 official Final Action Dates',
      paragraphs: [
        'These are the employment-based Final Action Dates printed in the January 2027 bulletin. A priority date must be earlier than the listed cutoff. "C" means the category is current for that country.',
      ],
      table: januaryFinalAction,
      note: 'The three EB-5 set-aside categories (rural, high unemployment and infrastructure) are current for every country.',
      sources: [januaryBulletin],
    },
    {
      heading: 'What changed from December to January',
      paragraphs: [
        'December held every EB-1, EB-2 and EB-3 date. January moves all of them that have a cutoff. No employment-based date moved back.',
        'Other Workers moved only for India. EB-4 did not move.',
      ],
      table: decemberToJanuary,
      sources: [decemberBulletin, januaryBulletin],
    },
    {
      heading: 'Dates for Filing and the USCIS chart choice',
      paragraphs: [
        'USCIS says that for January 2027 all family-sponsored and all employment-based adjustment applicants must use the Dates for Filing chart. It used the same chart in October, November and December.',
        'For India, EB-1 stays at July 1, 2024 and EB-2 and EB-3 stay at January 15, 2015. On this chart, the India EB-1, EB-2 and EB-3 filing cutoffs are the same as in December.',
        'For all other countries, EB-2 moves five months to August 15, 2026, EB-3 moves three months to November 1, 2024 and Other Workers moves two months to September 1, 2022. EB-5 India moves one year to May 1, 2025. China did not change.',
        'If your priority date is earlier than the cutoff and you are otherwise eligible, ask your attorney about filing Form I-485 in January.',
      ],
      table: januaryDatesForFiling,
      sources: [januaryBulletin, decemberBulletin, uscisCharts],
    },
    {
      heading: 'The retrogression warning is still there',
      paragraphs: [
        'The January bulletin says immigrant visa issuance rates have decreased, and that dates were advanced in recent months so that enough applicants could use the fiscal year 2027 visa numbers.',
        'It repeats that retrogression may be necessary in the upcoming months to keep issuances within the annual limits. Categories may also become unavailable before the fiscal year ends if annual, category or per-country limits are reached.',
        'A date that is current in January may not stay current. If yours is before the cutoff you need, talk to your employer’s attorney now.',
        'The bulletin also says the EB-4 Certain Religious Workers category is extended through March 19, 2027.',
      ],
      figure: {
        src: ILLUSTRATION,
        alt: 'People with closed folders waiting in a line that has stopped moving in a bright hall.',
        caption:
          'The line stood still in December and moved in January. It can stop again. Illustration generated with AI.',
        width: 1200,
        height: 675,
      },
      sources: [januaryBulletin],
    },
    {
      heading: 'The scenarios this page showed before the release',
      paragraphs: [
        'On December 19, this page showed where each category would land if its last forward step repeated. It was arithmetic, not a forecast.',
      ],
      table: januaryScenarios,
      sources: [novemberBulletin, decemberBulletin],
    },
    {
      heading: 'How the scenarios compared with the official dates',
      paragraphs: [
        'They were too cautious. All nine categories moved further than the arithmetic. This page called a hold the base case for EB-1 and EB-2 India, and said a jump of months would be a surprise for EB-2 India. Both moved four months.',
        'The lesson is the same as in earlier months. A specific cutoff is a guess until the official index shows the bulletin.',
      ],
      table: januaryScenarioResults,
      sources: [decemberBulletin, januaryBulletin],
    },
    {
      heading: 'Family-sponsored categories in January',
      paragraphs: [
        'F2A is the only family category that moved in the Final Action chart. It advances one month to December 22, 2026, and one month to June 22, 2026 for Mexico. F1, F2B, F3 and F4 did not change for any country.',
        'F2A stays current for every country in the Dates for Filing chart, the one USCIS accepts in January.',
      ],
      table: januaryFamilyMovement,
      sources: [decemberBulletin, januaryBulletin, uscisCharts],
    },
    {
      heading: 'What OPT and STEM OPT workers should do now',
      paragraphs: [
        'Green-card timing and F-1 work authorization run on separate clocks. A priority date becoming current does not extend an OPT or STEM OPT EAD, and an EAD expiring does not pause a priority date.',
      ],
      numbered: [
        'Compare your priority date with the January Dates for Filing cutoff for your category and country.',
        'If it is earlier, ask your employer’s attorney what an I-485 package would need. The retrogression warning is a reason not to wait.',
        'Track the I-765 (OPT or STEM OPT), any I-140 and any I-485 or I-131 receipts separately. An update on one is not a decision on another.',
        'Keep SEVP Portal reporting current whatever the bulletin says.',
      ],
      links: [
        { label: 'How to track an I-140 case', href: '/blog/i-140-case-status-tracking' },
        { label: 'I-485 and green card status tracking', href: '/blog/i-485-green-card-status-tracking' },
        { label: 'OPT to green card paths: EB-2 NIW', href: '/blog/eb2-niw-green-card-opt' },
        { label: 'December 2026 Visa Bulletin: official dates', href: '/blog/december-2026-visa-bulletin-predictions' },
      ],
    },
  ],
  checklist: [
    'Confirm category, chargeability and priority date from the I-140 notice.',
    'Check the January Dates for Filing cutoff, not only the Final Action Date.',
    'If your date is before the cutoff, ask your attorney about filing in January.',
    'Bookmark the State Department index and the USCIS chart page for February.',
    'Keep OPT and STEM OPT deadlines and SEVP reporting on their own calendar.',
  ],
  mistakes: [
    'Reading the Final Action chart when USCIS accepts Dates for Filing this month.',
    'Assuming a date that is current in January will stay current.',
    'Filing in December against a January cutoff. The January chart applies to January filings.',
    'Assuming an I-140 approval or a current priority date authorizes work after an EAD expires.',
  ],
  faq: [
    {
      question: 'Has the January 2027 Visa Bulletin been released?',
      answer:
        'Yes. The State Department index lists the January 2027 bulletin, dated internally December 17, 2026, and USCIS has posted its January chart selection.',
    },
    {
      question: 'Did EB-2 India move in January 2027?',
      answer:
        'Yes. The EB-2 India Final Action Date moved four months, from November 1, 2013 to March 1, 2014. Its Date for Filing stayed at January 15, 2015.',
    },
    {
      question: 'Did EB-3 India move in January 2027?',
      answer:
        'Yes. The EB-3 India Final Action Date moved four months, from January 22, 2014 to May 22, 2014. Its Date for Filing stayed at January 15, 2015.',
    },
    {
      question: 'Did any dates retrogress in January 2027?',
      answer:
        'No employment-based or family-sponsored date moved back. The bulletin still says retrogression may be necessary in the upcoming months to stay within the annual limits.',
    },
    {
      question: 'Which chart does USCIS accept for January 2027?',
      answer:
        'USCIS says all family-sponsored and employment-based adjustment of status filings must use the Dates for Filing chart in January 2027.',
    },
    {
      question: 'Does a current priority date extend my OPT or STEM OPT?',
      answer:
        'No. OPT and STEM OPT authorization depend on the F-1 rules and the EAD dates. A pending or approved I-485 can lead to a separate EAD, but that is a different application with its own receipt.',
    },
  ],
  sources: [januaryBulletin, decemberBulletin, novemberBulletin, uscisCharts, source.visaBulletin],
  related: [
    { label: 'December 2026 Visa Bulletin: official dates', href: '/blog/december-2026-visa-bulletin-predictions' },
    { label: 'November 2026 Visa Bulletin: official dates vs predictions', href: '/blog/november-2026-visa-bulletin-predictions-opt-workers' },
    { label: 'I-140 case status tracking', href: '/blog/i-140-case-status-tracking' },
    { label: 'Boletín de visas de enero 2027: fechas oficiales (en español)', href: `/blog/${ES_SLUG}` },
  ],
});

export const boletinEnero2027Predicciones = defineArticle({
  slug: ES_SLUG,
  hub: 'visa-bulletin',
  lang: 'es',
  translations: { en: EN_SLUG },
  title:
    'Boletín de visas de enero 2027: fechas oficiales frente a las predicciones para EB-1, EB-2 y EB-3',
  seoTitle: 'Boletín de visas enero 2027: fechas oficiales EB-1 a EB-3',
  description:
    'Boletín de visas de enero 2027 oficial: EB-1, EB-2 y EB-3 India avanzan cuatro meses. Final Action Dates, Dates for Filing, cambios desde diciembre y el gráfico de USCIS.',
  category: 'Boletín de visas',
  tags: [
    'boletín de visas enero 2027',
    'boletin de visas enero 2027 predicciones',
    'fechas de prioridad',
    'EB-2 India',
    'EB-3',
    'Dates for Filing',
  ],
  readTime: '8 min de lectura',
  publishedDate: '2026-12-19',
  modifiedDate: '2026-12-24',
  newsSitemapEligible: true,
  newsPublishedAt: '2026-12-19T17:30:00Z',
  cta: 'green-card',
  image: `/blog/${ES_SLUG}.png`,
  imageAlt:
    'Portada de TrackMyOPT: predicciones del Boletín de visas de enero 2027 con las pausas de diciembre para EB-2 y EB-3 India.',
  imageCaption:
    'Portada de la versión previa a la publicación. Las tablas de abajo son las cifras oficiales de enero.',
  badgeLabel: 'Actualizado con el boletín oficial',
  reviewLabel: 'Revisado con las tablas oficiales del Departamento de Estado',
  statusNote:
    'Actualizado el 24 de diciembre de 2026: el Departamento de Estado publicó el boletín de enero 2027 (fecha interna del 17 de diciembre de 2026). USCIS indica que en enero todas las categorías familiares y por empleo deben usar el gráfico de Dates for Filing. Las tablas de abajo son las cifras oficiales. Los escenarios que esta página mostraba antes de la publicación se conservan en una sección.',
  directAnswer:
    'El Boletín de visas de enero 2027 adelanta EB-1, EB-2 y EB-3. India avanza cuatro meses en las tres: EB-1 hasta el 1 de junio de 2023, EB-2 hasta el 1 de marzo de 2014 y EB-3 hasta el 22 de mayo de 2014. EB-2 para el resto del mundo avanza nueve meses hasta el 1 de enero de 2026 y EB-3 China avanza 17 meses hasta el 22 de junio de 2023. USCIS acepta el gráfico de Dates for Filing para las solicitudes de ajuste de enero. Las Dates for Filing de EB-2 y EB-3 India siguen en el 15 de enero de 2015. El boletín repite el aviso de que puede ser necesario un retroceso en los próximos meses.',
  keyTakeaways: [
    'EB-1, EB-2 y EB-3 India avanzan cuatro meses cada una en el gráfico de Final Action.',
    'EB-2 para el resto del mundo avanza nueve meses hasta el 1 de enero de 2026. EB-3 China avanza 17 meses, el paso más grande de la tabla por empleo.',
    'USCIS acepta el gráfico de Dates for Filing en enero. Es el cuarto mes seguido.',
    'El Departamento de Estado vuelve a decir que puede ser necesario un retroceso en los próximos meses. No hay garantía de que estas fechas duren.',
    'Nada de esto cambia la fecha de un EAD de OPT o STEM OPT. Sigue por separado el I-765 y cualquier recibo de I-140 o I-485.',
  ],
  sections: [
    {
      heading: 'Final Action Dates oficiales de enero 2027',
      paragraphs: [
        'Estas son las Final Action Dates (fechas de acción final) por empleo del boletín de enero 2027. La fecha de prioridad debe ser anterior a la fecha indicada. "C" significa "current" (disponible para todas las fechas).',
      ],
      table: translate(
        { ...januaryFinalAction, rows: esRows(januaryFinalAction.rows) },
        ES_COUNTRY_COLUMNS,
        'Boletín de visas de enero 2027, Final Action Dates por empleo (oficial). "C" = current.'
      ),
      note: 'Las tres categorías reservadas de EB-5 (rural, alto desempleo e infraestructura) están "current" para todos los países.',
      sources: [januaryBulletin],
    },
    {
      heading: 'Qué cambió de diciembre a enero',
      paragraphs: [
        'Diciembre mantuvo todas las fechas de EB-1, EB-2 y EB-3. Enero adelanta todas las que tienen fecha de corte. Ninguna fecha por empleo retrocedió.',
        'Other Workers solo avanzó para India. EB-4 no se movió.',
      ],
      table: translate(
        { ...decemberToJanuary, rows: esCategoryRows(decemberToJanuary) },
        ['Categoría', 'Diciembre 2026', 'Enero 2027', 'Movimiento'],
        'Final Action Dates por empleo: diciembre 2026 frente a enero 2027 (oficial).'
      ),
      sources: [decemberBulletin, januaryBulletin],
    },
    {
      heading: 'Dates for Filing y la elección de gráfico de USCIS',
      paragraphs: [
        'USCIS indica que en enero de 2027 todas las solicitudes de ajuste familiares y por empleo deben usar el gráfico de Dates for Filing (fechas para presentar). Usó el mismo gráfico en octubre, noviembre y diciembre.',
        'Para India, EB-1 sigue en el 1 de julio de 2024 y EB-2 y EB-3 siguen en el 15 de enero de 2015. Con este gráfico, los cortes para presentar de EB-1, EB-2 y EB-3 India son los mismos que en diciembre.',
        'Para el resto del mundo, EB-2 avanza cinco meses hasta el 15 de agosto de 2026, EB-3 avanza tres meses hasta el 1 de noviembre de 2024 y Other Workers avanza dos meses hasta el 1 de septiembre de 2022. EB-5 India avanza un año hasta el 1 de mayo de 2025. China no cambió.',
        'Si tu fecha de prioridad es anterior al corte y cumples los demás requisitos, pregunta a tu abogado sobre presentar el Formulario I-485 en enero.',
      ],
      table: translate(
        { ...januaryDatesForFiling, rows: esRows(januaryDatesForFiling.rows) },
        ES_COUNTRY_COLUMNS,
        'Boletín de visas de enero 2027, Dates for Filing por empleo (oficial). USCIS acepta este gráfico para las solicitudes de ajuste de enero.'
      ),
      sources: [januaryBulletin, decemberBulletin, uscisCharts],
    },
    {
      heading: 'El aviso de retroceso sigue ahí',
      paragraphs: [
        'El boletín de enero dice que el ritmo de emisión de visas de inmigrante ha bajado y que en los últimos meses se adelantaron fechas para que suficientes solicitantes usaran los números de visa del año fiscal 2027.',
        'Repite que puede ser necesario un retroceso en los próximos meses para mantener las emisiones dentro de los límites anuales. Algunas categorías también pueden quedar no disponibles antes de que termine el año fiscal si se alcanzan los límites anuales, por categoría o por país.',
        'Una fecha disponible en enero puede dejar de estarlo. Si la tuya es anterior al corte que necesitas, habla ya con el abogado de tu empleador.',
        'El boletín también dice que la categoría EB-4 de ciertos trabajadores religiosos se extiende hasta el 19 de marzo de 2027.',
      ],
      figure: {
        src: ILLUSTRATION,
        alt: 'Personas con carpetas cerradas esperan en una fila detenida en una sala luminosa.',
        caption:
          'La fila se detuvo en diciembre y avanzó en enero. Puede volver a parar. Ilustración generada con IA.',
        width: 1200,
        height: 675,
      },
      sources: [januaryBulletin],
    },
    {
      heading: 'Los escenarios que mostraba esta página antes de la publicación',
      paragraphs: [
        'El 19 de diciembre, esta página mostraba dónde quedaría cada categoría si se repitiera su último avance. Era aritmética, no un pronóstico.',
      ],
      table: translate(
        { ...januaryScenarios, rows: esCategoryRows(januaryScenarios) },
        ['Categoría', 'Diciembre 2026 (oficial)', 'Si se repite el último avance', 'Qué observar'],
        'Publicado el 19 de diciembre, antes del boletín. Solo aritmética de escenarios: dónde quedaría cada Final Action Date si se repitiera su último avance de este año fiscal.'
      ),
      sources: [novemberBulletin, decemberBulletin],
    },
    {
      heading: 'Cómo quedaron los escenarios frente a las fechas oficiales',
      paragraphs: [
        'Fueron demasiado cautos. Las nueve categorías avanzaron más que el cálculo. Esta página decía que la pausa era el escenario base para EB-1 y EB-2 India, y que un salto de meses sería una sorpresa en EB-2 India. Las dos avanzaron cuatro meses.',
        'La lección es la misma de los meses anteriores. Una fecha concreta es una estimación hasta que el índice oficial muestra el boletín.',
      ],
      table: translate(
        { ...januaryScenarioResults, rows: esCategoryRows(januaryScenarioResults) },
        ['Categoría', 'Escenario', 'Enero 2027 (oficial)', 'Resultado'],
        'La aritmética de escenarios previa a la publicación frente a las Final Action Dates oficiales de enero 2027.'
      ),
      sources: [decemberBulletin, januaryBulletin],
    },
    {
      heading: 'Categorías familiares en enero',
      paragraphs: [
        'F2A es la única categoría familiar que avanzó en el gráfico de Final Action. Avanza un mes hasta el 22 de diciembre de 2026, y un mes hasta el 22 de junio de 2026 para México. F1, F2B, F3 y F4 no cambiaron para ningún país.',
        'F2A sigue "current" para todos los países en el gráfico de Dates for Filing, el que USCIS acepta en enero.',
      ],
      table: translate(
        { ...januaryFamilyMovement, rows: esCategoryRows(januaryFamilyMovement) },
        ['Categoría', 'Diciembre 2026', 'Enero 2027', 'Movimiento'],
        'Final Action Dates familiares, resto del mundo salvo que se indique: diciembre 2026 frente a enero 2027 (oficial).'
      ),
      sources: [decemberBulletin, januaryBulletin, uscisCharts],
    },
    {
      heading: 'Qué deben hacer ahora quienes trabajan con OPT y STEM OPT',
      paragraphs: [
        'El tiempo de la residencia permanente y la autorización de trabajo F-1 corren en relojes distintos. Que una fecha de prioridad quede "current" no extiende un EAD de OPT o STEM OPT, y que un EAD venza no pausa la fecha de prioridad.',
      ],
      numbered: [
        'Compara tu fecha de prioridad con el corte de Dates for Filing de enero para tu categoría y país.',
        'Si es anterior, pregunta al abogado de tu empleador qué necesitaría un paquete de I-485. El aviso de retroceso es una razón para no esperar.',
        'Sigue por separado los recibos del I-765 (OPT o STEM OPT), del I-140 y de cualquier I-485 o I-131. Una actualización en uno no es una decisión en otro.',
        'Mantén al día los reportes en el SEVP Portal diga lo que diga el boletín.',
      ],
      links: [
        { label: 'Cómo seguir un caso I-140 (en inglés)', href: '/blog/i-140-case-status-tracking' },
        { label: 'De OPT a la residencia: EB-2 NIW (en inglés)', href: '/blog/eb2-niw-green-card-opt' },
        { label: 'January 2027 Visa Bulletin: official dates (English version)', href: `/blog/${EN_SLUG}` },
        { label: 'Boletín de visas de diciembre 2026: fechas oficiales', href: '/blog/boletin-de-visas-diciembre-2026-predicciones' },
      ],
    },
  ],
  checklist: [
    'Confirma categoría, país de cargo y fecha de prioridad con el aviso del I-140.',
    'Revisa el corte de Dates for Filing de enero, no solo la Final Action Date.',
    'Si tu fecha es anterior al corte, pregunta a tu abogado sobre presentar en enero.',
    'Guarda el índice del Departamento de Estado y la página de gráficos de USCIS para febrero.',
    'Mantén los plazos de OPT y STEM OPT y los reportes SEVP en su propio calendario.',
  ],
  mistakes: [
    'Leer el gráfico de Final Action cuando USCIS acepta Dates for Filing este mes.',
    'Suponer que una fecha disponible en enero seguirá disponible.',
    'Presentar en diciembre con un corte de enero. El gráfico de enero vale para las solicitudes de enero.',
    'Suponer que una aprobación de I-140 o una fecha de prioridad "current" autoriza a trabajar después de que vence el EAD.',
  ],
  faq: [
    {
      question: '¿Ya salió el Boletín de visas de enero 2027?',
      answer:
        'Sí. El índice del Departamento de Estado muestra el boletín de enero 2027, con fecha interna del 17 de diciembre de 2026, y USCIS ya publicó su elección de gráfico para enero.',
    },
    {
      question: '¿Avanzó EB-2 India en enero 2027?',
      answer:
        'Sí. La Final Action Date de EB-2 India avanzó cuatro meses, del 1 de noviembre de 2013 al 1 de marzo de 2014. Su Date for Filing siguió en el 15 de enero de 2015.',
    },
    {
      question: '¿Avanzó EB-3 India en enero 2027?',
      answer:
        'Sí. La Final Action Date de EB-3 India avanzó cuatro meses, del 22 de enero de 2014 al 22 de mayo de 2014. Su Date for Filing siguió en el 15 de enero de 2015.',
    },
    {
      question: '¿Hubo algún retroceso en enero 2027?',
      answer:
        'Ninguna fecha por empleo ni familiar retrocedió. El boletín sigue diciendo que puede ser necesario un retroceso en los próximos meses para respetar los límites anuales.',
    },
    {
      question: '¿Qué gráfico acepta USCIS en enero 2027?',
      answer:
        'USCIS indica que todas las solicitudes de ajuste de estatus familiares y por empleo deben usar el gráfico de Dates for Filing en enero de 2027.',
    },
    {
      question: '¿Una fecha de prioridad "current" extiende mi OPT o STEM OPT?',
      answer:
        'No. La autorización de OPT y STEM OPT depende de las reglas F-1 y de las fechas del EAD. Un I-485 pendiente o aprobado puede dar lugar a un EAD distinto, pero es otra solicitud con su propio recibo.',
    },
  ],
  sources: [januaryBulletin, decemberBulletin, novemberBulletin, uscisCharts, source.visaBulletin],
  related: [
    { label: 'January 2027 Visa Bulletin: official dates (English)', href: `/blog/${EN_SLUG}` },
    { label: 'Boletín de visas de diciembre 2026: fechas oficiales', href: '/blog/boletin-de-visas-diciembre-2026-predicciones' },
    { label: 'Cómo seguir el estado de un caso de USCIS (en inglés)', href: '/blog/uscis-case-status-tracking-guide' },
  ],
});

export const januaryBulletinArticles: ResearchArticle[] = [
  januaryBulletinPredictions,
  boletinEnero2027Predicciones,
];
