import { Metadata } from "next";
import Link from "next/link";
import { Clock, DollarSign } from "lucide-react";
import { AuthorBio } from "@/components/blog/AuthorBio";
import { BlogPostSchema } from "@/components/blog/BlogPostSchema";
import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import { BlogProductCTA } from "@/components/blog/BlogProductCTA";

export const metadata: Metadata = {
    title: "F-1 Student Tax Filing Guide 2027: Forms, Deadlines & Steps",
    description: "F-1 student tax filing in 2027 for tax year 2026: which forms to file (Form 8843, 1040-NR), the new work authorization question, the FICA exemption, treaty benefits and deadlines.",
    keywords: ["F-1 student tax filing 2027", "international student taxes", "form 8843", "1040-NR", "FICA exemption", "tax treaty benefits", "nonresident alien taxes", "tax year 2026"],
    openGraph: {
        title: "F-1 Student Tax Filing Guide 2027: Forms, Deadlines & Steps | TrackMyOPT",
        description: "F-1 tax filing for tax year 2026: forms, what changed on the 2026 Form 1040-NR, and the 2027 deadlines.",
        url: "https://www.trackmyopt.com/blog/f1-student-tax-filing-guide-2026",
        type: "article",
        images: [
            {
                url: "https://www.trackmyopt.com/og-image.jpg",
                width: 1200,
                height: 630,
                alt: "F-1 Student Tax Filing Guide 2027: Forms, Deadlines & Step-by-Step",
            },
        ],
    },
    alternates: {
        canonical: "https://www.trackmyopt.com/blog/f1-student-tax-filing-guide-2026",
    },
    twitter: {
        card: "summary_large_image",
        title: "F-1 Student Tax Filing Guide 2027: Forms, Deadlines & Steps | TrackMyOPT",
        description: "F-1 tax filing for tax year 2026: forms, what changed on the 2026 Form 1040-NR, and the 2027 deadlines.",
        images: ["https://www.trackmyopt.com/og-image.jpg"],
    },
};

