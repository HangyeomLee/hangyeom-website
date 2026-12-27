import { flows } from "@/lib/flows";
import type { Lang } from "@/lib/i18n";

// 케이스 스터디의 생각 흐름. 위에서 아래로 상자가 이어지고, 선택지에서는 두 갈래로 나뉘어 고르지 않은 쪽은 흐리게 보여요.
// 스크롤하면 상자와 연결선이 차례로 그려져요 (지원하는 브라우저에서만).
export function Flowchart({ slug, lang, heading }: { slug: string; lang: Lang; heading: string }) {
  const nodes = flows[slug];
  if (!nodes) return null;
  return (
    <section className="flow" aria-label={heading}>
      <h2 className="flow-head">{heading}</h2>
      <ol className="flow-list">
        {nodes.map((n, i) => (
          <li key={i} className={`flow-node k-${n.kind}`}>
            <span className="flow-step mono">{String(i + 1).padStart(2, "0")} · {n.title[lang]}</span>
            {n.kind === "options" ? (
              <div className="flow-options">
                {n.options.map((o, j) => (
                  <div key={j} className={`flow-opt${o.ok ? " ok" : " no"}`}>
                    <span className="flow-mark" aria-hidden="true">{o.ok ? "✓" : "✕"}</span>
                    <b>{o.title[lang]}</b>
                    <p>{o.body[lang]}</p>
                    <span className="sr-only">{o.ok ? (lang === "ko" ? "고른 방법" : "chosen") : lang === "ko" ? "고르지 않음" : "not chosen"}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="flow-body">{n.body[lang]}</p>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
