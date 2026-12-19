import { defineArticle, source } from './shared';
import type { ArticleSource, ArticleTable, ResearchArticle } from './types';
import {
  ES_COUNTRY_COLUMNS,
  decemberBulletin,
  decemberDatesForFiling,
  decemberFamilyMovement,
  decemberFinalAction,
  esCategory,
  esRows,
  novemberBulletin,
  novemberToDecember,
  translate,
  uscisCharts,
} from './visa-bulletin-december-2026';

// January 2027 Visa Bulletin outlook, in English and Spanish. Written on
// December 19, 2026, when the State Department index showed December 2026 as
// the current bulletin and the upcoming bulletin as "Coming Soon".
// Every January number is arithmetic on the official November and December
// tables. Rewrite both articles with the official tables on release, and keep
// the slugs so links and rankings stay valid.

const EN_SLUG = 'january-2027-visa-bulletin-predictions';
const ES_SLUG = 'boletin-de-visas-enero-2027-predicciones';
const ILLUSTRATION = `/blog/illustrations/${EN_SLUG}.webp`;

const quarterlyLimit: ArticleSource = {
  label: '8 U.S.C. 1151(a): worldwide level of immigration and the quarterly limit',
  publisher: 'U.S. Government Publishing Office',
  url: 'https://www.govinfo.gov/content/pkg/USCODE-2023-title8/html/USCODE-2023-title8-chap12-subchapII-partI-sec1151.htm',
};