export default function F1TaxFilingArticle() {
    return (
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <BreadcrumbSchema items={[
                { name: "Home", url: "https://www.trackmyopt.com" },
                { name: "Blog", url: "https://www.trackmyopt.com/blog" },
                { name: "F-1 Student Tax Filing Guide 2027", url: "https://www.trackmyopt.com/blog/f1-student-tax-filing-guide-2026" },
            ]} />
            <BlogPostSchema title={metadata.title} description={metadata.description} publishedDate="2026-05-19" modifiedDate="2026-12-19" author="Vinay Kumar" faqItems={[
                { question: "Do F-1 students have to pay taxes?", answer: "Yes. F-1 students pay federal income tax on U.S. wages, and state tax where it applies. While you are a nonresident for tax purposes, usually your first 5 calendar years, wages from authorized work are generally exempt from Social Security and Medicare tax." },
                { question: "What form does an F-1 student file?", answer: "Nonresident F-1 students file Form 1040-NR, not Form 1040, and attach Form 8843. With no U.S. income, you file Form 8843 alone." },
                { question: "What is Form 8843 used for?", answer: "Form 8843 explains why your days in the United States do not count toward the substantial presence test. It is not a tax return. File it even if you had no U.S. income." },
                { question: "Can F-1 students claim FICA exemptions?", answer: "Yes. While you are a nonresident for tax purposes, usually your first 5 calendar years, wages from work your F-1 status allows, such as OPT, are exempt from Social Security and Medicare tax. Tell payroll your status. If the taxes were withheld by mistake, ask your employer for a refund first." },
                { question: "What is the tax deadline for international students?", answer: "For tax year 2026, Form 1040-NR is due April 15, 2027 if you had wages subject to U.S. withholding, and June 15, 2027 if you did not. Form 4868 gives six more months to file. It does not give more time to pay." },
                { question: "Do I need to file if I didn't work?", answer: "With no U.S. income you usually have no tax return to file, but you still file Form 8843. Mail it alone by June 15, 2027." },
                { question: "What changed on the 2026 Form 1040-NR?", answer: "Page 1 has a new Other Information section. It asks whether, at the time you file, you are a U.S. citizen, a U.S. national, or an alien lawfully authorized to work in the United States. The IRS posted the final form on December 1, 2026. The instructions were still a draft on December 19, 2026." },
                { question: "What is the Substantial Presence Test?", answer: "The substantial presence test counts your days in the United States to decide tax residency. F-1 students generally do not count days for their first 5 calendar years, so most remain nonresidents and file Form 1040-NR. Form 8843 documents this." },
                { question: "Should I file a state tax return?", answer: "This depends on your state of residence and income. Generally, if you earned income in a state, you should file that state's tax return even if you're not a US citizen. Rules vary by state, so check your specific state's requirements." },
            ]} />

            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-8">
                <Link href="/" className="hover:text-blue-600">Home</Link>
                <span>/</span>
                <Link href="/blog" className="hover:text-blue-600">Blog</Link>
                <span>/</span>
                <span className="text-gray-900 dark:text-white">F-1 Tax Filing</span>
            </nav>

            {/* Header */}
            <header className="mb-12">
                <div className="flex items-center gap-3 mb-4">
                    <span className="text-sm text-gray-500 dark:text-gray-400">Tax & finance</span>
                    <span className="text-sm text-gray-400 dark:text-gray-500" aria-hidden="true">·</span>
                    <span className="text-sm text-gray-500 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        12 min read
                    </span>
                </div>
                <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
                    F-1 Student Tax Filing Guide 2027: Forms, Deadlines & Step-by-Step
                </h1>
                <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
                    How to file US taxes as an F-1 student in 2027 for tax year 2026: the forms, what changed on the 2026 Form 1040-NR, the FICA exemption, treaty benefits and the deadlines.
                </p>
                <div className="mt-6 flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                    <span>Published: May 18, 2026</span>
                    <span>•</span>
                    <span>Updated by TrackMyOPT Tax Team</span>
                </div>
            </header>

            <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-6">
                <span>Last updated: December 19, 2026</span>
            </div>

            <div className="border rounded-xl p-6 mb-10 border-primary-muted bg-primary-soft">
                <p className="text-sm font-semibold text-blue-600 dark:text-blue-400 mb-2">Quick Answer</p>
                <p className="text-lg text-gray-800 dark:text-gray-200 leading-relaxed font-medium">
                    F-1 students file with the IRS every year, even with no income. At minimum that is Form 8843. Most file as nonresidents on Form 1040-NR and do not owe FICA tax for their first 5 calendar years. For tax year 2026, the return is due April 15, 2027 if you had U.S. wages and June 15, 2027 if you did not.
                </p>
            </div>

            {/* Key Takeaway Box */}
            <div className="border rounded-xl p-6 mb-10 border-primary-muted bg-primary-soft">
                <h2 className="text-lg font-bold text-blue-900 dark:text-blue-100 mb-3">
                    Key Takeaway
                </h2>
                <p className="text-blue-800 dark:text-blue-200 font-medium">
                    F-1 students earning U.S. income file <strong>Form 1040-NR</strong> (not Form 1040) with <strong>Form 8843</strong> attached. It is due April 15, 2027 if you had U.S. wages, and June 15, 2027 if you did not. Nonresident F-1 students are generally exempt from FICA on authorized work. A tax treaty may lower your tax.
                </p>
                <p className="text-blue-700 dark:text-blue-300 text-sm mt-2">
                    Source: <a href="https://www.irs.gov/individuals/international-individuals/nonresident-aliens" target="_blank" rel="noopener noreferrer" className="underline">IRS.gov</a>, Publication 519
                </p>
            </div>

            {/* Table of Contents */}
            <div className="border rounded-xl border-border p-6 mb-10 bg-surface">
                <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">In This Guide</h2>
                <nav className="space-y-2">
                    {[
                        ["#whats-new", "What Is New for the 2027 Filing Season"],
                        ["#do-f1-pay", "Do F-1 Students Pay US Taxes?"],
                        ["#tax-status", "F-1 Resident vs. Nonresident Alien for Tax Purposes"],
                        ["#forms-needed", "What Forms Do F-1s File?"],
                        ["#fica-exemption", "Understanding FICA Exemption for F-1 Students"],
                        ["#tax-treaty", "Tax Treaty Benefits for International Students"],
                        ["#step-by-step", "Step-by-Step Filing Instructions"],
                        ["#deadlines", "Key Tax Deadlines in 2027"],
                        ["#common-mistakes", "Common Tax Filing Mistakes to Avoid"],
                    ].map(([href, text]) => (
                        <a key={href} href={href} className="block text-blue-600 dark:text-blue-400 hover:underline text-sm">
                            → {text}
                        </a>
                    ))}
                </nav>
            </div>

            {/* Content */}
            <div className="prose prose-lg prose-longform dark:prose-invert max-w-none">

                <BlogProductCTA variant="tax" sourcePage="/blog/f1-student-tax-filing-guide-2026" placement="top" />

                <section id="whats-new" className="mb-12">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                        What Is New for the 2027 Filing Season
                    </h2>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                        These points apply to returns for tax year 2026. We checked each one with the IRS on December 19, 2026. The IRS had not yet said when the filing season opens.
                    </p>
                    <div className="space-y-3">
                        {[
                            { title: "The 2026 Form 1040-NR is final", detail: "The IRS posted it on December 1, 2026. The 2026 instructions were still a draft on December 19, 2026." },
                            { title: "There is a new work authorization question", detail: "Page 1 now asks whether, at the time you file, you are a U.S. citizen, a U.S. national, or an alien lawfully authorized to work in the United States. The draft instructions describe the last group as someone who has, or can get, a Social Security number valid for employment. If you file late, answer as of the due date. If your work authorization has ended, read the final instructions or ask a tax professional before you answer." },
                            { title: "The standard deduction is $16,100", detail: "That is the 2026 amount for a single filer. Nonresidents cannot use it, except students from India who qualify under treaty Article 21(2)." },
                            { title: "Refunds go to a bank account", detail: "The Treasury began phasing out paper refund checks on September 30, 2025. Enter a U.S. bank routing and account number on your return." },
                            { title: "Late filing costs a little more", detail: "For returns due in 2027, the minimum penalty when you file more than 60 days late is $535 or the tax due, whichever is less. IRS interest is 8% a year for January to March 2027." },
                        ].map((item, i) => (
                            <div key={i} className="border p-4 rounded-xl border-border bg-card shadow-card">
                                <p className="font-semibold text-gray-900 dark:text-white text-sm">{item.title}</p>
                                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{item.detail}</p>
                            </div>
                        ))}
                    </div>
                    <p className="text-gray-700 dark:text-gray-300 text-sm mt-4">
                        Sources: <a href="https://www.irs.gov/pub/irs-pdf/f1040nr.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 underline">2026 Form 1040-NR</a>, <a href="https://www.irs.gov/pub/irs-dft/i1040gi--dft.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 underline">draft 2026 Form 1040 instructions</a>, <a href="https://www.irs.gov/pub/irs-drop/rp-25-32.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 underline">Revenue Procedure 2025-32</a>, <a href="https://www.irs.gov/payments/quarterly-interest-rates" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 underline">IRS interest rates</a>, <a href="https://www.irs.gov/modernpayments" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 underline">IRS on paper checks</a>. The <Link href="/guides/f1-tax-filing" className="text-blue-600 dark:text-blue-400 underline">full F-1 tax guide</Link> covers each form in detail.
                    </p>
                </section>

                <section id="do-f1-pay" className="mb-12">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                        Do F-1 Students Pay US Taxes?
                    </h2>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                        <strong>Yes, F-1 students on OPT are required to pay federal and state income taxes</strong> on any wages earned in the United States. This applies regardless of whether you're a US citizen or permanent resident.
                    </p>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                        As a nonresident alien for tax purposes (usually your first 5 calendar years in the US), you file a different tax form than US citizens and may qualify for specific exemptions and tax treaty benefits.
                    </p>

                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">What Taxes Must You Pay?</h3>
                    <div className="space-y-4 mb-6">
                        <div className="border flex items-start gap-3 p-4 rounded-xl border-border bg-card shadow-card">
                            <DollarSign className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                            <div>
                                <h3 className="font-semibold text-gray-900 dark:text-white">Federal Income Tax</h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Withheld from your paycheck based on your W-4 form. With wages, file Form 1040-NR by April 15, 2027.</p>
                            </div>
                        </div>

                        <div className="border flex items-start gap-3 p-4 rounded-xl border-border bg-card shadow-card">
                            <DollarSign className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                            <div>
                                <h3 className="font-semibold text-gray-900 dark:text-white">FICA Taxes (Social Security & Medicare)</h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Nonresident F-1 students are generally exempt on work their status allows, such as OPT, usually for their first 5 calendar years. After that, FICA applies.</p>
                            </div>
                        </div>

                        <div className="border flex items-start gap-3 p-4 rounded-xl border-border bg-card shadow-card">
                            <DollarSign className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                            <div>
                                <h3 className="font-semibold text-gray-900 dark:text-white">State Income Tax</h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Varies by state. Most states tax nonresident aliens on income earned within the state. Check your specific state requirements.</p>
                            </div>
                        </div>
                    </div>
                </section>

                <section id="tax-status" className="mb-12">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                        F-1 Resident vs. Nonresident Alien for Tax Purposes
                    </h2>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                        For tax purposes, your status is NOT based on your visa or immigration status. The IRS uses the <strong>Substantial Presence Test</strong> to determine if you're a resident or nonresident alien.
                    </p>

                    <div className="overflow-x-auto my-6 surface-card [&>table]:border-hidden [&>table]:my-0">
                        <table className="w-full border-collapse text-sm mt-4">
                            <thead>
                                <tr className="bg-surface-strong">
                                    <th className="text-left p-3 font-semibold text-gray-900 dark:text-white border border-border">Criteria</th>
                                    <th className="text-left p-3 font-semibold text-gray-900 dark:text-white border border-border">Resident Alien</th>
                                    <th className="text-left p-3 font-semibold text-gray-900 dark:text-white border border-border">Nonresident Alien</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td className="p-3 border border-border text-gray-700 dark:text-gray-300 font-medium">Tax Form</td>
                                    <td className="p-3 border border-border text-gray-700 dark:text-gray-300">Form 1040</td>
                                    <td className="p-3 border border-border text-gray-700 dark:text-gray-300">Form 1040-NR</td>
                                </tr>
                                <tr className="bg-surface">
                                    <td className="p-3 border border-border text-gray-700 dark:text-gray-300 font-medium">SPT Exemption</td>
                                    <td className="p-3 border border-border text-gray-700 dark:text-gray-300">Not available</td>
                                    <td className="p-3 border border-border text-gray-700 dark:text-gray-300">F-1 exempt for first 5 years</td>
                                </tr>
                                <tr>
                                    <td className="p-3 border border-border text-gray-700 dark:text-gray-300 font-medium">Deductions</td>
                                    <td className="p-3 border border-border text-gray-700 dark:text-gray-300">All allowed deductions</td>
                                    <td className="p-3 border border-border text-gray-700 dark:text-gray-300">Only US-source income deductions</td>
                                </tr>
                                <tr className="bg-surface">
                                    <td className="p-3 border border-border text-gray-700 dark:text-gray-300 font-medium">State Filing</td>
                                    <td className="p-3 border border-border text-gray-700 dark:text-gray-300">Generally required</td>
                                    <td className="p-3 border border-border text-gray-700 dark:text-gray-300">Only if earned income in state</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-6">
                        Most F-1 students are <strong>nonresidents for tax</strong> and file Form 1040-NR. They do not count days toward the Substantial Presence Test for their first 5 calendar years. From the sixth calendar year, you count your days.
                    </p>
                </section>

                <section id="forms-needed" className="mb-12">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                        What Forms Do F-1s File?
                    </h2>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                        F-1 students file several forms to properly report income and claim exemptions. Here's what you need:
                    </p>

                    <div className="space-y-4">
                        <div className="p-5 rounded-xl border border-primary-muted bg-primary-soft">
                            <h3 className="font-bold text-blue-900 dark:text-blue-100 mb-2">Form 1040-NR (Nonresident Alien Income Tax Return)</h3>
                            <p className="text-blue-800 dark:text-blue-200 text-sm mb-3">
                                This is the main tax return for nonresident aliens. You report all US-source income (wages, interest, dividends) and claim any applicable deductions or exemptions.
                            </p>
                            <p className="text-blue-700 dark:text-blue-300 text-sm"><strong>Due:</strong> April 15, 2027 with U.S. wages, June 15, 2027 without | <strong>Extension:</strong> Form 4868</p>
                        </div>

                        <div className="p-5 bg-emerald-50 dark:bg-emerald-950 rounded-xl border border-emerald-100 dark:border-emerald-800">
                            <h3 className="font-bold text-emerald-900 dark:text-emerald-100 mb-2">Form 8843 (Statement for Exempt Individuals)</h3>
                            <p className="text-emerald-800 dark:text-emerald-200 text-sm mb-3">
                                Explains why your days in the U.S. do not count toward the Substantial Presence Test. It is not a tax return. F-1 students file it even with no income.
                            </p>
                            <p className="text-emerald-700 dark:text-emerald-300 text-sm"><strong>Due:</strong> with your 1040-NR. With no return to file, mail it alone by June 15, 2027.</p>
                        </div>

                        <div className="p-5 bg-purple-50 dark:bg-purple-950 rounded-xl border border-purple-100 dark:border-purple-800">
                            <h3 className="font-bold text-purple-900 dark:text-purple-100 mb-2">W-2 or 1099 Forms (From Your Employer)</h3>
                            <p className="text-purple-800 dark:text-purple-200 text-sm mb-3">
                                Your employer sends a W-2 (if you're an employee) or a 1099 (if contract/self-employed) by February 1, 2027. January 31 is a Sunday, so the date moves to Monday. Use it to complete your 1040-NR.
                            </p>
                            <p className="text-purple-700 dark:text-purple-300 text-sm"><strong>Sent by:</strong> February 1, 2027</p>
                        </div>

                        <div className="p-5 bg-orange-50 dark:bg-orange-950 rounded-xl border border-orange-100 dark:border-orange-800">
                            <h3 className="font-bold text-orange-900 dark:text-orange-100 mb-2">State Tax Return (if applicable)</h3>
                            <p className="text-orange-800 dark:text-orange-200 text-sm mb-3">
                                If you earned income in a state, file that state's nonresident income tax return. Deadlines typically match federal (April 15) but verify with your state.
                            </p>
                            <p className="text-orange-700 dark:text-orange-300 text-sm"><strong>Due:</strong> Varies by state (usually April 15, 2027)</p>
                        </div>
                    </div>
                </section>

                <section id="fica-exemption" className="mb-12">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                        Understanding FICA Exemption for F-1 Students
                    </h2>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                        The IRS exempts nonresident F-1 students from FICA taxes (Social Security and Medicare) on wages for work their status allows, such as on-campus jobs, CPT and OPT. This usually covers your first 5 calendar years. Once you become a resident for tax purposes, FICA applies.
                    </p>

                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mt-6 mb-4">How to Make Sure FICA Is Not Withheld</h3>
                    <div className="space-y-3">
                        {[
                            { step: "Tell payroll you are a nonresident F-1 student when you are hired.", detail: "Employers usually confirm your status from your I-20, EAD and I-94." },
                            { step: "Check your first pay stub.", detail: "It should show federal income tax, and no Social Security (6.2%) or Medicare (1.45%)." },
                            { step: "If FICA was withheld, ask your employer for a refund first.", detail: "If the employer will not refund it, you can claim it from the IRS with Form 843 and Form 8316." },
                            { step: "Know when the exemption ends.", detail: "It ends when you become a resident for tax purposes, usually in your sixth calendar year." },
                        ].map((item, i) => (
                            <div key={i} className="border flex gap-3 p-4 rounded-xl border-border bg-card shadow-card">
                                <div className="flex-shrink-0 w-8 h-8 bg-blue-100 dark:bg-blue-950 rounded-full flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold text-sm">
                                    {i + 1}
                                </div>
                                <div>
                                    <p className="font-semibold text-gray-900 dark:text-white text-sm">{item.step}</p>
                                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{item.detail}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-6 p-4 bg-red-50 dark:bg-red-950 rounded-xl border border-red-200 dark:border-red-800">
                        <p className="text-red-800 dark:text-red-200 text-sm">
                            <strong>⚠️ Important:</strong> Self-employment tax is a separate rule. A nonresident owes it only if a social security agreement between their country and the United States covers them under the U.S. system. Check that your F-1 status allows any self-employed work before you take it.
                        </p>
                    </div>
                </section>

                <section id="tax-treaty" className="mb-12">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                        Tax Treaty Benefits for International Students
                    </h2>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                        Many countries have tax treaties with the United States that provide special benefits to students. If your country has a treaty with the US, you may be able to reduce your tax liability.
                    </p>

                    <div className="border rounded-xl p-5 mb-6 border-primary-muted bg-primary-soft">
                        <h3 className="font-bold text-blue-900 dark:text-blue-100 mb-2">Common Tax Treaty Benefits</h3>
                        <ul className="space-y-2 text-sm text-blue-800 dark:text-blue-200">
                            <li className="flex gap-2"><span>✓</span> <span>Exemption from income tax on scholarships and stipends</span></li>
                            <li className="flex gap-2"><span>✓</span> <span>Exemption for a set amount of student wages</span></li>
                            <li className="flex gap-2"><span>✓</span> <span>The standard deduction for students from India (treaty Article 21(2))</span></li>
                        </ul>
                    </div>

                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                        To claim a treaty exemption on wages, give your employer <strong>Form 8233</strong>. For scholarship or fellowship income, the form is usually <strong>W-8BEN</strong>. You also report the treaty claim on your 1040-NR. Check the <a href="https://www.irs.gov/individuals/international-individuals/tax-treaties" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 underline">IRS Treaty section</a> to see if your country has a treaty with the US.
                    </p>

                    <div className="p-4 bg-amber-50 dark:bg-amber-950 rounded-xl border border-amber-200 dark:border-amber-800">
                        <p className="text-amber-900 dark:text-amber-100 font-medium text-sm">
                            Not all countries have treaties, and the article numbers and amounts differ by treaty. Read your own treaty or ask a tax professional who knows it.
                        </p>
                    </div>
                </section>

                <section id="step-by-step" className="mb-12">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                        Step-by-Step Filing Instructions
                    </h2>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                        Here's how to file your taxes as an F-1 student on OPT:
                    </p>

                    <div className="space-y-4">
                        {[
                            { title: "Step 1: Gather Your Documents", items: ["W-2 from employer(s) (sent by February 1, 2027)", "Any 1099 forms if self-employed or contracted", "Form 1042-S if you had scholarship or treaty-exempt income (sent by March 15, 2027)", "Social Security Number or ITIN", "Your U.S. entry and exit dates"] },
                            { title: "Step 2: Determine Your Filing Status", items: ["Confirm you are still a nonresident for 2026", "Most F-1 students file as 'Single'", "Every F-1 student also files Form 8843"] },
                            { title: "Step 3: Complete Form 1040-NR", items: ["Report all W-2, 1042-S and 1099 income", "Nonresidents cannot take the standard deduction. Students from India are the exception, under treaty Article 21(2). The 2026 amount is $16,100 for a single filer", "Answer the new work authorization question on page 1 as of the day you file", "Answer every question on Schedule OI", "Add Schedule NEC or Schedule A only if they apply to you"] },
                            { title: "Step 4: Complete Form 8843", items: ["Complete Part I and Part III (students)", "Enter your days in the US for 2026, 2025 and 2024", "Enter your visa type, school and program director"] },
                            { title: "Step 5: Calculate State Taxes (if applicable)", items: ["Check if your state requires nonresident filing", "Calculate income tax based on state's nonresident rules", "File by your state's deadline (April 15, 2027 in most states)"] },
                            { title: "Step 6: File Your Return", items: ["E-file or mail the return. E-filing is optional", "Use software built for nonresident returns, or a tax professional. TurboTax does not support Form 1040-NR", "Enter your bank routing and account number so a refund can be deposited", "Keep copies of everything for 3 years", "File by your deadline: April 15 or June 15, 2027"] },
                        ].map((section, i) => (
                            <div key={i} className="border p-5 rounded-xl border-border bg-card shadow-card">
                                <h3 className="font-bold text-gray-900 dark:text-white mb-3">{section.title}</h3>
                                <ul className="space-y-2">
                                    {section.items.map((item, j) => (
                                        <li key={j} className="text-sm text-gray-600 dark:text-gray-400 flex gap-2">
                                            <span className="text-blue-600 dark:text-blue-400">•</span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </section>

                <section id="deadlines" className="mb-12">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                        Key Tax Deadlines in 2027
                    </h2>

                    <div className="space-y-3">
                        <div className="border p-4 rounded-xl border-border bg-card shadow-card">
                            <p className="font-bold text-gray-900 dark:text-white text-sm">February 1, 2027 — W-2 and 1099 forms</p>
                            <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Employers must send them by this date. January 31, 2027 is a Sunday.</p>
                        </div>

                        <div className="border p-4 rounded-xl border-border bg-card shadow-card">
                            <p className="font-bold text-gray-900 dark:text-white text-sm">March 15, 2027 — Form 1042-S</p>
                            <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Reports scholarships and treaty-exempt income.</p>
                        </div>

                        <div className="border p-4 rounded-xl border-border bg-card shadow-card">
                            <p className="font-bold text-gray-900 dark:text-white text-sm">April 15, 2027 — Federal deadline with U.S. wages</p>
                            <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">File Form 1040-NR with Form 8843 attached.</p>
                        </div>

                        <div className="border p-4 rounded-xl border-border bg-card shadow-card">
                            <p className="font-bold text-gray-900 dark:text-white text-sm">April 15, 2027 — State deadline in most states</p>
                            <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">A few states use another date. Check your state tax agency.</p>
                        </div>

                        <div className="border p-4 rounded-xl border-border bg-card shadow-card">
                            <p className="font-bold text-gray-900 dark:text-white text-sm">June 15, 2027 — Federal deadline without U.S. wages</p>
                            <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">File Form 1040-NR if you had other U.S. income. With no income, mail Form 8843 alone.</p>
                        </div>

                        <div className="border p-4 rounded-xl border-border bg-card shadow-card">
                            <p className="font-bold text-gray-900 dark:text-white text-sm">Your original due date — Form 4868</p>
                            <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Gives six more months to file. It does not give more time to pay.</p>
                        </div>

                        <div className="border p-4 rounded-xl border-border bg-card shadow-card">
                            <p className="font-bold text-gray-900 dark:text-white text-sm">October 15, 2027 — Extended deadline for April filers</p>
                            <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">December 15, 2027 for June filers.</p>
                        </div>
                    </div>
                </section>

                <section id="common-mistakes" className="mb-12">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                        Common Tax Filing Mistakes to Avoid
                    </h2>
                    <div className="space-y-4">
                        {[
                            { mistake: "Filing Form 1040 instead of 1040-NR", solution: "Nonresident aliens must file 1040-NR. Form 1040 is for US citizens and residents only. TurboTax does not support Form 1040-NR." },
                            { mistake: "Not filing Form 8843", solution: "Every F-1 student files Form 8843, even with no income." },
                            { mistake: "Not checking your pay stub for FICA", solution: "If Social Security and Medicare are withheld while you are a nonresident, ask payroll to stop and refund it." },
                            { mistake: "Claiming unrelated deductions", solution: "Nonresidents cannot take the standard deduction, except students from India under the treaty. Itemized deductions are limited." },
                            { mistake: "Missing state tax filing", solution: "If you earned income in a state, file that state's nonresident return even if federal liability is zero." },
                            { mistake: "Guessing your days in the US", solution: "Form 8843 asks for your days in the US for the last three years. Keep your travel records." },
                        ].map((item, i) => (
                            <div key={i} className="p-4 bg-red-50 dark:bg-red-950 rounded-xl border border-red-100 dark:border-red-800">
                                <h3 className="font-semibold text-red-900 dark:text-red-100">{item.mistake}</h3>
                                <p className="text-sm text-red-800 dark:text-red-200 mt-2">💡 {item.solution}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* FAQ Schema Section */}
                <section className="mb-12">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                        Frequently Asked Questions
                    </h2>
                    <div className="space-y-4">
                        {[
                            { question: "Do F-1 students have to pay taxes?", answer: "Yes. F-1 students pay federal income tax on U.S. wages, and state tax where it applies. While you are a nonresident for tax purposes, usually your first 5 calendar years, wages from authorized work are generally exempt from Social Security and Medicare tax." },
                            { question: "What form does an F-1 student file?", answer: "Nonresident F-1 students file Form 1040-NR, not Form 1040, and attach Form 8843. With no U.S. income, you file Form 8843 alone." },
                            { question: "What is Form 8843 used for?", answer: "Form 8843 explains why your days in the United States do not count toward the substantial presence test. It is not a tax return. File it even if you had no U.S. income." },
                            { question: "Can F-1 students claim FICA exemptions?", answer: "Yes. While you are a nonresident for tax purposes, usually your first 5 calendar years, wages from work your F-1 status allows, such as OPT, are exempt from Social Security and Medicare tax. Tell payroll your status. If the taxes were withheld by mistake, ask your employer for a refund first." },
                            { question: "What is the tax deadline for international students?", answer: "For tax year 2026, Form 1040-NR is due April 15, 2027 if you had wages subject to U.S. withholding, and June 15, 2027 if you did not. Form 4868 gives six more months to file. It does not give more time to pay." },
                            { question: "Do I need to file if I didn't work?", answer: "With no U.S. income you usually have no tax return to file, but you still file Form 8843. Mail it alone by June 15, 2027." },
                            { question: "What changed on the 2026 Form 1040-NR?", answer: "Page 1 has a new Other Information section. It asks whether, at the time you file, you are a U.S. citizen, a U.S. national, or an alien lawfully authorized to work in the United States. The IRS posted the final form on December 1, 2026. The instructions were still a draft on December 19, 2026." },
                        ].map((faq, i) => (
                            <div key={i} className="border p-5 rounded-xl border-border bg-card shadow-card" itemScope itemType="https://schema.org/Question">
                                <h3 className="font-bold text-gray-900 dark:text-white mb-2" itemProp="name">{faq.question}</h3>
                                <div itemScope itemType="https://schema.org/Answer" itemProp="acceptedAnswer">
                                    <p className="text-gray-600 dark:text-gray-400 text-sm" itemProp="text">{faq.answer}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </div>

            {/* Related Guides */}
            <div className="border rounded-xl border-border p-6 mt-10 bg-surface">
                <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Related Guides</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                    <Link href="/guides/f1-tax-filing" className="text-blue-600 dark:text-blue-400 hover:underline text-sm">→ Full F-1 Tax Guide for 2027</Link>
                    <Link href="/blog/1040-nr-deadline-2027" className="text-blue-600 dark:text-blue-400 hover:underline text-sm">→ 1040-NR Deadline 2027</Link>
                    <Link href="/blog/fica-tax-refund-f1-opt-forms-843-8316" className="text-blue-600 dark:text-blue-400 hover:underline text-sm">→ FICA Refund With Forms 843 and 8316</Link>
                    <Link href="/blog/opt-application-checklist-2026" className="text-blue-600 dark:text-blue-400 hover:underline text-sm">→ OPT Application Checklist 2026</Link>
                    <Link href="/blog/opt-ead-card-guide" className="text-blue-600 dark:text-blue-400 hover:underline text-sm">→ OPT EAD Card Guide 2026</Link>
                    <Link href="/blog/opt-to-h1b-transition" className="text-blue-600 dark:text-blue-400 hover:underline text-sm">→ OPT to H-1B Transition Guide</Link>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-zinc-800 flex flex-wrap gap-4">
                    <Link href="/guides/f1-tax-filing" className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">F-1 Tax Resources →</Link>
                    <Link href="/features/case-status" className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">USCIS Case Tracker →</Link>
                    <Link href="/glossary" className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Immigration Glossary →</Link>
                </div>
            </div>

            <AuthorBio />

            {/* CTA Box */}
            <BlogProductCTA variant="tax" sourcePage="/blog/f1-student-tax-filing-guide-2026" placement="bottom" />


        </article>
    );
}
