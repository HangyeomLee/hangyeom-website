import type { Lang } from "@/lib/i18n";

// 케이스 스터디 이야기 장면에 들어가는 그림. 스크린샷 대신 문제·결정·결과를 그림으로 보여 줘요.
// 색은 페이지의 프로젝트 색(--p1, --p2, --p3)을 따라가요. 숫자와 사실은 케이스 스터디 글에 있는 것만 썼어요.
type P = { lang: Lang };
const k = (lang: Lang, en: string, ko: string) => (lang === "ko" ? ko : en);

function Frame({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <svg className="il" viewBox="0 0 640 400" role="img" aria-label={label}>
      <rect className="il-bg" x="0" y="0" width="640" height="400" rx="18" />
      {children}
    </svg>
  );
}

function Person({ x, y, s = 1, cls = "il-ink" }: { x: number; y: number; s?: number; cls?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} className={cls}>
      <circle cx="0" cy="-34" r="13" />
      <path d="M-22 0c0-16 10-26 22-26s22 10 22 26z" />
    </g>
  );
}

function Db({ x, y, label, open = false }: { x: number; y: number; label: string; open?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse className="il-card" cx="0" cy="0" rx="46" ry="14" />
      <path className="il-card" d="M-46 0v56c0 8 20 14 46 14s46-6 46-14V0" />
      <path className="il-line" d="M-46 28c0 8 20 14 46 14s46-6 46-14" />
      <text className="il-t il-small" x="0" y="96" textAnchor="middle">{label}</text>
      {open && <circle className="il-warn pulse" cx="38" cy="-8" r="9" />}
    </g>
  );
}

export function Mask12Problem({ lang }: P) {
  return (
    <Frame label={k(lang, "Seven tables open to anyone with the public key", "공개 키만 있으면 열리는 테이블 7개")}>
      <g transform="translate(70 120)" className="il-p1">
        <circle cx="0" cy="0" r="22" />
        <rect x="16" y="-6" width="70" height="12" rx="6" />
        <rect x="66" y="6" width="8" height="14" rx="2" />
        <rect x="80" y="6" width="8" height="10" rx="2" />
      </g>
      <text className="il-t il-small" x="110" y="160" textAnchor="middle">{k(lang, "public key", "공개 키")}</text>
      <path className="il-dash" d="M170 120 C 230 120, 240 150, 280 160" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <rect key={i} className="il-card" x={290 + (i % 4) * 46} y={110 + Math.floor(i / 4) * 52} width="38" height="40" rx="8" />
      ))}
      <rect className="il-warn-soft" x="282" y="100" width="194" height="112" rx="14" />
      <text className="il-t il-big" x="379" y="250" textAnchor="middle">{k(lang, "7 tables, open", "열려 있던 테이블 7개")}</text>
      <g transform="translate(540 300)">
        <rect className="il-p2" x="-58" y="-150" width="116" height="66" rx="12" />
        <text className="il-t-inv il-small" x="0" y="-122" textAnchor="middle">{k(lang, "wholesale", "도매가")}</text>
        <text className="il-t-inv il-big" x="0" y="-96" textAnchor="middle">$ ••</text>
        <Person x={-30} y={60} s={0.9} />
        <Person x={30} y={60} s={0.9} />
        <text className="il-t il-small" x="0" y="86" textAnchor="middle">{k(lang, "retail buyers", "소매 고객")}</text>
        <path className="il-dash" d="M0 0 V -70" />
      </g>
    </Frame>
  );
}

