import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import type { Lang } from "@/lib/i18n";
import { PriceScene, CrowdScene } from "@/components/ProjectIntro";
import { Mask12Problem, Mask12Decision, CrowdDecision } from "@/components/Illustrations";

// 메인 작업 영역의 프로젝트 이야기 (기업 홍보 영상처럼).
// 긴 구역 안에서 화면이 멈춘 채로, 스크롤하는 만큼 문장이 한 줄씩 나타나고 옆 그림이 서서히 바뀌어요.
// 구역 자체에 이름 붙은 스크롤 타임라인(--si-…)을 걸고, 문장과 그림이 그 진행도의 서로 다른 구간을 따라가요. JS 없이 CSS만 써요.
type Stage = { lines: [number, number]; node: ReactNode };

const T = (lang: Lang, en: string, ko: string) => (lang === "ko" ? ko : en);

function Alley({ lang }: { lang: Lang }) {
  const dots = Array.from({ length: 90 }, (_, i) => ({ x: 190 + ((i * 47) % 180), y: 60 + ((i * 31) % 300), i }));
  return (
    <svg viewBox="0 0 560 420" className="scene alley">
      <rect className="sc-panel" x="30" y="30" width="500" height="360" rx="22" />
      <path className="al-wall" d="M60 40 L170 120 L170 390 L60 390 Z M500 40 L390 120 L390 390 L500 390 Z" />
      <path className="al-slope" d="M170 120 L390 120" />
      {dots.map((d) => (
        <circle key={d.i} className="al-dot" cx={d.x} cy={d.y} r="6.5" style={{ "--k": d.i / 90 } as CSSProperties} />
      ))}
      <g className="al-q">
        <rect x="200" y="176" width="160" height="56" rx="28" />
        <text x="280" y="212" textAnchor="middle">{T(lang, "How many?", "몇 명이나?")}</text>
      </g>
    </svg>
  );
}

function Warehouse({ lang }: { lang: Lang }) {
  return (
    <svg viewBox="0 0 560 420" className="scene">
      <rect className="sc-panel" x="30" y="30" width="500" height="360" rx="22" />
      <path className="wh-roof" d="M90 170 L280 80 L470 170 Z" />
      <rect className="wh-body" x="110" y="170" width="340" height="180" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} className="wh-box" x={140 + (i % 3) * 96} y={210 + Math.floor(i / 3) * 64} width="76" height="52" rx="6" style={{ "--k": i / 6 } as CSSProperties} />
      ))}
      <text className="wh-year" x="280" y="146" textAnchor="middle">{T(lang, "Since 1996 · Toronto", "1996년부터 · 토론토")}</text>
    </svg>
  );
}

function Question() {
  return (
    <svg viewBox="0 0 560 420" className="scene question">
      <rect className="sc-panel" x="30" y="30" width="500" height="360" rx="22" />
      <circle className="qs-ring" cx="280" cy="210" r="110" />
      <text className="qs-mark" x="280" y="262" textAnchor="middle">?</text>
    </svg>
  );
}

