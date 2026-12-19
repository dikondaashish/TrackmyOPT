import { Metadata } from "next";
import { safeSerializeJsonLd } from "@/lib/safe-json-ld";
import Link from "next/link";
import {
    AlertTriangle,
    CheckCircle2,
    ArrowRight,
    FileText,
    Calendar,
    ExternalLink,
} from "lucide-react";
import { AuthorBio } from "@/components/blog/AuthorBio";

// Refreshed December 19, 2026 for the 2027 filing season (tax year 2026).
// Every figure and date below was read that day from the IRS source linked
// beside it: the final 2026 Form 1040-NR (created 12/1/26), the draft 2026
// Instructions for Form 1040-NR (December 10, 2026) and for Form 1040, the
// 2026 Form 8843, Publication 519 (2025), Revenue Procedure 2025-32, IRS Tax
// Treaty Table 2, and the IRS pages on student FICA, interest rates, refunds
// and VITA. The 2026 instructions were still a draft, so recheck anything
// taken from them once the IRS posts the final version.

const PAGE_URL = "https://www.trackmyopt.com/guides/f1-tax-filing";
const PUBLISHED = "2026-03-12";
const MODIFIED = "2026-12-19";

export const metadata: Metadata = {
    title: "F-1 Student Tax Guide 2027: 1040-NR, Form 8843, FICA, Deadlines",
    description: "File US taxes as an F-1 student in 2027 for tax year 2026: Form 8843, Form 1040-NR, the new work authorization question, FICA refunds, treaty amounts, state returns and every deadline.",
    keywords: ["F-1 student taxes 2027", "1040-NR", "Form 8843", "FICA refund F-1", "international student tax filing 2027", "tax treaty F-1", "tax year 2026"],
    openGraph: {
        title: "F-1 Student Tax Guide 2027 (Tax Year 2026) | TrackMyOPT",
        description: "Step-by-step US tax guide for F-1 students: Form 8843, 1040-NR, FICA refunds, treaties and 2027 deadlines.",
        url: PAGE_URL,
        type: "article",
    },
    alternates: {
        canonical: PAGE_URL,
    },
};

const irs = {
    f1040nr: "https://www.irs.gov/pub/irs-pdf/f1040nr.pdf",
    about1040nr: "https://www.irs.gov/forms-pubs/about-form-1040-nr",
    draftInstructions: "https://www.irs.gov/pub/irs-dft/i1040nr--dft.pdf",
    draft1040Instructions: "https://www.irs.gov/pub/irs-dft/i1040gi--dft.pdf",
    f8843: "https://www.irs.gov/pub/irs-pdf/f8843.pdf",
    pub519: "https://www.irs.gov/pub/irs-pdf/p519.pdf",
    students: "https://www.irs.gov/individuals/international-taxpayers/foreign-students-scholars-teachers-researchers-and-exchange-visitors",
    fica: "https://www.irs.gov/individuals/international-taxpayers/foreign-student-liability-for-social-security-and-medicare-taxes",
    treatyTables: "https://www.irs.gov/individuals/international-taxpayers/tax-treaty-tables",
    revProc: "https://www.irs.gov/pub/irs-drop/rp-25-32.pdf",
    interest: "https://www.irs.gov/payments/quarterly-interest-rates",
    payments: "https://www.irs.gov/modernpayments",
    vita: "https://www.irs.gov/individuals/free-tax-return-preparation-for-qualifying-taxpayers",
    forms: "https://www.irs.gov/forms-instructions",
};

const whatsNew = [
    {
        title: "The 2026 Form 1040-NR is final",
        detail: "The IRS posted the final 2026 Form 1040-NR on December 1, 2026. The 2026 instructions were still a draft on December 19, 2026. Recheck anything taken from them when the final version is posted.",
    },
    {
        title: "A new work authorization question",
        detail: "Page 1 has a new Other Information section. It asks whether, at the time you file, you are a U.S. citizen, a U.S. national, or an alien lawfully authorized to work in the United States. The draft instructions describe the last group as someone who has, or can get, a Social Security number that is valid for employment. If you file late, answer as of the due date. Answer truthfully. If your work authorization has ended, read the final instructions or ask a tax professional first.",
    },
    {
        title: "Two deadlines, same rule as before",
        detail: "Form 1040-NR for tax year 2026 is due April 15, 2027 if you had wages with U.S. tax withheld. It is due June 15, 2027 if you did not.",
    },
    {
        title: "Standard deduction is $16,100",
        detail: "That is the 2026 amount for a single filer. Nonresidents cannot use it. Students from India who qualify under treaty Article 21(2) can, and so can anyone who has become a resident for tax.",
    },
    {
        title: "Refunds go to a bank account",
        detail: "The Treasury began phasing out paper refund checks on September 30, 2025. Enter a U.S. bank routing and account number on your return. The IRS says most electronic refunds are issued in under 21 days.",
    },
    {
        title: "Late filing costs a little more",
        detail: "For returns due in 2027, the minimum penalty when you file more than 60 days late is $535 or the tax due, whichever is less. IRS interest is 8% a year for January to March 2027.",
    },
];

const residencyRows = [
    ["Tax form", "Form 1040-NR", "Form 1040"],
    ["Income taxed", "U.S. income", "Worldwide income"],
    ["Standard deduction", "No. Students from India who qualify under the treaty are the exception", "$16,100 for a single filer for 2026"],
    ["Social Security and Medicare tax", "Not owed on work your F-1 status allows", "Owed: 7.65% of wages"],
    ["Treaty benefits for students", "Yes, if your country's treaty has one", "Only where the treaty keeps it for residents"],
    ["Filing status", "Single or married filing separately. No joint return", "All statuses"],
    ["Education credits", "Generally not allowed", "May qualify"],
    ["Earned income credit", "Not allowed", "May qualify"],
];

const forms = [
    {
        form: "Form 8843",
        who: "Every F-1 student and F-2 dependent who is a nonresident for tax",
        purpose: "Tells the IRS that your days in the United States do not count toward tax residency. It is not a tax return and no tax is figured on it.",
        deadline: "With your 1040-NR. With no return to file, mail it alone by June 15, 2027",
        icon: "teal",
    },
    {
        form: "Form 1040-NR",
        who: "Nonresidents with U.S. income",
        purpose: "The nonresident income tax return. It reports wages, taxable scholarships and other U.S. income. Schedule OI is part of every return and asks for your visa type, travel dates and any treaty claim.",
        deadline: "April 15, 2027 with wages. June 15, 2027 without",
        icon: "blue",
    },
    {
        form: "Form W-2 (from your employer)",
        who: "Anyone paid wages for on-campus work, CPT, OPT or STEM OPT",
        purpose: "Shows your 2026 wages and the tax withheld. Boxes 4 and 6 should be empty if you are a nonresident student.",
        deadline: "Employers send it by February 1, 2027",
        icon: "gray",
    },
    {
        form: "Form 1042-S (from the payer)",
        who: "Students with scholarship, fellowship or treaty-exempt income",
        purpose: "Reports income paid to a nonresident and any tax withheld from it.",
        deadline: "Payers send it by March 15, 2027",
        icon: "gray",
    },
    {
        form: "Forms 843 and 8316",
        who: "Nonresident students who had Social Security or Medicare tax withheld by mistake",
        purpose: "The IRS refund claim. You use it only after you have asked your employer for the refund and could not get all of it.",
        deadline: "File as soon as the employer says no. Time limits apply",
        icon: "amber",
    },
    {
        form: "Form 8233",
        who: "Students who claim a treaty exemption on wages",
        purpose: "You give it to your employer, who then withholds less tax from your pay.",
        deadline: "Give it to your employer each year",
        icon: "gray",
    },
    {
        form: "Form 4868",
        who: "Anyone who needs more time",
        purpose: "Gives six more months to file. It does not give more time to pay.",
        deadline: "File it by your original due date",
        icon: "gray",
    },
    {
        form: "Form W-7",
        who: "People who must file but cannot get a Social Security number",
        purpose: "The application for an ITIN. It usually goes in with the tax return. If you can get an SSN, you use the SSN instead.",
        deadline: "With your return",
        icon: "gray",
    },
];

