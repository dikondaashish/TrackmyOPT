import {
  fixedAdmissionCourtOrder,
  fixedAdmissionLitigation,
  fixedAdmissionVacatur,
  uscisVacaturAlert,
} from './editorial-refreshes';
import { defineArticle, source, standardRelated } from './shared';
import {
  novemberBulletin,
  novemberDatesForFiling,
  novemberFinalAction,
  octoberBulletin,
  octoberToNovember,
  uscisCharts,
} from './visa-bulletin-december-2026';
import type { ArticleSource } from './types';

import { octoberNewsArticles } from './october-news';
import { octoberPolicyNewsArticles } from './october-policy-news';
import { h1bFeeOctoberArticle } from './h1b-fees-october';

const septemberBulletin: ArticleSource = {
  label: 'Visa Bulletin for September 2026',
  publisher: 'U.S. Department of State',
  url: 'https://travel.state.gov/content/travel/en/legal/visa-law0/visa-bulletin/2026/visa-bulletin-for-september-2026.html',
};

export const currentUpdateArticles = [
  ...octoberPolicyNewsArticles,
  ...octoberNewsArticles,
  defineArticle({
    slug: 'november-2026-visa-bulletin-predictions-opt-workers',
    translations: { ko: 'visa-bulletin-november-2026-korean' },
    hub: 'visa-bulletin',
    title:
      'November 2026 Visa Bulletin: Official Dates vs the Predictions for EB-1, EB-2 and EB-3 India',
    seoTitle: 'November 2026 Visa Bulletin: Official Dates vs Predictions',
    description:
      'The official November 2026 Visa Bulletin is out. Final Action Dates and Dates for Filing for EB-1, EB-2 and EB-3 India, what moved from October, which chart USCIS accepted, and what OPT workers do next.',
    category: 'Green Card Outlook',
    tags: [
      'November 2026 Visa Bulletin',
      'Visa Bulletin Predictions',
      'EB-1 India',
      'EB-2 India',
      'EB-3 India',
      'OPT Workers',
    ],
    readTime: '9 min read',
    publishedDate: '2026-09-01',
    modifiedDate: '2026-11-08',
    newsSitemapEligible: true,
    newsPublishedAt: '2026-09-01T14:00:00Z',
    cta: 'green-card',
    image: '/blog/august-2026-visa-bulletin-opt-workers.png',
    imageAlt:
      'Calendar and abstract employment-based priority-date timelines showing a stopped category',
    badgeLabel: 'Updated with the official bulletin',
    statusNote:
      'Updated November 8, 2026: the State Department has published the November 2026 bulletin (internal date October 5, 2026) and USCIS accepted the Dates for Filing chart for all family and employment categories in November. The tables below are the official numbers. The pre-release scenarios this page carried in September and October are summarised in one section so readers can see how they compared.',
    directAnswer:
      'The November 2026 Visa Bulletin holds EB-1 India at February 1, 2023 and EB-2 India at November 1, 2013, and moves EB-3 India three weeks to January 22, 2014. EB-2 and EB-3 for all other countries recovered part of their October retrogression, to April 1, 2025 and June 15, 2024. Dates for Filing for India did not change: July 1, 2024 for EB-1 and January 15, 2015 for EB-2 and EB-3, and USCIS accepted that chart for November adjustment filings.',
    keyTakeaways: [
      'EB-1 and EB-2 India held in November; EB-3 India advanced three weeks.',
      'Rest-of-world EB-2 (+3 months) and EB-3 (+1 month) recovered some of the October retrogression.',
      'USCIS accepted the Dates for Filing chart for November, so India EB-2 and EB-3 applicants with priority dates before January 15, 2015 could file I-485.',
      'OPT and STEM OPT EAD deadlines are unaffected by any of this.',
    ],
    sections: [
      {
        heading: 'November 2026 official Final Action Dates',
        paragraphs: [
          'These are the employment-based Final Action Dates printed in the November 2026 bulletin. A priority date must be earlier than the listed cutoff. "C" means the category is current for that country.',
        ],
        table: novemberFinalAction,
        sources: [novemberBulletin],
      },
      {
        heading: 'What changed from October to November',
        paragraphs: [
          'October opened fiscal year 2027 with the annual reset. November is the first month that shows how the Department is pacing demand under the new limits. India’s EB-1 and EB-2 held, EB-3 India took a small step, China moved in EB-1 and EB-3, and the rest-of-world EB-2 and EB-3 categories, which October had retrogressed, recovered part of the lost ground.',
        ],
        table: octoberToNovember,
        sources: [octoberBulletin, novemberBulletin],
      },
      {
        heading: 'Dates for Filing and the USCIS chart choice',
        paragraphs: [
          'USCIS announced that for November 2026 all family-sponsored and all employment-based adjustment applicants must use the Dates for Filing chart. For India that means EB-1 at July 1, 2024 and EB-2 and EB-3 at January 15, 2015, unchanged from October. If your priority date is earlier than the relevant cutoff and you are otherwise eligible, counsel can confirm whether an I-485 filing in the November window makes sense.',
        ],
        table: novemberDatesForFiling,
        sources: [novemberBulletin, uscisCharts],
      },
      {
        heading: 'How the pre-release scenarios compared',
        paragraphs: [
          'Before the release this page described three scenarios without probabilities: dates hold, dates advance, dates retrogress. For India the "hold" scenario is what happened in EB-1 and EB-2, and EB-3 India fell under "small advance". For the rest of the world the "advance" scenario happened in EB-2 and EB-3 after the October retrogression. No category that mattered to OPT workers retrogressed in November.',
          'The lesson for December is the same one this page gave in October: a prediction site’s specific cutoff is a guess until the index shows the bulletin, and the useful preparation is having your own category, chargeability and priority date ready to compare line by line.',
        ],
        links: [
          {
            label: 'December 2026 Visa Bulletin: official dates',
            href: '/blog/december-2026-visa-bulletin-predictions',
          },
        ],
      },
      {
        heading: 'What OPT and STEM OPT workers should do now',
        paragraphs: [
          'Keep the I-140 record, priority date and chargeability where you can find them, and keep the OPT or STEM OPT EAD dates on the same page. A priority date reaching the Dates for Filing cutoff can open an I-485 filing window with its own EAD and advance parole applications; it does not extend the F-1 work authorization you have today. STEM extension filing, unemployment-day counting and H-1B cap-gap planning continue regardless of the bulletin.',
        ],
        numbered: [
          'Compare your priority date against the November Dates for Filing cutoff for your category and country.',
          'If it is earlier, ask employer counsel what an I-485 package would need before the December bulletin changes the picture.',
          'Track I-765, I-140 and any I-485 or I-131 receipts separately; an update on one is not a decision on another.',
          'Bookmark the State Department index and the USCIS chart page for the December release.',
        ],
        links: [
          {
            label: 'How to track an I-140 case',
            href: '/blog/i-140-case-status-tracking',
          },
          {
            label: 'H-1B cap-gap rules',
            href: '/blog/h1b-cap-gap-extension',
          },
        ],
      },
    ],
    checklist: [
      'Confirm category, chargeability and priority date from the I-140 notice.',
      'Check the November Dates for Filing cutoff, not only the Final Action Date.',
      'Track OPT or STEM OPT EAD expiration separately from the priority date.',
      'Check USCIS chart selection each month, not only the State Department bulletin.',
    ],
    mistakes: [
      'Reading the Final Action chart when USCIS accepted Dates for Filing that month.',
      'Assuming an approved I-140 extends OPT or authorizes work.',
      'Ignoring STEM reporting while refreshing prediction forums daily.',
    ],
    faq: [
      {
        question: 'Has the November 2026 Visa Bulletin been released?',
        answer:
          'Yes. The State Department index lists the November 2026 bulletin, dated internally October 5, 2026, and USCIS has posted its November chart selection.',
      },
      {
        question: 'Did EB-2 India move in November 2026?',
        answer:
          'No. The EB-2 India Final Action Date stayed at November 1, 2013, the same as October. Its Date for Filing stayed at January 15, 2015.',
      },
      {
        question: 'Did EB-3 India move in November 2026?',
        answer:
          'Yes, by three weeks: from January 1, 2014 in October to January 22, 2014 in November for the Final Action Date. The Date for Filing stayed at January 15, 2015.',
      },
      {
        question: 'Which chart did USCIS accept for November 2026?',
        answer:
          'USCIS accepted the Dates for Filing chart for all family-sponsored and employment-based adjustment of status filings in November 2026.',
      },
      {
        question: 'Do Visa Bulletin dates affect my OPT EAD?',
        answer:
          'No. OPT and STEM OPT authorization follow F-1 rules and your EAD dates. A priority date becoming current does not extend OPT.',
      },
    ],
    sources: [
      novemberBulletin,
      octoberBulletin,
      uscisCharts,
      source.visaBulletin,
    ],
    related: [
      {
        label: 'December 2026 Visa Bulletin: official dates',
        href: '/blog/december-2026-visa-bulletin-predictions',
      },
      {
        label: 'October 2026 fiscal-year reset guide',
        href: '/blog/october-2026-visa-bulletin-fiscal-year-reset',
      },
      {
        label: 'September 2026 Visa Bulletin: official dates',
        href: '/blog/september-2026-visa-bulletin-opt-workers',
      },
    ],
  }),
  defineArticle({
    slug: 'september-2026-f1-fixed-admission-rule-opt',
    hub: 'policy-news',
    title:
      'F-1 Duration of Status Rule Vacated: What OPT Students Should Do Now',
    seoTitle: 'F-1 Duration of Status Rule Vacated: OPT and Travel',
    description:
      'A federal court vacated the DHS fixed-admission rule on November 16, 2026. Duration of Status stays in place. See what that means for OPT filing, grace periods and travel.',
    category: 'F-1 Policy Update',
    tags: [
      'Duration of Status',
      'F-1 rule vacated',
      'OPT filing deadline',
      'I-94',
      'September 2026 F-1 rule',
    ],
    readTime: '6 min read',
    publishedDate: '2026-09-15',
    modifiedDate: '2026-12-18',
    newsSitemapEligible: false,
    cta: 'dashboard',
    image: '/blog/september-2026-f1-fixed-admission-rule-opt.svg',
    imageAlt:
      'TrackMyOPT illustration of the F-1 Duration of Status court update',
    imageCaption:
      'TrackMyOPT illustration: check the current court status before acting on a published rule.',
    statusNote:
      'Checked December 18, 2026: on November 16 the court vacated the final rule in full. The rule never took effect. The plaintiffs’ case page (updated December 14) says the government has not appealed that judgment but still can. This is a dated update, not a guarantee that nothing will change.',
    directAnswer:
      'The DHS fixed-admission rule is not in effect. A federal court postponed it on September 14, 2026, one day before its start date, and vacated it in full on November 16, 2026. F-1 students are still admitted for Duration of Status, the 60-day grace period still applies, and no new extension-of-stay filing is required. DHS says it disagrees and is considering next steps, so check current guidance before you file or travel.',
    keyTakeaways: [
      'The rule was vacated on November 16, 2026. It never took effect.',
      'Duration of Status, the 60-day grace period and the usual OPT filing windows still apply.',
      'USCIS still accepts the earlier Form I-765 and Form I-539 editions, not the 09/15/26 editions.',
      'DHS can still appeal. Check the status again before a filing or a trip.',
    ],
    sections: [
      {
        heading: 'What the court decided on November 16',
        paragraphs: [
          'DHS published the final rule on July 17, 2026, with a planned start date of September 15. On September 14, the U.S. District Court for the District of Massachusetts postponed that start date while the case continued.',
          'On November 16, 2026, Judge F. Dennis Saylor IV granted the plaintiffs’ motion for summary judgment and vacated the rule under the Administrative Procedure Act. The order calls the rule arbitrary and capricious. It sets aside the whole rule, including the fixed admission periods and the new extension-of-stay process.',
          'The judge declined to leave the rule in place while DHS reworked it. The order notes that the current system has existed for decades and that the new rule had not gone into effect.',
        ],
        sources: [fixedAdmissionVacatur, fixedAdmissionCourtOrder],
      },
      {
        heading: 'What USCIS and DHS say now',
        paragraphs: [
          'USCIS posted an alert on its Form I-765 and Form I-539 pages about the November 16 order. It says DHS strongly disagrees with the order and is contemplating next steps.',
          'The same alert says USCIS continues to accept the 08/28/24 edition of Form I-539 and the 08/21/25 edition of Form I-765. It is not accepting the 09/15/26 editions until further notice. Check the edition date on the form before you file.',
        ],
        sources: [uscisVacaturAlert],
      },
      {
        heading: 'Can DHS appeal?',
        paragraphs: [
          'Yes. The plaintiffs’ case page, updated December 14, 2026, says the government has not yet appealed the November 16 judgment but may still do so.',
          'An earlier appeal concerned the September 14 order. The same page says both sides told the First Circuit that this earlier appeal appears moot, and that the government is considering dismissing it. That does not stop a new appeal of the final judgment.',
          'The case page is a status report from a party to the case. The court order and the USCIS alert are the primary sources, and all three are linked below.',
        ],
        sources: [fixedAdmissionLitigation],
      },
      {
        heading: 'What OPT students should do now',
        paragraphs: [
          'Keep following the rules that apply to your status today: authorized employment, OPT or STEM OPT reporting, and accurate address and document records. The court order does not excuse any of them.',
          'Do not file an extension of stay only because an old article says the 2026 rule requires one. You may still need a filing for a separate reason, so ask your DSO or a qualified immigration attorney about your own case.',
          'For OPT planning, use the usual windows. USCIS must receive a post-completion OPT I-765 no later than 60 days after the program end date and within 30 days of the DSO recommendation. Confirm your dates with your DSO.',
        ],
        sources: [uscisVacaturAlert],
        links: [
          {
            label: 'OPT filing timing with May and December examples',
            href: '/blog/spring-graduates-opt-application-timing-2026',
          },
          {
            label: 'The 60-day grace period',
            href: '/blog/60-day-grace-period-f1-students',
          },
        ],
      },
      {
        heading: 'Why older articles and regulation text can mislead',
        paragraphs: [
          'Many articles from July to November 2026 describe the rule as upcoming, in effect or only paused. Check the date of anything you read. A published final rule and a rule in effect are different things.',
          'Some online copies of the regulations may still show the text the rule added, including 30-day limits. That text comes from a vacated rule. Use the USCIS form pages and your school’s current instructions.',
        ],
        links: [
          {
            label: 'DHS published final rule (vacated)',
            href: 'https://www.govinfo.gov/content/pkg/FR-2026-07-17/html/2026-14439.htm',
          },
        ],
      },
      {
        heading: 'Example: Jordan reads an old four-year-limit headline',
        paragraphs: [
          'Fictional example: Jordan is preparing a December graduation OPT application. An old headline says all F-1 students must switch to a fixed admission period and file an extension.',
          'Jordan checks the date and finds the article was written before the November 16 order. Jordan asks the international office for current guidance and checks the I-94 and school records. The filing plan follows the rules in force today.',
          'If a later court order changes the situation, Jordan will review the plan again. The useful habit is to check the source and its date at the point of action.',
        ],
      },
      {
        heading: 'Travel still needs its own document review',
        paragraphs: [
          'The court order is not a promise of admission after international travel. Review your passport, visa where required, I-20 travel signature, EAD or other OPT documents, and I-94. Visa processing and other travel restrictions apply independently of this case.',
          'Ask your DSO about your stage of OPT or STEM OPT before leaving. A pending application, a missing EAD or a change in employment can change the advice.',
          'After entry, check the I-94 record CBP issued and ask for a correction through the proper process if it is wrong. TrackMyOPT can help you organize dates and reminders. It does not decide admissibility or change the official record.',
        ],
        links: [
          {
            label: 'Travel on OPT: documents and questions',
            href: '/blog/can-you-travel-on-opt-complete-guide',
          },
        ],
      },
    ],
    checklist: [
      'Read the dated court-status update above.',
      'Confirm current OPT and travel instructions with your DSO.',
      'Check the form edition date before filing Form I-765 or Form I-539.',
      'Keep your I-20, I-94, EAD and notices accurate and easy to find.',
      'Check the status again before a filing or an international trip.',
    ],
    mistakes: [
      'Treating the planned September 15 start date as proof the rule started.',
      'Assuming the vacatur can never be appealed or changed.',
      'Using the 30-day limits from the vacated rule for OPT deadlines.',
    ],
    faq: [
      {
        question: 'Is the F-1 fixed-admission rule in effect?',
        answer:
          'No. A federal court vacated the rule on November 16, 2026. It had already been postponed on September 14, one day before its start date, so it never took effect.',
      },
      {
        question: 'Is Duration of Status still valid for F-1 students?',
        answer:
          'Yes. With the rule vacated, F-1 students are still admitted for Duration of Status under the earlier regulations.',
      },
      {
        question: 'Can the government appeal the November 16 decision?',
        answer:
          'Yes. As of the plaintiffs’ December 14, 2026 update, the government had not appealed the final judgment but could still do so. USCIS says DHS is contemplating next steps.',
      },
      {
        question: 'Do I need Form I-539 only because of this rule?',
        answer:
          'No. The vacated rule creates no filing requirement. Your own circumstances may still call for a filing, so ask your DSO or an attorney.',
      },
      {
        question: 'Which Form I-765 edition should I use?',
        answer:
          'USCIS says it continues to accept the 08/21/25 edition of Form I-765 and is not accepting the 09/15/26 edition until further notice. Check the USCIS form page on the day you file.',
      },
      {
        question:
          'Can I stop following OPT reporting rules now that the rule is vacated?',
        answer:
          'No. The order does not change the other requirements for your status, employment and reporting.',
      },
    ],
    sources: [
      fixedAdmissionVacatur,
      uscisVacaturAlert,
      fixedAdmissionLitigation,
      fixedAdmissionCourtOrder,
      source.fixedAdmissionRule,
    ],
    related: [
      {
        label: 'OPT filing timing',
        href: '/blog/spring-graduates-opt-application-timing-2026',
      },
      {
        label: 'Travel on OPT',
        href: '/blog/can-you-travel-on-opt-complete-guide',
      },
      {
        label: 'OPT timeline tool',
        href: '/tools/opt-clock',
      },
    ],
  }),
  h1bFeeOctoberArticle,
  defineArticle({
    slug: 'opt-biometrics-appointment-2026',
    hub: 'processing-times',
    title:
      'OPT Biometrics Appointment in 2026: Why USCIS Scheduled You, What to Bring, and What Happens Next',
    description:
      'A biometrics notice after filing Form I-765 is not an approval or a denial. Learn why USCIS may schedule OPT applicants, what the ASC collects, and how to avoid a missed-appointment denial.',
    category: 'OPT Application',
    tags: ['OPT', 'Biometrics', 'Form I-765', 'USCIS'],
    readTime: '9 min read',
    cta: 'case-status',
    directAnswer:
      'USCIS may require biometrics at any time to verify identity, collect a photograph, fingerprints, or signature, and run background checks. Follow the Form I-797C appointment notice exactly, bring the notice and acceptable photo identification, and reschedule before the appointment if you truly cannot attend. A biometrics request alone does not mean USCIS found a problem with your OPT case.',
    keyTakeaways: [
      'Biometrics is a verification step, not a prediction of the final decision.',
      'The appointment notice controls the date, location, and documents for your case.',
      'USCIS says failure to appear may result in denial of Form I-765.',
    ],
    sections: [
      {
        heading: 'Why Would an OPT Applicant Receive a Biometrics Notice?',
        paragraphs: [
          'Many F-1 students expect an I-765 case to move from receipt to decision without an Application Support Center visit. The form instructions nevertheless allow USCIS to require biometrics or an interview at any time. A notice can reflect identity verification, a need for a current photograph or signature, or background and security checks; it is not proof that your filing was defective.',
          "Read the notice instead of relying on another applicant's timeline. Two students who filed in the same week can receive different case steps.",
        ],
        bullets: [
          'Identity and biographic verification',
          'Fingerprints, photograph, or signature collection',
          'Background and security checks',
        ],
        note: 'Save a clean scan of every USCIS notice in your document vault. Case-status text can be vague; the notice is the instruction you must follow.',
      },
      {
        heading: 'What to Bring and What Happens at the ASC',
        paragraphs: [
          'Bring the original appointment notice and an unexpired photo ID accepted by the notice, such as a passport or other government-issued identification. Arrive at the location and time printed on the notice. The ASC is a collection site; staff generally do not adjudicate the merits of your OPT application or answer legal questions about eligibility.',
          'Before signing, remember that the Form I-765 instructions describe an oath reaffirming that the application and supporting information were complete, true, and correct when filed.',
        ],
        bullets: [
          'Form I-797C biometrics appointment notice',
          'Acceptable unexpired photo identification',
          'Any additional item specifically named in the notice',
        ],
      },
      {
        heading: 'If You Cannot Attend',
        paragraphs: [
          'Use the rescheduling method and deadline stated by USCIS. Requesting a change before the appointment is materially different from simply not appearing. Keep proof of the request and monitor both mail and your online account for the replacement notice.',
          'If the appointment date has already passed, contact USCIS and your DSO promptly; an immigration attorney can assess a denial or abandonment risk in a case-specific way.',
        ],
      },
    ],
    checklist: [
      'Compare your name, A-Number, and receipt number on the notice with your filing records.',
      'Add the appointment time, travel time, and a backup reminder to your calendar.',
      'Carry the notice and acceptable ID; keep copies at home.',
      'After attending, retain any stamped appointment notice or attendance confirmation.',
    ],
    mistakes: [
      'Assuming biometrics means approval is guaranteed.',
      'Going to a different ASC without authorization because it is closer.',
      'Missing the appointment and trying to explain only after USCIS acts.',
    ],
    faq: [
      {
        question: 'Does every OPT applicant receive a biometrics appointment?',
        answer:
          'No. USCIS may require biometrics, but many Form I-765 applicants are not scheduled. Follow the notice issued in your own case.',
      },
      {
        question: 'Can ASC staff fix an error in my I-765?',
        answer:
          'The ASC collects biometrics and is not the normal place to amend an application. Use an appropriate USCIS channel and obtain advice before submitting corrective evidence.',
      },
      {
        question: 'Will biometrics delay my EAD?',
        answer:
          'It adds a required step, but no official rule assigns a fixed delay. Monitor your case and complete the appointment promptly.',
      },
    ],
    sources: [source.i765, source.biometrics],
    related: standardRelated,
  }),
  defineArticle({
    slug: 'f1-visa-221g-administrative-processing-2026',
    title:
      'F-1 Visa 221(g) Administrative Processing in 2026: Why CEAC Says ‘Refused’ and What to Do',
    description:
      'A CEAC ‘Refused’ status after an F-1 interview may reflect INA 221(g), missing documents, or additional administrative processing—not always a final end to the application.',
    category: 'F-1 Visa',
    tags: ['221(g)', 'Administrative Processing', 'CEAC', 'F-1 Visa'],
    readTime: '11 min read',
    cta: 'dashboard',
    directAnswer:
      'A 221(g) refusal means the consular officer could not conclude that you were eligible at that time. The post may request documents or place the case in administrative processing. Follow the written instructions from the embassy, submit exactly what is requested through the stated channel, and avoid making irreversible travel or school decisions based only on a changing CEAC label.',
    keyTakeaways: [
      '‘Refused’ in CEAC can include a case still subject to 221(g) processing.',
      "Only the embassy's letter or email tells you what your case needs.",
      'The State Department does not promise a standard completion time for administrative processing.',
    ],
    sections: [
      {
        heading: 'What 221(g) Means',
        paragraphs: [
          'Section 221(g) applies when an officer does not have enough information to find the applicant eligible or when further administrative processing is required. The application is refused at that stage, even though the refusal may later be overcome.',
          'This is why arguing over the word displayed in CEAC rarely helps. The useful question is whether the post requested a document, retained the passport, returned it, or said that no action is required while checks continue.',
        ],
        bullets: [
          'Document request: provide the identified item',
          'Administrative processing: wait unless the post asks for action',
          'Final ineligibility under another section: follow the separate explanation',
        ],
      },
      {
        heading: 'A Disciplined Response Plan',
        paragraphs: [
          'Read every line of the 221(g) sheet. Note the case number, submission method, and whether originals or scans are required. Respond as one organized package when possible, with a short cover page matching each requested item to the evidence provided.',
          'If your I-20 start date is approaching, tell your DSO. The school—not the consulate—controls whether a deferral or updated I-20 is appropriate.',
        ],
        numbered: [
          'Scan the 221(g) notice and save the interview date.',
          'List each requested document in the same order.',
          "Submit only through the embassy's instructed channel.",
          'Keep delivery confirmation and a copy of the complete response.',
          'Check CEAC and embassy instructions at a reasonable interval.',
        ],
      },
      {
        heading: 'When to Seek Help',
        paragraphs: [
          'Contact the consular post using its published process if the case has exceeded the time after which the post invites inquiries. For a long delay that threatens enrollment, a material inconsistency, or a security-related concern, consult qualified immigration counsel. No third party can guarantee that administrative processing will be cleared by a particular date.',
        ],
        note: 'Do not pay anyone who promises to ‘remove’ 221(g). A credible adviser explains options and uncertainty; they do not sell access to a consular decision.',
      },
    ],
    checklist: [
      'Preserve the 221(g) sheet, DS-160 confirmation, I-20, and interview notes.',
      'Tell your DSO before the program-start deadline becomes urgent.',
      'Keep your passport location and return-delivery instructions clear.',
      "Use the embassy's own inquiry page, not an unofficial phone number.",
    ],
    mistakes: [
      'Uploading a random pile of documents that the post did not request.',
      'Submitting a new DS-160 or booking a second interview without instructions.',
      "Treating another applicant's processing time as a deadline for your case.",
    ],
    faq: [
      {
        question: 'Is 221(g) a visa denial?',
        answer:
          'It is a refusal under the law at that stage, but it may be overcome after requested evidence or administrative processing is completed.',
      },
      {
        question: 'Why does CEAC say Refused during administrative processing?',
        answer:
          "The State Department groups 221(g) cases under refused while they remain unresolved. The embassy's case-specific instructions matter more than the label alone.",
      },
      {
        question: 'Can I expedite 221(g)?',
        answer:
          'Posts may have inquiry or emergency procedures, but there is no universal right to expedited administrative processing and no guaranteed timeline.',
      },
    ],
    sources: [source.visaDenials],
    related: [
      {
        label: 'F-1 social media screening in 2026',
        href: '/blog/f1-visa-social-media-screening-2026',
      },
      {
        label: 'F-1 interview location rule',
        href: '/blog/f1-visa-interview-country-of-residence-rule-2026',
      },
      ...standardRelated.slice(0, 1),
    ],
  }),
  defineArticle({
    slug: 'f1-visa-214b-denial-when-to-reapply',
    title:
      'F-1 Visa Denied Under 214(b): When to Reapply and What Must Actually Change',
    description:
      'A 214(b) refusal has no appeal process. Reapplying makes sense only when you can present material new information or clearer evidence addressing the reason for the prior refusal.',
    category: 'F-1 Visa',
    tags: ['214(b)', 'Visa Denial', 'F-1 Interview'],
    readTime: '10 min read',
    cta: 'dashboard',
    directAnswer:
      'There is no mandatory waiting period after a 214(b) refusal, but a fast reapplication with the same facts usually produces the same problem and requires a new application and fee. Reapply when something material has changed—or when you can clearly and truthfully explain significant facts that were not understood before—while keeping the new DS-160 consistent with the record.',
    keyTakeaways: [
      '214(b) is different from 221(g): it is not a request for missing documents.',
      'There is no appeal, but you may submit a new application and fee.',
      'A different interview script is not a changed circumstance.',
    ],
    sections: [
      {
        heading: 'Why 214(b) Happens',
        paragraphs: [
          'For most nonimmigrant applicants, the law presumes immigrant intent until the applicant establishes qualification for the requested classification. In an F-1 case, the officer considers the study plan, finances, academic preparation, credibility, and circumstances that support departure after the temporary stay.',
          'A refusal sheet may not identify a single weak answer. Reconstruct the interview calmly: what was asked, what you answered, and whether the DS-160, I-20, funding documents, and spoken explanation aligned.',
        ],
        bullets: [
          'An unclear or implausible academic plan',
          'Funding that is not credible or sufficiently documented',
          'Material inconsistencies across the DS-160, documents, and interview',
          'Insufficient evidence of a temporary, study-focused purpose',
        ],
      },
      {
        heading: 'What Counts as a Meaningful Change',
        paragraphs: [
          'A material change is a fact, document, or clarification that addresses eligibility—not a cosmetic change. Examples may include a corrected school record, credible new funding, a significant change in academic circumstances, or a clearer explanation supported by existing facts the officer did not have.',
          'Do not manufacture ties, move money temporarily, or hide the prior refusal. The new application asks about visa refusals, and inconsistent answers can create a more serious issue than the original 214(b).',
        ],
        note: 'Before paying again, write one sentence explaining what is materially different. If the sentence is only ‘I will answer better,’ pause and prepare more carefully.',
      },
      {
        heading: 'How to Prepare the New Application',
        paragraphs: [
          'Complete a fresh DS-160 accurately, disclose the refusal, and review every material date and fact against your I-20 and supporting records. Practice concise explanations, not memorized speeches. If a complex family, immigration, or financial history was misunderstood, legal advice may be worthwhile before reapplying.',
        ],
      },
    ],
    checklist: [
      'Write a factual interview debrief while details are fresh.',
      'Identify the specific new fact or clarification before paying a new fee.',
      'Audit the new DS-160 against prior submissions.',
      'Ask the school about deferral if timing no longer works.',
    ],
    mistakes: [
      'Reapplying immediately only to get a different officer.',
      'Changing answers to sound more persuasive when the facts did not change.',
      'Hiding the prior refusal or using temporary borrowed funds as proof.',
    ],
    faq: [
      {
        question: 'How soon can I reapply after 214(b)?',
        answer:
          'There is no fixed waiting period, but the State Department recommends reapplying when there is additional information or a significant change in circumstances.',
      },
      {
        question: 'Can I appeal a 214(b) refusal?',
        answer:
          'No formal appeal process exists. A new attempt requires a new application, fee, and interview process.',
      },
      {
        question: 'Will one 214(b) refusal permanently prevent an F-1 visa?',
        answer:
          'No automatic permanent bar follows solely from 214(b), but the next application must independently establish eligibility.',
      },
    ],
    sources: [source.visaDenials],
    related: [
      {
        label: '221(g) administrative processing guide',
        href: '/blog/f1-visa-221g-administrative-processing-2026',
      },
      {
        label: 'F-1 visa interview preparation',
        href: '/blog/f1-visa-jobs-guide',
      },
      ...standardRelated.slice(0, 1),
    ],
  }),
  defineArticle({
    slug: 'opt-i20-30-day-rule-i765-deadline',
    title:
      'OPT I-20 30-Day Rule: The Filing Deadline That Can Cause USCIS to Deny Form I-765',
    description:
      'For post-completion OPT, USCIS must receive Form I-765 within 30 days after the DSO enters the OPT recommendation in SEVIS—and within the broader filing window.',
    category: 'OPT Deadline',
    tags: ['OPT I-20', '30-Day Rule', 'I-765', 'SEVIS'],
    readTime: '10 min read',
    cta: 'opt-apply',
    directAnswer:
      'For initial post-completion OPT, file Form I-765 no later than 30 days after your DSO enters the OPT recommendation in SEVIS. The date is not simply when you download or sign the I-20. You must also remain inside the overall filing window: no earlier than 90 days before the program end date and no later than 60 days after it. STEM OPT uses a separate 60-day recommendation rule.',
    keyTakeaways: [
      'The SEVIS recommendation date starts the 30-day clock for initial OPT.',
      'USCIS receipt—not the day you begin the online form—must be timely.',
      'A replacement I-20 does not automatically reset the recommendation clock.',
    ],
    sections: [
      {
        heading: 'How the Two Filing Windows Work Together',
        paragraphs: [
          'Think of OPT timing as two gates. The broad gate opens 90 days before the program end date and closes 60 days after it. Inside that period, the DSO recommendation creates a narrower 30-day deadline. Your filing must pass both tests.',
          'For an online filing, submit and pay before the recommendation expires. For paper, plan for USCIS delivery and acceptance—not your postmark—well before the final day.',
        ],
        bullets: [
          'Broad window: 90 days before through 60 days after program completion',
          'Recommendation window: within 30 days of the initial OPT recommendation',
          'STEM extension: generally within 60 days of the STEM recommendation and before the current EAD expires',
        ],
      },
      {
        heading: 'How Students Accidentally Miss It',
        paragraphs: [
          'The most common trap is requesting the I-20 early, then spending weeks collecting documents or waiting for the preferred start date. Another is using the I-20 issue date without confirming when the recommendation was actually entered in SEVIS.',
          'If the 30 days has expired but the broad filing window is still open, contact your DSO before filing. The DSO may need to cancel and re-enter a recommendation; do not assume that printing a new copy changes the record.',
        ],
        note: 'Ask your DSO to state the SEVIS recommendation date in writing. Put day 21 and day 25 reminders in TrackMyOPT so day 30 never becomes your target.',
      },
      {
        heading: 'A Filing-Date Example',
        paragraphs: [
          'Suppose the DSO recommends OPT on March 3. A filing received on April 1 may be within 30 days, while one received later may not be—even if the requested EAD start date is in June and the general post-completion window remains open. Count calendar days and verify the current USCIS instructions.',
        ],
      },
    ],
    checklist: [
      'Confirm the program end date and OPT recommendation date with your DSO.',
      'Calculate the recommendation deadline and the general filing-window deadline separately.',
      'Review the signed I-20, category code, photos, identity pages, and payment before submitting.',
      'Save the final application PDF, payment confirmation, and receipt notice.',
    ],
    mistakes: [
      "Counting from the student's signature date instead of the SEVIS recommendation.",
      'Mailing on day 30 and assuming the postmark controls.',
      'Submitting after expiration because an online draft was started earlier.',
    ],
    faq: [
      {
        question: 'Does the OPT I-20 expire after 30 days?',
        answer:
          'The I-20 itself does not disappear, but the initial OPT recommendation becomes too old for a timely I-765 filing under the 30-day rule.',
      },
      {
        question: 'Is STEM OPT also a 30-day rule?',
        answer:
          "No. Current Form I-765 instructions use 60 days for the DSO's STEM OPT recommendation, alongside the requirement to file before the current OPT EAD expires.",
      },
      {
        question: 'Can USCIS forgive a late recommendation?',
        answer:
          'Do not assume discretion will cure it. Contact your DSO before filing if the recommendation is stale.',
      },
    ],
    sources: [source.i765, source.opt],
    related: standardRelated,
  }),
  defineArticle({
    slug: 'uscis-unsolicited-evidence-opt',
    hub: 'case-status',
    title:
      'USCIS ‘Unsolicited Evidence’ for OPT: When to Upload Documents—and When Not To',
    description:
      'The unsolicited-evidence button can clarify a genuine filing error before adjudication, but it is not a substitute for a timely RFE response or a reason to flood USCIS with duplicates.',
    category: 'USCIS Online Filing',
    tags: ['Unsolicited Evidence', 'OPT', 'I-765', 'RFE'],
    readTime: '9 min read',
    cta: 'case-status',
    directAnswer:
      'Use unsolicited evidence only when a relevant correction or genuinely missing document should be added before USCIS decides the case. Include a short cover letter identifying the receipt number, the error, and what the upload corrects. Do not use the feature as a late RFE response, repeatedly upload duplicate files, or assume an upload guarantees the officer will accept an otherwise untimely filing.',
    keyTakeaways: [
      'USCIS says timely and relevant unsolicited evidence may be considered before adjudication.',
      'The feature does not amend the submitted form itself.',
      'An untimely RFE response is not cured by labeling it unsolicited evidence.',
    ],
    sections: [
      {
        heading: 'Good Reasons to Consider an Upload',
        paragraphs: [
          'A focused upload can make sense when you discover a legibility problem, omitted a required supporting page, or need to explain a typographical error. The cover letter should make the correction easy to understand without forcing the officer to compare a mystery file against the entire application.',
          'For a material eligibility issue, conflicting dates, or status history problem, get advice before uploading. A spontaneous explanation can create a new inconsistency.',
        ],
        bullets: [
          'A corrected, clearly labeled copy of an unreadable document',
          'A concise letter identifying a genuine typographical error',
          'A required supporting item inadvertently omitted from an otherwise timely filing',
        ],
      },
      {
        heading: 'When Not to Upload',
        paragraphs: [
          'Do not treat the Documents tab as unlimited insurance. Duplicate photos, repeated I-20 copies, unofficial processing screenshots, or a new cover letter every week make the record harder to review. Do not upload a document merely because an online forum suggested everyone should.',
          'If USCIS issues an RFE, respond through the RFE workflow by its deadline and follow the notice. USCIS has stated that the unsolicited-evidence tool does not cure a late RFE response.',
        ],
        note: 'One clean PDF named ‘ReceiptNumber_Correction_Explanation.pdf’ is more useful than six unlabeled phone scans.',
      },
      {
        heading: 'How to Prepare a Clean Correction',
        paragraphs: [
          'Lead with the receipt number, form type, applicant name, and exact purpose. State the incorrect or missing item, provide the corrected evidence, and avoid changing unrelated answers. Save the upload confirmation and the final PDF exactly as submitted.',
        ],
      },
    ],
    checklist: [
      'Confirm the case has not already been adjudicated.',
      'Identify the exact correction and why it matters.',
      'Use a descriptive filename and a one-page explanation.',
      'Keep proof of upload and monitor for USCIS notices.',
    ],
    mistakes: [
      'Uploading duplicates whenever the case status does not move.',
      'Using unsolicited evidence instead of the RFE response portal.',
      'Sending a new fact that conflicts with the original filing without explanation.',
    ],
    faq: [
      {
        question: 'Can unsolicited evidence correct my submitted I-765?',
        answer:
          'It does not edit the form. It adds evidence or an explanation to the record for USCIS to consider before adjudication.',
      },
      {
        question: 'Will uploading evidence delay my case?',
        answer:
          'USCIS provides no universal answer. The key question is whether a relevant correction is necessary, not whether any upload is faster.',
      },
      {
        question: 'Can I upload a late RFE response as unsolicited evidence?',
        answer:
          'USCIS has said an unsolicited upload does not cure an untimely RFE response.',
      },
    ],
    sources: [source.unsolicited, source.i765],
    related: standardRelated,
  }),
  defineArticle({
    slug: 'f1-visa-refused-denied-administrative-processing',
    title:
      'F-1 Visa ‘Refused’ vs ‘Denied’ vs ‘Administrative Processing’: 214(b) and 221(g) Explained',
    description:
      'Learn what the words used by CEAC, consular officers, and refusal sheets actually mean—and why the legal section matters more than the label.',
    category: 'F-1 Visa',
    tags: ['CEAC Refused', '214(b)', '221(g)', 'Visa Denial'],
    readTime: '10 min read',
    cta: 'dashboard',
    directAnswer:
      "‘Refused’ is the State Department's legal status for a visa application that was not issued at adjudication. A 214(b) refusal generally closes that application and has no appeal, while a 221(g) refusal can remain unresolved pending documents or administrative processing. ‘Administrative processing’ describes additional review, not a separate visa category. Read the legal citation and consular instructions together.",
    keyTakeaways: [
      'CEAC wording alone does not tell you whether action is required.',
      '214(b) and 221(g) have different next steps.',
      'A 221(g) case can later be issued, remain refused, or be found ineligible on another ground.',
    ],
    sections: [
      {
        heading: 'A Plain-English Translation',
        paragraphs: [
          'After an interview, the officer either issues the visa or refuses the application under a provision of law. CEAC can display ‘Refused’ for both a completed 214(b) decision and a 221(g) case that may still be processed. That shared label is the source of much confusion.',
          "Your handout or email should identify whether documents are requested, further processing is required, or the case was refused under 214(b). If you did not receive clear instructions, use the embassy's official contact channel.",
        ],
        bullets: [
          '214(b): no appeal; a new application must establish eligibility',
          '221(g) document request: submit what the post asks for',
          '221(g) administrative processing: additional review may occur without applicant action',
        ],
      },
      {
        heading: 'How to Decide Your Next Step',
        paragraphs: [
          'For 221(g), preserve the notice and follow the submission method exactly. For 214(b), do not send documents to the post unless invited; decide whether a material change justifies a new application and fee. For any other legal section, read the State Department explanation and obtain advice if a waiver or permanent ground may be involved.',
          'Keep your school informed because the visa decision and your academic start date run on separate systems.',
        ],
        note: "Build your plan from the refusal code, the written instruction, and your school deadline—in that order. A screenshot of someone else's CEAC status is not a fourth source.",
      },
      {
        heading: 'What the Embassy Cannot Promise',
        paragraphs: [
          'Administrative processing varies with the facts and may not have a predictable end date. A retained passport can be encouraging operationally, but it is not an approval. Do not resign, book nonrefundable travel, or assume entry until the visa is issued and the passport is returned.',
        ],
      },
    ],
    checklist: [
      'Record the legal section printed on the refusal sheet.',
      'Separate embassy action items from school action items.',
      'Keep copies of every submitted document and delivery confirmation.',
      'Avoid nonrefundable travel while issuance remains uncertain.',
    ],
    mistakes: [
      'Assuming every ‘Refused’ CEAC update is a permanent denial.',
      'Treating 214(b) like an RFE that can be cured by emailing documents.',
      'Trusting a paid agent who guarantees administrative processing clearance.',
    ],
    faq: [
      {
        question: 'Is administrative processing the same as a denial?',
        answer:
          'It normally occurs in a 221(g) refusal, which may later be overcome. It is not an approval and may still end in refusal.',
      },
      {
        question: 'Can CEAC change from Refused to Issued?',
        answer:
          'Yes, a 221(g) case can later be issued after the required processing or evidence, but no outcome is guaranteed.',
      },
      {
        question: 'How do I know whether to send documents?',
        answer:
          "Use the embassy's written 221(g) instructions. Do not infer a request from CEAC text alone.",
      },
    ],
    sources: [source.visaDenials],
    related: [
      {
        label: '221(g) administrative processing',
        href: '/blog/f1-visa-221g-administrative-processing-2026',
      },
      {
        label: 'When to reapply after 214(b)',
        href: '/blog/f1-visa-214b-denial-when-to-reapply',
      },
      {
        label: 'F-1 social media screening',
        href: '/blog/f1-visa-social-media-screening-2026',
      },
    ],
  }),
  defineArticle({
    slug: 'fall-2026-f1-entry-checklist',
    title:
      'Fall 2026 F-1 Entry Checklist: I-20, Visa, Passport, I-94, Social Media, and CBP Questions',
    description:
      'Prepare for Fall 2026 entry with a document folder, honest answers for CBP, a post-arrival I-94 check, and a backup plan for delayed travel.',
    category: 'F-1 Travel',
    tags: ['Fall 2026', 'F-1 Entry', 'CBP', 'I-94'],
    readTime: '12 min read',
    cta: 'dashboard',
    directAnswer:
      'Before flying, confirm that your passport is valid, your F-1 visa can be used for the trip, your I-20 has the correct SEVIS information and travel signature, and—if you are a new student—you are not attempting entry more than 30 days before the program start date. Carry documents in hand luggage, answer CBP truthfully, and download your I-94 after admission to verify F-1 and D/S.',
    keyTakeaways: [
      'A visa allows you to seek entry; CBP makes the admission decision.',
      'The I-20 and visa serve different functions and both must fit the trip.',
      'Check the electronic I-94 immediately rather than discovering an error months later.',
    ],
    sections: [
      {
        heading: 'Build a Carry-On Document Folder',
        paragraphs: [
          'Keep originals where you can reach them before inspection. Do not place the passport or I-20 in checked luggage. A new student and a continuing OPT student will not carry identical evidence, so tailor the folder to your stage.',
          'Useful supporting records can include school contact details, enrollment or employment confirmation, funding evidence, EAD where applicable, and a copy of the I-901 SEVIS fee receipt for an initial record.',
        ],
        bullets: [
          'Passport, visa, and current signed Form I-20',
          'School address and DSO contact',
          'Admission/enrollment or OPT employment evidence appropriate to the trip',
          'Funding records and travel itinerary',
        ],
      },
      {
        heading: 'Questions at Primary or Secondary Inspection',
        paragraphs: [
          'CBP may ask what school you attend, what you study, where you will live, how the program is funded, and—during OPT—what work you perform and how it relates to the degree. Answer the question asked, with accurate dates and employer details.',
          'Secondary inspection is not automatically an accusation. It gives the officer more time or system access to verify documents. Stay calm, do not guess, and ask to contact the DSO if a school-record issue arises.',
        ],
        note: 'Practice factual answers, not a script. A memorized answer can fall apart when the officer asks the same fact in a different way.',
      },
      {
        heading: 'The First 24 Hours After Entry',
        paragraphs: [
          'Retrieve the I-94 from CBP and verify name, passport number, class of admission, and admit-until notation. Most F-1 students expect class F-1 and D/S, but the record issued in your case controls until corrected. Save a PDF with the entry stamp and travel records.',
          "Follow your school's arrival and check-in instructions. New students should not wait until the registration deadline to report an I-94 or SEVIS mismatch.",
        ],
      },
    ],
    checklist: [
      'Check the I-20 program dates, education level, and travel signature.',
      'Confirm the visa and passport details before purchasing nonrefundable travel.',
      'Carry DSO and employer contact information offline.',
      'Download and verify the I-94 after entry.',
    ],
    mistakes: [
      'Packing the I-20 in checked luggage.',
      'Entering too early on an initial I-20.',
      'Failing to notice an incorrect I-94 class or admit-until date.',
    ],
    faq: [
      {
        question: 'Can a valid F-1 visa guarantee entry?',
        answer:
          'No. A visa permits travel to a port of entry to request admission; CBP decides whether and how to admit the traveler.',
      },
      {
        question: 'What should F-1 students see on the I-94?',
        answer:
          'Most expect class F-1 and an admit-until notation of D/S. Review the actual record and seek correction promptly if it is wrong.',
      },
      {
        question: 'Should OPT students carry the EAD?',
        answer:
          'For OPT travel, ICE guidance identifies the EAD and evidence of employment among the important documents, together with a valid passport, visa, and endorsed I-20.',
      },
    ],
    sources: [source.sevpTravel, source.i94],
    related: [
      {
        label: 'CBP secondary inspection for F-1 students',
        href: '/blog/cbp-secondary-inspection-f1-students',
      },
      {
        label: 'Correcting a wrong I-94',
        href: '/blog/wrong-i94-f1-student-correction',
      },
      {
        label: 'Travel on OPT guide',
        href: '/blog/can-you-travel-on-opt-complete-guide',
      },
    ],
  }),
  defineArticle({
    slug: 'f1-visa-interview-delayed-past-program-start-date',
    title:
      'Your F-1 Visa Interview Is Delayed Past Your Program Start Date: Defer, Expedite, or Rebook?',
    description:
      'If the visa appointment falls after the I-20 start date, coordinate with the DSO before choosing a deferral, emergency request, or new appointment.',
    category: 'F-1 Visa',
    tags: ['Visa Appointment', 'Program Start Date', 'Deferral'],
    readTime: '10 min read',
    cta: 'dashboard',
    directAnswer:
      "Contact your DSO as soon as the interview date threatens your school's latest-arrival deadline. The school decides whether late arrival is academically possible, whether to defer the admission, and whether to update or issue an I-20. You may use the embassy's emergency-appointment process if you qualify, but approval is discretionary; do not book multiple conflicting appointments or travel on a stale I-20.",
    keyTakeaways: [
      "The I-20 start date and the school's latest permitted arrival are not always the same.",
      'Only the school can update the academic/SEVIS plan.',
      "An expedite request should be truthful, documented, and submitted through the post's process.",
    ],
    sections: [
      {
        heading: 'Start with the School, Not the Appointment Website',
        paragraphs: [
          'Send the DSO the appointment date and ask for the latest date you may arrive, whether remote participation is permitted, and when a deferral decision must be made. Programs with labs, orientation, or enrollment requirements may have little flexibility.',
          'If the school supports late arrival, ask for written confirmation and any updated I-20. If it requires deferral, clarify whether the same SEVIS record will be used and whether a new I-901 fee may apply.',
        ],
        bullets: [
          'Latest arrival date',
          'Deferral deadline',
          'Updated I-20 or SEVIS record plan',
          'Housing, tuition, and enrollment consequences',
        ],
      },
      {
        heading: 'Emergency Appointment Requests',
        paragraphs: [
          "Follow the embassy's local instructions. Usually you must first submit the DS-160, pay the fee, and book the earliest available appointment before requesting an earlier date. Provide the I-20, school letter, and concise explanation of why the standard date causes serious educational harm.",
          'A program start date does not automatically compel approval. Do not buy nonrefundable flights because you requested an expedite.',
        ],
        note: 'A strong request is short: confirmed school deadline, existing appointment date, requested window, and supporting documents. Emotion without dates is difficult to evaluate.',
      },
      {
        heading: 'When Deferral Is the Safer Decision',
        paragraphs: [
          'Deferral may be prudent when no interview date can support on-time arrival, administrative processing risk is high, or the school cannot authorize late arrival. Get written answers about deposits, scholarships, assistantships, and whether a new admission document will be issued before canceling anything.',
        ],
      },
    ],
    checklist: [
      'Email the DSO with exact appointment and program dates.',
      "Save the embassy's emergency-request rules for your post.",
      'Prepare a concise request with school evidence if eligible.',
      'Confirm deferral, housing, and tuition consequences in writing.',
    ],
    mistakes: [
      'Assuming CBP will overlook an outdated program-start plan.',
      'Canceling a usable appointment before a new one is confirmed.',
      'Submitting exaggerated medical or academic claims to obtain an expedite.',
    ],
    faq: [
      {
        question: 'Can I enter after the I-20 program start date?',
        answer:
          'Only if the school permits late arrival and the SEVIS/I-20 record remains appropriate. Coordinate with the DSO before travel.',
      },
      {
        question: 'Does an I-20 guarantee an emergency appointment?',
        answer:
          'No. Each embassy applies its own emergency process and approval is discretionary.',
      },
      {
        question: 'Will I need a new SEVIS fee after deferral?',
        answer:
          'It depends on how the school handles the SEVIS record and the timing. Ask the DSO and verify current I-901 rules.',
      },
    ],
    sources: [source.sevpTravel],
    related: [
      {
        label: 'F-1 interview country-of-residence rule',
        href: '/blog/f1-visa-interview-country-of-residence-rule-2026',
      },
      {
        label: '221(g) administrative processing',
        href: '/blog/f1-visa-221g-administrative-processing-2026',
      },
      {
        label: 'Fall 2026 entry checklist',
        href: '/blog/fall-2026-f1-entry-checklist',
      },
    ],
  }),
  defineArticle({
    slug: 'cbp-secondary-inspection-f1-students',
    title:
      'CBP Secondary Inspection for F-1 Students: What to Expect at the Airport',
    description:
      'Secondary inspection gives CBP additional time to verify identity, documents, SEVIS, school, or OPT employment. Prepare without treating it as an automatic denial.',
    category: 'F-1 Travel',
    tags: ['CBP', 'Secondary Inspection', 'Airport', 'SEVIS'],
    readTime: '10 min read',
    cta: 'dashboard',
    directAnswer:
      'At secondary inspection, CBP can review your passport, visa, I-20, SEVIS record, travel history, school information, and—if you are on OPT—employment evidence. Wait times vary. Answer truthfully, keep documents accessible, and request permission to contact your DSO or attorney if a complex status issue arises. Before leaving the airport, understand what admission document or instructions you received.',
    keyTakeaways: [
      'Secondary inspection is an additional review area, not a finding of wrongdoing.',
      'A SEVIS mismatch or document question can trigger it.',
      'The admission stamp and I-94 should be checked immediately afterward.',
    ],
    sections: [
      {
        heading: 'Why F-1 Travelers Are Referred',
        paragraphs: [
          'A primary officer may need more time to verify a recently updated SEVIS record, OPT employment, a prior status issue, a name match, or an unfamiliar document. Some referrals are routine. The reason may not be explained in detail.',
          "Have the DSO's after-hours contact, school address, and employer information available without internet access. If your phone or belongings are examined, remain calm and ask for clarification rather than physically resisting.",
        ],
        bullets: [
          'Document or identity verification',
          'SEVIS record questions',
          'OPT/STEM employment relationship',
          'Prior overstay, status, or travel concerns',
        ],
      },
      {
        heading: 'How to Answer',
        paragraphs: [
          'Listen carefully and answer the question asked. If you do not remember a date, say so and offer the document that contains it. Do not guess an employer address or invent a simplified job description that conflicts with your records.',
          'F-1 admission is for a temporary educational purpose. Be prepared to explain the current program or how OPT employment relates to the degree, using ordinary language.',
        ],
        note: 'Your best ‘script’ is a one-page facts sheet: school, degree, DSO, U.S. address, employer, job title, start date, and supervisor.',
      },
      {
        heading: 'Possible Outcomes',
        paragraphs: [
          'CBP may admit you, issue a short-form request for deferred inspection or document correction, permit withdrawal of the application for admission, or take another action. Serious outcomes require individualized legal advice. If admitted, retrieve the I-94 before leaving the airport area and save the inspection documents.',
        ],
      },
    ],
    checklist: [
      'Carry the current signed I-20, passport, visa, and stage-specific evidence.',
      'Store DSO and employer phone numbers offline.',
      'Keep answers consistent with DS-160, SEVIS, and employment records.',
      'Check the I-94 class and admit-until notation after release.',
    ],
    mistakes: [
      'Joking about employment, security, or immigration intent.',
      'Guessing when you do not know an answer.',
      'Leaving without reading a deferred-inspection or document notice.',
    ],
    faq: [
      {
        question: 'How long does secondary inspection take?',
        answer:
          'There is no standard time. It depends on staffing, systems, and the issue being reviewed, so allow a generous connection window.',
      },
      {
        question: 'Can I call my DSO during secondary inspection?',
        answer:
          'Ask the officer. CBP controls phone use in the inspection area, but school verification may be useful when permitted.',
      },
      {
        question: 'Does secondary inspection appear on future trips?',
        answer:
          'Travel and inspection history can be available to CBP, but one referral does not mean every future trip will have the same outcome.',
      },
    ],
    sources: [source.sevpTravel, source.i94],
    related: [
      {
        label: 'Fall 2026 F-1 entry checklist',
        href: '/blog/fall-2026-f1-entry-checklist',
      },
      {
        label: 'Wrong I-94 correction guide',
        href: '/blog/wrong-i94-f1-student-correction',
      },
      {
        label: 'Travel on OPT',
        href: '/blog/can-you-travel-on-opt-complete-guide',
      },
    ],
  }),
  defineArticle({
    slug: 'wrong-i94-f1-student-correction',
    title:
      'Wrong I-94 After Entering the U.S.: How F-1 Students Can Correct Status and Admit-Until Errors',
    description:
      'An I-94 showing the wrong class, name, passport data, or admit-until date should be addressed promptly through CBP deferred inspection or the agency that made the error.',
    category: 'F-1 Compliance',
    tags: ['I-94', 'D/S', 'CBP Correction', 'F-1 Status'],
    readTime: '10 min read',
    cta: 'dashboard',
    directAnswer:
      'Download the I-94 after every entry. If CBP recorded the wrong class of admission, personal data, or admit-until notation, contact a CBP deferred inspection site or the port of entry using its published correction process. Bring the passport, visa, I-20, admission stamp, itinerary, and proof of the correct facts. If the error came from USCIS on an approval notice with an I-94, follow USCIS correction procedures instead.',
    keyTakeaways: [
      'CBP and USCIS correct different kinds of I-94 records.',
      'F-1 students commonly expect F-1 and D/S, not a random fixed date.',
      'An unresolved error can affect I-9, benefit filings, travel, and status records.',
    ],
    sections: [
      {
        heading: 'Identify the Error and the Issuing Agency',
        paragraphs: [
          'First compare the electronic record with the passport, visa, entry stamp, and I-20. Determine whether the problem arose at a port of entry or on a USCIS approval notice issued inside the United States. Sending the request to the wrong agency wastes time.',
          'Common issues include a misspelled name, wrong passport number, incorrect class, missing entry, or a fixed expiration date where D/S was expected.',
        ],
        bullets: [
          'CBP port-of-entry record: CBP deferred inspection',
          'USCIS approval-notice I-94: USCIS correction channel',
          'School/SEVIS mismatch: coordinate with the DSO separately',
        ],
      },
      {
        heading: 'Prepare a Correction Packet',
        paragraphs: [
          "Follow the chosen deferred inspection site's instructions because some accept email while others schedule appointments. Use a concise subject line and include only the records needed to verify the admission. Protect personal information and use official .gov contact information.",
          'After correction, download the updated I-94 and compare it again. Send the school the updated record if its check-in system captured the wrong version.',
        ],
        note: 'Save the before-and-after PDFs. A corrected web record can later be difficult to reconstruct without your own copy.',
      },
      {
        heading: 'When the Issue Is More Than a Typo',
        paragraphs: [
          'If CBP intentionally admitted you in another class, issued a limited admission, or provided a Form I-515A or other notice, do not describe it as a clerical error. Read the notice and seek DSO or legal help immediately because a deadline may apply.',
        ],
      },
    ],
    checklist: [
      'Download the I-94 and save the travel-history page.',
      'Compare class, D/S or date, name, passport, and entry date.',
      'Locate the correct deferred-inspection instructions.',
      'Verify and save the corrected record.',
    ],
    mistakes: [
      'Waiting until an OPT filing to review an old I-94.',
      'Emailing passport data to an unofficial address.',
      'Assuming every fixed-date admission is a simple clerical mistake.',
    ],
    faq: [
      {
        question: 'Should an F-1 I-94 say D/S?',
        answer:
          'F-1 students are commonly admitted for duration of status and see D/S, but review the record issued and seek advice if it differs.',
      },
      {
        question: 'Can my DSO directly edit the I-94?',
        answer:
          'No. The DSO can help identify the issue, but CBP or USCIS controls the I-94 it issued.',
      },
      {
        question: 'Is an I-94 correction free?',
        answer:
          "CBP correction of its own clerical admission error generally does not require filing a paid benefit form, but follow the site's current instructions.",
      },
    ],
    sources: [source.i94, source.cbpDeferred],
    related: [
      {
        label: 'Download your I-94 and travel history',
        href: '/blog/i94-travel-history-opt-h1b',
      },
      {
        label: 'CBP secondary inspection',
        href: '/blog/cbp-secondary-inspection-f1-students',
      },
      {
        label: 'Fall 2026 entry checklist',
        href: '/blog/fall-2026-f1-entry-checklist',
      },
      {
        label: 'F-1 visa, status, I-20, and I-94 explained',
        href: '/blog/f1-visa-status-i20-i94-differences',
      },
    ],
  }),
  defineArticle({
    slug: 'september-2026-visa-bulletin-opt-workers',
    hub: 'visa-bulletin',
    title:
      'September 2026 Visa Bulletin: Final Action Dates, Dates for Filing and What Happened Next',
    seoTitle: 'September 2026 Visa Bulletin: Dates, Charts & What Changed',
    description:
      'Official September 2026 Visa Bulletin tables: employment-based and family Final Action Dates and Dates for Filing, where EB-2 India was unavailable, and how October and November moved afterwards.',
    category: 'Green Card Outlook',
    tags: [
      'September 2026 Visa Bulletin',
      'visa bulletin september 2026',
      'EB-1 India',
      'EB-2 India',
      'Dates for Filing',
    ],
    readTime: '8 min read',
    modifiedDate: '2026-11-08',
    cta: 'green-card',
    badgeLabel: 'Official tables · archived month',
    statusNote:
      'Updated November 8, 2026: this page now carries the official September 2026 tables (internal date August 10, 2026) and a note on what the October and November bulletins did afterwards. September was the last month of fiscal year 2026; the current bulletin is November 2026 and the December outlook is linked below.',
    directAnswer:
      'The September 2026 Visa Bulletin, the last of fiscal year 2026, listed EB-1 India at October 15, 2022, EB-2 India as unavailable (U), and EB-3 India at January 1, 2014 for final action, while EB-1, EB-2 and EB-3 were current for most other countries. Dates for Filing for India were December 1, 2023 for EB-1 and January 15, 2015 for EB-2 and EB-3. The October reset then restored EB-2 India to November 1, 2013 and moved EB-1 India to February 1, 2023.',
    keyTakeaways: [
      'September 2026 was a year-end bulletin: EB-2 India and EB-5 India unreserved were unavailable, and the Department warned EB-1 India could follow.',
      'EB-1, EB-2 and EB-3 were current for all other countries in September; October then retrogressed EB-2 and EB-3 for those countries to manage the new fiscal year.',
      'A priority date becoming current does not extend OPT or STEM OPT work authorization.',
    ],
    sections: [
      {
        heading: 'September 2026 employment-based Final Action Dates',
        paragraphs: [
          'These are the official employment-based Final Action Dates from the September 2026 bulletin. "C" means current; "U" means no numbers were authorized for that category and country in September.',
        ],
        table: {
          caption:
            'September 2026 Visa Bulletin, employment-based Final Action Dates (official).',
          columns: ['Category', 'All other countries', 'China', 'India', 'Mexico', 'Philippines'],
          rows: [
            ['EB-1', 'C', 'Jul 1, 2023', 'Oct 15, 2022', 'C', 'C'],
            ['EB-2', 'C', 'Sep 1, 2021', 'U', 'C', 'C'],
            ['EB-3', 'Sep 1, 2024', 'Jan 1, 2022', 'Jan 1, 2014', 'Sep 1, 2024', 'Aug 1, 2023'],
            ['EB-3 Other Workers', 'Apr 1, 2022', 'May 1, 2019', 'Jan 1, 2014', 'Apr 1, 2022', 'Dec 1, 2021'],
            ['EB-4', 'Dec 15, 2022', 'Dec 15, 2022', 'Dec 15, 2022', 'Dec 15, 2022', 'Dec 15, 2022'],
            ['EB-5 Unreserved', 'C', 'Dec 1, 2016', 'U', 'C', 'C'],
          ],
        },
        sources: [septemberBulletin],
      },
      {
        heading: 'September 2026 employment-based Dates for Filing',
        paragraphs: [
          'Dates for Filing govern when an applicant may submit documents to the National Visa Center or, when USCIS permits that chart, file Form I-485. Whether USCIS accepted this chart in September is recorded on the USCIS filing-charts page for that month.',
        ],
        table: {
          caption:
            'September 2026 Visa Bulletin, employment-based Dates for Filing (official).',
          columns: ['Category', 'All other countries', 'China', 'India', 'Philippines'],
          rows: [
            ['EB-1', 'C', 'Dec 1, 2023', 'Dec 1, 2023', 'C'],
            ['EB-2', 'C', 'Jan 1, 2022', 'Jan 15, 2015', 'C'],
            ['EB-3', 'C', 'Jan 8, 2022', 'Jan 15, 2015', 'Jan 1, 2024'],
            ['EB-3 Other Workers', 'Aug 1, 2022', 'Oct 1, 2019', 'Jan 15, 2015', 'Aug 1, 2022'],
            ['EB-5 Unreserved', 'C', 'Mar 1, 2017', 'May 1, 2024', 'C'],
          ],
        },
        sources: [septemberBulletin, uscisCharts],
      },
      {
        heading: 'September 2026 family-sponsored Final Action Dates',
        paragraphs: [
          'Family categories are listed for completeness; most OPT workers follow the employment-based tables above.',
        ],
        table: {
          caption:
            'September 2026 Visa Bulletin, family-sponsored Final Action Dates (official).',
          columns: ['Category', 'All other countries', 'China', 'India', 'Mexico', 'Philippines'],
          rows: [
            ['F1', 'Jan 22, 2020', 'Jan 22, 2020', 'Jan 22, 2020', 'Jan 1, 2008', 'May 1, 2013'],
            ['F2A', 'Aug 22, 2026', 'Aug 22, 2026', 'Aug 22, 2026', 'Aug 22, 2025', 'Aug 22, 2026'],
            ['F2B', 'Aug 22, 2019', 'Aug 22, 2019', 'Aug 22, 2019', 'Feb 15, 2009', 'Jun 1, 2013'],
            ['F3', 'Oct 22, 2014', 'Oct 22, 2014', 'Oct 22, 2014', 'Jul 1, 2001', 'Feb 22, 2006'],
            ['F4', 'Oct 22, 2011', 'Oct 22, 2011', 'Nov 1, 2006', 'Apr 8, 2001', 'Aug 22, 2007'],
          ],
        },
        sources: [septemberBulletin],
      },
      {
        heading: 'What happened next: October and November 2026',
        paragraphs: [
          'The fiscal year 2027 reset in October gave EB-2 India a printed date again and moved EB-1 India forward, but it also retrogressed EB-2 and EB-3 for all other countries, which had been current in September. November recovered part of that retrogression and nudged EB-3 India.',
        ],
        table: {
          caption:
            'Employment-based Final Action Dates for the categories OPT workers ask about most: September, October and November 2026 (official).',
          columns: ['Category', 'September 2026', 'October 2026', 'November 2026'],
          rows: [
            ['EB-1 India', 'Oct 15, 2022', 'Feb 1, 2023', 'Feb 1, 2023'],
            ['EB-2 India', 'U', 'Nov 1, 2013', 'Nov 1, 2013'],
            ['EB-3 India', 'Jan 1, 2014', 'Jan 1, 2014', 'Jan 22, 2014'],
            ['EB-2 all other countries', 'C', 'Jan 1, 2025', 'Apr 1, 2025'],
            ['EB-3 all other countries', 'Sep 1, 2024', 'May 15, 2024', 'Jun 15, 2024'],
            ['EB-5 India unreserved', 'U', 'Dec 1, 2023', 'Dec 1, 2023'],
          ],
        },
        links: [
          {
            label: 'November 2026 Visa Bulletin: official dates vs predictions',
            href: '/blog/november-2026-visa-bulletin-predictions-opt-workers',
          },
          {
            label: 'December 2026 Visa Bulletin: official dates',
            href: '/blog/december-2026-visa-bulletin-predictions',
          },
        ],
        sources: [septemberBulletin, octoberBulletin, novemberBulletin],
      },
      {
        heading: 'What this means for OPT and STEM OPT workers',
        paragraphs: [
          'A year-end "unavailable" entry is a numbers-management step, not a cancellation of anyone’s petition. The approved I-140 and its priority date survive; the queue simply waits for the next fiscal year. The practical work is unchanged: keep the priority date, category and chargeability recorded, and keep the OPT or STEM OPT EAD and SEVP reporting on their own calendar, because none of these dates extend F-1 work authorization.',
        ],
        note: 'Put three dates on one page: OPT or STEM expiration, H-1B or other work-status milestones, and priority date. They interact operationally but follow different legal rules.',
      },
    ],
    checklist: [
      'Confirm category, country of chargeability and priority date.',
      'Use the bulletin for the month in which you plan to act, not an archived one.',
      'Check the USCIS chart selection for that month.',
      'Continue every OPT and STEM reporting and work-authorization deadline.',
    ],
    mistakes: [
      'Reading an archived September table as if it were the current bulletin.',
      'Assuming an approved I-140 authorizes employment.',
      "Ignoring USCIS's separate monthly chart selection.",
    ],
    faq: [
      {
        question: 'Was EB-2 India unavailable in the September 2026 Visa Bulletin?',
        answer:
          'Yes. The September 2026 Final Action chart listed EB-2 India as U (unavailable). The October 2026 bulletin restored a Final Action Date of November 1, 2013.',
      },
      {
        question: 'What was the EB-1 India date in September 2026?',
        answer:
          'October 15, 2022 for final action and December 1, 2023 for filing. October 2026 moved the Final Action Date to February 1, 2023, where it stayed in November.',
      },
      {
        question: 'Does EB-2 India being unavailable cancel an approved I-140?',
        answer:
          'No. Visa availability affects the next stage and final action; it does not by itself revoke an approved petition.',
      },
      {
        question:
          'Can OPT employment continue while waiting for a priority date?',
        answer:
          'Only while the student independently maintains valid F-1 or OPT authorization and complies with its rules.',
      },
    ],
    sources: [septemberBulletin, octoberBulletin, novemberBulletin, uscisCharts, source.visaBulletin],
    related: [
      {
        label: 'November 2026 Visa Bulletin: official dates',
        href: '/blog/november-2026-visa-bulletin-predictions-opt-workers',
      },
      {
        label: 'October 2026 fiscal-year reset guide',
        href: '/blog/october-2026-visa-bulletin-fiscal-year-reset',
      },
      {
        label: 'December 2026 Visa Bulletin: official dates',
        href: '/blog/december-2026-visa-bulletin-predictions',
      },
    ],
  }),
  defineArticle({
    slug: 'october-2026-visa-bulletin-fiscal-year-reset',
    hub: 'visa-bulletin',
    title: 'October 2026 Visa Bulletin: EB-1, EB-2 and EB-3 India Dates',
    seoTitle: 'October 2026 Visa Bulletin: EB-1, EB-2 & EB-3 India',
    description:
      'Official October 2026 Visa Bulletin dates for EB-1, EB-2 and EB-3 India. Compare final action and filing dates, the FY 2027 reset, and next steps for OPT workers.',
    category: 'Green Card Outlook',
    tags: [
      'October 2026 Visa Bulletin',
      'FY 2027',
      'EB-1 India',
      'EB-2 India',
      'EB-3 India',
    ],
    readTime: '8 min read',
    modifiedDate: '2026-10-10',
    cta: 'green-card',
    statusNote:
      'Updated October 10, 2026: the October bulletin has been published. This guide now uses its official employment-based dates. These are October dates; consult the bulletin for the month in which you plan to act and USCIS’s separate filing-chart selection.',
    directAnswer:
      'The October 2026 Visa Bulletin lists India Final Action Dates of February 1, 2023 for EB-1, November 1, 2013 for EB-2, and January 1, 2014 for EB-3. Its Dates for Filing are July 1, 2024 for EB-1 India and January 15, 2015 for both EB-2 and EB-3 India. A priority date must be earlier than the applicable cutoff. For adjustment of status, first confirm which chart USCIS permits for October.',
    keyTakeaways: [
      'October 2026 begins fiscal year 2027; the official bulletin is available.',
      'Final Action Dates and Dates for Filing serve different purposes.',
      'A fiscal-year reset does not erase the queue or make every category current.',
      'Visa availability does not extend an OPT or STEM OPT EAD.',
    ],
    sections: [
      {
        heading: 'October 2026 Final Action Dates for India',
        paragraphs: [
          'Final Action Dates are the visa-availability cutoffs used for final action on an otherwise eligible immigrant visa or adjustment case. Read the employment-based table, then match both the preference category and the country of chargeability. Do not use a family-sponsored row or assume country of chargeability is always the same as citizenship.',
        ],
        bullets: [
          'EB-1 India: February 1, 2023 (01FEB23).',
          'EB-2 India: November 1, 2013 (01NOV13).',
          'EB-3 India, skilled workers and professionals: January 1, 2014 (01JAN14).',
        ],
        note: 'The priority date must be earlier than the printed cutoff. A priority date exactly equal to that cutoff does not meet this date requirement.',
      },
      {
        heading: 'October 2026 Dates for Filing for India',
        paragraphs: [
          'The filing chart can allow document preparation or, when USCIS authorizes it for the month and category, an adjustment filing before the Final Action Date is reached. It is not an approval chart. The State Department directs adjustment applicants to check USCIS’s monthly chart-selection page before relying on it.',
        ],
        bullets: [
          'EB-1 India: July 1, 2024 (01JUL24).',
          'EB-2 India: January 15, 2015 (15JAN15).',
          'EB-3 India, skilled workers and professionals: January 15, 2015 (15JAN15).',
        ],
        note: 'This guide reports both State Department charts. It does not independently confirm which chart USCIS permits for your adjustment filing.',
      },
      {
        heading: 'How to Read the Two Charts: An EB-2 India Example',
        paragraphs: [
          'Suppose an EB-2 India applicant has a priority date of December 1, 2014. That date is earlier than the October Dates for Filing cutoff of January 15, 2015, but later than the Final Action Date of November 1, 2013. The applicant should check USCIS’s October chart selection and all other eligibility requirements with counsel before filing. The example does not establish eligibility for approval.',
          'If the chart says C, the category is current for otherwise eligible applicants. If it says U, numbers are unavailable. A printed date is a cutoff, not a forecast of how many months an individual application will take.',
        ],
      },
      {
        heading: 'What the FY 2027 Reset Changes',
        paragraphs: [
          'October opens a new annual allocation of immigrant visa numbers. Existing demand, category limits, and per-country limits still apply. The published October bulletin reports advances across various categories but also warns of retrogression in some employment-based categories for countries in the Rest of World grouping to manage quarterly and annual limits.',
          'Do not carry an August unavailable designation into October without checking the new chart. Equally, do not treat the new annual supply as a promise that a category will keep moving forward in November. Review the actual bulletin for each month and retain the source used for your decision.',
        ],
      },
      {
        heading: 'What OPT and STEM OPT Workers Should Do Next',
        paragraphs: [
          'Keep your green-card priority-date plan separate from your permission to work. An approved I-140, a current priority date, or a pending adjustment application does not by itself extend an OPT EAD. Track the authorization you actually hold and any extension for which you qualify.',
          'If your date is within a potentially usable filing range, organize records with employer counsel early. Confirm the correct category, chargeability, USCIS chart, and other adjustment requirements before acting. Continue to track OPT unemployment limits, STEM reporting duties, and EAD expiration while that review is underway.',
        ],
        numbered: [
          'Find the priority date and classification on the petition records.',
          'Compare the date against the correct October country and category row.',
          'Confirm USCIS’s October filing-chart choice if filing adjustment of status.',
          'Review eligibility and documents with qualified counsel.',
          'Maintain a separate calendar for OPT/STEM work authorization and reporting.',
        ],
      },
      {
        heading: 'Preparing for November Without Guessing Cutoff Dates',
        paragraphs: [
          'As checked on October 10, the official State Department index lists October as current and the upcoming bulletin as coming soon. Until the November bulletin is published, October is the verified reference point, not a guarantee of November movement. Use our November outlook for planning questions and return to the official index for the published answer.',
        ],
      },
    ],
    checklist: [
      'Record the month, preference category, country of chargeability, and priority date.',
      'Compare dates strictly: earlier than the cutoff, not equal to it.',
      'Check USCIS’s monthly chart selection before an adjustment filing.',
      'Confirm all other eligibility requirements with counsel.',
      'Keep OPT/STEM authorization and reporting deadlines on a separate calendar.',
    ],
    mistakes: [
      'Continuing to use an unpublished-bulletin prediction after official dates are available.',
      'Treating Dates for Filing as permission for final approval.',
      'Assuming every category advances when the fiscal year resets.',
      'Letting work authorization lapse while waiting for a green-card filing.',
    ],
    faq: [
      {
        question: 'Has the October 2026 Visa Bulletin been released?',
        answer:
          'Yes. The State Department has published the October 2026 Visa Bulletin for the first month of fiscal year 2027. Use the official employment-based tables and check USCIS’s separate chart selection before relying on a cutoff for an adjustment filing.',
      },
      {
        question: 'What are the October 2026 EB-1 and EB-2 India dates?',
        answer:
          'The Final Action Dates are February 1, 2023 for EB-1 India and November 1, 2013 for EB-2 India. The Dates for Filing are July 1, 2024 and January 15, 2015, respectively. The applicable priority date must be earlier than the cutoff; also confirm USCIS’s filing-chart choice.',
      },
      {
        question: 'Does the October fiscal-year reset make India current?',
        answer:
          'No. The published October employment-based charts still show cutoff dates for EB-1, EB-2 and EB-3 India. A new annual allocation does not eliminate existing demand or per-country and preference-category limits. Check the actual row rather than assuming the reset makes a case current.',
      },
      {
        question: 'Does a current priority date extend OPT work authorization?',
        answer:
          'No. A current priority date alone does not authorize employment or extend an EAD. You need an independent valid basis for work, such as current OPT authorization, a qualifying STEM extension, or another applicable authorization. Review any transition with your DSO and immigration counsel.',
      },
    ],
    sources: [
      {
        label:
          'Visa Bulletin for October 2026: official final-action and filing charts',
        publisher: 'U.S. Department of State',
        url: 'https://travel.state.gov/content/travel/en/legal/visa-law0/visa-bulletin/2027/visa-bulletin-for-october-2026.html',
      },
      {
        label: 'Adjustment of Status Filing Charts from the Visa Bulletin',
        publisher: 'USCIS',
        url: 'https://www.uscis.gov/visabulletininfo',
      },
      source.visaBulletin,
    ],
    related: [
      {
        label: 'November 2026 Visa Bulletin outlook',
        href: '/blog/november-2026-visa-bulletin-predictions-opt-workers',
      },
      {
        label: 'STEM OPT processing time and work authorization',
        href: '/blog/stem-opt-processing-time-2026',
      },
      { label: 'OPT to H-1B transition', href: '/blog/opt-to-h1b-transition' },
    ],
  }),
] as const;
