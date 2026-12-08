import type { Metadata } from "next";
import { Inter, Newsreader } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { CommandPalette } from "@/components/site/CommandPalette";
import { profile } from "@/components/portfolioData";
import styles from "@/components/site/site.module.css";

const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
});

const displayFont = Newsreader({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const DESCRIPTION =
  "Backend software engineer studying Systems Design Engineering at Waterloo. Built a live B2B wholesale store, an on-prem CCTV vision system, and LLM agents. Open to co-op roles.";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://hangyeom-website.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Hangyeom Christian Lee — Backend Software Engineer",
    template: "%s — Hangyeom Christian Lee",
  },
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: "Hangyeom Christian Lee",
    locale: "en_CA",
    url: SITE_URL,
    title: "Hangyeom Christian Lee — Backend Software Engineer",
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "Hangyeom Christian Lee — Backend Software Engineer",
    description: DESCRIPTION,
  },
  alternates: { canonical: "/" },
};

const PERSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Hangyeom Christian Lee",
  jobTitle: "Backend Software Engineer",
  url: SITE_URL,
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of Waterloo" },
  sameAs: [profile.github, profile.linkedin],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${bodyFont.variable} ${displayFont.variable}`}>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className={styles.pageBody}>
          {children}
        </main>
        <SiteFooter />
        <CommandPalette />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_LD).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