const form8843Parts = [
    { part: "Top of the form", instructions: "Enter your name and your U.S. taxpayer identification number, if you have one. Fill in your addresses only if you are mailing the form by itself." },
    { part: "Part I: General Information", instructions: "Line 1a asks for your visa type and the date you entered the United States. Line 1b asks for your current status. Lines 2 and 3 ask for your citizenship and passport. Line 4a asks for the days you were in the United States in 2026, 2025 and 2024. Line 4b asks how many 2026 days you exclude. Your I-94 travel history has the dates." },
    { part: "Part II: Teachers and Trainees", instructions: "Skip it. It is for J and Q teachers and trainees." },
    { part: "Part III: Students", instructions: "Line 9 asks for your school's name, address and phone number. Line 10 asks for the director of your program. Line 11 asks which visa type you held in each year from 2020 to 2025. Line 12 asks whether you were exempt for any part of more than 5 calendar years. Lines 13 and 14 ask whether you applied for permanent residence." },
    { part: "Parts IV and V", instructions: "Skip them. They are for professional athletes and for people with a medical condition." },
];

const incomeRows = [
    ["Wages", "Form W-2", "Taxed at the normal graduated rates. Reported on line 1a"],
    ["Taxable scholarship or fellowship", "Form 1042-S or a school statement", "The part beyond tuition, required fees, books and supplies is taxable"],
    ["Income exempt under a treaty", "Form 1042-S", "Reported with the treaty claim on Schedule OI"],
    ["Interest on a U.S. bank account", "Form 1099-INT, if any", "Not taxed for a nonresident when it is not tied to a U.S. business"],
    ["Dividends", "Form 1099-DIV or 1042-S", "Schedule NEC, at 30% or a lower treaty rate"],
    ["Gains on stocks", "Form 1099-B", "Schedule NEC at 30% if you were in the United States 183 days or more in 2026"],
];

const ficaRules = [
    "The exemption covers nonresident students in F-1 status. It usually lasts for your first 5 calendar years.",
    "The work must be work your status allows: on-campus jobs, CPT, OPT and STEM OPT.",
    "The years are calendar years. If you arrived in December, that December counts as year one.",
    "Once you become a resident for tax, Social Security and Medicare tax apply.",
];

const ficaSteps = [
    { step: "1. Check your pay stubs and W-2", detail: "Look at Box 4 (Social Security tax) and Box 6 (Medicare tax) on the W-2. If you were a nonresident student all year, both should be empty." },
    { step: "2. Ask your employer first", detail: "The IRS tells you to contact the employer who withheld the tax. Write to payroll, explain that you are a nonresident F-1 student, and ask for a refund and a corrected W-2." },
    { step: "3. If the employer will not refund it all, file with the IRS", detail: "Send Form 843 with Form 8316 and supporting documents: your W-2, pay stubs, I-94, I-20, EAD, and your employer's written answer." },
    { step: "4. Keep proof and be patient", detail: "Keep copies and proof of mailing. IRS processing of these claims can be lengthy." },
];

const treatyRows = [
    ["China", "$5,000 a year", "No set limit", "20(c)"],
    ["India", "No wage exemption. Qualifying students take the standard deduction instead", "Not applicable", "21(2)"],
    ["South Korea", "$2,000 a year", "5 years", "21(1)"],
    ["Germany", "$9,000 a year", "4 years", "20(4)"],
    ["France", "$5,000 a year", "5 years", "21(1)"],
    ["Pakistan", "$5,000 a year", "No limit", "XIII(1)"],
    ["Bangladesh", "$8,000 a year", "2 years", "21(2)"],
    ["Philippines", "$3,000 a year", "5 years", "22(1)"],
    ["Thailand", "$3,000 a year", "5 years", "22(1)"],
    ["Indonesia", "$2,000 a year", "5 years", "19(1)"],
    ["Egypt", "$3,000 a year", "Generally 5 years", "23(1)"],
    ["Japan, Canada, Mexico", "No wage exemption for students. Money sent from home for your studies is exempt", "Varies", "19, XX, 21"],
];

const noWageTaxStates = ["Alaska", "Florida", "Nevada", "New Hampshire", "South Dakota", "Tennessee", "Texas", "Washington", "Wyoming"];

const stateNotes = [
    { state: "California", note: "Nonresidents and part-year residents file Form 540NR." },
    { state: "New York", note: "Nonresidents and part-year residents file Form IT-203." },
    { state: "Massachusetts", note: "Nonresidents and part-year residents file Form 1-NR/PY. The rate on wages is 5%." },
    { state: "Illinois", note: "File Form IL-1040, with Schedule NR if you are a nonresident. The rate is 4.95%." },
    { state: "Pennsylvania", note: "File Form PA-40. The rate is 3.07%." },
];

const softwareRows = [
    ["Prepares Form 1040-NR", "Yes", "Yes", "No"],
    ["Prepares Form 8843", "Yes", "Yes", "No"],
    ["Federal e-file", "Yes", "No. You print and mail", "Not for 1040-NR"],
    ["State returns", "Yes", "Check your school's licence", "Not for nonresidents"],
    ["How students get it", "Buy it, or use a school code", "Usually through your school", "Use it only once you are a resident for tax"],
];

const mistakes = [
    {
        mistake: "Filing Form 1040 while you are still a nonresident",
        impact: "Critical",
        consequence: "You may claim a standard deduction and credits you are not allowed. The IRS can ask for the money back with interest.",
        fix: "File Form 1040-NR. If you already filed Form 1040, file Form 1040-X with a corrected Form 1040-NR attached. A tax professional can help.",
    },
    {
        mistake: "Skipping Form 8843 because you had no income",
        impact: "High",
        consequence: "You have no record that you claimed exempt status for that year.",
        fix: "File Form 8843 for each year. You can still send one for a past year.",
    },
    {
        mistake: "Leaving Social Security and Medicare tax in the government's hands",
        impact: "Critical",
        consequence: "You lose 7.65% of your wages. On $50,000 that is $3,825.",
        fix: "Check W-2 Boxes 4 and 6. Ask your employer for a refund, then use Forms 843 and 8316 if needed.",
    },
    {
        mistake: "Taking the standard deduction as a nonresident",
        impact: "High",
        consequence: "The IRS can recompute your return and bill you.",
        fix: "Only students from India who qualify under treaty Article 21(2) can take it on Form 1040-NR.",
    },
    {
        mistake: "Leaving out taxable scholarship income",
        impact: "High",
        consequence: "Money for housing, meals and travel is taxable even when it is called a scholarship.",
        fix: "Report the part that is beyond tuition, required fees, books and supplies.",
    },
    {
        mistake: "Missing a treaty benefit",
        impact: "Medium",
        consequence: "You pay tax on wages your treaty exempts.",
        fix: "Check the IRS treaty table. Claim the benefit on Schedule OI and give your employer Form 8233.",
    },
    {
        mistake: "Forgetting the state return",
        impact: "Medium",
        consequence: "The state can charge penalties and interest.",
        fix: "If you worked in a state that taxes wages, file its return too.",
    },
    {
        mistake: "Answering the new work authorization question without thinking",
        impact: "Medium",
        consequence: "You sign the return under penalty of perjury, so the answer has to be true on the day you file.",
        fix: "Answer for the day you file. If your OPT has ended or you are between statuses, read the final instructions first.",
    },
    {
        mistake: "Leaving off bank details for the refund",
        impact: "Medium",
        consequence: "Paper refund checks are being phased out, so a refund with no bank account can be delayed.",
        fix: "Enter a U.S. routing and account number that is in your own name.",
    },
    {
        mistake: "Waiting until the last day",
        impact: "Low",
        consequence: "You have no time to fix a missing form or a wrong number.",
        fix: "Start in February. If you need more time, file Form 4868 and pay your estimate by the due date.",
    },
];

