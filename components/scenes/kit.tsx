import type { ReactNode } from "react";

// 장면 그림 공통 도구. 모든 장면은 800×500, 화면도 8:5로 고정해서
// "물건 안에 보이는 다음 장면"이 확대됐을 때 정확히 화면과 겹치게 해요.
export const W = 800;
export const H = 500;

export function Svg({ id, children, label }: { id: string; children: ReactNode; label?: string }) {
  return (
    <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid meet" className="zc" role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <defs>
        <filter id={`${id}-glow`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8" /></filter>
        <filter id={`${id}-soft`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" /></filter>
        <filter id={`${id}-shadow`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5" /></filter>
      </defs>
      {children}
    </svg>
  );
}

export function LG({ id, stops, x2 = 0, y2 = 1 }: { id: string; stops: [number, string][]; x2?: number; y2?: number }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2={x2} y2={y2}>
      {stops.map(([o, c]) => <stop key={o} offset={o} stopColor={c} />)}
    </linearGradient>
  );
}

// 사람 (발 위치 기준, 키 약 150 × s). face: front | back. hand: 오른손 위치(상대좌표)
export function Figure({ x, y, s = 1, skin = "#f1c4a0", hair = "#2a1d17", top = "#3b5bdb", bottom = "#1f2937", face = "front", hand, cap, vest, mood = "calm", sid }: {
  x: number; y: number; s?: number; skin?: string; hair?: string; top?: string; bottom?: string; face?: "front" | "back"; hand?: [number, number]; cap?: string; vest?: boolean; mood?: "calm" | "smile" | "wow" | "worry"; sid: string;
}) {
  const shade = "rgba(0,0,0,.18)";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="0" rx="34" ry="7" fill="rgba(0,0,0,.25)" filter={`url(#${sid}-soft)`} />
      <rect x="-17" y="-62" width="15" height="62" rx="7" fill={bottom} />
      <rect x="2" y="-62" width="15" height="62" rx="7" fill={bottom} />
      <rect x="2" y="-62" width="15" height="62" rx="7" fill={shade} />
      <ellipse cx="-10" cy="-2" rx="11" ry="5" fill="#222" />
      <ellipse cx="10" cy="-2" rx="11" ry="5" fill="#222" />
      <path d="M-28 -58 Q-30 -112 0 -116 Q30 -112 28 -58 Z" fill={top} />
      <path d="M6 -115 Q30 -112 28 -58 L10 -58 Z" fill={shade} />
      {vest && <path d="M-22 -110 L-6 -60 M22 -110 L6 -60" stroke="#d7ff3a" strokeWidth="7" strokeLinecap="round" />}
      <rect x="-36" y="-108" width="12" height="50" rx="6" fill={top} />
      <circle cx="-30" cy="-56" r="6" fill={skin} />
      {hand ? (
        <>
          <path d={`M24 -104 Q40 -90 ${hand[0]} ${hand[1]}`} stroke={top} strokeWidth="12" fill="none" strokeLinecap="round" />
          <circle cx={hand[0]} cy={hand[1]} r="6.5" fill={skin} />
        </>
      ) : (
        <>
          <rect x="24" y="-108" width="12" height="50" rx="6" fill={top} />
          <rect x="24" y="-108" width="12" height="50" rx="6" fill={shade} />
          <circle cx="30" cy="-56" r="6" fill={skin} />
        </>
      )}
      <rect x="-6" y="-124" width="12" height="12" fill={skin} />
      <circle cx="0" cy="-140" r="20" fill={skin} />
      {face === "back" ? (
        <path d="M-21 -138 Q-22 -164 0 -164 Q22 -164 21 -138 Q20 -124 0 -122 Q-20 -124 -21 -138Z" fill={hair} />
      ) : (
        <>
          <path d="M-21 -142 Q-22 -166 0 -165 Q22 -166 21 -142 Q14 -156 -2 -154 Q-14 -153 -21 -142Z" fill={hair} />
          {mood === "wow" ? (
            <>
              <ellipse cx="-7" cy="-139" rx="3.4" ry="4.2" fill="#1b1b1f" />
              <ellipse cx="7" cy="-139" rx="3.4" ry="4.2" fill="#1b1b1f" />
              <ellipse cx="0" cy="-128" rx="3.5" ry="4.5" fill="#7a2b2b" />
            </>
          ) : (
            <>
              <ellipse cx="-7" cy="-139" rx="2.4" ry="3" fill="#1b1b1f" />
              <ellipse cx="7" cy="-139" rx="2.4" ry="3" fill="#1b1b1f" />
              {mood === "worry" ? <path d="M-5 -128 Q0 -131 5 -128" stroke="#7a2b2b" strokeWidth="2.2" fill="none" strokeLinecap="round" /> : <path d={mood === "smile" ? "M-6 -130 Q0 -124 6 -130" : "M-4 -129 Q0 -127 4 -129"} stroke="#7a2b2b" strokeWidth="2.2" fill="none" strokeLinecap="round" />}
              <ellipse cx="-12" cy="-132" rx="4" ry="2.4" fill="#ff8a8a" opacity=".45" />
              <ellipse cx="12" cy="-132" rx="4" ry="2.4" fill="#ff8a8a" opacity=".45" />
            </>
          )}
        </>
      )}
      {cap && (
        <>
          <path d="M-22 -150 Q0 -174 22 -150 Z" fill={cap} />
          <rect x="-24" y="-153" width="48" height="7" rx="3" fill={cap} />
          <rect x="-8" y="-150" width="30" height="5" rx="2" fill="rgba(0,0,0,.3)" />
          <circle cx="0" cy="-162" r="3.5" fill="#ffd34d" />
        </>
      )}
    </g>
  );
}
