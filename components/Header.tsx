import Link from "next/link";
import { LangToggle } from "@/components/LangToggle";
import type { Lang, UI } from "@/lib/i18n";

export function Header({ lang, ui }: { lang: Lang; ui: UI }) {
  const items = [
    { n: "01", label: ui.nav.work, href: "/#work" },
    { n: "02", label: ui.nav.writing, href: "/blog" },
    { n: "03", label: ui.nav.contact, href: "/#contact" },
  ];
  return (
    <header className="site-header" style={{ viewTransitionName: "site-header" }}>
      <div className="wrap">
        <Link href="/" className="brand">
          <span className="kr" lang="ko">이한겸</span>
          <span className="en">Hangyeom Lee</span>
        </Link>
        <nav aria-label="Main" className="nav">
          {items.map((i) => (
            <Link key={i.href} href={i.href}>
              <span className="n">{i.n}</span>
              <span className="ul">{i.label}</span>
            </Link>
          ))}
          <Link href="/resume" className="resume">
            {ui.nav.resume}
          </Link>
          <LangToggle lang={lang} label={ui.langLabel} />
        </nav>
      </div>
    </header>
  );
}

export function Footer({ ui }: { ui: UI }) {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <span className="mono">© {new Date().getFullYear()} Hangyeom Christian Lee · {ui.footer}</span>
        <span className="mono">
          <Link href="/rss.xml">RSS</Link>
        </span>
      </div>
    </footer>
  );
}

export function SectionHead({ num, title, right }: { num: string; title: React.ReactNode; right?: React.ReactNode }) {
  return (
    <div className="split sec-head">
      <div className="sec-num">{num}</div>
      <div className="sec-title">
        <h2>{title}</h2>
        {right}
      </div>
    </div>
  );
}
