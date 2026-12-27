import type { CSSProperties, ReactNode } from "react";
import type { Lang } from "@/lib/i18n";
import { M1, M2, M3, M4, M5, M6, M7 } from "@/components/scenes/mask12";
import { C1, C2, C3, C4, C5, C6, C7 } from "@/components/scenes/crowd";

// 케이스 스터디 첫머리의 전체 화면 이야기 (tara.com 처럼 스크롤로 흘러가요).
// 화면은 그림과 같은 8:5 비율로 고정해요. 장면 안의 물건(창문, 휴대폰 화면, 무전기 액정, 카메라 앞면, 모니터)에는
// 다음 장면이 작게 이미 그려져 있고, 스크롤하면 그 물건이 정확히 화면을 채울 때까지 커진 뒤 다음 장면으로 바뀌어요.
// 글은 스크롤에 맞춰 단어 단위로 진해져요. CSS 스크롤 애니메이션만 쓰고, 지원하지 않으면 장면이 세로로 이어져요.
type T = { en: string; ko: string };
type Exit = { kind: "portal"; px: number; py: number; pw: number } | { kind: "fade" } | { kind: "down" };
type Cap = { kicker?: T; line: T; small?: T; place: "bl" | "tl" | "center"; tone: "light" | "dark"; quote?: boolean; stats?: T[] };
type Scene = { visual: ReactNode; cap: Cap; exit?: Exit; cta?: boolean };

const t = (en: string, ko: string): T => ({ en, ko });

