import { Metadata } from "next";
import { BlogPostImage } from "@/components/blog/BlogPostImage";
import Link from "next/link";
import { Clock, AlertTriangle } from "lucide-react";
import { RelatedPosts } from "@/components/blog/RelatedPosts";
import { getRelatedPostsForSlug } from "@/lib/blog/related-posts";
import { BlogPostSchema } from "@/components/blog/BlogPostSchema";
import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import { AuthorBio } from "@/components/blog/AuthorBio";
import { BlogProductCTA } from "@/components/blog/BlogProductCTA";

export const metadata: Metadata = {
    title: "DOL Final Rule Raises H-1B and PERM Prevailing Wages From February 9, 2027",
    description: "The Labor Department finalized higher prevailing wage levels for H-1B, E-3 and PERM on December 11, 2026. See the new percentiles, who is affected and what OPT graduates should do.",
    keywords: ["H1B prevailing wage 2027", "prevailing wage final rule", "H1B prevailing wage 2026", "DOL wage hike H1B", "H1B salary requirements", "Level 1 wage H1B", "PERM wage increase", "OPT to H1B salary"],
    openGraph: {
        title: "DOL Final Rule Raises H-1B and PERM Prevailing Wages | TrackMyOPT",
        description: "The final DOL wage rule takes effect February 9, 2027. What the higher levels mean for recent international graduates.",
        url: "https://www.trackmyopt.com/blog/dol-prevailing-wage-hikes-h1b-impact-2026",
        type: "article",
        images: [{ url: "https://www.trackmyopt.com/og-image.jpg", width: 1200, height: 630, alt: "DOL final rule raises H-1B and PERM prevailing wages" }],
    },
    alternates: { canonical: "https://www.trackmyopt.com/blog/dol-prevailing-wage-hikes-h1b-impact-2026" },
    twitter: {
        card: "summary_large_image",
        title: "DOL Final Rule Raises H-1B and PERM Prevailing Wages | TrackMyOPT",
        description: "The final DOL wage rule takes effect February 9, 2027. What the higher levels mean for recent international graduates.",
        images: ["https://www.trackmyopt.com/og-image.jpg"],
    },
};

