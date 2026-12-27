// 카드뉴스에 들어가는 만화 컷 (SVG). 글자는 넣지 않고 말풍선은 HTML로 따로 얹어요 (언어 전환 때문에).
// 굵은 검은 선 + 망점(halftone) 무늬로 만화 느낌을 내요.
const INK = "#16161a";

export function Halftone({ id, color = INK, op = 0.13 }: { id: string; color?: string; op?: number }) {
  return (
    <defs>
      <pattern id={id} width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
        <circle cx="4.5" cy="4.5" r="1.7" fill={color} opacity={op} />
      </pattern>
    </defs>
  );
}

// 간단한 사람: 머리 + 몸통. face: "calm" | "worry" | "wow" | "back"(뒷모습)
export function Person({ x, y, s = 1, fill, face = "calm", cap = false, className = "" }: { x: number; y: number; s?: number; fill: string; face?: string; cap?: boolean; className?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} className={className}>
      <path d="M-34 70 Q-34 18 0 18 Q34 18 34 70 Z" fill={fill} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      <circle cx="0" cy="-8" r="24" fill="#ffe2c6" stroke={INK} strokeWidth="4" />
      {face === "back" ? (
        <path d="M-24 -10 Q-22 -34 0 -33 Q22 -34 24 -10 Q12 -20 0 -19 Q-12 -20 -24 -10Z" fill={INK} />
      ) : (
        <>
          <path d="M-24 -14 Q-20 -34 0 -33 Q20 -34 24 -14 Q10 -24 -4 -22Z" fill={INK} />
          {face === "wow" ? (
            <>
              <circle cx="-8" cy="-6" r="4.5" fill="#fff" stroke={INK} strokeWidth="2.5" />
              <circle cx="8" cy="-6" r="4.5" fill="#fff" stroke={INK} strokeWidth="2.5" />
              <ellipse cx="0" cy="7" rx="4" ry="5" fill={INK} />
            </>
          ) : (
            <>
              <circle cx="-8" cy="-6" r="2.6" fill={INK} />
              <circle cx="8" cy="-6" r="2.6" fill={INK} />
              {face === "worry" ? <path d="M-6 8 Q0 4 6 8" stroke={INK} strokeWidth="3" fill="none" strokeLinecap="round" /> : <path d="M-6 5 Q0 10 6 5" stroke={INK} strokeWidth="3" fill="none" strokeLinecap="round" />}
              {face === "worry" && <path d="M22 -16 q5 8 0 12 q-5 -4 0 -12z" fill="#7cc7ff" stroke={INK} strokeWidth="2" />}
            </>
          )}
        </>
      )}
      {cap && (
        <g>
          <path d="M-26 -22 Q0 -44 26 -22 Z" fill="#1f3a8a" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
          <rect x="-28" y="-24" width="56" height="7" rx="3" fill="#1f3a8a" stroke={INK} strokeWidth="3" />
          <circle cx="0" cy="-31" r="4" fill="#ffd34d" stroke={INK} strokeWidth="2" />
        </g>
      )}
    </g>
  );
}

// 부산: 좁은 골목에 사람이 빽빽하고, 경찰은 몇 명인지 모름
export function ComicAlley() {
  const heads: [number, number][] = [];
  for (let r = 0; r < 6; r++) for (let c = 0; c < 9 - r; c++) heads.push([130 + c * (16 - r) + r * 11 + ((r * 7) % 5), 250 - r * 18]);
  return (
    <svg viewBox="0 0 400 400" className="cm" aria-hidden="true">
      <Halftone id="ht-al" />
      <rect width="400" height="400" fill="#2a2f45" />
      <polygon points="0,0 120,90 120,330 0,400" fill="#3b4262" stroke={INK} strokeWidth="4" />
      <polygon points="400,0 290,90 290,330 400,400" fill="#3b4262" stroke={INK} strokeWidth="4" />
      <rect width="400" height="400" fill="url(#ht-al)" />
      <g className="cm-jitter">
        {heads.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={9 - Math.floor(i / 12)} fill={i % 3 ? "#f4b860" : "#ff7a59"} stroke={INK} strokeWidth="2.5" />
        ))}
      </g>
      <Person x={84} y={316} s={1.05} fill="#2b4fd6" face="worry" cap />
      <g className="cm-pop">
        <text x="40" y="208" fontSize="54" fontWeight="900" fill="#ffd34d" stroke={INK} strokeWidth="3" fontFamily="Arial Black, sans-serif">?</text>
        <text x="96" y="186" fontSize="38" fontWeight="900" fill="#ffd34d" stroke={INK} strokeWidth="3" fontFamily="Arial Black, sans-serif">?</text>
      </g>
    </svg>
  );
}

