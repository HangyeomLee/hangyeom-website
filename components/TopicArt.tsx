// 블로그 글 썸네일 일러스트 (8:5). 주제마다 그림이 다르고, 같은 주제라도 글마다 색과 배치가 조금씩 달라요.
const pal: Record<string, [string, string, string]> = {
  SECURITY: ["#ffe1d6", "#ff5a36", "#2b1a14"],
  PAYMENTS: ["#e3e8ff", "#4a5cff", "#141a3a"],
  DEPLOYS: ["#dff6ee", "#18b07a", "#0d2a20"],
  ANALYTICS: ["#fff1d1", "#f2a20c", "#3a2a06"],
  PERFORMANCE: ["#e6f7ff", "#1694d8", "#0b2433"],
  ADS: ["#ffe3ef", "#ff3d8b", "#3a0f22"],
  CATALOG: ["#f1e6ff", "#8a4dff", "#22123d"],
  SHIPPING: ["#fff0dc", "#ff8a1f", "#3a2008"],
  "CODE QUALITY": ["#e9f0f5", "#3a6b8f", "#122030"],
  PREORDERS: ["#e2fbfb", "#12a8a8", "#0a2a2a"],
  OPS: ["#ececf1", "#5c5c70", "#18181f"],
  DATA: ["#e5f2ff", "#2f7de1", "#0c1f38"],
  NOTE: ["#f3eee3", "#fffdf7", "#2c2a26"],
  PRODUCT: ["#ffe9e0", "#e85d3a", "#33150b"],
};

function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