const timeline = [
    { month: "January 2027", tasks: ["Download your I-94 travel history and list your 2026 days in the United States", "Confirm whether 2026 is still inside your first 5 calendar years", "Check your last 2026 pay stub for Social Security and Medicare tax"] },
    { month: "By February 1, 2027", tasks: ["Your employer sends Form W-2. January 31 is a Sunday, so the date moves to Monday", "Banks and brokers send 1099 forms in late January and February", "Ask your international student office which tax software the school provides"] },
    { month: "By March 15, 2027", tasks: ["Payers send Form 1042-S for scholarships and treaty-exempt income", "Prepare Form 1040-NR and Form 8843", "Prepare your state return"] },
    { month: "April 15, 2027", tasks: ["Form 1040-NR is due if you had wages with U.S. tax withheld", "Most state returns are due", "Form 4868 is due if you need more time. Pay your estimate now"] },
    { month: "June 15, 2027", tasks: ["Form 1040-NR is due if you had no wages with U.S. tax withheld", "Form 8843 alone is due if you have no return to file"] },
    { month: "October 15 and December 15, 2027", tasks: ["October 15: extended due date for April filers", "December 15: extended due date for June filers"] },
];

const resources = [
    {
        title: "IRS forms and instructions",
        description: "Form 8843, Form 1040-NR and Publication 519 are free on IRS.gov. Publication 519 is the IRS guide for aliens.",
        link: irs.forms,
        linkText: "IRS.gov forms",
    },
    {
        title: "Your international student office",
        description: "Many schools give students a free licence for nonresident tax software and run tax workshops in February and March.",
        link: null,
        linkText: "Ask your school",
    },
    {
        title: "VITA sites",
        description: "IRS volunteer sites help people who generally make about $70,244 or less. Ask the site whether it prepares nonresident returns before you go.",
        link: irs.vita,
        linkText: "Find a VITA site",
    },
    {
        title: "TrackMyOPT tax tools",
        description: "Check whether you are a resident or nonresident for tax, see which forms apply, and check your FICA exemption.",
        link: null,
        linkText: null,
    },
];

const faqs = [
    {
        q: "Do F-1 students pay taxes in the US?",
        a: "Yes. F-1 students pay federal income tax on U.S. wages and taxable scholarships, and state tax where it applies. Nonresident students file Form 1040-NR. Every F-1 student also files Form 8843, even with no income.",
    },
    {
        q: "When is the tax deadline for F-1 students in 2027?",
        a: "For tax year 2026, Form 1040-NR is due April 15, 2027 if you had wages with U.S. tax withheld, and June 15, 2027 if you did not. Form 8843 alone is due June 15, 2027. Form 4868 gives six more months to file, not to pay.",
    },
    {
        q: "What is the new work authorization question on Form 1040-NR?",
        a: "The 2026 form asks whether, at the time you file, you are a U.S. citizen, U.S. national, or an alien lawfully authorized to work in the United States. The draft instructions describe the last group as someone who has, or is eligible for, a Social Security number valid for employment. If you file late, you answer as of the due date.",
    },
    {
        q: "What happens if I do not file Form 8843?",
        a: "The form's instructions list no dollar penalty for a late Form 8843. File it anyway. It is the record that you excluded your days in the United States from the residency test for that year.",
    },
    {
        q: "Can F-1 students use TurboTax?",
        a: "Not while you are a nonresident. TurboTax does not prepare Form 1040-NR. Use software built for nonresident returns, such as Sprintax or Glacier Tax Prep, or a tax professional.",
    },
    {
        q: "How do I know if I am a resident or a nonresident for tax?",
        a: "F-1 students generally do not count their days in the United States for their first 5 calendar years, so they stay nonresidents. From the sixth calendar year you count days under the substantial presence test. Earlier time in F or J status counts toward the 5 years.",
    },
    {
        q: "How much does the FICA exemption save?",
        a: "Social Security tax is 6.2% and Medicare tax is 1.45%, or 7.65% together. On $50,000 of wages that is $3,825. Nonresident F-1 students do not owe it on work their status allows.",
    },
    {
        q: "Can I get a refund if my employer withheld FICA?",
        a: "Yes. Ask your employer first. If you cannot get a full refund from the employer, file Form 843 with Form 8316 and supporting documents with the IRS.",
    },
    {
        q: "Do I need to file a state tax return?",
        a: "Usually yes, if you worked in a state that taxes wages. Nine states do not tax wages: Alaska, Florida, Nevada, New Hampshire, South Dakota, Tennessee, Texas, Washington and Wyoming.",
    },
    {
        q: "Do students from India get a $5,000 treaty exemption?",
        a: "No. The India treaty has no wage exemption for students. Students from India who qualify under Article 21(2) can take the standard deduction on Form 1040-NR, which is $16,100 for a single filer for 2026. The $5,000 yearly wage exemption belongs to the China treaty, Article 20(c).",
    },
    {
        q: "What is the difference between Form 1040 and Form 1040-NR?",
        a: "Form 1040 is for U.S. citizens and residents for tax. It taxes worldwide income and allows the standard deduction. Form 1040-NR is for nonresidents. It taxes U.S. income and generally does not allow the standard deduction.",
    },
];