// 부산: 영상은 건물 밖으로 못 나감
export function ComicVault() {
  return (
    <svg viewBox="0 0 400 400" className="cm" aria-hidden="true">
      <Halftone id="ht-va" />
      <rect width="400" height="400" fill="#dff7f2" />
      <rect width="400" height="400" fill="url(#ht-va)" />
      <path d="M50 330 V130 L200 60 L350 130 V330 Z" fill="#fff" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
      <rect x="98" y="150" width="150" height="104" rx="10" fill="#0f3d38" stroke={INK} strokeWidth="5" />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <circle key={i} cx={122 + (i % 3) * 30 + (i > 5 ? 10 : 0)} cy={178 + Math.floor(i / 3) * 24} r="7" fill="#00e0c0" className="cm-blink" style={{ animationDelay: `${i * 0.2}s` }} />
      ))}
      <rect x="276" y="230" width="52" height="100" fill="#ffd9a8" stroke={INK} strokeWidth="5" />
      <g className="cm-bob">
        <rect x="240" y="170" width="70" height="44" rx="6" fill="#00b8a3" stroke={INK} strokeWidth="4" />
        <path d="M262 182 l18 10 l-18 10z" fill="#fff" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      </g>
      <g className="cm-pop">
        <circle cx="302" cy="276" r="30" fill="#ff3b30" stroke={INK} strokeWidth="5" />
        <path d="M288 262 l28 28 M316 262 l-28 28" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
      </g>
    </svg>
  );
}

// 부산: 구역 지도에서 한 구역이 빨개지며 알림
export function ComicAlert() {
  return (
    <svg viewBox="0 0 400 400" className="cm" aria-hidden="true">
      <Halftone id="ht-ar" color="#fff" op={0.08} />
      <rect width="400" height="400" fill="#141a33" />
      <rect width="400" height="400" fill="url(#ht-ar)" />
      <rect x="40" y="46" width="320" height="220" rx="16" fill="#1d2550" stroke={INK} strokeWidth="5" />
      <polygon points="70,90 180,78 196,170 84,184" fill="#2b5cff" opacity=".55" stroke="#9db4ff" strokeWidth="3" />
      <polygon points="208,82 330,92 318,176 214,166" fill="#ff3b30" opacity=".75" stroke="#ffb3ad" strokeWidth="3" className="cm-pulse" />
      <polygon points="96,198 312,190 320,240 90,246" fill="#00b8a3" opacity=".5" stroke="#8ff0e1" strokeWidth="3" />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => (
        <circle key={i} cx={226 + (i % 4) * 22} cy={104 + Math.floor(i / 4) * 22} r="5" fill="#fff" />
      ))}
      <g className="cm-ring">
        <circle cx="330" cy="66" r="26" fill="#ffd34d" stroke={INK} strokeWidth="4" />
        <path d="M320 74 q0 -20 10 -20 q10 0 10 20 z M326 78 h8" fill="#fff" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      </g>
      <rect x="160" y="266" width="80" height="22" fill="#1d2550" stroke={INK} strokeWidth="4" />
      <Person x={200} y={330} s={1.1} fill="#8b5cf6" face="back" />
    </svg>
  );
}

