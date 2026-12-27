import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Newsreader } from "next/font/google";
import "react-image-crop/dist/ReactCrop.css";
import "./admin.css";
import { siteUrl } from "@/lib/content";

// 관리자 화면은 공개 사이트와 스타일을 나눠 써요. 공개 디자인을 바꿔도 여기엔 영향이 없어요.
const bodyFont = Inter({ subsets: ["latin"], variable: "--font-body", weight: ["400", "500", "600", "700"] });
const displayFont = Newsreader({ subsets: ["latin"], variable: "--font-display", weight: ["400", "500", "600"], style: ["normal", "italic"] });
const monoFont = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", weight: ["400", "500", "600"] });

export const metadata: Metadata = { metadataBase: new URL(siteUrl), robots: { index: false, follow: false } };

const THEME_INIT = `try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t}catch(e){}`;

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
      </head>
      <body className={`${bodyFont.variable} ${displayFont.variable} ${monoFont.variable}`}>
        <main>{children}</main>
      </body>
    </html>
  );
}
