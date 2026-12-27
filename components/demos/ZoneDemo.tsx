"use client";

import { useMemo, useRef, useState } from "react";

// 직접 만져 보는 데모 3: 광장 사진 위에 구역을 정하면 1분 단위 인원 그래프가 바뀌어요.
// 숫자는 전부 만든 예시예요. 실제 CCTV 집계가 아니에요.

type Zone = { x: number; y: number; w: number; h: number }; // 0~1 비율

const presets: { name: string; ko: string; zone: Zone }[] = [
  { name: "Station entrance", ko: "역 입구", zone: { x: 0.08, y: 0.42, w: 0.26, h: 0.3 } },
  { name: "Plaza centre", ko: "광장 가운데", zone: { x: 0.38, y: 0.5, w: 0.3, h: 0.32 } },
  { name: "Crossing", ko: "횡단보도", zone: { x: 0.7, y: 0.6, w: 0.24, h: 0.28 } },
];

const T = {
  en: {
    tag: "Try it · 01",
    title: "Draw a zone, watch the count",
    intro: "Operators drew zones on the camera view and got a count every minute. Drag on the photo to draw one, or pick a preset.",
    presets: "Preset zones",
    yours: "Your zone",
    camera: "Plaza camera · drag to draw (desktop)",
    alt: "Busan Station plaza camera view",
    people: (m: number) => `People in zone · last ${m} minutes · sample data`,
    over: "over the example limit",
    under: "under the example limit",
    barsLabel: (now: number, over: number, m: number) => `Sample counts, latest ${now}, ${over} of ${m} minutes over the limit`,
    limit: (n: number) => `limit ${n}`,
    noteOver: (over: number, m: number) => `${over} of the last ${m} minutes went over the limit. In the real system, that is when the spot gets flagged.`,
    noteUnder: "No minute went over the limit for this zone.",
    wordsLead: "In words:",
    words: "the real system counted people inside each drawn zone once a minute and flagged zones that crossed a limit. The numbers in this demo are made up from the zone’s size and position. They are not real counts, and the limit line is an example.",
  },
  ko: {
    tag: "해 보기 · 01",
    title: "구역을 그리면 인원이 보여요",
    intro: "운영자는 카메라 화면 위에 구역을 그리고 1분마다 인원을 받아 봤어요. 사진 위를 끌어서 구역을 그리거나, 미리 정한 구역을 골라 보세요.",
    presets: "미리 정한 구역",
    yours: "내가 그린 구역",
    camera: "광장 카메라 · 끌어서 그리기 (데스크톱)",
    alt: "부산역 광장 카메라 화면",
    people: (m: number) => `구역 안 인원 · 최근 ${m}분 · 예시 데이터`,
    over: "예시 경고선 넘음",
    under: "예시 경고선 아래",
    barsLabel: (now: number, over: number, m: number) => `예시 인원, 최근 ${now}명, ${m}분 중 ${over}분 경고선 넘음`,
    limit: (n: number) => `경고선 ${n}`,
    noteOver: (over: number, m: number) => `최근 ${m}분 중 ${over}분이 경고선을 넘었어요. 실제 시스템에서는 이때 그 구역을 위험으로 표시해요.`,
    noteUnder: "이 구역은 경고선을 넘은 때가 없어요.",
    wordsLead: "쉽게 말하면:",
    words: "실제 시스템은 그린 구역마다 1분에 한 번 인원을 세고, 경고선을 넘은 구역을 표시했어요. 이 데모의 숫자는 구역의 크기와 위치로 만든 예시이고 실제 인원이 아니에요. 경고선도 예시예요.",
  },
};

const MINUTES = 30;
const LIMIT = 120; // 예시 경고선

// 구역 위치와 크기로 정해지는 예시 숫자 (같은 구역이면 항상 같은 그래프)
function sampleCounts(z: Zone): number[] {
  const area = z.w * z.h;
  const seed = Math.round((z.x * 997 + z.y * 389 + z.w * 131 + z.h * 71) * 1000);
  let s = seed % 2147483647 || 1;
  const rand = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const base = 40 + area * 900;
  return Array.from({ length: MINUTES }, (_, m) => {
    const wave = Math.sin((m / MINUTES) * Math.PI * 1.6 + z.x * 4) * base * 0.35;
    const surge = m > MINUTES * 0.6 ? (m - MINUTES * 0.6) * area * 40 : 0;
    return Math.max(0, Math.round(base + wave + surge + (rand() - 0.5) * base * 0.25));
  });
}