export function Mask12Decision({ lang }: P) {
  const tiers = [k(lang, "Guest", "손님"), k(lang, "Wholesale", "도매"), k(lang, "Admin", "관리자")];
  return (
    <Frame label={k(lang, "Three account tiers with row rules on 13 tables", "계정 등급 세 개와 테이블 13개의 행 규칙")}>
      {tiers.map((t, i) => (
        <g key={t} transform={`translate(${130 + i * 190} 150)`}>
          <Person x={0} y={0} s={1} cls={i === 0 ? "il-ink" : i === 1 ? "il-p1" : "il-p2"} />
          <text className="il-t il-small" x="0" y="30" textAnchor="middle">{t}</text>
          <path className="il-line" d="M0 44 V 92" />
          <rect className="il-card" x="-56" y="96" width="112" height="70" rx="12" />
          <g transform="translate(0 131)">
            <rect className={i === 0 ? "il-ink" : i === 1 ? "il-p1" : "il-p2"} x="-14" y="-6" width="28" height="22" rx="5" />
            <path className="il-line-bold" d="M-8 -6v-8a8 8 0 0 1 16 0v8" />
          </g>
        </g>
      ))}
      <rect className="il-p3-soft" x="60" y="336" width="520" height="40" rx="20" />
      <text className="il-t il-small" x="320" y="361" textAnchor="middle">{k(lang, "Postgres row-level security · 13 tables", "Postgres 행 단위 보안 · 테이블 13개")}</text>
    </Frame>
  );
}

export function Mask12Result({ lang }: P) {
  return (
    <Frame label={k(lang, "Store launched with payments, shipping and accounting", "결제, 배송, 회계와 함께 문을 연 쇼핑몰")}>
      <g transform="translate(80 70)">
        <rect className="il-card" x="0" y="40" width="260" height="230" rx="16" />
        <path className="il-p1" d="M0 56a16 16 0 0 1 16-16h228a16 16 0 0 1 16 16v34H0z" />
        {[0, 1, 2].map((i) => (
          <rect key={i} className="il-p2-soft" x={22 + i * 76} y="112" width="64" height="64" rx="10" />
        ))}
        <rect className="il-ink" x="22" y="200" width="216" height="40" rx="20" />
        <text className="il-t-inv il-small" x="130" y="225" textAnchor="middle">{k(lang, "Checkout", "결제하기")}</text>
      </g>
      {["Stripe", "Shippo", "QuickBooks"].map((n, i) => (
        <g key={n} transform={`translate(400 ${96 + i * 64})`}>
          <rect className="il-card" x="0" y="0" width="170" height="46" rx="23" />
          <circle className="il-p3" cx="24" cy="23" r="11" />
          <path className="il-check" d="M18 23l5 5 8-10" />
          <text className="il-t il-small" x="46" y="28">{n}</text>
        </g>
      ))}
      <text className="il-t il-big" x="485" y="320" textAnchor="middle">{k(lang, "Launched June 2026", "2026년 6월 출시")}</text>
      <text className="il-t il-small" x="485" y="346" textAnchor="middle">{k(lang, "~1,000 visitors a week at peak", "가장 많을 때 주 1,000명 정도")}</text>
    </Frame>
  );
}

export function CrowdProblem({ lang }: P) {
  return (
    <Frame label={k(lang, "CCTV footage cannot leave the building", "CCTV 영상은 건물 밖으로 나갈 수 없음")}>
      <path className="il-card" d="M60 360V150l150-80 150 80v210z" />
      <g transform="translate(150 210)" className="il-ink">
        <rect x="-30" y="-14" width="70" height="30" rx="8" />
        <rect className="il-p1" x="38" y="-6" width="16" height="14" rx="3" />
        <path className="il-line" d="M-10 16v24" />
      </g>
      <rect className="il-p2-soft" x="110" y="270" width="140" height="60" rx="10" />
      <text className="il-t il-small" x="180" y="305" textAnchor="middle">{k(lang, "footage", "영상")}</text>
      <path className="il-dash" d="M370 220 C 420 200, 440 160, 480 150" />
      <g transform="translate(530 140)">
        <path className="il-card" d="M-60 20a30 30 0 0 1 10-58 38 38 0 0 1 72-6 26 26 0 0 1 28 46z" />
        <text className="il-t il-small" x="0" y="54" textAnchor="middle">{k(lang, "cloud", "클라우드")}</text>
      </g>
      <g transform="translate(430 190)" className="il-warn">
        <circle cx="0" cy="0" r="22" />
        <path className="il-line-inv" d="M-9 -9l18 18M9 -9l-18 18" />
      </g>
      <text className="il-t il-big" x="470" y="300" textAnchor="middle">{k(lang, "Not allowed to leave", "밖으로 못 나감")}</text>
    </Frame>
  );
}