export function TopicArt({ tag, seed, className = "" }: { tag: string; seed: string; className?: string }) {
  const [bg, main, ink] = pal[tag] ?? pal.OPS;
  const h = hash(seed);
  const flip = h % 2 === 1;
  const id = `ta${h % 100000}`;
  const dots = [...Array(7)].map((_, i) => ({ x: (h >>> (i * 3)) % 400, y: (h >>> (i * 2 + 5)) % 250, r: 3 + ((h >>> i) % 5) }));
  const icon = (() => {
    switch (tag) {
      case "SECURITY":
        return (
          <g>
            <rect x="-62" y="-20" width="124" height="96" rx="16" fill={main} />
            <path d="M-38 -20 v-26 a38 38 0 0 1 76 0 v26" stroke={ink} strokeWidth="14" fill="none" strokeLinecap="round" transform={h % 3 === 0 ? "rotate(-18 38 -20) translate(0 -14)" : undefined} />
            <circle cx="0" cy="22" r="12" fill={ink} />
            <rect x="-5" y="26" width="10" height="26" rx="4" fill={ink} />
          </g>
        );
      case "PAYMENTS":
        return (
          <g>
            <rect x="-80" y="-30" width="150" height="96" rx="14" fill={ink} transform="rotate(-8)" />
            <rect x="-70" y="-46" width="150" height="96" rx="14" fill={main} />
            <rect x="-70" y="-24" width="150" height="16" fill={ink} opacity=".7" />
            <rect x="-52" y="14" width="40" height="24" rx="5" fill="#ffd34d" />
            <rect x="20" y="22" width="44" height="8" rx="4" fill="#fff" opacity=".8" />
          </g>
        );
      case "DEPLOYS":
        return (
          <g>
            <rect x="-70" y="-56" width="140" height="112" rx="14" fill={ink} />
            {[0, 1, 2].map((i) => <rect key={i} x="-56" y={-42 + i * 34} width="112" height="24" rx="6" fill={main} opacity={1 - i * 0.2} />)}
            {[0, 1, 2].map((i) => <circle key={i} cx="40" cy={-30 + i * 34} r="5" fill="#fff" />)}
            <path d="M80 -40 q30 20 0 50" stroke={main} strokeWidth="8" fill="none" strokeLinecap="round" />
            <path d="M74 6 l8 6 l4 -10" stroke={main} strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        );
      case "ANALYTICS":
        return (
          <g>
            <rect x="-90" y="-60" width="180" height="120" rx="16" fill="#fff" />
            {[30, 54, 40, 76, 20].map((v, i) => <rect key={i} x={-70 + i * 30} y={44 - v} width="20" height={v} rx="5" fill={i === 4 ? ink : main} />)}
            <path d="M-70 -30 L-30 -10 L10 -36 L50 -4 L80 -40" stroke={ink} strokeWidth="4" fill="none" strokeDasharray="6 6" />
          </g>
        );
      case "PERFORMANCE":
        return (
          <g>
            <path d="M-80 30 a80 80 0 0 1 160 0" stroke="#fff" strokeWidth="26" fill="none" strokeLinecap="round" />
            <path d="M-80 30 a80 80 0 0 1 120 -66" stroke={main} strokeWidth="26" fill="none" strokeLinecap="round" />
            <path d="M0 30 L46 -24" stroke={ink} strokeWidth="9" strokeLinecap="round" />
            <circle cx="0" cy="30" r="13" fill={ink} />
          </g>
        );
      case "ADS":
        return (
          <g>
            <path d="M-70 -24 L20 -60 L20 60 L-70 24 Z" fill={main} />
            <rect x="-92" y="-26" width="28" height="52" rx="8" fill={ink} />
            <path d="M-60 24 l14 44 h22 l-10 -38" fill={ink} />
            {[-30, 0, 30].map((y) => <path key={y} d={`M40 ${y} l30 ${y / 2}`} stroke={ink} strokeWidth="7" strokeLinecap="round" />)}
          </g>
        );
      case "CATALOG":
        return (
          <g>
            {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={-90 + (i % 3) * 62} y={-58 + Math.floor(i / 3) * 62} width="54" height="54" rx="10" fill={i === h % 6 ? ink : main} opacity={i === h % 6 ? 1 : 0.85 - (i % 3) * 0.12} />)}
          </g>
        );
      case "SHIPPING":
        return (
          <g>
            <rect x="-96" y="-40" width="110" height="74" rx="8" fill={main} />
            <path d="M14 -16 h44 l26 26 v24 h-70 z" fill={ink} />
            <rect x="26" y="-6" width="26" height="18" rx="3" fill="#fff" opacity=".8" />
            <circle cx="-60" cy="40" r="15" fill={ink} /><circle cx="-60" cy="40" r="6" fill="#fff" />
            <circle cx="56" cy="40" r="15" fill={ink} /><circle cx="56" cy="40" r="6" fill="#fff" />
            <path d="M-130 -10 h22 M-140 10 h30" stroke={ink} strokeWidth="6" strokeLinecap="round" opacity=".5" />
          </g>
        );
      case "CODE QUALITY":
        return (
          <g>
            <rect x="-96" y="-60" width="192" height="120" rx="14" fill={ink} />
            {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-76 + (i % 2) * 20} y={-42 + i * 20} width={60 + ((h >>> i) % 70)} height="9" rx="4.5" fill={i === 2 ? "#ffd34d" : main} opacity={i === 2 ? 1 : 0.8} />)}
            <circle cx="70" cy="34" r="16" fill="#ff5a36" />
          </g>
        );
      case "PREORDERS":
        return (
          <g>
            <rect x="-80" y="-56" width="160" height="124" rx="16" fill="#fff" />
            <rect x="-80" y="-56" width="160" height="34" rx="16" fill={main} />
            <rect x="-80" y="-36" width="160" height="14" fill={main} />
            {[...Array(12)].map((_, i) => <rect key={i} x={-64 + (i % 4) * 34} y={-12 + Math.floor(i / 4) * 24} width="24" height="16" rx="4" fill={i === h % 12 ? ink : "#e6ecef"} />)}
          </g>
        );
      case "DATA":
        return (
          <g>
            {[40, 0, -40].map((y, i) => (
              <g key={y}>
                <rect x="-70" y={y - 20} width="140" height="40" fill={i === 1 ? ink : main} />
                <ellipse cx="0" cy={y + 20} rx="70" ry="16" fill={i === 1 ? ink : main} />
                <ellipse cx="0" cy={y - 20} rx="70" ry="16" fill={i === 1 ? main : "#fff"} opacity={i === 1 ? 1 : 0.9} />
              </g>
            ))}
          </g>
        );
      case "PRODUCT":
        return (
          <g>
            {[30, 0, -30].map((y, i) => <path key={y} d={`M0 ${y - 36} L96 ${y} L0 ${y + 36} L-96 ${y}Z`} fill={i === 2 ? ink : main} opacity={i === 2 ? 1 : 0.6 + i * 0.2} />)}
          </g>
        );
      case "NOTE":
        return (
          <g>
            <rect x="-62" y="-66" width="112" height="136" rx="10" fill={main} stroke={ink} strokeWidth="6" />
            {[-38, -14, 10, 34].map((y, i) => <rect key={y} x="-42" y={y} width={i === 3 ? 38 : 72} height="6" rx="3" fill={ink} opacity=".28" />)}
            <g transform="translate(46 22) rotate(38)">
              <rect x="-9" y="-70" width="18" height="96" rx="4" fill="#2b5cff" />
              <path d="M-9 26 h18 l-9 22 z" fill="#ffd9a8" />
              <path d="M-3.5 39.5 h7 l-3.5 8.5 z" fill={ink} />
            </g>
          </g>
        );
      default:
        return (
          <g>
            <circle r="56" fill={main} />
            <path d="M-14 -34 v40 M-14 -34 a40 40 0 1 0 28 0" stroke={ink} strokeWidth="10" fill="none" strokeLinecap="round" transform="translate(14 8)" />
          </g>
        );
    }
  })();
  return (
    <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" className={`topic-art ${className}`} aria-hidden="true">
      <defs>
        <radialGradient id={`${id}-g`} cx={flip ? "75%" : "25%"} cy="30%" r="90%">
          <stop offset="0" stopColor="#fff" stopOpacity=".7" />
          <stop offset="1" stopColor={bg} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="250" fill={bg} />
      <rect width="400" height="250" fill={`url(#${id}-g)`} />
      <circle cx={flip ? 90 : 310} cy={flip ? 200 : 60} r="70" fill={main} opacity=".12" />
      {dots.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={d.r} fill={main} opacity=".18" />)}
      <g transform={`translate(${flip ? 220 : 180} 128) rotate(${(h % 13) - 6})`}>
        <ellipse cx="0" cy="78" rx="96" ry="12" fill={ink} opacity=".12" />
        {icon}
      </g>
    </svg>
  );
}