// mask12: 소매 손님이 도매가를 훔쳐봄
export function ComicPeek() {
  return (
    <svg viewBox="0 0 400 400" className="cm" aria-hidden="true">
      <Halftone id="ht-pk" />
      <rect width="400" height="400" fill="#fff1e6" />
      <rect width="400" height="400" fill="url(#ht-pk)" />
      <rect x="30" y="250" width="340" height="150" fill="#ffb020" stroke={INK} strokeWidth="5" />
      <g className="cm-bob">
        <path d="M150 90 L300 90 L330 140 L300 190 L150 190 Z" fill="#fff" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
        <circle cx="304" cy="140" r="10" fill="#fff1e6" stroke={INK} strokeWidth="4" />
        <rect x="172" y="114" width="92" height="20" rx="6" fill="#ff5a36" />
        <rect x="172" y="146" width="62" height="16" rx="6" fill="#ffd1c4" />
      </g>
      <Person x={96} y={262} s={1.15} fill="#ff2e7e" face="wow" />
      <g className="cm-pop">
        <path d="M136 168 l14 -26 M146 184 l26 -12 M120 156 l2 -28" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      </g>
    </svg>
  );
}

// mask12: 문을 하나 닫으면 다른 문이 열림
export function ComicDoors() {
  return (
    <svg viewBox="0 0 400 400" className="cm" aria-hidden="true">
      <Halftone id="ht-dr" />
      <rect width="400" height="400" fill="#ffe9ef" />
      <rect width="400" height="400" fill="url(#ht-dr)" />
      <rect x="0" y="300" width="400" height="100" fill="#f3c6d3" stroke={INK} strokeWidth="4" />
      {[0, 1, 2, 3].map((i) => {
        const x = 40 + i * 86;
        const open = i !== 0;
        return (
          <g key={i}>
            <rect x={x} y="110" width="64" height="190" fill="#3a2230" stroke={INK} strokeWidth="4" />
            {open ? (
              <polygon points={`${x},110 ${x + 34},124 ${x + 34},288 ${x},300`} fill="#ff8fb1" stroke={INK} strokeWidth="4" strokeLinejoin="round" className="cm-swing" style={{ animationDelay: `${i * 0.35}s` }} />
            ) : (
              <rect x={x} y="110" width="64" height="190" fill="#ff8fb1" stroke={INK} strokeWidth="4" />
            )}
            {open && <rect x={x + 6} y="150" width="20" height="10" rx="3" fill="#ffd34d" className="cm-blink" style={{ animationDelay: `${i * 0.3}s` }} />}
          </g>
        );
      })}
      <Person x={70} y={300} s={0.95} fill="#ff5a36" face="worry" />
    </svg>
  );
}

// mask12: 같은 상품, 세 사람에게 다른 가격표
export function ComicTiers() {
  const ppl = [
    { x: 80, fill: "#16161a", tag: "#ffb020", icon: "M-12 6 l4 -16 l8 10 l8 -10 l4 16 z" },
    { x: 200, fill: "#ff5a36", tag: "#ff2e7e", icon: "M-12 -8 h24 v16 h-24z M-12 -8 l12 -8 l12 8" },
    { x: 320, fill: "#8a8a93", tag: "#d9d9de", icon: "M-8 -2 v-6 a8 8 0 0 1 16 0 v6 M-11 -2 h22 v14 h-22z" },
  ];
  return (
    <svg viewBox="0 0 400 400" className="cm" aria-hidden="true">
      <Halftone id="ht-tr" />
      <rect width="400" height="400" fill="#fff6dc" />
      <rect width="400" height="400" fill="url(#ht-tr)" />
      <g className="cm-bob">
        <rect x="160" y="40" width="80" height="62" rx="8" fill="#ffd9a8" stroke={INK} strokeWidth="4" />
        <path d="M160 62 h80 M200 40 v22" stroke={INK} strokeWidth="4" />
      </g>
      {ppl.map((p, i) => (
        <g key={i}>
          <path d={`M200 102 L${p.x} 170`} stroke={INK} strokeWidth="3" strokeDasharray="6 6" />
          <g className="cm-pop" style={{ animationDelay: `${i * 0.25}s` }}>
            <rect x={p.x - 42} y="160" width="84" height="56" rx="10" fill={p.tag} stroke={INK} strokeWidth="4" />
            <path d={p.icon} transform={`translate(${p.x} 188)`} fill="#fff" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
          </g>
          <Person x={p.x} y={300} s={0.95} fill={p.fill} face={i === 2 ? "worry" : "calm"} />
        </g>
      ))}
    </svg>
  );
}