const stories: Record<string, Scene[]> = {
  mask12: [
    { visual: <M1 />, exit: { kind: "portal", px: 350, py: 185, pw: 100 },
      cap: { kicker: t("mask12 · Toronto, since 1996", "mask12 · 토론토, 1996년부터"), line: t("One box. Three price tags.", "같은 상자, 세 개의 가격표."), small: t("Wholesale buyers see the wholesale price, regulars keep the price they always paid, and a first-time visitor must not see the wholesale price.", "도매상에게는 도매가를, 단골에게는 원래 사던 가격을 보여 주고, 처음 온 손님에게는 도매가를 숨겨야 했어요."), place: "bl", tone: "light" } },
    { visual: <M2 />, exit: { kind: "portal", px: 455, py: 268, pw: 64 },
      cap: { line: t("Three people in front of the same box.", "같은 상자 앞에 선 세 사람."), place: "tl", tone: "dark" } },
    { visual: <M3 />, exit: { kind: "fade" },
      cap: { line: t("Wait… I can see the wholesale price?", "어? 도매가가… 보이네?"), place: "bl", tone: "dark", quote: true } },
    { visual: <M4 />, exit: { kind: "fade" },
      cap: { line: t("Seven tables readable with one public key.", "공개 키 하나로 읽히는 테이블, 7개."), small: t("Anyone could read them without logging in.", "로그인하지 않아도 누구나 읽을 수 있었어요."), place: "center", tone: "light" } },
    { visual: <M5 />, exit: { kind: "down" },
      cap: { line: t("I blocked them one by one in app code. Close one door, the next was open.", "앱 코드에서 하나씩 막았지만, 문 하나를 닫으면 옆 문이 열려 있었어요."), place: "tl", tone: "dark" } },
    { visual: <M6 />, exit: { kind: "portal", px: 330, py: 95, pw: 140 },
      cap: { line: t("So the rules went into the floor: the database hides the price, on 13 tables.", "그래서 규칙을 바닥에 새겼어요. 데이터베이스가 직접, 테이블 13개에서 가격을 가려요."), place: "bl", tone: "light" } },
    { visual: <M7 />, cta: true,
      cap: { line: t("And regulars pay what they always paid.", "그리고 단골은, 원래 사던 가격 그대로."), small: t("A settings page let the store give a regular their previous purchase price.", "단골 가격을 정하는 페이지에서 예전 구매가를 그대로 줄 수 있었어요."), place: "tl", tone: "dark" } },
  ],
  "crowd-monitoring": [
    { visual: <C1 />, exit: { kind: "portal", px: 350, py: 230, pw: 100 },
      cap: { kicker: t("Night of October 29, 2022 · Itaewon, Seoul", "2022년 10월 29일 밤 · 서울 이태원"), line: t("About 100,000 people came to Itaewon for Halloween.", "핼러윈을 맞아 이태원에 약 10만 명이 모였습니다."), small: t("They also filled a sloping alley only 3.2 m wide at its narrowest point.", "가장 좁은 곳의 폭이 3.2m인 내리막 골목에도 사람이 몰렸어요."), place: "bl", tone: "light" } },
    { visual: <C2 />, exit: { kind: "portal", px: 450, py: 282, pw: 32 },
      cap: { kicker: t("6:34 PM, the first 112 call", "오후 6시 34분, 첫 112 신고"), line: t("I think people are going to be crushed.", "압사당할 것 같아요."), small: t("Before the disaster, 11 calls like this reached the police.", "참사 전까지 이런 112 신고가 11건 들어왔어요."), place: "tl", tone: "light", quote: true } },
    { visual: <C3 />, exit: { kind: "fade" },
      cap: { line: t("No number showed how many were in that alley.", "그 골목에 몇 명이 있는지 보여 주는 숫자는 없었습니다."), small: t("Around 10:15 PM people fell in the alley. Many were hurt, and many lost their lives.", "밤 10시 15분쯤 골목에서 사람들이 넘어졌고, 많은 사람이 다치고 목숨을 잃었습니다."), place: "center", tone: "light" } },
    { visual: <C4 />, exit: { kind: "portal", px: 548, py: 150, pw: 56 },
      cap: { kicker: t("Busan Station Plaza", "부산역 광장"), line: t("The cameras were already there.", "카메라는 이미 있었어요."), small: t("So they would count the people in each zone.", "그 카메라로 구역마다 사람 수를 세기로 했어요."), place: "bl", tone: "dark" } },
    { visual: <C5 />, exit: { kind: "fade" },
      cap: { line: t("Count inside each zone for a minute, and flag a sudden rise.", "구역마다 1분씩 사람 수를 모아 보고, 갑자기 늘면 알려요."), place: "bl", tone: "light" } },
    { visual: <C6 />, exit: { kind: "portal", px: 300, py: 200, pw: 120 },
      cap: { line: t("But by law, the footage could not leave the building.", "그런데 영상은 법 때문에 건물 밖으로 나갈 수 없었어요."), place: "tl", tone: "dark" } },
    { visual: <C7 />, cta: true,
      cap: { line: t("So the 50GB+ model moved inside, onto the site’s own server.", "그래서 50GB가 넘는 모델을 현장 서버 안에 넣었어요."), place: "bl", tone: "light", stats: [t("Accuracy 76% → 83%", "정확도 76% → 83%"), t("Latency about −30%", "지연 약 30% 감소"), t("10–15 FPS per stream", "영상당 10–15 FPS")] } },
  ],
};

// 메인 화면 소개에 쓰는 첫 장면과 한 줄
export function storyCover(slug: string) {
  const s = stories[slug];
  if (!s) return null;
  return { visual: s[0].visual, line: s[0].cap.line, kicker: s[0].cap.kicker, portal: s[0].exit && s[0].exit.kind === "portal" ? s[0].exit : undefined };
}

const r = (a: number, b: number) => `contain ${Math.max(0, a).toFixed(2)}% contain ${Math.min(100, b).toFixed(2)}%`;

// 포털이 화면을 꽉 채우게 하는 배율과 기준점
export function portalZoom(px: number, py: number, pw: number) {
  const s = 800 / pw;
  return { s, ox: ((s * px) / (s - 1) / 800) * 100, oy: ((s * py) / (s - 1) / 500) * 100 };
}

