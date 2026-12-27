import Link from "next/link";
import type { CSSProperties } from "react";
import type { Lang } from "@/lib/i18n";
import { storyCover, portalZoom } from "@/components/ZoomStory";

// 메인 화면의 깔끔한 프로젝트 소개: 제목, 한 줄, 첫 장면 그림 한 장, 버튼.
// 그림에 마우스를 올리면 첫 장면의 그 물건(창문, 골목 입구) 쪽으로 살짝 다가가고,
// 누르면 케이스 스터디 첫 장면으로 그대로 이어져요 (같은 view-transition 이름).
export function ProjectTeaser({ slug, letter, title, subtitle, lang, cta }: { slug: string; letter: string; title: string; subtitle: string; lang: Lang; cta: string }) {
  const c = storyCover(slug);
  if (!c) return null;
  const z = c.portal ? portalZoom(c.portal.px, c.portal.py, c.portal.pw) : null;
  return (
    <Link href={`/projects/${slug}`} className={`teaser theme-${slug}`}>
      <div className="teaser-text">
        <span className="mono teaser-kicker">{letter} · {subtitle}</span>
        <h3 className="teaser-title" style={{ viewTransitionName: `cs-title-${slug}` }}>{title}</h3>
        <p className="teaser-line">{c.line[lang]}</p>
        <span className="teaser-cta">{cta} <span aria-hidden="true">→</span></span>
      </div>
      <div className="teaser-frame" style={{ viewTransitionName: `zs-${slug}` }}>
        <div className="teaser-art" style={z ? ({ transformOrigin: `${z.ox}% ${z.oy}%` } as CSSProperties) : undefined}>{c.visual}</div>
      </div>
    </Link>
  );
}
