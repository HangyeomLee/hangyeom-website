import { Svg, LG, Figure } from "./kit";

// 부산역 군중 모니터링 이야기 장면 7개. 포털 좌표는 ZoomStory 의 exit 값과 같아야 해요.

// ① 밤의 번화가. 포털: 가운데 골목 입구 (350,230) 폭 100
export function C1() {
  const id = "c1";
  const sign = (x: number, y: number, w: number, h: number, c: string, k: number) => (
    <g key={`${x}-${y}`}>
      <rect x={x - 6} y={y - 6} width={w + 12} height={h + 12} rx="6" fill={c} opacity=".45" filter={`url(#${id}-glow)`} className={k % 3 === 0 ? "cm-blink" : undefined} style={{ animationDelay: `${k * 0.3}s` }} />
      <rect x={x} y={y} width={w} height={h} rx="4" fill="#120b22" stroke={c} strokeWidth="3" />
      {[...Array(Math.floor(h / 26))].map((_, i) => <rect key={i} x={x + w * 0.25} y={y + 8 + i * 26} width={w * 0.5} height="14" rx="3" fill={c} opacity=".9" />)}
    </g>
  );
  return (
    <Svg id={id}>
      <defs>
        <LG id={`${id}-sky`} stops={[[0, "#090c24"], [1, "#2b1d4a"]]} />
        <LG id={`${id}-bld`} stops={[[0, "#1d1838"], [1, "#120e24"]]} />
        <LG id={`${id}-road`} stops={[[0, "#2a2140"], [1, "#120d20"]]} />
      </defs>
      <rect width="800" height="500" fill={`url(#${id}-sky)`} />
      <rect x="330" y="150" width="140" height="350" fill="#0c0a18" />
      <rect x="350" y="230" width="100" height="62.5" fill="#232842" />
      <polygon points="0,30 330,110 330,500 0,500" fill={`url(#${id}-bld)`} />
      <polygon points="800,30 470,110 470,500 800,500" fill={`url(#${id}-bld)`} />
      {[...Array(18)].map((_, i) => {
        const col = i % 3, row = Math.floor(i / 3);
        const x = 30 + col * 90, y = 80 + row * 60 + col * 10;
        return <rect key={`w${i}`} x={x} y={y} width="40" height="26" fill={i % 4 ? "#ffcf7a" : "#3a2f5c"} opacity=".55" />;
      })}
      {[...Array(18)].map((_, i) => {
        const col = i % 3, row = Math.floor(i / 3);
        const x = 690 - col * 90, y = 80 + row * 60 + col * 10;
        return <rect key={`v${i}`} x={x} y={y} width="40" height="26" fill={i % 5 ? "#ffcf7a" : "#3a2f5c"} opacity=".55" />;
      })}
      {sign(250, 130, 44, 160, "#ff4d8d", 0)}
      {sign(186, 210, 40, 110, "#4dd8ff", 1)}
      {sign(506, 120, 44, 170, "#ffd34d", 2)}
      {sign(574, 200, 40, 120, "#a46bff", 3)}
      <polygon points="0,500 800,500 470,340 330,340" fill={`url(#${id}-road)`} />
      {[...Array(26)].map((_, i) => {
        const x = 10 + i * 31 + (i % 2) * 8;
        const y = 440 + ((i * 7) % 3) * 14;
        return (
          <g key={`p${i}`}>
            <path d={`M${x - 22} 500 Q${x - 22} ${y + 14} ${x} ${y + 12} Q${x + 22} ${y + 14} ${x + 22} 500 Z`} fill="#0b0818" />
            <circle cx={x} cy={y} r="13" fill="#0b0818" />
            <path d={`M${x - 12} ${y - 4} Q${x} ${y - 16} ${x + 12} ${y - 4}`} stroke={["#ff4d8d", "#4dd8ff", "#ffd34d"][i % 3]} strokeWidth="2" fill="none" opacity=".7" />
          </g>
        );
      })}
    </Svg>
  );
}