export function ZoneDemo({ src, lang = "en" }: { src: string; lang?: "en" | "ko" }) {
  const L = T[lang];
  const label = (name: string) => (name === "Your zone" ? L.yours : lang === "ko" ? presets.find((p) => p.name === name)?.ko ?? name : name);
  const [zone, setZone] = useState<Zone>(presets[1].zone);
  const [active, setActive] = useState<string>(presets[1].name);
  const [draft, setDraft] = useState<Zone | null>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const box = useRef<HTMLDivElement>(null);

  const counts = useMemo(() => sampleCounts(zone), [zone]);
  const max = Math.max(LIMIT * 1.2, ...counts);
  const now = counts[counts.length - 1];
  const over = counts.filter((c) => c > LIMIT).length;

  const pos = (e: React.PointerEvent) => {
    const r = box.current!.getBoundingClientRect();
    return {
      x: Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)),
      y: Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)),
    };
  };

  const shown = draft ?? zone;

  return (
    <section className="demo" aria-labelledby="demo-zone-title">
      <div className="demo-head">
        <span className="mono signal">{L.tag}</span>
        <h2 id="demo-zone-title">{L.title}</h2>
        <p className="muted">{L.intro}</p>
      </div>

      <div className="seg" role="group" aria-label={L.presets}>
        {presets.map((p) => (
          <button
            key={p.name}
            aria-pressed={active === p.name}
            className={active === p.name ? "on" : ""}
            onClick={() => {
              setZone(p.zone);
              setActive(p.name);
            }}
          >
            {label(p.name)}
          </button>
        ))}
      </div>

      <div className="demo-grid">
        <div className="demo-panel">
          <span className="mono">{L.camera}</span>
          <div
            ref={box}
            className="plaza"
            onPointerDown={(e) => {
              if (e.pointerType === "touch") return; // 휴대폰에서는 미리 정한 구역만
              (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
              start.current = pos(e);
              setDraft({ ...start.current, w: 0, h: 0 });
            }}
            onPointerMove={(e) => {
              if (!start.current) return;
              const p = pos(e);
              setDraft({
                x: Math.min(p.x, start.current.x),
                y: Math.min(p.y, start.current.y),
                w: Math.abs(p.x - start.current.x),
                h: Math.abs(p.y - start.current.y),
              });
            }}
            onPointerUp={() => {
              if (draft && draft.w > 0.04 && draft.h > 0.04) {
                setZone(draft);
                setActive("Your zone");
              }
              start.current = null;
              setDraft(null);
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={L.alt} draggable={false} />
            <div
              className="zone"
              style={{
                left: `${shown.x * 100}%`,
                top: `${shown.y * 100}%`,
                width: `${shown.w * 100}%`,
                height: `${shown.h * 100}%`,
              }}
            >
              <span className="mono">{label(active)}</span>
            </div>
          </div>
        </div>

        <div className="demo-panel" aria-live="polite">
          <span className="mono">{L.people(MINUTES)}</span>
          <div className="now">
            <strong className={now > LIMIT ? "accent" : ""}>{now}</strong>
            <span className="mono">{now > LIMIT ? L.over : L.under}</span>
          </div>
          <div className="bars" role="img" aria-label={L.barsLabel(now, over, MINUTES)}>
            <span className="limit" style={{ bottom: `${(LIMIT / max) * 100}%` }}>
              <i className="mono">{L.limit(LIMIT)}</i>
            </span>
            {counts.map((c, k) => (
              <span
                key={`${active}-${k}`}
                className={`bar ${c > LIMIT ? "hot" : ""}`}
                style={{ height: `${(c / max) * 100}%`, animationDelay: `${k * 18}ms` }}
              />
            ))}
          </div>
          <p className="demo-note">{over > 0 ? L.noteOver(over, MINUTES) : L.noteUnder}</p>
        </div>
      </div>

      <p className="demo-words">
        <b>{L.wordsLead}</b> {L.words}
      </p>
    </section>
  );
}