export default function F1TaxFilingPillarGuide() {
    return (
        <article>
            {/* Schema Markup */}
            <script type="application/ld+json" dangerouslySetInnerHTML={{__html: safeSerializeJsonLd({
                "@context": "https://schema.org",
                "@type": "Article",
                "headline": "F-1 Student Tax Guide for 2027 (Tax Year 2026)",
                "description": "How F-1 students file US taxes in 2027 for tax year 2026: Form 8843, Form 1040-NR, the new work authorization question, FICA refunds, treaty amounts, state returns and deadlines.",
                "image": "https://www.trackmyopt.com/og-f1-tax-guide.jpg",
                "datePublished": PUBLISHED,
                "dateModified": MODIFIED,
                "mainEntityOfPage": PAGE_URL,
                "author": {
                    "@type": "Person",
                    "name": "Vinay Kumar",
                    "url": "https://www.trackmyopt.com"
                },
                "publisher": {
                    "@type": "Organization",
                    "name": "TrackMyOPT",
                    "url": "https://www.trackmyopt.com",
                    "logo": {
                        "@type": "ImageObject",
                        "url": "https://www.trackmyopt.com/TrackMyOPT%20Logo/Favicon.png"
                    }
                },
                "about": [
                    { "@type": "Thing", "name": "F-1 Student Visa" },
                    { "@type": "Thing", "name": "US Tax Filing" },
                    { "@type": "Thing", "name": "Nonresident Alien Taxes" },
                    { "@type": "Thing", "name": "FICA Tax Exemption" },
                ],
            })}} />

            <script type="application/ld+json" dangerouslySetInnerHTML={{__html: safeSerializeJsonLd({
                "@context": "https://schema.org",
                "@type": "HowTo",
                "name": "How to File Taxes as an F-1 Student in 2027",
                "description": "Steps for F-1 students to file US taxes for tax year 2026.",
                "step": [
                    {
                        "@type": "HowToStep",
                        "name": "Check whether you are a nonresident for tax",
                        "text": "F-1 students generally do not count days in the United States for their first 5 calendar years, so they stay nonresidents and file Form 1040-NR."
                    },
                    {
                        "@type": "HowToStep",
                        "name": "Collect your forms",
                        "text": "Form W-2 arrives by February 1, 2027 and Form 1042-S by March 15, 2027. Download your I-94 travel history."
                    },
                    {
                        "@type": "HowToStep",
                        "name": "Fill in Form 8843",
                        "text": "Complete Part I and Part III. Every F-1 student files it, even with no income."
                    },
                    {
                        "@type": "HowToStep",
                        "name": "Fill in Form 1040-NR and Schedule OI",
                        "text": "Report wages, taxable scholarships and other U.S. income. Answer the new work authorization question as of the day you file."
                    },
                    {
                        "@type": "HowToStep",
                        "name": "Check FICA and treaty benefits",
                        "text": "Nonresident students do not owe Social Security or Medicare tax on authorized work. Claim any treaty benefit on Schedule OI."
                    },
                    {
                        "@type": "HowToStep",
                        "name": "Prepare your state return",
                        "text": "File a state return if you worked in a state that taxes wages."
                    },
                    {
                        "@type": "HowToStep",
                        "name": "File by your deadline",
                        "text": "April 15, 2027 if you had wages with U.S. tax withheld, and June 15, 2027 if you did not. Add bank details for your refund."
                    }
                ]
            })}} />

            <script type="application/ld+json" dangerouslySetInnerHTML={{__html: safeSerializeJsonLd({
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": faqs.map((faq) => ({
                    "@type": "Question",
                    "name": faq.q,
                    "acceptedAnswer": { "@type": "Answer", "text": faq.a },
                })),
            })}} />

            <div className="border-b border-border bg-surface">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-12 sm:pb-14">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
                <Link href="/" className="hover:text-blue-600 dark:hover:text-blue-400">Home</Link>
                <span>/</span>
                <Link href="/blog" className="hover:text-blue-600 dark:hover:text-blue-400">Guides</Link>
                <span>/</span>
                <span className="text-foreground">F-1 Tax Filing</span>
            </nav>

            {/* Hero Section */}
            <header>
                <p className="flex flex-wrap items-center gap-2 mb-4 text-sm text-gray-500 dark:text-gray-400">
                    <span className="font-medium text-primary">Pillar Guide</span>
                    <span aria-hidden>·</span>
                    <span>Tax & Finance</span>
                    <span aria-hidden>·</span>
                    <span>20 min read</span>
                </p>
                <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-6 leading-tight">
                    F-1 Student Tax Guide for 2027 (Tax Year 2026)
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                    How to file US taxes as an F-1 student in the 2027 filing season. It covers Form 8843, Form 1040-NR, what changed on the 2026 form, FICA refunds, treaty amounts, state returns, software and every deadline.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                    <span>Last updated: December 19, 2026</span>
                    <span>•</span>
                    <span>Written by Vinay Kumar</span>
                    <span>•</span>
                    <span>Checked against IRS forms and publications</span>
                </div>
            </header>
                </div>
            </div>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">


            {/* Key Takeaway Box */}
            <div className="rounded-xl border border-primary-muted bg-primary-soft p-6 mb-10">
                <h2 className="text-lg font-bold text-blue-900 dark:text-blue-100 mb-3">
                    Key Takeaway
                </h2>
                <p className="text-blue-800 dark:text-blue-200 font-medium">
                    <strong>Every F-1 student files Form 8843 for each year in the United States, even with no income.</strong> If you had U.S. income in 2026, you also file Form 1040-NR. It is due April 15, 2027 if you had wages with U.S. tax withheld, and June 15, 2027 if you did not. Most F-1 students are nonresidents for tax for their first 5 calendar years. Nonresident students do not owe Social Security or Medicare tax on work their status allows.
                </p>
                <p className="text-blue-700 dark:text-blue-300 text-sm mt-3">
                    Sources: <a href={irs.students} target="_blank" rel="noopener noreferrer" className="underline hover:text-blue-900 dark:hover:text-blue-100">IRS.gov, Foreign Students and Scholars</a> &nbsp;|&nbsp; <a href={irs.f1040nr} target="_blank" rel="noopener noreferrer" className="underline hover:text-blue-900 dark:hover:text-blue-100">2026 Form 1040-NR</a> &nbsp;|&nbsp; <a href={irs.pub519} target="_blank" rel="noopener noreferrer" className="underline hover:text-blue-900 dark:hover:text-blue-100">IRS Publication 519</a>
                </p>
            </div>

            {/* Table of Contents */}
            <div className="border rounded-xl border-border p-6 mb-10 bg-surface">
                <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Table of Contents</h2>
                <nav className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
                    {[
                        ["#whats-new", "What Is New for the 2027 Filing Season"],
                        ["#do-f1-need-to-file", "1. Do F-1 Students Need to File Taxes?"],
                        ["#resident-vs-nonresident", "2. Resident or Nonresident for Tax"],
                        ["#essential-forms", "3. Tax Forms F-1 Students Use"],
                        ["#form-8843", "4. Form 8843, Line by Line"],
                        ["#form-1040nr", "5. Form 1040-NR"],
                        ["#fica-exemption", "6. The FICA Exemption and Refunds"],
                        ["#tax-treaties", "7. Treaty Amounts by Country"],
                        ["#state-taxes", "8. State Returns"],
                        ["#sprintax-vs-turbotax", "9. Which Software Can File Form 1040-NR?"],
                        ["#common-mistakes", "10. Common Mistakes"],
                        ["#timeline", "11. 2027 Timeline and Deadlines"],
                        ["#free-resources", "12. Free Help"],
                        ["#faq", "Frequently Asked Questions"],
                    ].map(([href, text]) => (
                        <a key={href} href={href} className="block text-blue-600 dark:text-blue-400 hover:underline text-sm py-1">
                            → {text}
                        </a>
                    ))}
                </nav>
            </div>

            {/* Main Content */}
            <div className="prose prose-lg prose-longform dark:prose-invert max-w-none">

                {/* What's new */}
                <section id="whats-new" className="mb-14">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                        What Is New for the 2027 Filing Season
                    </h2>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                        These are the changes that matter to F-1 students who file for tax year 2026. We read each one from the IRS on December 19, 2026. The IRS had not yet said when the filing season opens.
                    </p>
                    <div className="space-y-4 mb-6">
                        {whatsNew.map((item, i) => (
                            <div key={i} className="border p-4 rounded-xl border-border bg-card shadow-card">
                                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{item.title}</h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400">{item.detail}</p>
                            </div>
                        ))}
                    </div>
                    <p className="text-gray-700 dark:text-gray-300 text-sm">
                        Sources: <a href={irs.f1040nr} target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 underline">2026 Form 1040-NR <ExternalLink className="w-3 h-3 inline" /></a>, <a href={irs.draftInstructions} target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 underline">draft 2026 Form 1040-NR instructions <ExternalLink className="w-3 h-3 inline" /></a>, <a href={irs.draft1040Instructions} target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 underline">draft 2026 Form 1040 instructions <ExternalLink className="w-3 h-3 inline" /></a>, <a href={irs.revProc} target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 underline">Revenue Procedure 2025-32 <ExternalLink className="w-3 h-3 inline" /></a>, <a href={irs.interest} target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 underline">IRS interest rates <ExternalLink className="w-3 h-3 inline" /></a>, <a href={irs.payments} target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 underline">IRS on paper checks <ExternalLink className="w-3 h-3 inline" /></a>.
                    </p>
                </section>

                {/* Section 1 */}
                <section id="do-f1-need-to-file" className="mb-14">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                        1. Do F-1 Students Need to File Taxes?
                    </h2>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                        <strong>Yes.</strong> If you were in the United States in F-1 status at any time in 2026 and you are a nonresident for tax, you file at least one form with the IRS.
                    </p>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                        That form is <strong>Form 8843</strong>. It is a statement, not a tax return. It explains why your days in the United States do not count toward the substantial presence test. Each F-2 spouse or child files their own.
                    </p>

                    <div className="space-y-4 mb-6">
                        <div className="flex items-start gap-3 p-4 bg-teal-50 dark:bg-teal-950 rounded-xl border border-teal-100 dark:border-teal-800">
                            <CheckCircle2 className="w-5 h-5 text-teal-600 mt-0.5 flex-shrink-0" />
                            <div>
                                <h3 className="font-semibold text-teal-900 dark:text-teal-100">You also file Form 1040-NR if you:</h3>
                                <ul className="mt-2 space-y-1 text-sm text-teal-800 dark:text-teal-200">
                                    <li>• Were paid wages for on-campus work, CPT, OPT or STEM OPT in 2026</li>
                                    <li>• Received a scholarship or fellowship that is partly taxable</li>
                                    <li>• Had other U.S. income and not all the tax was withheld</li>
                                    <li>• Want a refund of federal tax that was withheld</li>
                                    <li>• Claim a treaty benefit. You file even when the treaty makes the income exempt</li>
                                </ul>
                            </div>
                        </div>

                        <div className="flex items-start gap-3 p-4 bg-amber-50 dark:bg-amber-950 rounded-xl border border-amber-100 dark:border-amber-800">
                            <AlertTriangle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                            <div>
                                <h3 className="font-semibold text-amber-900 dark:text-amber-100">No income? You still file Form 8843</h3>
                                <p className="mt-1 text-sm text-amber-800 dark:text-amber-200">
                                    The form&apos;s instructions list no dollar penalty for filing it late. File it every year anyway. It is your record that you excluded those days from the residency test. Keep a copy with your immigration papers.
                                </p>
                            </div>
                        </div>
                    </div>

                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                        For a shorter version, read the <Link href="/blog/f1-student-tax-filing-guide-2026" className="text-blue-600 dark:text-blue-400 underline">F-1 tax filing quick guide</Link>. For the dates alone, see the <Link href="/blog/1040-nr-deadline-2027" className="text-blue-600 dark:text-blue-400 underline">1040-NR deadline guide</Link>. The <Link href="/features/tax-filing" className="text-blue-600 dark:text-blue-400 underline">TrackMyOPT tax tools</Link> show which forms apply to you.
                    </p>
                </section>

                {/* Section 2 */}
                <section id="resident-vs-nonresident" className="mb-14">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                        2. Resident or Nonresident for Tax
                    </h2>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                        Tax residency is not the same as immigration status. You can be in F-1 status and be a <strong>resident for tax</strong>. The IRS decides it with the <strong>substantial presence test</strong>. The answer sets which form you file, which deductions you get and whether you owe Social Security and Medicare tax.
                    </p>

                    <div className="bg-gray-100 dark:bg-zinc-800 rounded-xl p-6 mb-6">
                        <h3 className="font-bold text-gray-900 dark:text-white mb-3">
                            The substantial presence test
                        </h3>
                        <p className="text-gray-700 dark:text-gray-300 text-sm mb-3">
                            You are a <strong>resident for tax</strong> for 2026 if you meet <strong>both</strong> conditions:
                        </p>
                        <div className="border rounded-lg p-4 tabular-nums text-sm mb-4 border-border bg-card shadow-card">
                            <p className="text-gray-900 dark:text-white">Days counted in 2026 ≥ 31</p>
                            <p className="text-gray-900 dark:text-white mt-1"><strong>AND</strong></p>
                            <p className="text-gray-900 dark:text-white mt-1">(2026 days) + (2025 days × ⅓) + (2024 days × ⅙) ≥ 183</p>
                        </div>
                        <p className="text-gray-700 dark:text-gray-300 text-sm mb-3">
                            F-1 students get an exception. Days in F-1 status are <strong>not counted</strong> for your first <strong>5 calendar years</strong>. Any part of a year counts as a full year. Earlier years in F or J status count too.
                        </p>
                        <div className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                            <p>• Arrived August 2022: exempt for 2022, 2023, 2024, 2025 and 2026. Nonresident for 2026.</p>
                            <p>• Arrived January 2024: exempt for 2024 through 2028. Nonresident for 2026.</p>
                            <p>• Arrived August 2021: exempt through 2025. For 2026 you count your days. If you were here most of the year, you are a resident for tax and file Form 1040.</p>
                        </div>
                    </div>

                    <div className="overflow-x-auto mb-6 surface-card [&>table]:border-hidden [&>table]:my-0">
                        <table className="w-full border-collapse text-sm">
                            <thead>
                                <tr className="bg-surface-strong">
                                    <th className="text-left p-3 font-semibold text-gray-900 dark:text-white border border-border">Factor</th>
                                    <th className="text-left p-3 font-semibold text-gray-900 dark:text-white border border-border">Nonresident</th>
                                    <th className="text-left p-3 font-semibold text-gray-900 dark:text-white border border-border">Resident for tax</th>
                                </tr>
                            </thead>
                            <tbody>
                                {residencyRows.map(([factor, nra, ra], i) => (
                                    <tr key={i} className={i % 2 === 0 ? "bg-gray-50 dark:bg-zinc-900" : ""}>
                                        <td className="p-3 border border-border font-medium text-gray-900 dark:text-white">{factor}</td>
                                        <td className="p-3 border border-border text-gray-700 dark:text-gray-300">{nra}</td>
                                        <td className="p-3 border border-border text-gray-700 dark:text-gray-300">{ra}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="p-4 bg-amber-50 dark:bg-amber-950 rounded-xl border border-amber-200 dark:border-amber-800">
                        <p className="text-amber-800 dark:text-amber-200 text-sm">
                            <strong>Get this right first.</strong> Filing the wrong form is the most costly mistake students make. A Form 1040 filed by a nonresident can produce a refund you were not owed, and the IRS can ask for it back with interest. The <Link href="/blog/1040nr-vs-1040-five-calendar-year-rule-f1" className="underline font-medium">five-calendar-year guide</Link> walks through the count, and the <Link href="/dashboard/tax-filing" className="underline font-medium">TrackMyOPT tax tool</Link> checks it for you.
                        </p>
                    </div>
                </section>

                {/* Section 3 */}
                <section id="essential-forms" className="mb-14">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                        3. Tax Forms F-1 Students Use
                    </h2>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                        These are the forms you are most likely to meet, with the 2027 dates. The <Link href="/glossary" className="text-blue-600 dark:text-blue-400 underline">glossary</Link> explains unfamiliar terms.
                    </p>

                    <div className="space-y-4">
                        {forms.map((item, i) => (
                            <div key={i} className="border p-5 rounded-xl border-border bg-card shadow-card">
                                <div className="flex items-start gap-3">
                                    <FileText className={`w-5 h-5 mt-0.5 flex-shrink-0 ${item.icon === "teal" ? "text-teal-600" : item.icon === "blue" ? "text-blue-600" : item.icon === "amber" ? "text-amber-600" : "text-gray-500"}`} />
                                    <div>
                                        <h3 className="font-bold text-gray-900 dark:text-white">{item.form}</h3>
                                        <p className="text-xs text-teal-700 dark:text-teal-300 font-medium mt-1">Who: {item.who}</p>
                                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">{item.purpose}</p>
                                        <p className="text-xs text-gray-500 dark:text-gray-500 mt-2 flex items-center gap-1">
                                            <Calendar className="w-3 h-3" /> When: {item.deadline}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Section 4 */}
                <section id="form-8843" className="mb-14">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                        4. Form 8843, Line by Line
                    </h2>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                        Form 8843 is two pages. A student fills in the top, Part I and Part III. Use the 2026 version of the form.
                    </p>

                    <div className="space-y-4 mb-6">
                        {form8843Parts.map((item, i) => (
                            <div key={i} className="border p-4 rounded-xl border-border bg-card shadow-card">
                                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{item.part}</h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400">{item.instructions}</p>
                            </div>
                        ))}
                    </div>

                    <div className="rounded-xl border p-5 mb-6 border-primary-muted bg-primary-soft">
                        <h3 className="font-bold text-blue-900 dark:text-blue-100 mb-2">
                            Where to send Form 8843
                        </h3>
                        <p className="text-blue-800 dark:text-blue-200 text-sm mb-2">
                            If you have no tax return to file, mail Form 8843 <strong>by itself</strong> by June 15, 2027 to:
                        </p>
                        <div className="bg-white dark:bg-zinc-900 rounded-lg p-3 text-sm text-gray-700 dark:text-gray-300 border border-blue-100 dark:border-blue-800">
                            Department of the Treasury<br />
                            Internal Revenue Service Center<br />
                            Austin, TX 73301-0215
                        </div>
                        <p className="text-blue-800 dark:text-blue-200 text-sm mt-3">
                            If you file Form 1040-NR, attach Form 8843 to it. You can then write &quot;Information provided on Form 1040-NR&quot; on line 1a and skip to line 4b.
                        </p>
                    </div>

                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                        Download <a href={irs.f8843} target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 underline">Form 8843 from IRS.gov <ExternalLink className="w-3 h-3 inline" /></a>. The <Link href="/blog/form-8843-f1-students-zero-income" className="text-blue-600 dark:text-blue-400 underline">Form 8843 guide for students with no income</Link> has more detail.
                    </p>
                </section>

                {/* Section 5 */}
                <section id="form-1040nr" className="mb-14">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                        5. Form 1040-NR
                    </h2>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                        Form 1040-NR is the federal income tax return for nonresidents. If you are inside your first 5 calendar years and had U.S. income in 2026, this is your form. It is <strong>not</strong> Form 1040.
                    </p>

                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">What to check on the 2026 form</h3>
                    <ul className="space-y-2 mb-6">
                        {[
                            "Filing status. A nonresident cannot file a joint return or use head of household.",
                            "The new Other Information section on page 1. It has the digital asset question and the work authorization question.",
                            "Schedule OI. Every return includes it. It asks for your visa type, your 2026 entry and exit dates, your days in the United States and any treaty claim.",
                            "Your bank routing and account number, so a refund can be deposited.",
                        ].map((item, i) => (
                            <li key={i} className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
                                <CheckCircle2 className="w-4 h-4 text-teal-500 mt-1 flex-shrink-0" />
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>

                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">How common income is treated</h3>
                    <div className="overflow-x-auto mb-6 surface-card [&>table]:border-hidden [&>table]:my-0">
                        <table className="w-full border-collapse text-sm">
                            <thead>
                                <tr className="bg-surface-strong">
                                    <th className="text-left p-3 font-semibold text-gray-900 dark:text-white border border-border">Income</th>
                                    <th className="text-left p-3 font-semibold text-gray-900 dark:text-white border border-border">Form you receive</th>
                                    <th className="text-left p-3 font-semibold text-gray-900 dark:text-white border border-border">Treatment for a nonresident</th>
                                </tr>
                            </thead>
                            <tbody>
                                {incomeRows.map(([type, doc, line], i) => (
                                    <tr key={i} className={i % 2 === 0 ? "bg-gray-50 dark:bg-zinc-900" : ""}>
                                        <td className="p-3 border border-border font-medium text-gray-900 dark:text-white">{type}</td>
                                        <td className="p-3 border border-border text-gray-700 dark:text-gray-300">{doc}</td>
                                        <td className="p-3 border border-border text-gray-600 dark:text-gray-400">{line}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="p-4 bg-amber-50 dark:bg-amber-950 rounded-xl border border-amber-200 dark:border-amber-800">
                        <p className="text-amber-800 dark:text-amber-200 text-sm">
                            <strong>Deductions:</strong> Nonresidents generally <strong>cannot</strong> take the standard deduction. Students from India who qualify under treaty Article 21(2) can. Other nonresidents may itemize a short list of items, such as state income tax paid and gifts to U.S. charities. If you invest, read the <Link href="/blog/investing-stocks-crypto-401k-opt-tax" className="underline font-medium">guide to investing on OPT</Link> before you file.
                        </p>
                    </div>
                </section>

                {/* Section 6 */}
                <section id="fica-exemption" className="mb-14">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                        6. The FICA Exemption and Refunds
                    </h2>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                        FICA is two taxes: <strong>Social Security (6.2%)</strong> and <strong>Medicare (1.45%)</strong>. Together they take <strong>7.65% of your wages</strong>. The IRS says nonresident students in F-1 status are exempt on wages for work their status allows. The rule is in Internal Revenue Code section 3121(b)(19).
                    </p>

                    <div className="bg-teal-50 dark:bg-teal-950 border-l-4 border-teal-500 p-4 rounded-r-xl my-6">
                        <p className="text-teal-900 dark:text-teal-100 font-semibold text-lg">
                            On $50,000 of wages, the exemption is worth $3,825.
                        </p>
                        <p className="text-teal-700 dark:text-teal-300 text-sm mt-2">
                            Source: <a href={irs.fica} target="_blank" rel="noopener noreferrer" className="underline">IRS, Foreign student liability for Social Security and Medicare taxes</a>
                        </p>
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">How the exemption works</h3>
                    <ul className="space-y-2 mb-6">
                        {ficaRules.map((item, i) => (
                            <li key={i} className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
                                <CheckCircle2 className="w-4 h-4 text-teal-500 mt-1 flex-shrink-0" />
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>

                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">How to get a FICA refund</h3>
                    <div className="space-y-4 mb-6">
                        {ficaSteps.map((item, i) => (
                            <div key={i} className="border p-4 rounded-xl border-border bg-card shadow-card">
                                <h4 className="font-semibold text-gray-900 dark:text-white mb-1">{item.step}</h4>
                                <p className="text-sm text-gray-600 dark:text-gray-400">{item.detail}</p>
                            </div>
                        ))}
                    </div>

                    <div className="rounded-xl border p-5 border-primary-muted bg-primary-soft">
                        <h3 className="font-bold text-blue-900 dark:text-blue-100 mb-2">
                            Sample letter to your employer
                        </h3>
                        <div className="bg-white dark:bg-zinc-900 rounded-lg p-4 text-sm text-gray-700 dark:text-gray-300 border border-blue-100 dark:border-blue-800 whitespace-pre-line leading-relaxed">
{`To: Payroll
Re: Refund of Social Security and Medicare tax, 2026

I am a nonresident alien student in F-1 status. I first
arrived in the United States on [date], and 2026 is within
my first 5 calendar years.

Wages for work my F-1 status allows are exempt from
Social Security and Medicare tax under Internal Revenue
Code section 3121(b)(19).

My 2026 pay shows $[amount] of Social Security tax and
$[amount] of Medicare tax withheld. Please refund
$[total] and issue a corrected Form W-2.

Enclosed: I-20, EAD, I-94 record.`}
                        </div>
                    </div>

                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-6">
                        The <Link href="/blog/fica-tax-refund-f1-opt-forms-843-8316" className="text-blue-600 dark:text-blue-400 underline">FICA refund guide</Link> covers Forms 843 and 8316 in detail.
                    </p>
                </section>

                {/* Section 7 */}
                <section id="tax-treaties" className="mb-14">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                        7. Treaty Amounts by Country
                    </h2>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                        Some tax treaties let students earn a set amount of wages each year free of federal income tax. The benefit is <strong>not automatic</strong>. You claim it on Schedule OI of Form 1040-NR. To stop tax being withheld from your pay, you also give your employer Form 8233.
                    </p>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                        The table shows the wage exemption for students from the IRS treaty table. Each treaty has its own conditions, and you must meet all of them.
                    </p>

                    <div className="overflow-x-auto mb-6 surface-card [&>table]:border-hidden [&>table]:my-0">
                        <table className="w-full border-collapse text-sm">
                            <thead>
                                <tr className="bg-surface-strong">
                                    <th className="text-left p-3 font-semibold text-gray-900 dark:text-white border border-border">Country</th>
                                    <th className="text-left p-3 font-semibold text-gray-900 dark:text-white border border-border">Student wages exempt</th>
                                    <th className="text-left p-3 font-semibold text-gray-900 dark:text-white border border-border">Time limit</th>
                                    <th className="text-left p-3 font-semibold text-gray-900 dark:text-white border border-border">Treaty article</th>
                                </tr>
                            </thead>
                            <tbody>
                                {treatyRows.map(([country, amount, limit, article], i) => (
                                    <tr key={i} className={i % 2 === 0 ? "bg-gray-50 dark:bg-zinc-900" : ""}>
                                        <td className="p-3 border border-border font-medium text-gray-900 dark:text-white">{country}</td>
                                        <td className="p-3 border border-border text-teal-700 dark:text-teal-300 font-medium">{amount}</td>
                                        <td className="p-3 border border-border text-gray-700 dark:text-gray-300">{limit}</td>
                                        <td className="p-3 border border-border text-gray-600 dark:text-gray-400">{article}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="p-4 bg-amber-50 dark:bg-amber-950 rounded-xl border border-amber-200 dark:border-amber-800">
                        <p className="text-amber-800 dark:text-amber-200 text-sm">
                            <strong>Check your own country.</strong> The full list is in <a href={irs.treatyTables} target="_blank" rel="noopener noreferrer" className="underline">IRS Tax Treaty Table 2 <ExternalLink className="w-3 h-3 inline" /></a>. Many countries have no treaty or no student wage benefit. Students from India and China can read the <Link href="/blog/tax-treaty-indian-chinese-f1-students" className="underline font-medium">India and China treaty guide</Link>.
                        </p>
                    </div>
                </section>

                {/* Section 8 */}
                <section id="state-taxes" className="mb-14">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                        8. State Returns
                    </h2>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                        Most states tax wages earned in the state, and you file a separate state return. State residency has its own rules. You can be a nonresident for federal tax and a resident of your state. Check your state tax agency.
                    </p>

                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">States that do not tax wages</h3>
                    <div className="flex flex-wrap gap-2 mb-6">
                        {noWageTaxStates.map((state) => (
                            <span key={state} className="px-3 py-1 bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-300 rounded-md text-sm font-medium">
                                {state}
                            </span>
                        ))}
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Forms in five large states</h3>
                    <div className="space-y-3 mb-6">
                        {stateNotes.map((item, i) => (
                            <div key={i} className="border p-3 rounded-lg border-border bg-card shadow-card">
                                <p className="text-sm text-gray-700 dark:text-gray-300">
                                    <strong className="text-gray-900 dark:text-white">{item.state}:</strong> {item.note}
                                </p>
                            </div>
                        ))}
                    </div>

                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                        Most states use April 15. Virginia returns are due May 1, which is Monday, May 3 in 2027. If you moved during 2026, read the <Link href="/blog/opt-taxes-moving-states-part-year-multistate" className="text-blue-600 dark:text-blue-400 underline">guide to part-year and multistate returns</Link>.
                    </p>
                </section>

                {/* Section 9 */}
                <section id="sprintax-vs-turbotax" className="mb-14">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                        9. Which Software Can File Form 1040-NR?
                    </h2>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                        Most consumer tax software prepares Form 1040 only. A nonresident who uses it files the wrong form. Sprintax and Glacier Tax Prep are built for nonresident returns, and schools often provide one of them.
                    </p>

                    <div className="overflow-x-auto mb-6 surface-card [&>table]:border-hidden [&>table]:my-0">
                        <table className="w-full border-collapse text-sm">
                            <thead>
                                <tr className="bg-surface-strong">
                                    <th className="text-left p-3 font-semibold text-gray-900 dark:text-white border border-border">Feature</th>
                                    <th className="text-left p-3 font-semibold text-gray-900 dark:text-white border border-border">Sprintax</th>
                                    <th className="text-left p-3 font-semibold text-gray-900 dark:text-white border border-border">Glacier Tax Prep</th>
                                    <th className="text-left p-3 font-semibold text-gray-900 dark:text-white border border-border">TurboTax</th>
                                </tr>
                            </thead>
                            <tbody>
                                {softwareRows.map(([feature, sprintax, glacier, turbotax], i) => (
                                    <tr key={i} className={i % 2 === 0 ? "bg-gray-50 dark:bg-zinc-900" : ""}>
                                        <td className="p-3 border border-border font-medium text-gray-900 dark:text-white">{feature}</td>
                                        <td className="p-3 border border-border text-gray-700 dark:text-gray-300">{sprintax}</td>
                                        <td className="p-3 border border-border text-gray-700 dark:text-gray-300">{glacier}</td>
                                        <td className="p-3 border border-border text-gray-700 dark:text-gray-300">{turbotax}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-6">
                        Features are as each company described them on its own site on December 19, 2026. Prices and features change, so check before you pay.
                    </p>

                    <div className="flex items-start gap-3 p-4 bg-red-50 dark:bg-red-950 rounded-xl border border-red-100 dark:border-red-800 mb-6">
                        <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                        <div>
                            <h3 className="font-semibold text-red-900 dark:text-red-100">TurboTax does not prepare Form 1040-NR</h3>
                            <p className="mt-1 text-sm text-red-800 dark:text-red-200">
                                If you are a nonresident and use it, you file Form 1040, which is the <strong>wrong form</strong>. Check that any software or preparer you choose prepares Form 1040-NR before you start.
                            </p>
                        </div>
                    </div>

                    <div className="bg-teal-50 dark:bg-teal-950 rounded-xl border border-teal-200 dark:border-teal-800 p-5">
                        <h3 className="font-bold text-teal-900 dark:text-teal-100 mb-2">Our suggestion</h3>
                        <p className="text-teal-800 dark:text-teal-200 text-sm">
                            Ask your international student office first. Many schools give students a free licence for one of the nonresident products. If your school gives none, compare them yourself. Once you become a resident for tax, ordinary software that prepares Form 1040 is fine.
                        </p>
                    </div>
                </section>

                {/* Section 10 */}
                <section id="common-mistakes" className="mb-14">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                        10. Common Mistakes
                    </h2>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                        Each mistake below lists what can go wrong and how to fix it.
                    </p>

                    <div className="space-y-4">
                        {mistakes.map((item, i) => (
                            <div key={i} className="border p-5 rounded-xl border-border bg-card shadow-card">
                                <div className="flex items-start justify-between gap-4">
                                    <div className="flex items-start gap-3">
                                        <AlertTriangle className={`w-5 h-5 mt-0.5 flex-shrink-0 ${item.impact === "Critical" ? "text-red-600" : item.impact === "High" ? "text-red-500" : item.impact === "Medium" ? "text-amber-500" : "text-gray-400"}`} />
                                        <div>
                                            <h3 className="font-bold text-gray-900 dark:text-white">{i + 1}. {item.mistake}</h3>
                                            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1"><strong>What can go wrong:</strong> {item.consequence}</p>
                                            <p className="text-sm text-teal-700 dark:text-teal-300 mt-2 font-medium">Fix: {item.fix}</p>
                                        </div>
                                    </div>
                                    <span className={`text-xs px-2 py-0.5 rounded-full flex-shrink-0 ${item.impact === "Critical" ? "bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300" : item.impact === "High" ? "bg-red-50 dark:bg-red-950 text-red-600 dark:text-red-400" : item.impact === "Medium" ? "bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300" : "bg-gray-100 dark:bg-zinc-800 text-gray-600 dark:text-gray-400"}`}>
                                        {item.impact}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Section 11 */}
                <section id="timeline" className="mb-14">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                        11. 2027 Timeline and Deadlines
                    </h2>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                        These dates are for tax year 2026, filed in 2027. April 15 and June 15, 2027 are ordinary weekdays, so neither date moves.
                    </p>

                    <div className="space-y-4">
                        {timeline.map((item, i) => (
                            <div key={i} className="border p-5 rounded-xl border-border bg-card shadow-card">
                                <h3 className="font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                                    <div className="w-7 h-7 rounded-full bg-teal-100 dark:bg-teal-950 flex items-center justify-center text-teal-700 dark:text-teal-300 text-xs font-bold">{i + 1}</div>
                                    {item.month}
                                </h3>
                                <ul className="space-y-1 ml-9">
                                    {item.tasks.map((task, j) => (
                                        <li key={j} className="text-sm text-gray-600 dark:text-gray-400 flex items-start gap-2">
                                            <CheckCircle2 className="w-3.5 h-3.5 text-teal-500 mt-0.5 flex-shrink-0" />
                                            {task}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                    <div className="p-4 bg-amber-50 dark:bg-amber-950 rounded-xl border border-amber-200 dark:border-amber-800 mt-6">
                        <p className="text-amber-800 dark:text-amber-200 text-sm">
                            <strong>If you file late:</strong> the penalty is 5% of the unpaid tax for each month, up to 25%. More than 60 days late, the minimum is $535 or the tax due, whichever is less. Interest is 8% a year for January to March 2027, and the IRS resets it each quarter. A nonresident who files more than 16 months late can also lose deductions and credits.
                        </p>
                    </div>
                </section>

                {/* Section 12 */}
                <section id="free-resources" className="mb-14">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                        12. Free Help
                    </h2>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                        You do not have to do this alone. Start with these.
                    </p>

                    <div className="grid sm:grid-cols-2 gap-4 mb-6">
                        {resources.map((item, i) => (
                            <div key={i} className="border p-5 rounded-xl border-border bg-card shadow-card">
                                <h3 className="font-bold text-gray-900 dark:text-white mb-2">{item.title}</h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{item.description}</p>
                                {item.link ? (
                                    <a href={item.link} target="_blank" rel="noopener noreferrer" className="text-sm text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1">
                                        {item.linkText} <ExternalLink className="w-3 h-3" />
                                    </a>
                                ) : item.linkText ? (
                                    <p className="text-sm text-teal-600 dark:text-teal-400 font-medium">{item.linkText}</p>
                                ) : (
                                    <Link href="/features/tax-filing" className="text-sm text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1">
                                        See the tax tools <ArrowRight className="w-3 h-3" />
                                    </Link>
                                )}
                            </div>
                        ))}
                    </div>

                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                        This guide is general information, not tax advice. For your own return, use the IRS instructions or a tax professional who prepares nonresident returns.
                    </p>
                </section>

                {/* FAQ Section */}
                <section id="faq" className="mb-14">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                        Frequently Asked Questions
                    </h2>
                    <div className="space-y-4">
                        {faqs.map((faq, i) => (
                            <div key={i} className="border p-5 rounded-xl border-border bg-card shadow-card">
                                <h3 className="font-bold text-gray-900 dark:text-white mb-2">{faq.q}</h3>
                                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </section>
            </div>

            {/* Related Guides */}
            <div className="border rounded-xl border-border p-6 mt-10 bg-surface">
                <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Related Guides & Resources</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                    <Link href="/blog/f1-student-tax-filing-guide-2026" className="text-blue-600 dark:text-blue-400 hover:underline text-sm">→ F-1 Tax Filing Quick Guide 2027</Link>
                    <Link href="/blog/1040-nr-deadline-2027" className="text-blue-600 dark:text-blue-400 hover:underline text-sm">→ 1040-NR Deadline 2027</Link>
                    <Link href="/blog/form-8843-f1-students-zero-income" className="text-blue-600 dark:text-blue-400 hover:underline text-sm">→ Form 8843 With Zero Income</Link>
                    <Link href="/blog/fica-tax-refund-f1-opt-forms-843-8316" className="text-blue-600 dark:text-blue-400 hover:underline text-sm">→ FICA Refund With Forms 843 and 8316</Link>
                    <Link href="/blog/tax-treaty-indian-chinese-f1-students" className="text-blue-600 dark:text-blue-400 hover:underline text-sm">→ Treaty Benefits for Indian and Chinese Students</Link>
                    <Link href="/blog/opt-tax-calculator-percentage" className="text-blue-600 dark:text-blue-400 hover:underline text-sm">→ OPT Tax Calculator</Link>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-zinc-800 flex flex-wrap gap-4">
                    <Link href="/features/tax-filing" className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Tax Filing Assistant →</Link>
                    <Link href="/features/compliance" className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">OPT Compliance Tracker →</Link>
                    <Link href="/glossary" className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Immigration Glossary →</Link>
                    <Link href="/pricing" className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">View Pricing →</Link>
                </div>
            </div>

            <AuthorBio />

            {/* CTA Box */}
            <div className="not-prose rounded-xl p-8 text-center text-ink-foreground mt-12 bg-ink border border-ink-border shadow-elevated">
                <h2 className="text-2xl font-bold mb-3">Know Which Forms You Need Before You File</h2>
                <p className="text-ink-muted mb-6 max-w-lg mx-auto">
                    TrackMyOPT&apos;s tax tools check your residency for tax, list the forms that apply to you and check your FICA exemption.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Link href="/features/tax-filing" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-colors bg-blue-600 text-white hover:bg-blue-500 shadow-button">
                        See the Tax Tools <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link href="/dashboard/tax-filing" className="inline-flex items-center gap-2 px-6 py-3 border border-ink-border text-ink-foreground rounded-lg font-semibold hover:bg-white hover:text-ink transition-colors">
                        Go to Dashboard <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </div>
        </div>
        </article>
    );
}