export function StoryIntro({ slug, letter, title, subtitle, lang, cta }: { slug: string; letter: string; title: string; subtitle: string; lang: Lang; cta: string }) {
  const data = slug === "mask12" ? mask12(lang) : slug === "crowd-monitoring" ? crowd(lang) : null;
  if (!data) return null;
  const n = data.lines.length;
  const step = 100 / (n + 1);
  const range = (a: number, b: number) => `contain ${(a * step).toFixed(1)}% contain ${(b * step).toFixed(1)}%`;
  const tl = `--si-${slug}`;
  return (
    <section className={`si theme-${slug}`} style={{ viewTimelineName: tl, height: `${(n + 1.4) * 56}vh` } as CSSProperties}>
      <div className="si-sticky">
        <div className="si-text">
          <span className="si-kicker mono">{letter} / {subtitle}</span>
          <h3 className="si-title" style={{ viewTransitionName: `cs-title-${slug}` }}>{title}</h3>
          <div className="si-lines">
            {data.lines.map((l, i) => (
              <p key={i} className={`si-line${i === n - 1 ? " last" : ""}`} style={{ animationTimeline: tl, animationRange: range(i + 0.15, i + 0.85) } as CSSProperties}>
                {l}
              </p>
            ))}
          </div>
          <Link href={`/projects/${slug}`} className="beat-cta si-cta" style={{ animationTimeline: tl, animationRange: range(n - 0.4, n + 0.2) } as CSSProperties}>
            <span>{cta}</span>
            <span className="beat-cta-arrow" aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="si-art" style={{ viewTransitionName: `shot-${slug}` }} aria-hidden="true">
          {data.stages.map((s, i) => (
            <div
              key={i}
              className={`si-stage${i === 0 ? " first" : ""}${i === data.stages.length - 1 ? " last" : ""}`}
              style={{ animationTimeline: tl, animationRange: range(s.lines[0] - 0.3, s.lines[1] + 1.2) } as CSSProperties}
            >
              {s.node}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function mask12(lang: Lang): { lines: string[]; stages: Stage[] } {
  return {
    lines: [
      T(lang, "A wholesale distributor in Toronto, running since 1996.", "1996년부터 토론토에서 이어 온 도매 유통 회사가 있었습니다."),
      T(lang, "It wanted to sell online. But wholesale prices can’t be shown to just anyone.", "온라인으로 팔고 싶었지만, 도매가는 아무에게나 보여 줄 수 없었습니다."),
      T(lang, "Seven tables could be read by anyone holding the public key. Retail buyers could have seen wholesale prices.", "공개 키 하나만 있으면 읽을 수 있는 테이블이 7개였습니다. 소매 고객이 도매가를 볼 수도 있었습니다."),
      T(lang, "So what if the database itself decided who sees which price?", "그렇다면 누가 어떤 가격을 보는지, 데이터베이스가 직접 정하게 하면 어떨까요?"),
      T(lang, "Three account tiers, row-level security on 13 tables. The store opened in June 2026.", "계정 등급 세 개, 테이블 13개에 행 단위 보안을 걸었고, 2026년 6월에 문을 열었습니다."),
    ],
    stages: [
      { lines: [0, 0], node: <Warehouse lang={lang} /> },
      { lines: [1, 1], node: <PriceScene lang={lang} /> },
      { lines: [2, 2], node: <Mask12Problem lang={lang} /> },
      { lines: [3, 3], node: <Question /> },
      { lines: [4, 4], node: <Mask12Decision lang={lang} /> },
    ],
  };
}

function crowd(lang: Lang): { lines: string[]; stages: Stage[] } {
  return {
    lines: [
      T(lang, "October 2022, Itaewon, Seoul.", "2022년 10월, 서울 이태원."),
      T(lang, "A crowd packed into a narrow alley, and no one could tell how many people were there at that moment.", "좁은 골목에 사람이 몰렸고, 그 순간 몇 명이 모여 있는지 아무도 정확히 알 수 없었습니다."),
      T(lang, "Many people were hurt, and many lost their lives.", "많은 사람이 다치고, 목숨을 잃었습니다."),
      T(lang, "What if places where crowds gather could be counted, and warned before it became dangerous?", "그렇다면 사람이 많이 모이는 곳을 미리 세고, 위험해지기 전에 알려 줄 수 있다면 어떨까요?"),
      T(lang, "At Busan Station, CCTV now counts people inside zones and flags risky spots. The footage never leaves the building.", "부산역 광장의 CCTV로 구역 안 인원을 세고 위험한 곳을 알려 주는 시스템을 만들었습니다. 영상은 건물 밖으로 나가지 않습니다."),
    ],
    stages: [
      { lines: [0, 2], node: <Alley lang={lang} /> },
      { lines: [3, 3], node: <CrowdScene lang={lang} /> },
      { lines: [4, 4], node: <CrowdDecision lang={lang} /> },
    ],
  };
}
