import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";

// 케이스 스터디 이야기 장면 (tara.com 의 스크롤 장면 전환을 참고).
// 큰 두 단어가 양옆에서 들어오고, 가운데 사진이 붙어 있는 동안 오른쪽 글이 한 장면씩 넘어가요.
// 글 한 장면마다 이름 붙은 스크롤 타임라인(--b0, --b1, ...)을 만들고, 사진이 그 타임라인을 따라 바뀌어요. JS 없이 CSS만 써요.
export type Beat = { label: string; line: string; body?: string; shot: { src: string; caption: string }; art?: ReactNode; cta?: { href: string; label: string } };

export function Story({ headA, headB, kicker, title, beats, vt, className = "", meta }: { headA: string; headB: string; kicker: string; title: string; beats: Beat[]; vt?: string; className?: string; meta?: string }) {
  const scope = beats.map((_, i) => `--b${i}`).join(", ");
  return (
    <section className={`story ${className}`} style={{ timelineScope: scope } as CSSProperties} aria-label={`${headA} ${headB}`}>
      <h2 className="story-head" aria-hidden="true">
        <span className="sh-a">{headA}</span>
        <span className="sh-b">{headB}</span>
      </h2>
      <div className="story-stage">
        <div className="story-side">
          <span className="mono signal">{kicker}</span>
          <span className="story-title">{title}</span>
          {meta && <span className="mono story-meta">{meta}</span>}
          <ol className="story-steps mono">
            {beats.map((b, i) => (
              <li key={b.label} style={{ animationTimeline: `--b${i}` } as CSSProperties}>
                {String(i + 1).padStart(2, "0")} {b.label}
              </li>
            ))}
          </ol>
        </div>
        <div className="story-frame" style={vt ? { viewTransitionName: vt } : undefined}>
          {beats.map((b, i) => {
            const cls = `shot${i === 0 ? " first" : ""}${i === beats.length - 1 ? " last" : ""}`;
            const tl = { animationTimeline: `--b${i}` } as CSSProperties;
            return b.art ? (
              <div key={i} className={`${cls} art`} style={tl}>{b.art}</div>
            ) : (
              <img key={i} className={cls} src={b.shot.src} alt={b.shot.caption} loading={i === 0 ? "eager" : "lazy"} style={tl} />
            );
          })}
        </div>
        <div className="story-beats">
          {beats.map((b, i) => (
            <div key={b.label} className="beat" style={{ viewTimelineName: `--b${i}` } as CSSProperties}>
              <span className="mono signal">{String(i + 1).padStart(2, "0")} · {b.label}</span>
              <p className="beat-line">{b.line}</p>
              {b.body && <p className="beat-body">{b.body}</p>}
              {b.cta && (
                <Link href={b.cta.href} className="beat-cta">
                  <span>{b.cta.label}</span>
                  <span className="beat-cta-arrow" aria-hidden="true">→</span>
                </Link>
              )}
              {b.art ? <div className="beat-shot art" aria-hidden="true">{b.art}</div> : <img className="beat-shot" src={b.shot.src} alt="" aria-hidden="true" loading="lazy" />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