export function CrowdDecision({ lang }: P) {
  return (
    <Frame label={k(lang, "Model server on site, one thread per camera", "현장 서버에서 카메라마다 스레드 하나")}>
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(80 ${80 + i * 70})`}>
          <rect className="il-ink" x="-20" y="-12" width="44" height="24" rx="6" />
          <rect className="il-p1" x="22" y="-5" width="10" height="10" rx="2" />
          <path className="il-line flow" d="M40 0 H 250" />
        </g>
      ))}
      <rect className="il-p2" x="270" y="70" width="170" height="240" rx="18" />
      <text className="il-t-inv il-big" x="355" y="120" textAnchor="middle">Docker</text>
      <text className="il-t-inv il-small" x="355" y="146" textAnchor="middle">{k(lang, "50GB model", "50GB 모델")}</text>
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} className="il-inv-soft" x="292" y={170 + i * 30} width="126" height="18" rx="9" />
      ))}
      <path className="il-line" d="M440 190 H 500" />
      <g transform="translate(550 190)">
        <circle className="il-card" cx="0" cy="0" r="44" />
        <path className="il-line-bold" d="M0 0V-26M0 0l18 10" />
        <text className="il-t il-small" x="0" y="72" textAnchor="middle">{k(lang, "count per minute", "1분마다 집계")}</text>
      </g>
      <text className="il-t il-small" x="150" y="370" textAnchor="middle">{k(lang, "one thread per camera", "카메라마다 스레드 하나")}</text>
    </Frame>
  );
}

export function CrowdResult({ lang }: P) {
  return (
    <Frame label={k(lang, "Accuracy 76% to 83%, latency down about 30%", "정확도 76%에서 83%, 지연 약 30% 감소")}>
      <path className="il-line" d="M80 330 H 360" />
      <rect className="il-ink-soft" x="120" y="146" width="80" height="184" rx="10" />
      <rect className="il-p1 grow" x="240" y="130" width="80" height="200" rx="10" />
      <text className="il-t il-big" x="160" y="134" textAnchor="middle">76%</text>
      <text className="il-t il-big" x="280" y="118" textAnchor="middle">83%</text>
      <text className="il-t il-small" x="220" y="360" textAnchor="middle">{k(lang, "accuracy", "정확도")}</text>
      <g transform="translate(500 150)">
        <rect className="il-card" x="-100" y="-56" width="200" height="96" rx="16" />
        <text className="il-t il-big" x="0" y="-6" textAnchor="middle">−30%</text>
        <text className="il-t il-small" x="0" y="20" textAnchor="middle">{k(lang, "latency (about)", "지연 시간 (약)")}</text>
      </g>
      <g transform="translate(500 290)">
        <rect className="il-p3-soft" x="-100" y="-50" width="200" height="90" rx="16" />
        <text className="il-t il-big" x="0" y="0" textAnchor="middle">10–15 FPS</text>
        <text className="il-t il-small" x="0" y="24" textAnchor="middle">{k(lang, "per stream", "영상 하나당")}</text>
      </g>
    </Frame>
  );
}

export const illustrations: Record<string, ((p: P) => React.ReactElement)[]> = {
  mask12: [Mask12Problem, Mask12Decision, Mask12Result],
  "crowd-monitoring": [CrowdProblem, CrowdDecision, CrowdResult],
};