// ② 꽉 찬 골목, 무전기를 든 경찰. 포털: 무전기 화면 (450,282) 폭 32
export function C2() {
  const id = "c2";
  const heads: [number, number, number, string][] = [];
  for (let r = 0; r < 8; r++) for (let c = 0; c < 18 - r; c++) heads.push([60 + c * (40 - r * 2.5) + r * 20 + ((c * 13) % 9), 330 - r * 26, 17 - r * 1.4, ["#e8a87c", "#d98f66", "#f0bc92", "#c97b55"][(c + r) % 4]]);
  return (
    <Svg id={id}>
      <defs>
        <LG id={`${id}-wall`} stops={[[0, "#2c3150"], [1, "#1b1f35"]]} />
      </defs>
      <rect width="800" height="500" fill="#232842" />
      <polygon points="0,0 220,90 220,420 0,500" fill={`url(#${id}-wall)`} />
      <polygon points="800,0 580,90 580,420 800,500" fill={`url(#${id}-wall)`} />
      <path d="M220 90 Q400 140 580 90" stroke="#ffd98a" strokeWidth="2" fill="none" />
      {[...Array(9)].map((_, i) => {
        const x = 240 + i * 40, y = 100 + Math.sin((i / 8) * Math.PI) * 26;
        return <circle key={i} cx={x} cy={y} r="5" fill="#ffe7a8" className="cm-blink" style={{ animationDelay: `${i * 0.2}s` }} />;
      })}
      <ellipse cx="400" cy="230" rx="260" ry="110" fill="#ffb36b" opacity=".12" filter={`url(#${id}-glow)`} />
      <g className="cm-jitter">
        {heads.map(([x, y, r, skin], i) => (
          <g key={i}>
            <path d={`M${x - r * 1.5} ${y + r * 3} Q${x - r * 1.5} ${y + r * 1.1} ${x} ${y + r} Q${x + r * 1.5} ${y + r * 1.1} ${x + r * 1.5} ${y + r * 3} Z`} fill={["#3d3a5c", "#5a3a5c", "#2f4a6b", "#4b4b6b"][i % 4]} />
            <circle cx={x} cy={y} r={r} fill={skin} />
            <path d={`M${x - r} ${y - r * 0.1} Q${x} ${y - r * 1.4} ${x + r} ${y - r * 0.1} Q${x} ${y - r * 0.7} ${x - r} ${y - r * 0.1}Z`} fill="#1b1414" />
          </g>
        ))}
      </g>
      <rect y="420" width="800" height="80" fill="rgba(10,10,25,.35)" />
      <Figure sid={id} x={400} y={560} s={1.75} top="#24408f" bottom="#1b2340" hair="#151010" cap="#1b2d6b" vest mood="worry" hand={[32, -150]} />
      <rect x="444" y="270" width="44" height="76" rx="8" fill="#191a1f" />
      <rect x="476" y="236" width="6" height="36" rx="3" fill="#191a1f" />
      <rect x="450" y="282" width="32" height="20" fill="#0c1a12" />
      <circle cx="466" cy="324" r="9" fill="#2b2c33" />
      <circle cx="456" cy="338" r="3" fill="#ff3b30" className="cm-blink" />
    </Svg>
  );
}

// ③ 무전기 화면 (어두운 액정). 숫자 대신 "- - -"
export function C3() {
  const id = "c3";
  return (
    <Svg id={id}>
      <defs>
        <pattern id={`${id}-scan`} width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="1" fill="#000" opacity=".35" /></pattern>
        <radialGradient id={`${id}-bg`} cx="50%" cy="45%" r="70%"><stop offset="0" stopColor="#13301f" /><stop offset="1" stopColor="#050b07" /></radialGradient>
      </defs>
      <rect width="800" height="500" fill={`url(#${id}-bg)`} />
      <g className="cm-blink" style={{ animationDuration: "1.6s" }}>
        {[250, 360, 470].map((x) => (
          <g key={x}>
            <rect x={x - 4} y="96" width="88" height="22" rx="10" fill="#4dff9a" opacity=".35" filter={`url(#${id}-glow)`} />
            <rect x={x} y="100" width="80" height="14" rx="7" fill="#7dffb4" />
          </g>
        ))}
      </g>
      <rect width="800" height="500" fill={`url(#${id}-scan)`} />
      <rect x="4" y="4" width="792" height="492" fill="none" stroke="#1d3a28" strokeWidth="8" rx="10" />
    </Svg>
  );
}

