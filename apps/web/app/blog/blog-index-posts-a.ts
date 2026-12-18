import type { BlogIndexCard } from './blog-index-types';
import {
  formatUsd,
  OFFERS_CATALOG_TOTAL_SAVINGS_USD,
} from '@/lib/offers/catalog-savings';

export const blogPostsPartOne = [
  {
    slug: 'f1-visa-fbar-filing-requirements-2026',
    hub: 'money-and-life',
    title: 'Do F-1 Students on OPT or STEM OPT Need to File an FBAR? (2026)',
    description:
      'Compare five fictional students, follow the residency decision tree, and learn the foreign-account threshold and FBAR deadlines.',
    category: 'Tax & Finance',
    readTime: '16 min read',
    date: 'October 11, 2026',
    tags: ['FBAR', 'F-1', 'OPT', 'STEM OPT', 'Tax Residency'],
    featured: true,
    image: '/blog/fbar-2026/cover.png',
  },
  {
    slug: 'fy2027-h1b-no-second-lottery-opt-backup-plan',
    hub: 'policy-news',
    title:
      'FY 2027 H-1B Lottery: No Second Round — What OPT Students Must Do Now',
    description:
      'USCIS reached the FY 2027 cap; no second selection. Cap-gap, backup plans, and FY 2028 prep under the new wage-weighted system.',
    category: 'H-1B Policy',
    readTime: '9 min read',
    date: 'October 5, 2026',
    tags: ['H-1B', 'Cap-Gap', 'OPT Backup Plan', 'FY 2027'],
    featured: true,
    image: '/blog/fy2027-h1b-no-second-lottery-opt-backup-plan.svg',
  },
  {
    slug: 'stem-opt-180-day-auto-extension-explained-2026',
    hub: 'stem-opt',
    title: 'STEM OPT 180-Day Auto-Extension Explained (2026)',
    description:
      'File your STEM OPT I-765 on time and USCIS extends your work authorization up to 180 days — but the rule has sharp edges students miss.',
    category: 'USCIS Timing',
    readTime: '8 min read',
    date: 'October 5, 2026',
    tags: ['STEM OPT', 'I-765', 'Auto-Extension', 'Work Authorization'],
    featured: true,
    image: '/blog/stem-opt-180-day-auto-extension-explained-2026.svg',
  },
  {
    slug: 'premium-processing-opt-stem-opt-2026-complete-guide',
    hub: 'processing-times',
    title:
      'Premium Processing for OPT & STEM OPT ($1,780, 30 Business Days): Complete 2026 Guide',
    description:
      "When the $1,780 fee saves your OPT year — and when it doesn't. Form I-907 flow, clock start rules, and RFE pauses explained.",
    category: 'USCIS Timing',
    readTime: '9 min read',
    date: 'October 5, 2026',
    tags: ['OPT', 'Premium Processing', 'I-907', 'Processing Delays'],
    featured: true,
    image: '/blog/premium-processing-opt-stem-opt-2026-complete-guide.svg',
  },
  {
    slug: 'opt-14-month-rule-delays-shorten-authorization-2026',
    hub: 'opt-rules',
    title:
      'OPT 14-Month Rule Explained (2026): How USCIS Delays Can Shorten Your EAD',
    description:
      'Filing I-765 on time does not guarantee 12 months of OPT. Late decisions can permanently cut your authorization under the 14-month completion rule — with premium options and STEM caveats.',
    category: 'USCIS Timing',
    readTime: '10 min read',
    date: 'October 5, 2026',
    tags: ['OPT', '14-Month Rule', 'I-765', 'Processing Delays'],
    featured: true,
    image: '/blog/opt-14-month-rule-delays-shorten-authorization-2026.svg',
  },
  {
    slug: 'september-2026-f1-fixed-admission-rule-opt',
    title:
      'F-1 Duration of Status Rule Vacated: What OPT Students Should Do Now',
    description:
      'A federal court vacated DHS’s fixed-admission rule on November 16, 2026. Duration of Status stays in place. What changed, what did not, and what OPT students should do.',
    category: 'Visa Policy Update',
    readTime: '8 min read',
    date: 'October 5, 2026',
    tags: ['F-1', 'Duration of Status', 'DHS', 'Court Update'],
    featured: true,
    image: '/blog/september-2026-f1-fixed-admission-rule-opt.svg',
  },
  {
    slug: 'trackmyopt-student-deals-guide',
    title: `TrackMyOPT Student Deals: Save on AI, Health & Banking (Login Required)`,
    description: `Unlock ${formatUsd(OFFERS_CATALOG_TOTAL_SAVINGS_USD)}+ in verified student perks for F-1 and OPT workers — GitHub, Google AI, Wise, LinkedIn, and more. Available inside your dashboard after sign-in.`,
    category: 'Student Life',
    readTime: '6 min read',
    date: 'September 1, 2026',
    tags: ['Student Deals', 'OPT', 'College Email', 'Savings'],
    featured: false,
  },
  {
    slug: 'f1-visa-interview-country-of-residence-rule-2026',
    hub: 'policy-news',
    title:
      'New F-1 Visa Interview Rule: Apply in Your Country of Nationality or Residence',
    description:
      'The July 15, 2026 State Department rule changes where F-1 and OPT students should book visa interviews. Learn the third-country risks and planning steps.',
    category: 'Visa Policy Update',
    readTime: '9 min read',
    date: 'August 11, 2026',
    tags: ['F-1 Visa', 'Visa Interview', 'Travel', 'OPT'],
    featured: true,
    image: '/blog/f1-visa-interview-country-of-residence-rule-2026.png',
  },
  {
    slug: 'august-2026-visa-bulletin-opt-workers',
    hub: 'visa-bulletin',
    title: 'August 2026 Visa Bulletin: EB-2 India Unavailable and EB-1 at Risk',
    description:
      'EB-2 India is unavailable for final action and EB-1 India may follow. Understand the impact on OPT workers, I-140 petitions, and I-485 filings.',
    category: 'Green Card Update',
    readTime: '10 min read',
    date: 'August 11, 2026',
    tags: ['Visa Bulletin', 'EB-2', 'Green Card', 'India'],
    featured: true,
    image: '/blog/august-2026-visa-bulletin-opt-workers.png',
  },
  {
    slug: 'f1-visa-social-media-screening-2026',
    hub: 'policy-news',
    title: 'F-1 Visa Social Media Screening in 2026: What Officers Can Review',
    description:
      'F-1 visa applicants face online-presence review and are instructed to make social profiles public. Separate confirmed requirements from rumors.',
    category: 'Visa Screening Update',
    readTime: '9 min read',
    date: 'August 11, 2026',
    tags: ['F-1 Visa', 'Social Media', 'DS-160', 'Visa Interview'],
    featured: true,
    image: '/blog/f1-visa-social-media-screening-2026.png',
  },
  {
    slug: 'uscis-deny-without-rfe-policy-2026',
    hub: 'policy-news',
    title:
      'USCIS Can Deny Your Case Without an RFE: What Changed August 5, 2026',
    description:
      "USCIS restored officers' discretion to deny incomplete cases without first sending an RFE or NOID. Learn who is affected and how to file a complete case.",
    category: 'Critical USCIS Update',
    readTime: '10 min read',
    date: 'August 11, 2026',
    tags: ['USCIS', 'RFE', 'Evidence', 'OPT'],
    featured: true,
    image: '/blog/uscis-deny-without-rfe-policy-2026.png',
  },
  {
    slug: 'h1b-fy2027-cap-closed-no-second-lottery',
    title:
      'USCIS Closes FY 2027 H-1B Cap: No Second Lottery & What OPT Students Must Do Next',
    description:
      "USCIS has officially reached the 85,000 cap for FY 2027 H-1B petitions and announced there will be no second lottery. Discover your backup options if you weren't selected.",
    category: 'Breaking News',
    readTime: '6 min read',
    date: 'July 18, 2026',
    tags: ['H-1B', 'Second Lottery', 'USCIS'],
    featured: true,
    image: '/blog/h1b-fy2027-cap-closed-no-second-lottery.png',
  },
  {
    slug: 'uscis-new-strict-signature-requirements-2026',
    title:
      "Don't Get Denied: Navigate USCIS's New Strict Signature Rules for OPT",
    description:
      'USCIS has implemented stricter signature requirements for all applications, including Form I-765. Learn how to sign correctly to avoid instant denial.',
    category: 'Compliance Update',
    readTime: '5 min read',
    date: 'July 16, 2026',
    tags: ['USCIS', 'Signatures', 'I-765'],
    featured: true,
    image: '/blog/uscis-new-strict-signature-requirements-2026.png',
  },
  {
    slug: 'f1-visa-interview-waivers-restricted-2026',
    title: 'F-1 Visa Renewals in 2026: Why You Now Need an In-Person Interview',
    description:
      'The State Department has severely restricted interview waivers for nonimmigrant visas in 2026. Prepare for mandatory in-person consular interviews if traveling home.',
    category: 'Travel Update',
    readTime: '6 min read',
    date: 'July 15, 2026',
    tags: ['Travel', 'Visa Interview', 'Dropbox'],
    featured: false,
    image: '/blog/f1-visa-interview-waivers-restricted-2026.png',
  },
  {
    slug: 'opt-premium-processing-fee-increase-1780',
    title:
      'Is the $1,780 Premium Processing Fee Worth It for Your OPT Application?',
    description:
      "USCIS increased the premium processing fee for Form I-765 to $1,780. We break down the timeline and help you decide if it's worth the cost for your OPT application.",
    category: 'USCIS Fees',
    readTime: '7 min read',
    date: 'July 14, 2026',
    tags: ['Premium Processing', 'Fees', 'USCIS'],
    featured: false,
    image: '/blog/opt-premium-processing-fee-increase-1780.png',
  },
  {
    slug: 'form-i9-complete-guide',
    title: 'Form I-9: The Complete 2026 Guide for Employees & Employers',
    description:
      'Everything you need to know about Form I-9 Employment Eligibility Verification — who fills it out, what documents are accepted, deadlines, and how OPT/STEM OPT students complete it.',
    category: 'Compliance',
    readTime: '10 min read',
    date: 'February 23, 2026',
    tags: ['Form I-9', 'Employment Eligibility', 'OPT', 'Compliance'],
    featured: true,
    image: '/blog/form-i9.png',
  },
  {
    slug: 'form-i765-ead-application-guide',
    hub: 'case-status',
    title:
      'Form I-765: The Complete Guide to Applying for Your EAD Card (OPT & STEM OPT 2026)',
    description:
      'How to apply for your EAD card using Form I-765 — eligibility categories, filing fees, processing times, and step-by-step instructions for F-1 OPT and STEM OPT students.',
    category: 'OPT',
    readTime: '12 min read',
    date: 'February 21, 2026',
    tags: ['Form I-765', 'EAD Card', 'OPT Application', 'STEM OPT'],
    featured: true,
    image: '/blog/form-i765.png',
  },
  {
    slug: 'second-masters-opt-eligibility',
    title:
      "Can I Apply for OPT Again After a Second Master's Degree? (2026 Guide)",
    description:
      "Discover the USCIS rules on OPT eligibility when pursuing a second Master's degree. Learn about the 'once per higher degree level' rule.",
    category: 'Compliance',
    readTime: '5 min read',
    date: 'May 13, 2026',
    tags: ['F-1 Visa', 'OPT Rules', 'Second Degree'],
    featured: true,
    image: '/blog/second-masters-opt.png',
  },
  {
    slug: 'start-company-f1-student-visa',
    title:
      'How to Start a Company on an F-1 Student Visa (Without Violating Your Status)',
    description:
      'Can an international student start a business in the US? Yes, but with strict limits. Learn how to incorporate and passively invest while on an F-1 visa.',
    category: 'Careers',
    readTime: '8 min read',
    date: 'May 25, 2026',
    tags: ['F-1 Visa', 'Startup', 'Entrepreneurship'],
    featured: true,
    image: '/blog/f1-startup.png',
  },
  {
    slug: 'start-company-f1-opt-visa',
    title: "The Founder's Guide to Starting a Company on F-1 OPT (2026)",
    description:
      'Did you know you can be self-employed on OPT? Learn how to legally work for your own startup during your initial 12-month OPT period.',
    category: 'Careers',
    readTime: '7 min read',
    date: 'May 22, 2026',
    tags: ['OPT', 'Startup', 'Entrepreneurship'],
    featured: true,
    image: '/blog/f1-opt-startup.png',
  },
  {
    slug: 'start-company-f1-stem-opt',
    title:
      'Can You Run a Startup on STEM OPT? The E-Verify Rules Explained (2026)',
    description:
      'Unlike standard OPT, STEM OPT explicitly forbids self-employment. Learn how founders restructure their startups with a Board of Directors to qualify for STEM OPT.',
    category: 'Careers',
    readTime: '8 min read',
    date: 'May 24, 2026',
    tags: ['STEM OPT', 'Startup', 'E-Verify'],
    featured: true,
    image: '/blog/f1-stem-opt-startup.png',
  },
  {
    slug: 'uscis-green-card-adjustment-of-status-update-2026',
    hub: 'policy-news',
    title:
      "USCIS Adjustment of Status Policy Shift: 'Discretionary Grace' Explained (2026)",
    description:
      "May 2026 USCIS policy memo shifts 'Adjustment of Status' for Green Cards to an act of 'discretionary grace,' pushing many applicants to consular processing.",
    category: 'Important',
    readTime: '7 min read',
    date: 'May 28, 2026',
    tags: ['USCIS', 'Green Card', 'Adjustment of Status'],
    featured: true,
    image: '/blog/green-card-processing.png',
  },
  {
    slug: 'dol-prevailing-wage-hikes-h1b-impact-2026',
    title:
      'DOL Final Rule Raises H-1B and PERM Prevailing Wages From February 9, 2027',
    description:
      'The Labor Department finalized higher prevailing wage levels for H-1B, E-3 and PERM on December 11, 2026. See the new percentiles, who is affected and what OPT graduates should do.',
    category: 'H-1B',
    readTime: '7 min read',
    date: 'May 14, 2026',
    tags: ['H-1B', 'Prevailing Wage', 'DOL'],
    featured: true,
    image: '/blog/prevailing-wage-hikes.png',
  },
  {
    slug: 'opt-stem-opt-legislation-congress-2026',
    title:
      'Dueling Congress Bills Target OPT & STEM OPT: What You Need to Know (2026)',
    description:
      'New 2026 legislation in Congress targets the OPT program. While some bills aim to restrict it, bipartisan efforts are pushing to protect and codify OPT into federal law.',
    category: 'Important',
    readTime: '6 min read',
    date: 'May 22, 2026',
    tags: ['OPT', 'STEM OPT', 'Congress'],
    featured: true,
    image: '/blog/opt-congress-bills.png',
  },
  {
    slug: 'h1b-weighted-selection-process-fy2027',
    hub: 'after-opt',
    title: 'FY 2027 H-1B Weighted Selection Process Explained (2026 Update)',
    description:
      'USCIS has implemented a new weighted selection process for the FY 2027 H-1B cap season. Learn how this favors higher-skilled workers and what it means for applicants.',
    category: 'H-1B',
    readTime: '5 min read',
    date: 'March 8, 2026',
    tags: ['H-1B', 'Lottery', 'FY 2027', 'Wage Levels'],
    featured: true,
    image: '/blog/h1b-weighted-selection.png',
  },
  {
    slug: 'opt-cpt-enforcement-scrutiny-2026',
    title:
      'Increased Scrutiny on OPT and CPT: What International Students Need to Know (2026)',
    description:
      'Government enforcement and scrutiny regarding OPT and CPT programs are intensifying in 2026. Learn how to stay compliant and protect your F-1 status.',
    category: 'Important',
    readTime: '6 min read',
    date: 'May 13, 2026',
    tags: ['OPT', 'CPT', 'Compliance', 'Scrutiny'],
    featured: true,
    image: '/blog/opt-cpt-scrutiny.png',
  },
  {
    slug: '90-day-unemployment-rule-opt',
    hub: 'opt-rules',
    title:
      'The 90-Day OPT Unemployment Rule: Everything You Need to Know in 2026',
    description:
      'Understand the 90-day unemployment limit for OPT, how days are counted, what counts as employment, and how to avoid violating your F-1 status.',
    category: 'OPT Basics',
    readTime: '8 min read',
    date: 'January 13, 2026',
    tags: ['OPT', 'Unemployment', 'F-1 Visa'],
    featured: true,
  },
  {
    slug: 'when-does-opt-unemployment-clock-start',
    hub: 'opt-rules',
    title: 'When Does the OPT Unemployment Clock Start? (2026)',
    description:
      'Learn when OPT unemployment days begin, whether EAD delays count, how job gaps are calculated, and how to track your remaining days.',
    category: 'OPT Compliance',
    readTime: '9 min read',
    date: 'July 27, 2026',
    tags: ['OPT', 'Unemployment', 'EAD', 'Compliance'],
    featured: true,
  },
  {
    slug: 'laid-off-on-opt',
    hub: 'opt-rules',
    title:
      'Laid Off on OPT? Reporting Deadlines, Unemployment Days & Next Steps',
    description:
      'What to report after an OPT layoff, how unemployment days are counted, what evidence to save, and how to plan your next qualifying role.',
    category: 'OPT Compliance',
    readTime: '10 min read',
    date: 'July 27, 2026',
    tags: ['OPT', 'Layoff', 'Unemployment', 'Compliance'],
    featured: true,
  },
  {
    slug: 'laid-off-on-stem-opt',
    hub: 'opt-rules',
    title: 'Laid Off on STEM OPT? I-983, Employer Changes & the 150-Day Rule',
    description:
      'A practical guide to final evaluations, reporting a STEM OPT layoff, completing a new I-983, and protecting your 150-day unemployment buffer.',
    category: 'STEM OPT',
    readTime: '10 min read',
    date: 'July 27, 2026',
    tags: ['STEM OPT', 'Layoff', 'I-983', 'Unemployment'],
    featured: true,
  },
  {
    slug: 'change-employers-stem-opt',
    hub: 'stem-opt',
    title: 'How to Change Employers on STEM OPT: New I-983 and SEVIS Deadlines',
    description:
      'The correct STEM OPT employer-change sequence, including final evaluations, E-Verify checks, new I-983 requirements, and DSO reporting.',
    category: 'STEM OPT',
    readTime: '10 min read',
    date: 'July 27, 2026',
    tags: ['STEM OPT', 'Employer Change', 'I-983', 'SEVIS'],
    featured: true,
  },
  {
    slug: 'stem-opt-six-month-validation-report',
    hub: 'stem-opt',
    title:
      'STEM OPT 6-Month Validation Reports and Self-Evaluations: Complete Calendar',
    description:
      'Track six-month validation reports, the 12-month self-evaluation, final evaluation, and change-reporting windows with one STEM OPT calendar.',
    category: 'STEM OPT',
    readTime: '10 min read',
    date: 'July 27, 2026',
    tags: ['STEM OPT', 'Reporting', 'I-983', 'Deadlines'],
    featured: true,
  },
  {
    slug: 'opt-job-related-to-degree',
    hub: 'opt-rules',
    title:
      'How to Explain How Your OPT Job Relates to Your Degree (SEVP Examples)',
    description:
      "What to write in the SEVP 'relation to field of study' field — copy-ready examples for CS, Business, Biology, and a duty-based template.",
    category: 'OPT Employment',
    readTime: '12 min read',
    date: 'September 1, 2026',
    tags: ['SEVP Portal', 'Degree Relationship', 'OPT Employment', 'F-1'],
    featured: true,
  },
  {
    slug: 'opt-employment-evidence-checklist',
    hub: 'opt-rules',
    title:
      'OPT Employment Evidence Checklist: What to Save for USCIS and Future Visas',
    description:
      'A complete recordkeeping checklist for OPT job duties, dates, hours, worksite, supervisors, reporting, pay records, and future filings.',
    category: 'OPT Recordkeeping',
    readTime: '10 min read',
    date: 'July 27, 2026',
    tags: ['OPT', 'Documents', 'Evidence', 'H-1B'],
    featured: true,
  },
  {
    slug: 'ead-card-lost-stolen-incorrect-never-delivered',
    hub: 'case-status',
    title:
      'EAD Card Lost, Stolen, Incorrect or Never Delivered? Complete Recovery Guide',
    description:
      'Separate lost, incorrect, damaged, and non-delivered EAD problems and follow the correct USCIS recovery path.',
    category: 'USCIS and EAD',
    readTime: '10 min read',
    date: 'July 27, 2026',
    tags: ['EAD', 'USCIS', 'I-765', 'OPT'],
    featured: true,
  },
  {
    slug: 'can-you-start-work-before-opt-ead-arrives',
    hub: 'opt-rules',
    title: 'Can You Start Working Before Your OPT EAD Arrives?',
    description:
      'Understand the difference between an OPT offer, approval, EAD delivery, and the date you may lawfully begin work.',
    category: 'OPT Work Authorization',
    readTime: '10 min read',
    date: 'July 27, 2026',
    tags: ['OPT', 'EAD', 'Work Authorization', 'I-9'],
    featured: true,
  },
  {
    slug: 'what-counts-as-20-hours-on-opt',
    hub: 'opt-rules',
    title:
      'What Counts as 20 Hours per Week on OPT? Multiple Jobs, Gaps and Part-Time Work',
    description:
      'Learn how the 20-hour threshold interacts with degree-related work, multiple jobs, changing schedules, and STEM OPT requirements.',
    category: 'OPT Employment Rules',
    readTime: '10 min read',
    date: 'July 27, 2026',
    tags: ['OPT', '20 Hours', 'Part-Time', 'Employment'],
    featured: true,
  },
  {
    slug: 'employer-refuses-form-i983',
    hub: 'stem-opt',
    title: 'What If Your Employer Refuses to Complete or Sign Form I-983?',
    description:
      'What to document, who to contact, and what not to sign when an employer will not complete or sign your STEM OPT training plan.',
    category: 'STEM OPT Employer Issues',
    readTime: '10 min read',
    date: 'July 27, 2026',
    tags: ['STEM OPT', 'I-983', 'Employer', 'Compliance'],
    featured: true,
  },
  {
    slug: 'stem-opt-employer-site-visit-preparation',
    hub: 'stem-opt',
    title:
      'STEM OPT Employer Site Visits: How Students and Employers Should Prepare',
    description:
      'Prepare for STEM OPT verification by keeping Form I-983, worksite, supervisor, compensation, training, and evaluation records consistent.',
    category: 'STEM OPT Compliance',
    readTime: '10 min read',
    date: 'July 27, 2026',
    tags: ['STEM OPT', 'Site Visit', 'I-983', 'Employer'],
    featured: true,
  },
  {
    slug: 'stem-opt-processing-time-2026',
    hub: 'processing-times',
    title: 'STEM OPT Processing Time 2026: Premium & 180-Day Rule',
    description:
      'Check the USCIS estimate, 30-business-day premium processing, and the 180-day work extension. Learn what to do while your STEM OPT case is pending.',
    category: 'STEM OPT',
    readTime: '8 min read',
    date: 'September 1, 2026',
    tags: ['STEM OPT', 'Processing Time', 'I-765', 'Timeline'],
    featured: true,
  },
  {
    slug: 'opt-unemployment-days-calculator-guide',
    hub: 'opt-rules',
    title: 'OPT Unemployment Days Calculator: How to Check & Track (2026)',
    description:
      "Count OPT unemployment days correctly: 90 on initial OPT, 150 with STEM. SEVP portal steps, weekend rules, and TrackMyOPT's free calculator.",
    category: 'OPT Compliance',
    readTime: '7 min read',
    date: 'September 1, 2026',
    tags: ['Unemployment Days', 'SEVP Portal', 'OPT Clock', 'Compliance'],
    featured: true,
  },
  {
    slug: 'opt-processing-time-2026',
    hub: 'processing-times',
    title: 'OPT Processing Time 2026: USCIS Waits & Premium Processing',
    description:
      'Check your USCIS I-765 estimate, understand premium processing, and plan around approval and EAD delivery. Compare your wait with the free tool.',
    category: 'USCIS',
    readTime: '7 min read',
    date: 'May 20, 2026',
    tags: ['OPT', 'Processing Time', 'USCIS'],
    featured: true,
  },
  {
    slug: 'stem-opt-unemployment-limit',
    hub: 'stem-opt',
    title: 'STEM OPT Unemployment Limit: The 150-Day Rule Explained',
    description:
      'How the 150-day unemployment limit works for STEM OPT, counting rules, what qualifies as employment, and strategies to stay compliant.',
    category: 'STEM OPT',
    readTime: '6 min read',
    date: 'June 2, 2026',
    tags: ['STEM OPT', 'Unemployment', 'Compliance'],
  },
  {
    slug: 'opt-application-checklist-2026',
    title: 'OPT Application Checklist 2026: Complete I-765 Filing Guide',
    description:
      'Step-by-step checklist for filing your OPT application. Every document, form, and deadline you need to know to avoid RFEs and delays.',
    category: 'OPT Basics',
    readTime: '10 min read',
    date: 'May 25, 2026',
    tags: ['OPT', 'I-765', 'Application'],
  },
  {
    slug: 'opt-to-h1b-transition',
    hub: 'after-opt',
    title: 'OPT to H-1B Transition: Step-by-Step Timeline & Guide (2026)',
    description:
      "Complete guide to transitioning from OPT to H-1B. Timeline, cap-gap extension, employer requirements, and backup plans if you're not selected.",
    category: 'H-1B',
    readTime: '9 min read',
    date: 'April 25, 2026',
    tags: ['H-1B', 'OPT', 'Cap-Gap'],
    featured: true,
  },
  {
    slug: 'i-983-training-plan-guide',
    title: 'I-983 Training Plan for STEM OPT: Complete Guide (2026)',
    description:
      'Section-by-section guide to Form I-983. Employer requirements, E-Verify enrollment, common mistakes, and how to get it right the first time.',
    category: 'STEM OPT',
    readTime: '8 min read',
    date: 'March 17, 2026',
    tags: ['STEM OPT', 'I-983', 'E-Verify'],
  },
  {
    slug: 'what-happens-if-opt-expires',
    hub: 'after-opt',
    title: 'What Happens If Your OPT Expires? Next Steps & Options',
    description:
      'Your OPT is expiring — what now? The 60-day grace period, STEM OPT extension, H-1B cap-gap, and what happens to your F-1 status.',
    category: 'OPT Basics',
    readTime: '7 min read',
    date: 'June 11, 2026',
    tags: ['OPT', 'Expiration', 'Grace Period'],
  },
  {
    slug: 'h1b-approval-rates-by-company',
    title: 'H-1B Approval Rates by Company 2026: Data Analysis & Top Sponsors',
    description:
      'Which companies have the highest H-1B approval rates? Data-driven analysis of 25,000+ employers with approval rates, denial trends, and red flags.',
    category: 'H-1B',
    readTime: '8 min read',
    date: 'March 4, 2026',
    tags: ['H-1B', 'Approval Rates', 'Data'],
    featured: true,
  },
  {
    slug: 'stem-opt-extension-guide',
    hub: 'stem-opt',
    title: 'Complete STEM OPT Guide 2026: Extension, Eligibility & Application',
    description:
      'The definitive guide to the 24-month STEM OPT extension. Eligibility, CIP codes, I-983, employer requirements, and unemployment rules.',
    category: 'STEM OPT',
    readTime: '15 min read',
    date: 'May 31, 2026',
    tags: ['STEM OPT', 'Extension', 'Guide'],
    featured: true,
  },
  {
    slug: 'opt-extension-guide',
    title: 'OPT Extension Guide 2026: How to Extend Your Work Authorization',
    description:
      'All ways to extend OPT: STEM OPT extension, H-1B cap-gap, and 180-day auto extension. Side-by-side comparison with eligibility details.',
    category: 'OPT Basics',
    readTime: '10 min read',
    date: 'April 14, 2026',
    tags: ['OPT', 'Extension', 'STEM OPT'],
  },
  {
    slug: 'f1-visa-jobs-guide',
    title: 'F-1 Visa Jobs 2026: How to Find Jobs as an International Student',
    description:
      'Complete job search strategy for F-1 students. Work authorization types, H-1B sponsor companies, industries hiring, and job board recommendations.',
    category: 'Careers',
    readTime: '12 min read',
    date: 'February 14, 2026',
    tags: ['F-1 Visa', 'Jobs', 'H-1B Sponsors'],
  },
  {
    slug: 'opt-ead-card-guide',
    hub: 'case-status',
    title: 'OPT EAD Card 2026: How to Apply, Track & What to Do If Delayed',
    description:
      'Everything about your OPT EAD card. Step-by-step I-765 application, tracking methods, processing times, and what to do if delayed.',
    category: 'OPT Basics',
    readTime: '9 min read',
    date: 'April 13, 2026',
    tags: ['OPT', 'EAD Card', 'I-765'],
  },
  {
    slug: 'h1b-cap-gap-extension',
    hub: 'after-opt',
    title: 'H-1B Cap-Gap Extension Explained: Timeline, Work Auth & Rules',
    description:
      'How the cap-gap bridges OPT expiration and H-1B start date. Work authorization rules, timeline, and what happens if H-1B is denied.',
    category: 'H-1B',
    readTime: '10 min read',
    date: 'March 6, 2026',
    tags: ['H-1B', 'Cap-Gap', 'OPT'],
  },
  {
    slug: 'day-1-cpt-vs-opt',
    title: 'Day 1 CPT vs OPT: Key Differences Every F-1 Student Should Know',
    description:
      'Comprehensive comparison of Day 1 CPT and OPT. Eligibility, risks, immigration impact, and when OPT is the better choice.',
    category: 'Important',
    readTime: '11 min read',
    date: 'February 4, 2026',
    tags: ['CPT', 'OPT', 'Comparison'],
  },
  {
    slug: 'f1-student-tax-filing-guide-2026',
    hub: 'money-and-life',
    title: 'F-1 Student Tax Filing Guide 2026: Forms, Deadlines & Step-by-Step',
    description:
      'Complete guide to F-1 student tax filing in 2026. Learn which forms to file (Form 8843, 1040-NR), FICA exemptions, tax treaty benefits, and step-by-step filing instructions.',
    category: 'Tax & Finance',
    readTime: '12 min read',
    date: 'May 19, 2026',
    tags: ['Taxes', 'Form 8843', '1040-NR'],
    featured: true,
  },
  {
    slug: 'opt-premium-processing-timeline-2026',
    title: 'OPT Premium Processing Timeline 2026: How Long It Really Takes',
    description:
      'Premium processing targets 30 business days for adjudication — but EAD delivery takes longer. Stage-by-stage timeline for initial OPT and STEM OPT with real 2026 case data.',
    category: 'USCIS',
    readTime: '9 min read',
    date: 'September 1, 2026',
    tags: ['Premium Processing', 'OPT Timeline', 'I-907', 'EAD'],
    featured: true,
  },
  {
    slug: 'opt-health-insurance-guide-2026',
    hub: 'money-and-life',
    title: 'Health Insurance While on OPT (2026): Plans, Costs & Options',
    description:
      'Lost school coverage after graduation? Compare employer plans, COBRA, ACA marketplace, and international student insurance for F-1 workers on OPT.',
    category: 'Health',
    readTime: '11 min read',
    date: 'September 1, 2026',
    tags: ['Health Insurance', 'OPT', 'ACA', 'COBRA'],
    featured: true,
  },
  {
    slug: 'uscis-case-status-tracking-guide',
    hub: 'case-status',
    title: 'How to Track Your USCIS Case Status Online: Complete Guide (2026)',
    description:
      'Step-by-step guide to tracking your USCIS I-765 OPT EAD case status. Learn what status messages mean, processing times, RFE explanations, and what to do if delayed.',
    category: 'USCIS',
    readTime: '10 min read',
    date: 'June 5, 2026',
    tags: ['USCIS', 'Case Status', 'I-765'],
    featured: true,
  },
  {
    slug: 'can-you-travel-on-opt-complete-guide',
    title: 'Can You Travel on OPT? Complete Travel Guide for F-1 Students',
    description:
      'Complete guide to traveling while on OPT: travel while pending, required documents, advanced parole, re-entry permits, and travel authorization explained.',
    category: 'OPT Basics',
    readTime: '10 min read',
    date: 'January 24, 2026',
    tags: ['OPT', 'Travel', 'Re-entry'],
  },
  {
    slug: 'ats-resume-international-students-2026',
    title:
      'ATS Resume for International Students 2026: Beat the Bots & Get Interviews',
    description:
      'Master ATS-optimized resume writing for international students. Learn formatting, keywords, H-1B requirements, and how to get past applicant tracking systems.',
    category: 'Careers',
    readTime: '11 min read',
    date: 'May 19, 2026',
    tags: ['Resume', 'ATS', 'Job Search'],
    featured: true,
  },
] satisfies BlogIndexCard[];
