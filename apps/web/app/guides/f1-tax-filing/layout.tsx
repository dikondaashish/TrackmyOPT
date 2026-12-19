import { Metadata } from "next";
import { LandingNavbar } from "@/components/landing/LandingNavbar";
import { LandingFooter } from "@/components/landing/LandingFooter";

export const metadata: Metadata = {
    title: "F-1 Student Tax Guide 2027 (Tax Year 2026) | TrackMyOPT",
    description: "How F-1 students file US taxes in 2027 for tax year 2026: Form 8843, Form 1040-NR, FICA refunds, treaty amounts, state returns, software and deadlines.",
    keywords: ["F-1 student taxes", "international student tax filing", "Form 8843 guide", "1040-NR instructions", "FICA exemption F-1", "F-1 tax treaty", "nonresident alien taxes", "Sprintax review", "F-1 state taxes"],
    alternates: {
        canonical: "https://www.trackmyopt.com/guides/f1-tax-filing",
    },
    openGraph: {
        title: "F-1 Student Tax Guide 2027 (Tax Year 2026) | TrackMyOPT",
        description: "What F-1 students need to file US taxes in 2027: forms, deadlines, FICA refunds, treaty amounts and free help.",
        url: "https://www.trackmyopt.com/guides/f1-tax-filing",
        type: "article",
    },
};

export default function TaxGuidePillarLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <LandingNavbar />
            {children}
            <LandingFooter />
        </>
    );
}