// ④ 낮의 부산역 광장, 기둥 위 CCTV. 포털: 카메라 앞면 (548,150) 폭 56
export function C4() {
  const id = "c4";
  return (
    <Svg id={id}>
      <defs>
        <LG id={`${id}-sky`} stops={[[0, "#7ec4ff"], [1, "#dff1ff"]]} />
        <LG id={`${id}-glass`} stops={[[0, "#bfe3ff"], [1, "#6aa8d8"]]} />
        <LG id={`${id}-plaza`} stops={[[0, "#e9e2d6"], [1, "#c9bfae"]]} />
        <LG id={`${id}-cam`} stops={[[0, "#f4f6f9"], [1, "#c4cad3"]]} />
      </defs>
      <rect width="800" height="500" fill={`url(#${id}-sky)`} />
      <path d="M0 210 Q120 150 240 200 T480 190 T800 200 V260 H0Z" fill="#9cc7a8" opacity=".6" />
      <path d="M40 300 V170 Q300 110 560 170 V300 Z" fill={`url(#${id}-glass)`} />
      <path d="M30 172 Q300 100 570 172" stroke="#f5f7fa" strokeWidth="12" fill="none" strokeLinecap="round" />
      {[...Array(12)].map((_, i) => <path key={i} d={`M${70 + i * 42} ${300} V${170 - Math.sin(((i + 0.5) / 12) * Math.PI) * 30}`} stroke="#e8f2fb" strokeWidth="3" />)}
      <path d="M40 240 H560" stroke="#e8f2fb" strokeWidth="3" />
      <polygon points="0,300 800,300 800,500 0,500" fill={`url(#${id}-plaza)`} />
      {[...Array(9)].map((_, i) => <path key={i} d={`M${400 + (i - 4) * 40} 300 L${400 + (i - 4) * 150} 500`} stroke="#d3c9b7" strokeWidth="2" />)}
      {[330, 360, 400, 450].map((y) => <path key={y} d={`M0 ${y} H800`} stroke="#d3c9b7" strokeWidth="2" />)}
      {[[120, 360, 0.42, "#ff7a3d"], [210, 340, 0.36, "#2b5cff"], [280, 380, 0.48, "#2fbf71"], [380, 350, 0.4, "#8b5cf6"], [460, 420, 0.55, "#ff4d8d"], [170, 440, 0.6, "#00b8a3"]].map(([x, y, s, c], i) => (
        <Figure key={i} sid={id} x={x as number} y={y as number} s={s as number} top={c as string} face={i % 2 ? "back" : "front"} />
      ))}
      <rect x="594" y="180" width="16" height="320" fill="#5b6270" />
      <rect x="600" y="180" width="4" height="320" fill="#7b8392" />
      <path d="M602 200 H640 V170" stroke="#5b6270" strokeWidth="10" fill="none" />
      <rect x="532" y="138" width="88" height="60" rx="10" fill={`url(#${id}-cam)`} />
      <path d="M526 136 H626 L620 126 H532 Z" fill="#dfe3ea" />
      <rect x="548" y="150" width="56" height="35" fill="#0b0f1a" />
      <circle cx="612" cy="190" r="3" fill="#ff3b30" className="cm-blink" />
    </Svg>
  );
}