export default function PrevailingWageArticle() {
    return (
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <BreadcrumbSchema items={[
                { name: "Home", url: "https://www.trackmyopt.com" },
                { name: "Blog", url: "https://www.trackmyopt.com/blog" },
                { name: "DOL Prevailing Wage Hikes", url: "https://www.trackmyopt.com/blog/dol-prevailing-wage-hikes-h1b-impact-2026" },
            ]} />
            <BlogPostSchema 
                title={metadata.title as string} 
                description={metadata.description as string} 
                publishedDate="2026-05-14" 
                modifiedDate="2026-12-18" 
                author="Vinay Kumar" 
                faqItems={[
                    {question: "What is the new DOL prevailing wage rule for H-1B?", answer: "A final rule published on December 11, 2026 raises the prevailing wage that employers must pay to sponsor H-1B, H-1B1, E-3 and PERM green card workers. It takes effect on February 9, 2027."}, 
                    {question: "How much will H-1B minimum salaries increase?", answer: "Level I moves from about the 17th percentile of wages to the 34th, level II from the 34th to the 52nd, level III from the 50th to the 70th and level IV from the 67th to the 88th. In high-wage areas that is tens of thousands of dollars."} 
                ]} 
            />
            
            <nav className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-8">
                <Link href="/" className="hover:text-blue-600">Home</Link><span>/</span>
                <Link href="/blog" className="hover:text-blue-600">Blog</Link><span>/</span>
                <span className="text-gray-900 dark:text-white truncate">DOL Prevailing Wage Hikes</span>
            </nav>

            <header className="mb-12">
                <div className="flex items-center gap-3 mb-4">
                    <span className="text-sm text-gray-500 dark:text-gray-400">Economic Update</span>
                    <span className="text-sm text-gray-400 dark:text-gray-500" aria-hidden="true">·</span>
                    <span className="text-sm text-gray-500 flex items-center gap-1"><Clock className="w-3.5 h-3.5" />7 min read</span>
                </div>
                <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
                    DOL Final Rule Raises H-1B and PERM Prevailing Wages From February 9, 2027
                </h1>
                <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
                    The Department of Labor has finalized a higher minimum salary for H-1B and PERM sponsorship. This article is for international graduates on OPT and for employers who sponsor them.
                </p>
                <div className="mt-6 text-sm text-gray-500">Published: May 13, 2026 • Updated: December 18, 2026 • Written by Vinay Kumar</div>
            </header>

            <div className="relative w-full h-[400px] rounded-xl overflow-hidden mb-12 border border-border shadow-card">
                <BlogPostImage src="/blog/prevailing-wage-hikes.png" alt="Financial chart showing wage increases on a corporate desk" className="object-cover" sizes="(max-width: 768px) 100vw, 768px" priority />
            </div>

            <div className="border rounded-xl p-6 mb-10 border-primary-muted bg-primary-soft">
                <p className="text-sm font-semibold text-blue-600 dark:text-blue-400 mb-2">TL;DR / The Bottom Line</p>
                <p className="text-lg text-gray-800 dark:text-gray-200 leading-relaxed font-medium">
                    On December 11, 2026, the Labor Department published a final rule that raises the percentiles used to set prevailing wages for H-1B, H-1B1, E-3 and PERM workers. Level I moves from about the 17th percentile to the 34th, which is about where level II sits today. The rule takes effect on February 9, 2027 and applies to new filings from that date.
                </p>
            </div>

            <div className="border border-border rounded-xl p-6 mb-12 bg-surface">
                <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                    Table of Contents
                </h2>
                <ul className="space-y-2 text-blue-600 dark:text-blue-400 text-sm">
                    <li><a href="#the-proposal" className="hover:underline">1. The Final Rule and Its Start Date</a></li>
                    <li><a href="#the-numbers" className="hover:underline">2. The Numbers: How Much Will Salaries Jump?</a></li>
                    <li><a href="#impact-on-graduates" className="hover:underline">3. Impact on Recent Graduates (Level 1 Wages)</a></li>
                    <li><a href="#faq" className="hover:underline">4. Frequently Asked Questions</a></li>
                    <li><a href="#conclusion" className="hover:underline">5. Conclusion & Preparation Strategies</a></li>
                </ul>
            </div>

            <div className="prose prose-lg prose-longform dark:prose-invert max-w-none">
                <BlogProductCTA variant="sponsors" sourcePage="/blog/dol-prevailing-wage-hikes-h1b-impact-2026" placement="top" />

                <section id="the-proposal" className="mb-12">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                        The Final Rule and Its Start Date
                    </h2>
                    <p>
                        On March 27, 2026, the <a href="https://www.dol.gov/" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline">Department of Labor (DOL)</a> published a <a href="https://www.govinfo.gov/content/pkg/FR-2026-03-27/html/2026-06017.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline">proposed rule</a> to change how prevailing wage levels are set. On December 11, 2026, it published the <a href="https://www.federalregister.gov/documents/2026/12/11/2026-25225/improving-wage-protections-for-the-temporary-and-permanent-employment-of-certain-foreign-nationals" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline">final rule</a> (91 FR 82032). The Department says it adopted the rule as proposed, with no changes to the regulatory text.
                    </p>
                    <p>
                        <strong>Status on December 18, 2026:</strong> final, and effective February 9, 2027. The rule applies going forward. Prevailing wage requests and labor condition applications filed on or after February 9, 2027 use the new levels. The Department says it will not apply the rule to prevailing wage determinations, PERM applications or LCAs that were already approved.
                    </p>
                    <p>
                        By law, employers must pay H-1B workers the "prevailing wage" for their specific occupation and geographic location to ensure they are not undercutting U.S. workers. The Department says the old percentiles were too low and raises all four OEWS wage levels.
                    </p>
                </section>

                <section id="the-numbers" className="mb-12">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                        The Numbers: How Much Will Salaries Jump?
                    </h2>
                    <p>
                        Until February 9, 2027, the four wage levels sit at about the 17th, 34th, 50th and 67th percentile of wages for the occupation and area. The final rule moves each one up:
                    </p>
                    <ul>
                        <li><strong>Level 1 (Entry-Level):</strong> From the 17th percentile to the <strong>34th percentile</strong>.</li>
                        <li><strong>Level 2 (Qualified):</strong> From the 34th percentile to the <strong>52nd percentile</strong>.</li>
                        <li><strong>Level 3 (Experienced):</strong> From the 50th percentile to the <strong>70th percentile</strong>.</li>
                        <li><strong>Level 4 (Fully Competent):</strong> From the 67th percentile to the <strong>88th percentile</strong>.</li>
                    </ul>
                    <p>
                        In practical terms: for Software Developers in the San Jose, CA area, the level I wage for July 2026 to June 2027 is <strong>$152,797</strong> and level II is <strong>$187,075</strong>. The new level I sits at about the same percentile as today's level II, so the entry-level floor there moves toward the higher figure. Check the Labor Department's wage data from February 9, 2027 for the exact new amounts.
                    </p>
                </section>

                <section id="impact-on-graduates" className="mb-12">
                    <div className="border-l-4 border-l-amber-500 bg-amber-50 dark:bg-amber-950 rounded-r-xl p-6">
                        <h2 className="text-lg font-bold text-amber-900 dark:text-amber-100 mb-3 flex items-center gap-2">
                            <AlertTriangle className="w-5 h-5" />
                            Impact on Recent Graduates
                        </h2>
                        <p className="text-amber-800 dark:text-amber-200 font-medium text-sm mb-3">
                            This matters most to recent graduates moving from OPT to H-1B. Most new graduates are hired into level I or level II roles.
                        </p>
                        <p className="text-amber-800 dark:text-amber-200 text-sm mb-3">
                            If the minimum salary for an entry-level role rises by tens of thousands of dollars, some employers, especially startups and mid-sized companies, may stop sponsoring junior roles. The weighted H-1B lottery also gives more entries to higher wage levels, so the same salary can mean fewer entries.
                        </p>
                        <p className="text-amber-800 dark:text-amber-200 text-sm font-bold">
                            Action item: ask about other wage sources. For an H-1B labor condition application, an employer may use an independent wage survey in place of the DOL's OEWS data, if the survey meets DOL criteria.
                        </p>
                    </div>

                    <div className="mt-8 p-6 border rounded-xl flex flex-wrap items-center justify-between gap-4 border-primary-muted bg-primary-soft">
                        <div>
                            <h3 className="text-lg font-bold text-blue-900 dark:text-blue-100 mb-1">
                                Look up today's wage levels
                            </h3>
                            <p className="text-sm text-blue-800 dark:text-blue-200 mb-0">
                                See the level I to IV wages for your occupation and work area, with 2026-27 examples under the levels in force until February 9, 2027.
                            </p>
                        </div>
                        <Link href="/blog/h1b-wage-level-by-zip-code-salary" className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors whitespace-nowrap shadow-button no-underline">
                            Find your wage level
                        </Link>
                    </div>
                </section>

                <section id="faq" className="mb-12">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Frequently Asked Questions</h2>
                    <div className="space-y-4">
                        {[
                            { question: "Is the DOL prevailing wage hike currently in effect?", answer: "Not yet. The final rule was published on December 11, 2026 and takes effect on February 9, 2027. Filings before that date use the current levels." },
                            { question: "Does this wage hike apply to STEM OPT?", answer: "No. STEM OPT workers must be paid wages commensurate with U.S. workers in similar roles, but they are not strictly bound by the formal LCA/Prevailing Wage system used for H-1B and PERM." },
                            { question: "Will this affect my pending PERM application?", answer: "The Labor Department says it will not apply the rule to prevailing wage determinations, PERM applications or LCAs that were already approved. A prevailing wage request submitted on or after February 9, 2027 uses the new levels. Ask your employer's attorney which date applies to your case." },
                        ].map((faq, i) => (
                            <div key={i} className="border p-5 rounded-xl border-border bg-card shadow-card">
                                <h3 className="font-bold text-gray-900 dark:text-white mb-2">{faq.question}</h3>
                                <p className="text-gray-600 dark:text-gray-400 text-sm">{faq.answer}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section id="conclusion" className="mb-12">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Conclusion & Preparation Strategies</h2>
                    <p>
                        The final DOL wage increases raise the bar for early-career international hires from February 9, 2027. Together with the weighted H-1B selection, current policy favors higher-paid, more senior workers.
                    </p>
                    <p>
                        <strong>Next Step:</strong> Talk to your HR department now. Ask whether the company plans to file your LCA or prevailing wage request before February 9, 2027, and whether it has a policy on using private wage surveys (like Radford or Willis Towers Watson) for H-1B LCAs.
                    </p>
                </section>

                
            <RelatedPosts posts={getRelatedPostsForSlug("dol-prevailing-wage-hikes-h1b-impact-2026")} />
            <AuthorBio />
            </div>

            <BlogProductCTA variant="sponsors" sourcePage="/blog/dol-prevailing-wage-hikes-h1b-impact-2026" placement="bottom" />
        </article>
    );
}