export function ZoomStory({ slug, lang, label, ctaLabel, ctaHref, vt }: { slug: string; lang: Lang; label: string; ctaLabel: string; ctaHref: string; vt?: string }) {
  const scenes = stories[slug];
  if (!scenes) return null;
  const n = scenes.length;
  const seg = 100 / n;
  const w = 0.3 * seg;
  const tl = `--zs-${slug.replace(/[^a-z0-9]/g, "")}`;
  const anim = (range: string, extra: Record<string, string | number> = {}) => ({ animationTimeline: tl, animationRange: range, ...extra }) as CSSProperties;
  return (
    <section className="zs" style={{ viewTimelineName: tl, "--n": n } as CSSProperties} aria-label={label}>
      <div className="zs-sticky">
        <div className="zs-stage" style={vt ? { viewTransitionName: vt } : undefined}>
          {scenes.map((s, i) => {
            const prev = i > 0 ? scenes[i - 1].exit : undefined;
            const cIn = i * seg;
            const cOut = (i + 1) * seg;
            const ex = s.exit;
            const z = ex && ex.kind === "portal" ? portalZoom(ex.px, ex.py, ex.pw) : null;
            const inRange = prev?.kind === "portal" ? r(cIn + w * 0.78, cIn + w) : r(cIn - w, cIn + w);
            const capInEnd = i === 0 ? 0 : cIn + w + 0.08 * seg;
            const words = s.cap.line[lang].split(" ");
            const wStart = i === 0 ? 0 : capInEnd - 0.03 * seg;
            const d = (0.3 * seg) / Math.max(words.length, 1);
            const drift = !z;
            return (
              <div key={i} className="zs-scene" style={{ zIndex: i + 1 }}>
                <div className={`zs-in${prev ? ` zs-in-${prev.kind}` : ""}`} style={prev ? anim(inRange) : undefined}>
                  <div className={`zs-out${ex ? ` zs-out-${ex.kind}` : ""}`} style={ex ? anim(r(cOut - w, cOut + w), z ? { "--s": z.s, "--ox": `${z.ox}%`, "--oy": `${z.oy}%` } : {}) : undefined}>
                    <div className={`zs-visual${drift ? " zs-drift" : ""}`} style={drift ? anim(r(i === 0 ? 0 : cIn + w, i === n - 1 ? 100 : cOut - w)) : undefined}>
                      {s.visual}
                      {ex && ex.kind === "portal" && (
                        <div className="zs-portal" aria-hidden="true" style={{ left: `${(ex.px / 800) * 100}%`, top: `${(ex.py / 500) * 100}%`, width: `${(ex.pw / 800) * 100}%` }}>
                          {scenes[i + 1].visual}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <div className={`zs-cap-in${i > 0 ? " on" : ""}`} style={i > 0 ? anim(r(cIn + w * 0.9, capInEnd)) : undefined}>
                  <div className={`zs-cap-out${i < n - 1 ? " on" : ""}`} style={i < n - 1 ? anim(r(cOut - w - 0.04 * seg, cOut - w + 0.06 * seg)) : undefined}>
                    <div className={`zs-cap ${s.cap.place} ${s.cap.tone}${s.cap.quote ? " quote" : ""}`}>
                      {s.cap.kicker && <span className="zs-kicker mono">{s.cap.kicker[lang]}</span>}
                      <p className="zs-line">
                        {words.map((word, j) => (
                          <span key={j} className="zs-word" style={anim(r(wStart + j * d, wStart + j * d + d * 2.2))}>{word} </span>
                        ))}
                      </p>
                      {s.cap.small && <p className="zs-small">{s.cap.small[lang]}</p>}
                      {s.cap.stats && <ul className="zs-stats">{s.cap.stats.map((st) => <li key={st.en}>{st[lang]}</li>)}</ul>}
                      {s.cta && <a className="zs-cta" href={ctaHref}>{ctaLabel} ↓</a>}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
          <div className="zs-hint mono" aria-hidden="true" style={{ animationTimeline: tl } as CSSProperties}>
            <span>{lang === "ko" ? "스크롤해서 보기" : "Scroll to view"}</span>
            <i />
          </div>
          <div className="zs-progress" aria-hidden="true"><span style={{ animationTimeline: tl } as CSSProperties} /></div>
        </div>
      </div>
    </section>
  );
}