// ⑤ 카메라 렌즈 속: 광장 위에 구역 선을 긋고 사람을 셈
export function C5() {
  const id = "c5";
  return (
    <Svg id={id}>
      <defs>
        <clipPath id={`${id}-clip`}><circle cx="400" cy="250" r="228" /></clipPath>
        <radialGradient id={`${id}-vig`} cx="50%" cy="50%" r="50%"><stop offset=".7" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".55" /></radialGradient>
      </defs>
      <rect width="800" height="500" fill="#0b0f1a" />
      <g clipPath={`url(#${id}-clip)`}>
        <rect width="800" height="500" fill="#e4e0d6" />
        {[...Array(12)].map((_, i) => <path key={i} d={`M${100 + i * 55} 0 V500`} stroke="#d2ccbd" strokeWidth="2" />)}
        {[...Array(8)].map((_, i) => <path key={`h${i}`} d={`M0 ${40 + i * 60} H800`} stroke="#d2ccbd" strokeWidth="2" />)}
        <polygon points="225,120 385,100 400,240 238,262" fill="#2b5cff" opacity=".22" stroke="#2b5cff" strokeWidth="4" />
        <polygon points="420,110 600,132 580,272 420,252" fill="#ff3b30" opacity=".28" stroke="#ff3b30" strokeWidth="4" className="cm-pulse" />
        <polygon points="245,290 565,288 545,410 265,420" fill="#00b8a3" opacity=".22" stroke="#00b8a3" strokeWidth="4" />
        {(() => {
          let seed = 7;
          const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
          const zones: [number, number, number, number, number][] = [[250, 130, 130, 110, 12], [435, 135, 140, 120, 40], [285, 300, 250, 100, 16]];
          return zones.flatMap(([x, y, w, h, n], zi) => [...Array(n)].map((_, i) => {
            const cx = x + rnd() * w, cy = y + rnd() * h;
            return (
              <g key={`${zi}-${i}`}>
                <circle cx={cx} cy={cy} r="7" fill="#2a2a33" />
                <circle cx={cx} cy={cy - 1.5} r="3.5" fill="#4a4a55" />
              </g>
            );
          }));
        })()}
        <rect width="800" height="500" fill={`url(#${id}-vig)`} />
      </g>
      <circle cx="400" cy="250" r="228" fill="none" stroke="#2c3240" strokeWidth="20" />
      <circle cx="400" cy="250" r="240" fill="none" stroke="#151a24" strokeWidth="6" />
      <path d="M400 30 V80 M400 420 V470 M170 250 H220 M580 250 H630" stroke="#00e0c0" strokeWidth="3" />
      <circle cx="590" cy="70" r="8" fill="#ff3b30" className="cm-blink" />
    </Svg>
  );
}

// ⑥ 건물 단면: 영상은 밖으로 못 나감. 포털: 안쪽 모니터 (300,200) 폭 120
export function C6() {
  const id = "c6";
  return (
    <Svg id={id}>
      <defs>
        <LG id={`${id}-bg`} stops={[[0, "#e6fbf6"], [1, "#c5efe6"]]} />
        <LG id={`${id}-wall`} stops={[[0, "#ffffff"], [1, "#eef3f2"]]} />
      </defs>
      <rect width="800" height="500" fill={`url(#${id}-bg)`} />
      <ellipse cx="400" cy="450" rx="330" ry="26" fill="rgba(0,60,50,.15)" filter={`url(#${id}-soft)`} />
      <path d="M180 440 V170 L400 70 L620 170 V440 Z" fill={`url(#${id}-wall)`} />
      <path d="M180 170 L400 70 L620 170" stroke="#9fd8cc" strokeWidth="10" fill="none" strokeLinejoin="round" />
      <rect x="230" y="320" width="230" height="16" rx="5" fill="#9c7a5c" />
      <rect x="290" y="190" width="140" height="95" rx="8" fill="#15171c" />
      <rect x="300" y="200" width="120" height="75" fill="#0e1430" />
      <rect x="350" y="285" width="20" height="35" fill="#2b2d33" />
      <rect x="520" y="320" width="70" height="120" rx="3" fill="#ffd9a8" />
      <circle cx="532" cy="380" r="4" fill="#9c7a5c" />
      <path d="M430 230 C 500 230, 520 270, 545 315" fill="none" stroke="#00b8a3" strokeWidth="4" strokeDasharray="10 8" />
      <g className="cm-bob">
        <rect x="650" y="230" width="96" height="62" rx="10" fill="#00b8a3" />
        <path d="M684 246 l26 15 l-26 15z" fill="#fff" />
      </g>
      <g className="cm-pop" style={{ transformOrigin: "620px 360px" }}>
        <circle cx="620" cy="360" r="34" fill="#ff3b30" />
        <rect x="600" y="354" width="40" height="12" rx="4" fill="#fff" />
      </g>
    </Svg>
  );
}

