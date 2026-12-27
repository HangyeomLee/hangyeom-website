import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import type { Lang } from "@/lib/i18n";

// 연대기를 전체 화면 이야기로: 스크롤하면 한 시기씩 깔끔하게 바뀌고,
// 아래 Dock 막대에서 지금 보고 있는 시기가 밝아져요. CSS 스크롤 애니메이션만 써요.
type Bar = { label: string; note: string; start: number; length: number; kind: string; lastMonth?: number };
type Job = { dates: string; role: string; org: string; line: string };
export type Chapter = { when: string; org: string; role: string; line: string; kind: string; href?: string; cta?: string };

export function buildChapters(timeline: readonly Bar[], jobs: readonly Job[], lang: Lang): Chapter[] {
  const month = (i: number) => {
    const d = new Date(2023, 4 + i, 1);
    return lang === "ko" ? `${d.getFullYear()}.${d.getMonth() + 1}` : d.toLocaleString("en", { month: "short", year: "numeric" });
  };
  const find = (k: string) => jobs.find((j) => j.org.includes(k));
  const ko = lang === "ko";
  return timeline.map((t) => {
    const last = typeof t.lastMonth === "number" ? t.lastMonth : t.start + t.length - 1;
    const when = `${month(t.start)} – ${month(last)}`;
    const key = t.start === 0 ? "MoodMe" : t.start === 4 ? (ko ? "워털루" : "Waterloo") : t.start === 8 ? "Buil" : t.start === 13 ? (ko ? "육군" : "Army") : t.start === 36 ? "Butterfly" : t.start === 44 ? "Zoocasa" : "";
    const j = key ? find(key) : undefined;
    if (t.kind === "study" && t.start !== 4) {
      return { when, kind: "study", org: ko ? "워털루 대학교" : "University of Waterloo", role: ko ? "학기" : "Study term", line: ko ? "시스템 디자인 공학 학기로 돌아갔어요." : "Back to Systems Design Engineering for a study term." };
    }
    const ch: Chapter = { when, kind: t.kind, org: j?.org ?? t.label, role: t.start === 4 ? (ko ? "학기 · 조교" : "Study term · Teaching Assistant") : j?.role ?? t.note, line: j?.line ?? "" };
    if (t.start === 8) Object.assign(ch, { href: "/projects/crowd-monitoring", cta: ko ? "부산역 케이스 스터디" : "Busan Station case study" });
    if (t.start === 36) Object.assign(ch, { href: "/projects/mask12", cta: ko ? "mask12 케이스 스터디" : "mask12 case study" });
    return ch;
  });
}

export function LifeStory({ chapters, kicker, dock }: { chapters: Chapter[]; kicker: string; dock: ReactNode }) {
  const n = chapters.length;
  const seg = 100 / n;
  const tl = "--life";
  const r = (a: number, b: number) => `contain ${Math.max(0, a).toFixed(2)}% contain ${Math.min(100, b).toFixed(2)}%`;
  // 아래 막대: 해당 시기에만 밝게
  const barCss = chapters.map((_, i) => `.life .tl .bar:nth-child(${i + 1}){animation:life-bar linear both;animation-timeline:${tl};animation-range:${r(i * seg, (i + 1) * seg)}}`).join("");
  return (
    <section className="life" style={{ viewTimelineName: tl, "--n": n } as CSSProperties} aria-label={kicker}>
      <style dangerouslySetInnerHTML={{ __html: `@supports (animation-timeline: view()){@media (prefers-reduced-motion: no-preference){${barCss}}}` }} />
      <div className="life-sticky">
        <span className="mono life-kicker">{kicker}</span>
        <div className="life-stage">
          {chapters.map((c, i) => {
            const cls = i === 0 ? "first" : i === n - 1 ? "last" : "mid";
            return (
              <article key={i} className={`life-ch ${cls} k-${c.kind}`} style={{ animationTimeline: tl, animationRange: r(i * seg - (i === 0 ? 0 : seg * 0.15), (i + 1) * seg + (i === n - 1 ? 0 : seg * 0.15)) } as CSSProperties}>
                <div className="life-when">
                  <span className="life-idx mono">{String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}</span>
                  <span className="life-date">{c.when}</span>
                </div>
                <div className="life-body">
                  <span className="life-role mono">{c.role}</span>
                  <h3 className="life-org">{c.org}</h3>
                  <p className="life-line">{c.line}</p>
                  {c.href && <Link className="life-cta" href={c.href}>{c.cta} →</Link>}
                </div>
              </article>
            );
          })}
        </div>
        <div className="life-dock">{dock}</div>
      </div>
    </section>
  );
}