const januaryScenarios: ArticleTable = {
  caption:
    'Scenario arithmetic only: the Final Action Date each category would reach in January 2027 if its last forward step this fiscal year repeated. Not a forecast.',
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

const ES_WATCH: Record<string, string> = {
  'Held since the October reset. A hold is the base case':
    'Sin cambio desde el reinicio de octubre. La pausa es el escenario base',
  'Held in October, November and December': 'Sin cambio en octubre, noviembre y diciembre',
  'Moved 3 weeks in November, then paused': 'Avanzó 3 semanas en noviembre y luego se detuvo',
  'Moved 1 month in November, then paused': 'Avanzó 1 mes en noviembre y luego se detuvo',
  'Moved 2 weeks in November, then paused': 'Avanzó 2 semanas en noviembre y luego se detuvo',
  'Moved 3 months in November, then paused': 'Avanzó 3 meses en noviembre y luego se detuvo',
  'The only category that moved in December': 'La única categoría que avanzó en diciembre',
};

const esScenarioRows = esRows(januaryScenarios.rows).map((row) => [
  esCategory(row[0]),
  row[1],
  row[2].replace('(no step to repeat)', '(sin paso que repetir)'),
  ES_WATCH[row[3]] ?? row[3],
]);

export const januaryBulletinPredictions = defineArticle({
  slug: EN_SLUG,
  hub: 'visa-bulletin',
  lang: 'en',
  translations: { es: ES_SLUG },
  title:
    'January 2027 Visa Bulletin Predictions: EB-1, EB-2 and EB-3 for India, China and Rest of World',
  seoTitle: 'January 2027 Visa Bulletin Predictions: EB-1, EB-2, EB-3',
  description:
    'January 2027 Visa Bulletin predictions built from the official November and December tables: what held, the retrogression warning, release timing, the USCIS chart choice, and what OPT workers should do.',
  category: 'Green Card Outlook',
  tags: [
    'January 2027 Visa Bulletin',
    'Visa Bulletin predictions',
    'EB-2 India',
    'EB-3 India',
    'EB-1 India',
    'Dates for Filing',
  ],
  readTime: '9 min read',
  publishedDate: '2026-12-19',
  modifiedDate: '2026-12-19',
  newsSitemapEligible: true,
  newsPublishedAt: '2026-12-19T17:30:00Z',
  cta: 'green-card',
  image: `/blog/${EN_SLUG}.png`,
  imageAlt:
    'TrackMyOPT cover: January 2027 Visa Bulletin predictions with the December holds for EB-2 and EB-3 India.',
  imageCaption:
    'Cover built from the official November and December 2026 tables. Scenario math, not a forecast.',
  badgeLabel: 'Monthly outlook · updated on release',
  statusNote:
    'Checked December 19, 2026: the State Department index lists December 2026 as the current bulletin and shows the upcoming bulletin as "coming soon". USCIS also lists next month’s charts as "coming soon". This page has no official January 2027 dates yet. Every January number below is arithmetic on the published tables and is labelled that way. We will rewrite this page with the official tables when the bulletin is out.',
  directAnswer:
    'The January 2027 Visa Bulletin was not on the State Department index on December 19, 2026. Until it is, the December dates are the latest official ones: EB-1 India at February 1, 2023, EB-2 India at November 1, 2013 and EB-3 India at January 22, 2014. December held every EB-1, EB-2 and EB-3 date and warned that retrogression may be needed in the coming months. The base case for January is another hold, and a step back is possible. USCIS accepted the Dates for Filing chart in October, November and December. It chooses again for January.',
  keyTakeaways: [
    'December held every EB-1, EB-2 and EB-3 Final Action Date. Only EB-5 China moved, by one month.',
    'The December bulletin says retrogression may be necessary in the coming months. A hold is the base case for January. A step back would not be a surprise.',
    'January 1 starts the second quarter of fiscal year 2027. The law caps each of the first three quarters at 27 percent of the year’s visas. A new quarter does not promise movement.',
    'USCIS accepted the Dates for Filing chart in October, November and December 2026. The January choice is separate.',
    'None of this changes an OPT or STEM OPT EAD date. Track the I-765 and any I-140 or I-485 receipts separately.',
  ],
  sections: [
    {
      heading: 'When the January 2027 Visa Bulletin comes out',
      paragraphs: [
        'The State Department publishes each bulletin in the month before it takes effect, usually around the middle. It does not promise a date. The December 2026 bulletin carries an internal date of November 13.',
        'On December 19, 2026, the official index listed December 2026 as the current bulletin and showed the upcoming bulletin as "coming soon". The USCIS chart page said the same about next month’s charts.',
        'Two pages matter on release day. The State Department bulletin sets the Final Action Dates and the Dates for Filing. USCIS then says, on its own page, which chart adjustment applicants may use that month.',
      ],
      bullets: [
        'Official bulletin index: travel.state.gov, Visa Bulletin.',
        'USCIS chart choice: the Adjustment of Status Filing Charts page, updated after each bulletin.',
        'If a prediction site shows January dates before the index does, they are estimates.',
      ],
      figure: {
        src: ILLUSTRATION,
        alt: 'People with closed folders waiting in a line that has stopped moving in a bright hall.',
        caption:
          'December held almost every employment-based date in place. Illustration generated with AI.',
        width: 1200,
        height: 675,
      },
      sources: [source.visaBulletin, decemberBulletin, uscisCharts],
    },
    {
      heading: 'The December 2026 baseline: official Final Action Dates',
      paragraphs: [
        'Every January scenario starts from the December table. These are the official employment-based Final Action Dates in the December 2026 bulletin. A priority date must be earlier than the listed cutoff. "C" means the category is current for that country.',
      ],
      table: decemberFinalAction,
      sources: [decemberBulletin],
    },
    {
      heading: 'What December did: almost everything held',
      paragraphs: [
        'October opened fiscal year 2027 with a reset. November moved several categories forward. December then held all of them. The one employment-based change was EB-5 China, which advanced one month.',
        'That leaves January with very little recent movement to build on. For most categories the last forward step was in November.',
      ],
      table: novemberToDecember,
      sources: [novemberBulletin, decemberBulletin],
    },
    {
      heading: 'The retrogression warning and the new quarter',
      paragraphs: [
        'Section B of the December bulletin explains the hold. The State Department says immigrant visa issuance rates have decreased, and that it had advanced dates in recent months so that enough applicants could use the fiscal year 2027 visa numbers.',
        'It then warns that retrogression may be necessary in the upcoming months to keep issuances within the annual limits. It adds that categories may become unavailable before the fiscal year ends if annual, category or per-country limits are reached.',
        'January 1 is also the start of the second quarter of fiscal year 2027. The law limits each of the first three quarters to 27 percent of the year’s family and employment visas. A new quarter gives the Department a fresh quarterly limit to work within. It does not mean dates must move.',
        'Put together, the December text points toward caution. A hold fits it. A step back in some categories fits it too. A broad jump forward would not.',
      ],
      sources: [decemberBulletin, quarterlyLimit],
    },
    {
      heading: 'January 2027 scenarios by category',
      paragraphs: [
        'No one outside the State Department knows the January dates before they are published. The honest way to "predict" them is to show where each category lands if its last forward step repeats, and then say why that may not happen.',
        'The table does the arithmetic. In December, none of these steps repeated.',
      ],
      table: januaryScenarios,
      bullets: [
        'EB-2 India: held at November 1, 2013 in October, November and December. A hold is the base case. After the retrogression warning, a jump of months would be a surprise.',
        'EB-1 India: held at February 1, 2023 since the October reset. A hold is the base case here too.',
        'EB-3 India: moved three weeks in November and paused in December. If the November step returns, January would land near February 12, 2014. Another pause is just as consistent.',
        'EB-2 and EB-3 for all other countries: both recovered part of their October retrogression in November, then held in December at April 1, 2025 and June 15, 2024.',
        'China: EB-1 and EB-3 took small steps in November and paused in December. EB-2 China has held at October 1, 2021 all fiscal year. EB-5 China moved one month in December.',
      ],
      note: 'Read these as arithmetic, not odds. The Department allocates numbers month by month against annual, quarterly and per-country limits. A category can hold for months and then jump, or advance and then retrogress.',
      sources: [novemberBulletin, decemberBulletin],
    },
    {
      heading: 'Dates for Filing and the USCIS chart choice',
      paragraphs: [
        'For adjustment of status inside the United States, the chart USCIS selects matters as much as the dates. USCIS accepted the Dates for Filing chart for all family and employment categories in October, November and December 2026.',
        'If USCIS uses Dates for Filing again and the dates hold, the question for an India EB-2 or EB-3 applicant stays the same: is the priority date before January 15, 2015?',
        'If USCIS switches to the Final Action Dates chart, far fewer people can file. At December’s numbers, the India EB-2 cutoff would be November 1, 2013 instead of January 15, 2015.',
        'December’s chart applies to applications filed in December. If your priority date is already before the December Dates for Filing cutoff, ask your attorney whether to file now instead of waiting for January.',
      ],
      table: decemberDatesForFiling,
      sources: [decemberBulletin, uscisCharts],
    },
    {
      heading: 'Family-sponsored categories',
      paragraphs: [
        'Family categories slowed in December after a strong November. F2A moved one month and F4 India moved two months. F1, F2B, F3 and F4 for most countries did not change.',
      ],
      table: decemberFamilyMovement,
      sources: [novemberBulletin, decemberBulletin],
    },
    {
      heading: 'What OPT and STEM OPT workers should do before the release',
      paragraphs: [
        'Green-card timing and F-1 work authorization run on separate clocks. A priority date becoming current does not extend an OPT or STEM OPT EAD, and an EAD expiring does not pause a priority date.',
      ],
      numbered: [
        'Write down your category, country of chargeability and priority date from the I-140 notice. Confirm them with your employer’s attorney.',
        'Compare your priority date with the December Dates for Filing cutoff. If it is earlier, ask the attorney about filing in December.',
        'Save the December tables above so you can compare the January bulletin line by line.',
        'Track the I-765 (OPT or STEM OPT), any I-140 and any I-485 or I-131 receipts separately. Keep SEVP Portal reporting current whatever the bulletin says.',
      ],
      links: [
        { label: 'How to track an I-140 case', href: '/blog/i-140-case-status-tracking' },
        { label: 'I-485 and green card status tracking', href: '/blog/i-485-green-card-status-tracking' },
        { label: 'OPT to green card paths: EB-2 NIW', href: '/blog/eb2-niw-green-card-opt' },
      ],
    },
    {
      heading: 'How this page will be updated',
      paragraphs: [
        'When the State Department publishes the January 2027 bulletin, we will rewrite this page with the official Final Action Dates and Dates for Filing, a December-to-January comparison, and the USCIS chart selection once USCIS posts it.',
        'The scenario table will stay below the official numbers, so you can see how the arithmetic compared with what happened.',
      ],
      links: [
        { label: 'December 2026 Visa Bulletin: official dates', href: '/blog/december-2026-visa-bulletin-predictions' },
        { label: 'November 2026 Visa Bulletin: official dates vs predictions', href: '/blog/november-2026-visa-bulletin-predictions-opt-workers' },
      ],
    },
  ],
  checklist: [
    'Confirm category, chargeability and priority date from the I-140 notice.',
    'Check the December Dates for Filing cutoff while the December window is open.',
    'Bookmark the State Department index and the USCIS chart page.',
    'Compare January line by line against the December tables above.',
    'Keep OPT and STEM OPT deadlines and SEVP reporting on their own calendar.',
  ],
  mistakes: [
    'Sharing a scenario date as if it were an official January cutoff.',
    'Waiting for January when your date is already inside the December filing window.',
    'Checking the State Department bulletin but not the USCIS chart selection.',
    'Assuming an I-140 approval or a current priority date authorizes work after an EAD expires.',
  ],
  faq: [
    {
      question: 'When will the January 2027 Visa Bulletin be released?',
      answer:
        'The State Department has not announced a date. Bulletins usually appear around the middle of the month before they take effect. The January 2027 bulletin was not on the official index on December 19, 2026. Check the index, not a prediction site.',
    },
    {
      question: 'Will EB-2 India move in January 2027?',
      answer:
        'It cannot be known before publication. EB-2 India held at November 1, 2013 in October, November and December. A hold fits the pattern and the retrogression warning. A jump of months does not.',
    },
    {
      question: 'Will EB-3 India advance in January 2027?',
      answer:
        'EB-3 India moved three weeks in November and held at January 22, 2014 in December. If the November step returns, January would land near February 12, 2014. A second pause is just as consistent.',
    },
    {
      question: 'Will dates retrogress in January 2027?',
      answer:
        'It is possible. The December bulletin says retrogression may be necessary in the upcoming months to stay within the annual limits. It does not name a month.',
    },
    {
      question: 'Which chart will USCIS use in January 2027?',
      answer:
        'USCIS has not said. It used the Dates for Filing chart for family and employment adjustment filings in October, November and December 2026. On December 19 its page listed next month’s charts as "coming soon".',
    },
    {
      question: 'Does a current priority date extend my OPT or STEM OPT?',
      answer:
        'No. OPT and STEM OPT authorization depend on the F-1 rules and the EAD dates. A pending or approved I-485 can lead to a separate EAD, but that is a different application with its own receipt.',
    },
  ],
  sources: [decemberBulletin, novemberBulletin, uscisCharts, quarterlyLimit, source.visaBulletin],
  related: [
    { label: 'December 2026 Visa Bulletin: official dates', href: '/blog/december-2026-visa-bulletin-predictions' },
    { label: 'November 2026 Visa Bulletin: official dates vs predictions', href: '/blog/november-2026-visa-bulletin-predictions-opt-workers' },
    { label: 'I-140 case status tracking', href: '/blog/i-140-case-status-tracking' },
    { label: 'Boletín de visas de enero 2027: predicciones (en español)', href: `/blog/${ES_SLUG}` },
  ],
});

export const boletinEnero2027Predicciones = defineArticle({
  slug: ES_SLUG,
  hub: 'visa-bulletin',
  lang: 'es',
  translations: { en: EN_SLUG },
  title:
    'Boletín de visas de enero 2027: predicciones para EB-1, EB-2 y EB-3 (India, China y resto del mundo)',
  seoTitle: 'Boletín de visas enero 2027: predicciones EB-1, EB-2, EB-3',
  description:
    'Predicciones del Boletín de visas de enero 2027 con las tablas oficiales de noviembre y diciembre: qué se mantuvo, el aviso de retroceso, cuándo sale y qué gráfico usa USCIS.',
  category: 'Boletín de visas',
  tags: [
    'boletín de visas enero 2027',
    'boletin de visas enero 2027 predicciones',
    'fechas de prioridad',
    'EB-2 India',
    'EB-3',
    'Dates for Filing',
  ],
  readTime: '9 min de lectura',
  publishedDate: '2026-12-19',
  modifiedDate: '2026-12-19',
  newsSitemapEligible: true,
  newsPublishedAt: '2026-12-19T17:30:00Z',
  cta: 'green-card',
  image: `/blog/${ES_SLUG}.png`,
  imageAlt:
    'Portada de TrackMyOPT: predicciones del Boletín de visas de enero 2027 con las pausas de diciembre para EB-2 y EB-3 India.',
  imageCaption:
    'Portada hecha con las tablas oficiales de noviembre y diciembre de 2026. Son escenarios, no un pronóstico.',
  badgeLabel: 'Panorama mensual · se actualiza al publicarse',
  reviewLabel: 'Revisado con las tablas oficiales del Departamento de Estado',
  statusNote:
    'Revisado el 19 de diciembre de 2026: el índice del Departamento de Estado muestra diciembre 2026 como el boletín vigente y el siguiente como "próximamente". USCIS también indica los gráficos del mes siguiente como "próximamente". Esta página todavía no tiene fechas oficiales de enero 2027. Cada cifra de enero es un cálculo sobre las tablas publicadas y está marcada así. Reescribiremos esta página con las tablas oficiales cuando salga el boletín.',
  directAnswer:
    'El Boletín de visas de enero 2027 no estaba en el índice del Departamento de Estado el 19 de diciembre de 2026. Hasta que aparezca, las fechas de diciembre son las últimas oficiales: EB-1 India en el 1 de febrero de 2023, EB-2 India en el 1 de noviembre de 2013 y EB-3 India en el 22 de enero de 2014. Diciembre mantuvo todas las fechas de EB-1, EB-2 y EB-3 y advirtió que puede ser necesario un retroceso en los próximos meses. El escenario base para enero es otra pausa, y un paso atrás es posible. USCIS aceptó el gráfico de Dates for Filing en octubre, noviembre y diciembre. Para enero vuelve a elegir.',
  keyTakeaways: [
    'Diciembre mantuvo todas las Final Action Dates de EB-1, EB-2 y EB-3. Solo avanzó EB-5 China, un mes.',
    'El boletín de diciembre dice que puede ser necesario un retroceso en los próximos meses. La pausa es el escenario base para enero. Un paso atrás no sería una sorpresa.',
    'El 1 de enero empieza el segundo trimestre del año fiscal 2027. La ley limita cada uno de los tres primeros trimestres al 27 por ciento de las visas del año. Un trimestre nuevo no promete avances.',
    'USCIS aceptó el gráfico de Dates for Filing en octubre, noviembre y diciembre de 2026. La elección de enero es aparte.',
    'Nada de esto cambia la fecha de un EAD de OPT o STEM OPT. Sigue por separado el I-765 y cualquier recibo de I-140 o I-485.',
  ],
  sections: [
    {
      heading: 'Cuándo sale el Boletín de visas de enero 2027',
      paragraphs: [
        'El Departamento de Estado publica cada boletín en el mes anterior al que corresponde, normalmente hacia la mitad. No promete una fecha. El boletín de diciembre 2026 lleva fecha interna del 13 de noviembre.',
        'El 19 de diciembre de 2026, el índice oficial mostraba diciembre 2026 como el boletín vigente y el siguiente como "próximamente". La página de gráficos de USCIS decía lo mismo de los gráficos del mes siguiente.',
        'El día de la publicación importan dos páginas. El boletín del Departamento de Estado fija las Final Action Dates (fechas de acción final) y las Dates for Filing (fechas para presentar). Después USCIS indica, en su propia página, qué gráfico pueden usar ese mes quienes piden el ajuste de estatus.',
      ],
      bullets: [
        'Índice oficial del boletín: travel.state.gov, Visa Bulletin.',
        'Elección de gráfico de USCIS: la página Adjustment of Status Filing Charts, que se actualiza después de cada boletín.',
        'Si un sitio de predicciones muestra fechas de enero antes que el índice, son estimaciones.',
      ],
      figure: {
        src: ILLUSTRATION,
        alt: 'Personas con carpetas cerradas esperan en una fila detenida en una sala luminosa.',
        caption:
          'Diciembre mantuvo en su lugar casi todas las fechas por empleo. Ilustración generada con IA.',
        width: 1200,
        height: 675,
      },
      sources: [source.visaBulletin, decemberBulletin, uscisCharts],
    },
    {
      heading: 'El punto de partida: Final Action Dates oficiales de diciembre 2026',
      paragraphs: [
        'Todos los escenarios de enero parten de la tabla de diciembre. Estas son las Final Action Dates por empleo del boletín de diciembre 2026. La fecha de prioridad debe ser anterior a la fecha indicada. "C" significa "current" (disponible para todas las fechas).',
      ],
      table: translate(
        { ...decemberFinalAction, rows: esRows(decemberFinalAction.rows) },
        ES_COUNTRY_COLUMNS,
        'Boletín de visas de diciembre 2026, Final Action Dates por empleo (oficial). "C" = current.'
      ),
      sources: [decemberBulletin],
    },
    {
      heading: 'Qué hizo diciembre: casi todo se mantuvo',
      paragraphs: [
        'Octubre abrió el año fiscal 2027 con un reinicio. Noviembre adelantó varias categorías. Diciembre las mantuvo todas. El único cambio por empleo fue EB-5 China, que avanzó un mes.',
        'Por eso enero tiene muy poco movimiento reciente en que apoyarse. En la mayoría de las categorías, el último avance fue en noviembre.',
      ],
      table: translate(
        { ...novemberToDecember, rows: esRows(novemberToDecember.rows).map((row) => [esCategory(row[0]), ...row.slice(1)]) },
        ['Categoría', 'Noviembre 2026', 'Diciembre 2026', 'Movimiento'],
        'Final Action Dates por empleo: noviembre 2026 frente a diciembre 2026 (oficial).'
      ),
      sources: [novemberBulletin, decemberBulletin],
    },
    {
      heading: 'El aviso de retroceso y el trimestre nuevo',
      paragraphs: [
        'La sección B del boletín de diciembre explica la pausa. El Departamento de Estado dice que el ritmo de emisión de visas de inmigrante ha bajado y que en los últimos meses había adelantado fechas para que suficientes solicitantes usaran los números de visa del año fiscal 2027.',
        'Después advierte que puede ser necesario un retroceso en los próximos meses para mantener las emisiones dentro de los límites anuales. Añade que algunas categorías pueden quedar no disponibles antes de que termine el año fiscal si se alcanzan los límites anuales, por categoría o por país.',
        'El 1 de enero también empieza el segundo trimestre del año fiscal 2027. La ley limita cada uno de los tres primeros trimestres al 27 por ciento de las visas familiares y por empleo del año. Un trimestre nuevo le da al Departamento un límite trimestral nuevo. No significa que las fechas deban avanzar.',
        'En conjunto, el texto de diciembre apunta a la cautela. Una pausa encaja. Un paso atrás en algunas categorías también. Un avance amplio no.',
      ],
      sources: [decemberBulletin, quarterlyLimit],
    },
    {
      heading: 'Escenarios de enero 2027 por categoría',
      paragraphs: [
        'Nadie fuera del Departamento de Estado conoce las fechas de enero antes de que se publiquen. La forma honesta de "predecirlas" es mostrar dónde queda cada categoría si se repite su último avance, y luego explicar por qué puede no pasar.',
        'La tabla hace el cálculo. En diciembre no se repitió ninguno de esos pasos.',
      ],
      table: translate(
        { ...januaryScenarios, rows: esScenarioRows },
        ['Categoría', 'Diciembre 2026 (oficial)', 'Si se repite el último avance', 'Qué observar'],
        'Solo aritmética de escenarios: la Final Action Date que alcanzaría cada categoría en enero 2027 si se repitiera su último avance de este año fiscal. No es un pronóstico.'
      ),
      bullets: [
        'EB-2 India: se mantuvo en el 1 de noviembre de 2013 en octubre, noviembre y diciembre. La pausa es el escenario base. Después del aviso de retroceso, un salto de meses sería una sorpresa.',
        'EB-1 India: sigue en el 1 de febrero de 2023 desde el reinicio de octubre. Aquí también la pausa es el escenario base.',
        'EB-3 India: avanzó tres semanas en noviembre y se detuvo en diciembre. Si vuelve el paso de noviembre, enero quedaría cerca del 12 de febrero de 2014. Otra pausa encaja igual.',
        'EB-2 y EB-3 para el resto del mundo: las dos recuperaron en noviembre parte del retroceso de octubre y en diciembre se mantuvieron en el 1 de abril de 2025 y el 15 de junio de 2024.',
        'China: EB-1 y EB-3 dieron pasos pequeños en noviembre y se detuvieron en diciembre. EB-2 China lleva todo el año fiscal en el 1 de octubre de 2021. EB-5 China avanzó un mes en diciembre.',
      ],
      note: 'Léelo como aritmética, no como probabilidades. El Departamento asigna números mes a mes según límites anuales, trimestrales y por país. Una categoría puede quedarse quieta varios meses y luego saltar, o avanzar y luego retroceder.',
      sources: [novemberBulletin, decemberBulletin],
    },
    {
      heading: 'Dates for Filing y la elección de gráfico de USCIS',
      paragraphs: [
        'Para el ajuste de estatus dentro de Estados Unidos, el gráfico que elige USCIS importa tanto como las fechas. USCIS aceptó el gráfico de Dates for Filing para todas las categorías familiares y por empleo en octubre, noviembre y diciembre de 2026.',
        'Si USCIS vuelve a usar Dates for Filing y las fechas se mantienen, la pregunta para EB-2 o EB-3 de India sigue igual: ¿la fecha de prioridad es anterior al 15 de enero de 2015?',
        'Si USCIS cambia al gráfico de Final Action Dates, muchas menos personas pueden presentar. Con las cifras de diciembre, el corte de EB-2 India sería el 1 de noviembre de 2013 en lugar del 15 de enero de 2015.',
        'El gráfico de diciembre vale para las solicitudes presentadas en diciembre. Si tu fecha de prioridad ya es anterior al corte de Dates for Filing de diciembre, pregunta a tu abogado si conviene presentar ahora en vez de esperar a enero.',
      ],
      table: translate(
        { ...decemberDatesForFiling, rows: esRows(decemberDatesForFiling.rows) },
        ['Categoría', 'Resto del mundo', 'China', 'India'],
        'Boletín de visas de diciembre 2026, Dates for Filing por empleo (oficial). USCIS acepta este gráfico para las solicitudes de ajuste de diciembre.'
      ),
      sources: [decemberBulletin, uscisCharts],
    },
    {
      heading: 'Categorías familiares',
      paragraphs: [
        'Las categorías familiares frenaron en diciembre después de un noviembre fuerte. F2A avanzó un mes y F4 India avanzó dos meses. F1, F2B, F3 y F4 para la mayoría de países no cambiaron.',
      ],
      table: translate(
        { ...decemberFamilyMovement, rows: esRows(decemberFamilyMovement.rows).map((row) => [esCategory(row[0]), ...row.slice(1)]) },
        ['Categoría', 'Noviembre 2026', 'Diciembre 2026', 'Movimiento'],
        'Final Action Dates familiares, resto del mundo salvo que se indique: noviembre 2026 frente a diciembre 2026 (oficial).'
      ),
      sources: [novemberBulletin, decemberBulletin],
    },
    {
      heading: 'Qué deben hacer quienes trabajan con OPT y STEM OPT antes de la publicación',
      paragraphs: [
        'El tiempo de la residencia permanente y la autorización de trabajo F-1 corren en relojes distintos. Que una fecha de prioridad quede "current" no extiende un EAD de OPT o STEM OPT, y que un EAD venza no pausa la fecha de prioridad.',
      ],
      numbered: [
        'Anota tu categoría, país de cargo y fecha de prioridad con el aviso del I-140. Confírmalos con el abogado de tu empleador.',
        'Compara tu fecha de prioridad con el corte de Dates for Filing de diciembre. Si es anterior, pregunta al abogado sobre presentar en diciembre.',
        'Guarda las tablas de diciembre de arriba para comparar el boletín de enero línea por línea.',
        'Sigue por separado los recibos del I-765 (OPT o STEM OPT), del I-140 y de cualquier I-485 o I-131. Mantén al día los reportes en el SEVP Portal diga lo que diga el boletín.',
      ],
      links: [
        { label: 'Cómo seguir un caso I-140 (en inglés)', href: '/blog/i-140-case-status-tracking' },
        { label: 'De OPT a la residencia: EB-2 NIW (en inglés)', href: '/blog/eb2-niw-green-card-opt' },
      ],
    },
    {
      heading: 'Cómo se actualizará esta página',
      paragraphs: [
        'Cuando el Departamento de Estado publique el boletín de enero 2027, reescribiremos esta página con las Final Action Dates y las Dates for Filing oficiales, una comparación de diciembre a enero y la elección de gráfico de USCIS cuando USCIS la publique.',
        'La tabla de escenarios quedará debajo de las cifras oficiales, para que veas cómo salió el cálculo frente a lo que pasó.',
        'La versión en inglés de esta guía contiene las mismas tablas y se actualiza al mismo tiempo.',
      ],
      links: [
        { label: 'January 2027 Visa Bulletin predictions (English version)', href: `/blog/${EN_SLUG}` },
        { label: 'Boletín de visas de diciembre 2026: fechas oficiales', href: '/blog/boletin-de-visas-diciembre-2026-predicciones' },
      ],
    },
  ],
  checklist: [
    'Confirma categoría, país de cargo y fecha de prioridad con el aviso del I-140.',
    'Revisa el corte de Dates for Filing de diciembre mientras siga abierta la ventana de diciembre.',
    'Guarda el índice del Departamento de Estado y la página de gráficos de USCIS.',
    'Compara enero línea por línea con las tablas de diciembre de arriba.',
    'Mantén los plazos de OPT y STEM OPT y los reportes SEVP en su propio calendario.',
  ],
  mistakes: [
    'Compartir una fecha de escenario como si fuera un corte oficial de enero.',
    'Esperar a enero cuando tu fecha ya entra en la ventana de presentación de diciembre.',
    'Revisar el boletín del Departamento de Estado pero no la elección de gráfico de USCIS.',
    'Suponer que una aprobación de I-140 o una fecha de prioridad "current" autoriza a trabajar después de que vence el EAD.',
  ],
  faq: [
    {
      question: '¿Cuándo sale el Boletín de visas de enero 2027?',
      answer:
        'El Departamento de Estado no ha anunciado una fecha. Los boletines suelen aparecer hacia la mitad del mes anterior al que corresponden. El boletín de enero 2027 no estaba en el índice oficial el 19 de diciembre de 2026. Revisa el índice, no un sitio de predicciones.',
    },
    {
      question: '¿Avanzará EB-2 India en enero 2027?',
      answer:
        'No se puede saber antes de la publicación. EB-2 India se mantuvo en el 1 de noviembre de 2013 en octubre, noviembre y diciembre. Una pausa encaja con el patrón y con el aviso de retroceso. Un salto de meses no.',
    },
    {
      question: '¿Avanzará EB-3 India en enero 2027?',
      answer:
        'EB-3 India avanzó tres semanas en noviembre y en diciembre se mantuvo en el 22 de enero de 2014. Si vuelve el paso de noviembre, enero quedaría cerca del 12 de febrero de 2014. Una segunda pausa encaja igual.',
    },
    {
      question: '¿Habrá un retroceso en enero 2027?',
      answer:
        'Es posible. El boletín de diciembre dice que puede ser necesario un retroceso en los próximos meses para respetar los límites anuales. No dice en qué mes.',
    },
    {
      question: '¿Qué gráfico usará USCIS en enero 2027?',
      answer:
        'USCIS no lo ha dicho. Usó el gráfico de Dates for Filing para las solicitudes de ajuste familiares y por empleo en octubre, noviembre y diciembre de 2026. El 19 de diciembre su página indicaba los gráficos del mes siguiente como "próximamente".',
    },
    {
      question: '¿Una fecha de prioridad "current" extiende mi OPT o STEM OPT?',
      answer:
        'No. La autorización de OPT y STEM OPT depende de las reglas F-1 y de las fechas del EAD. Un I-485 pendiente o aprobado puede dar lugar a un EAD distinto, pero es otra solicitud con su propio recibo.',
    },
  ],
  sources: [decemberBulletin, novemberBulletin, uscisCharts, quarterlyLimit, source.visaBulletin],
  related: [
    { label: 'January 2027 Visa Bulletin predictions (English)', href: `/blog/${EN_SLUG}` },
    { label: 'Boletín de visas de diciembre 2026: fechas oficiales', href: '/blog/boletin-de-visas-diciembre-2026-predicciones' },
    { label: 'Cómo seguir el estado de un caso de USCIS (en inglés)', href: '/blog/uscis-case-status-tracking-guide' },
  ],
});

export const januaryBulletinArticles: ResearchArticle[] = [
  januaryBulletinPredictions,
  boletinEnero2027Predicciones,
];
