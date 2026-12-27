import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter, Inter_Tight, Noto_Sans_KR } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import { Header, Footer } from "@/components/Header";
import { PageViewTracker } from "@/components/PageViewTracker";
import { site, siteUrl } from "@/lib/content";
import { siteKo } from "@/lib/content.ko";
import { getLang, t } from "@/lib/i18n";

// 글꼴은 빌드할 때 받아 우리 서버에서 보내요 (CSP가 외부 글꼴을 막아요).
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", weight: ["400", "500", "600"] });
const interTight = Inter_Tight({ subsets: ["latin"], variable: "--font-inter-tight", weight: ["500", "600", "700"] });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], variable: "--font-plex-mono", weight: ["400", "500"] });
const notoKr = Noto_Sans_KR({ variable: "--font-noto-kr", weight: ["400", "500", "600", "700"], preload: false });
const fonts = [inter, interTight, plexMono, notoKr].map((f) => f.variable).join(" ");

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  const ui = t(lang);
  const tagline = lang === "ko" ? siteKo.tagline : site.tagline;
  return {
    metadataBase: new URL(siteUrl),
    title: { default: `${site.name} · ${ui.role}`, template: `%s · ${site.name}` },
    description: tagline,
    openGraph: { title: site.name, siteName: site.name, description: tagline, type: "website", locale: lang === "ko" ? "ko_KR" : "en_CA" },
    twitter: { card: "summary_large_image" },
    alternates: { types: { "application/rss+xml": "/rss.xml" } },
  };
}

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: siteUrl,
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of Waterloo" },
  sameAs: [site.github, site.linkedin],
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const lang = await getLang();
  const ui = t(lang);
  return (
    <html lang={lang} className={fonts}>
      <body>
        <Header lang={lang} ui={ui} />
        {children}
        <Footer ui={ui} />
        <PageViewTracker />
        <Analytics />
        <SpeedInsights />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