// ⑦ 현장 서버실: 50GB 넘는 모델이 건물 안에서 돌아감
export function C7() {
  const id = "c7";
  const rack = (mirror: boolean) => {
    const g = [];
    for (let k = 0; k < 4; k++) {
      const x0 = 40 + k * 70, w = 70 - k * 8, top = 60 + k * 26, bot = 470 - k * 30;
      const X = (x: number) => (mirror ? 800 - x : x);
      g.push(<polygon key={`r${k}`} points={`${X(x0)},${top} ${X(x0 + w)},${top + 10} ${X(x0 + w)},${bot - 10} ${X(x0)},${bot}`} fill={k % 2 ? "#141a33" : "#18203d"} />);
      for (let j = 0; j < 12; j++) {
        const y = top + 20 + j * ((bot - top - 40) / 12);
        g.push(<rect key={`l${k}-${j}`} x={Math.min(X(x0 + 10), X(x0 + 10 + w * 0.3))} y={y} width={w * 0.3} height="4" rx="2" fill={["#3de0ff", "#2fbf71", "#3de0ff", "#8b5cf6"][(j + k) % 4]} className="cm-blink" style={{ animationDelay: `${(j * 0.17 + k * 0.3) % 1.4}s` }} />);
      }
    }
    return g;
  };
  return (
    <Svg id={id}>
      <defs>
        <LG id={`${id}-bg`} stops={[[0, "#0a0f24"], [1, "#05070f"]]} />
        <LG id={`${id}-cube`} stops={[[0, "#5ae4ff"], [1, "#2b5cff"]]} />
      </defs>
      <rect width="800" height="500" fill={`url(#${id}-bg)`} />
      <polygon points="300,180 500,180 800,500 0,500" fill="#0c1430" />
      {rack(false)}
      {rack(true)}
      {[260, 340, 460, 540].map((x, i) => (
        <g key={x}>
          <path d={`M${x} 70 Q${(x + 400) / 2} 150 400 210`} stroke="#3de0ff" strokeWidth="2" fill="none" strokeDasharray="5 6" opacity=".7" />
          <rect x={x - 16} y="52" width="32" height="20" rx="4" fill="#dfe6ef" />
          <circle cx={x - 4} cy="62" r="5" fill="#0b0f1a" />
          <circle cx={x + 10} cy="58" r="2" fill="#ff3b30" className="cm-blink" style={{ animationDelay: `${i * 0.3}s` }} />
        </g>
      ))}
      <ellipse cx="400" cy="270" rx="120" ry="80" fill="#3de0ff" opacity=".28" filter={`url(#${id}-glow)`} className="cm-blink" style={{ animationDuration: "2.4s" }} />
      <g transform="translate(400 270)" className="cm-bob">
        <polygon points="0,-62 54,-32 0,-2 -54,-32" fill="#9ff0ff" />
        <polygon points="-54,-32 0,-2 0,58 -54,28" fill={`url(#${id}-cube)`} />
        <polygon points="54,-32 0,-2 0,58 54,28" fill="#1d47d6" />
      </g>
      <ellipse cx="400" cy="350" rx="70" ry="12" fill="#3de0ff" opacity=".35" filter={`url(#${id}-soft)`} />
    </Svg>
  );
}
