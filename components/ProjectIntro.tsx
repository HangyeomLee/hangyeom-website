import Link from "next/link";
import type { Lang } from "@/lib/i18n";

// 메인 작업 영역의 프로젝트 소개. 케이스 스터디를 다 옮기지 않고, 질문 하나와 계속 움직이는 그림 하나로 "이런 프로젝트예요"를 보여 줘요.
// 자세한 이야기는 "케이스 스터디 바로 가기" 버튼으로 넘어가요.
const copy = {
  mask12: {
    en: {
      q: "Wholesale prices can’t be public. Can a store open them only to wholesale buyers, and still show regulars a different price?",
      line: "A B2B store where the database decides who sees which price.",
    },
    ko: {
      q: "도매가는 아무에게나 보여 줄 수 없어요. 도매상에게만 열고, 단골에게는 다른 가격을 보여 줄 방법이 있을까?",
      line: "누가 어떤 가격을 보는지 데이터베이스가 정하는 B2B 도매 쇼핑몰.",
    },
  },
  "crowd-monitoring": {
    en: {
      q: "After the 2022 Itaewon crowd crush: what if a crowded place could be warned before it became dangerous?",
      line: "CCTV that counts people inside zones and flags risky spots, without the footage leaving the building.",
    },
    ko: {
      q: "2022년 이태원 참사 이후. 사람이 몰릴 곳에 위험해지기 전에 미리 경고를 줄 수 있다면?",
      line: "영상을 밖으로 내보내지 않고, 구역 안 인원을 세어 위험한 곳을 알려 주는 CCTV 시스템.",
    },
  },
} as const;

type Slug = keyof typeof copy;

export function ProjectIntro({ slug, letter, title, subtitle, meta, lang, cta }: { slug: string; letter: string; title: string; subtitle: string; meta: string; lang: Lang; cta: string }) {
  const c = copy[slug as Slug]?.[lang];
  if (!c) return null;
  return (
    <article className={`intro-card theme-${slug}`}>
      <div className="intro-text">
        <span className="intro-kicker mono">{letter} / {meta}</span>
        <h3 className="intro-title" style={{ viewTransitionName: `cs-title-${slug}` }}>
          {title}
          <span className="project-sub">{subtitle}</span>
        </h3>
        <p className="intro-q">{c.q}</p>
        <p className="intro-line">{c.line}</p>
        <Link href={`/projects/${slug}`} className="beat-cta intro-cta">
          <span>{cta}</span>
          <span className="beat-cta-arrow" aria-hidden="true">→</span>
        </Link>
      </div>
      <div className="intro-art" style={{ viewTransitionName: `shot-${slug}` }} aria-hidden="true">
        {slug === "mask12" ? <PriceScene lang={lang} /> : <CrowdScene lang={lang} />}
      </div>
    </article>
  );
}

// 가격표 하나를 세 사람이 봐요: 손님에게는 잠겨 있고, 도매상에게는 열리고, 단골에게는 다른 가격이 보여요. 계속 반복돼요.
export function PriceScene({ lang }: { lang: Lang }) {
  const t = (en: string, ko: string) => (lang === "ko" ? ko : en);
  const rows = [
    { who: t("Guest", "손님"), cls: "guest", price: t("Sign in to see", "로그인 후 공개") },
    { who: t("Wholesale", "도매상"), cls: "whole", price: t("Wholesale price", "도매가") },
    { who: t("Regular", "단골"), cls: "regular", price: t("Regular price", "단골가") },
  ];
  return (
    <svg viewBox="0 0 560 420" className="scene price-scene">
      <rect className="sc-panel" x="150" y="30" width="260" height="150" rx="20" />
      <rect className="sc-thumb" x="172" y="52" width="86" height="106" rx="12" />
      <rect className="sc-bar" x="274" y="62" width="110" height="12" rx="6" />
      <rect className="sc-bar faint" x="274" y="86" width="80" height="10" rx="5" />
      <g className="sc-tag">
        <rect x="274" y="116" width="116" height="40" rx="12" />
        <text x="332" y="141" textAnchor="middle" className="sc-tag-t">₩ / $ ?</text>
      </g>
      <g className="sc-shield">
        <path d="M280 196 l44 16 v26 c0 26 -20 42 -44 50 c-24 -8 -44 -24 -44 -50 v-26 z" />
        <path className="sc-check" d="M262 238 l12 12 l22 -24" />
      </g>
      {rows.map((r, i) => (
        <g key={r.cls} className={`sc-row ${r.cls}`} transform={`translate(${40 + i * 170} 318)`}>
          <circle className="sc-head" cx="50" cy="0" r="16" />
          <path className="sc-body" d="M24 40c0-18 12-28 26-28s26 10 26 28z" />
          <rect className="sc-chip" x="-6" y="52" width="112" height="34" rx="17" />
          <text x="50" y="74" textAnchor="middle" className="sc-chip-t">{r.price}</text>
          <text x="50" y="-26" textAnchor="middle" className="sc-who">{r.who}</text>
          <path className="sc-ray" d={`M50 -40 L ${280 - (40 + i * 170)} -150`} />
        </g>
      ))}
    </svg>
  );
}

// 광장 위로 사람(점)이 모여들고, 한 구역이 초록 → 노랑 → 빨강으로 바뀌며 경고가 떠요. 계속 반복돼요.
export function CrowdScene({ lang }: { lang: Lang }) {
  const t = (en: string, ko: string) => (lang === "ko" ? ko : en);
  const dots = Array.from({ length: 46 }, (_, i) => {
    const inZone = i % 2 === 0;
    const x = inZone ? 300 + ((i * 37) % 150) : 60 + ((i * 53) % 470);
    const y = inZone ? 180 + ((i * 29) % 120) : 120 + ((i * 41) % 250);
    return { x, y, inZone, d: (i % 12) * 0.25 };
  });
  return (
    <svg viewBox="0 0 560 420" className="scene crowd-scene">
      <rect className="sc-panel" x="30" y="40" width="500" height="350" rx="22" />
      <path className="sc-grid" d="M30 160H530M30 280H530M196 40V390M363 40V390" />
      <rect className="sc-zone" x="285" y="165" width="180" height="150" rx="14" />
      {dots.map((p, i) => (
        <circle key={i} className={`sc-dot${p.inZone ? " in" : ""}`} cx={p.x} cy={p.y} r="6" style={{ animationDelay: `${p.d}s` }} />
      ))}
      <g className="sc-cam">
        <rect x="52" y="58" width="58" height="26" rx="8" />
        <circle cx="100" cy="71" r="6" className="sc-lens" />
      </g>
      <g className="sc-alert">
        <rect x="300" y="110" width="200" height="40" rx="20" />
        <text x="400" y="136" textAnchor="middle">{t("Warning: zone filling up", "경고: 구역이 차고 있어요")}</text>
      </g>
      <text x="290" y="336" className="sc-zone-t">{t("Zone A", "A 구역")}</text>
    </svg>
  );
}
