import { Svg, LG, Figure } from "./kit";

// mask12 이야기 장면 7개. 각 장면의 "포털"(다음 장면이 보이는 사각형)은 8:5 비율이고,
// 좌표는 ZoomStory 의 exit 값과 같아야 해요.

// ① 창고 통로. 포털: 안쪽 벽의 사무실 창문 (350,185) 폭 100
export function M1() {
  const id = "m1";
  const rack = (mirror: boolean) => {
    const boxes = [];
    const us = [0, 0.18, 0.34, 0.48, 0.6, 0.7, 0.79, 0.87, 0.94, 1];
    const level = [0.06, 0.31, 0.56, 0.81];
    const pt = (u: number, f: number) => {
      const x = 300 * u;
      const top = 30 + 125 * u, bot = 480 - 180 * u;
      return [mirror ? 800 - x : x, top + (bot - top) * f];
    };
    const tones = ["#c98b53", "#b5773f", "#d9a066", "#a86a36", "#e0b07a"];
    for (let L = 0; L < 4; L++) {
      for (let i = 0; i < us.length - 1; i++) {
        if ((i + L) % 4 === 3) continue;
        const u0 = us[i] + 0.01, u1 = us[i + 1] - 0.01;
        const fb = level[L] + 0.2, ft = level[L] + 0.2 - (0.13 + ((i * 7 + L * 3) % 5) * 0.012);
        const a = pt(u0, ft), b = pt(u1, ft), c = pt(u1, fb), d = pt(u0, fb);
        boxes.push(<polygon key={`${L}-${i}`} points={`${a} ${b} ${c} ${d}`} fill={tones[(i + L * 2) % 5]} />);
        const m0 = pt(u0, (ft + fb) / 2), m1 = pt(u1, (ft + fb) / 2);
        boxes.push(<line key={`t${L}-${i}`} x1={m0[0]} y1={m0[1]} x2={m1[0]} y2={m1[1]} stroke="rgba(255,255,255,.25)" strokeWidth="2" />);
      }
      const s0 = pt(0, level[L] + 0.2), s1 = pt(1, level[L] + 0.2);
      boxes.push(<line key={`s${L}`} x1={s0[0]} y1={s0[1]} x2={s1[0]} y2={s1[1]} stroke="#ff7a3d" strokeWidth="5" />);
    }
    const p = (u: number, f: number) => pt(u, f).join(",");
    return (
      <g>
        <polygon points={`${p(0, 0)} ${p(1, 0)} ${p(1, 1)} ${p(0, 1)}`} fill={`url(#${id}-rack)`} />
        {boxes}
        {[0, 0.34, 0.6, 0.79, 0.94].map((u) => {
          const a = pt(u, 0), b = pt(u, 1);
          return <line key={u} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#2a64d8" strokeWidth={8 - u * 5} />;
        })}
      </g>
    );
  };
  return (
    <Svg id={id}>
      <defs>
        <LG id={`${id}-ceil`} stops={[[0, "#1c2030"], [1, "#3a4157"]]} />
        <LG id={`${id}-floor`} stops={[[0, "#5b6070"], [1, "#2b2e38"]]} />
        <LG id={`${id}-wall`} stops={[[0, "#4a5168"], [1, "#363b4e"]]} />
        <LG id={`${id}-rack`} stops={[[0, "#2b3142"], [1, "#1d2130"]]} />
      </defs>
      <rect width="800" height="500" fill={`url(#${id}-wall)`} />
      <polygon points="0,0 800,0 500,155 300,155" fill={`url(#${id}-ceil)`} />
      <polygon points="0,500 800,500 500,300 300,300" fill={`url(#${id}-floor)`} />
      <path d="M392 300 L300 500 M408 300 L500 500" stroke="#ffd34d" strokeWidth="4" strokeDasharray="18 14" opacity=".8" />
      {[[400, 40, 90], [400, 95, 56], [400, 128, 34]].map(([x, y, w], i) => (
        <g key={i}>
          <ellipse cx={x} cy={y + 30} rx={w * 1.4} ry={w * 0.6} fill="#fff4cf" opacity=".22" filter={`url(#${id}-glow)`} />
          <rect x={x - w / 2} y={y} width={w} height={w / 9} rx="3" fill="#fffbe8" />
        </g>
      ))}
      <ellipse cx="400" cy="220" rx="110" ry="70" fill="#ffd98a" opacity=".35" filter={`url(#${id}-glow)`} />
      <rect x="340" y="175" width="120" height="82.5" rx="5" fill="#15171f" />
      <rect x="350" y="185" width="100" height="62.5" fill="#ffe7c4" />
      <rect x="380" y="262" width="40" height="38" fill="#2b2f3c" />
      {rack(false)}
      {rack(true)}
      <Figure sid={id} x={436} y={340} s={0.34} top="#ff7a3d" bottom="#2b3142" face="back" />
      <polygon points="0,500 800,500 800,470 0,470" fill="rgba(0,0,0,.25)" />
    </Svg>
  );
}

// ② 매장 카운터. 같은 상자 앞의 세 사람. 포털: 손님이 가로로 든 휴대폰 화면 (455,268) 폭 64
export function M2() {
  const id = "m2";
  return (
    <Svg id={id}>
      <defs>
        <LG id={`${id}-wall`} stops={[[0, "#fbefe2"], [1, "#f1d8bf"]]} />
        <LG id={`${id}-floor`} stops={[[0, "#d8b089"], [1, "#b98c63"]]} />
        <LG id={`${id}-counter`} stops={[[0, "#8b5e3c"], [1, "#6d462a"]]} />
      </defs>
      <rect width="800" height="500" fill={`url(#${id}-wall)`} />
      <rect y="380" width="800" height="120" fill={`url(#${id}-floor)`} />
      {[70, 160, 250].map((y, r) => (
        <g key={y}>
          <rect x="60" y={y + 52} width="680" height="8" rx="3" fill="#c79a73" />
          {[...Array(14)].map((_, i) => (
            <rect key={i} x={72 + i * 48} y={y + 52 - (24 + ((i * 5 + r * 3) % 4) * 6)} width="36" height={24 + ((i * 5 + r * 3) % 4) * 6} rx="3"
              fill={["#ff8a5b", "#ffc15e", "#7cc6ff", "#b6a4ff", "#ff9fc0", "#8be0b5"][(i + r) % 6]} opacity=".85" />
          ))}
        </g>
      ))}
      <ellipse cx="400" cy="250" rx="300" ry="120" fill="#fff" opacity=".35" filter={`url(#${id}-glow)`} />
      <rect x="150" y="330" width="320" height="100" rx="6" fill={`url(#${id}-counter)`} />
      <rect x="140" y="320" width="340" height="16" rx="5" fill="#a87650" />
      <g>
        <polygon points="250,320 360,320 372,270 262,270" fill="#e6b27c" />
        <polygon points="250,320 250,262 262,250 262,270" fill="#c58c55" />
        <polygon points="262,250 372,250 372,270 262,270" fill="#f2c592" />
        <rect x="300" y="250" width="20" height="70" fill="#ff5a36" opacity=".6" />
      </g>
      <Figure sid={id} x={110} y={470} s={1.25} top="#1f2a44" bottom="#141a2c" hair="#3b2a20" mood="calm" />
      <path d="M100 340 l5 -12 l7 8 l7 -8 l5 12 z" fill="#ffc533" />
      <Figure sid={id} x={690} y={470} s={1.25} top="#ff6f9c" bottom="#4a3b5c" hair="#111" mood="smile" hand={[-38, -78]} />
      <g transform="translate(615 340) rotate(-8)">
        <path d="M0 0 h40 v52 l-5 -4 l-5 4 l-5 -4 l-5 4 l-5 -4 l-5 4 l-5 -4 l-5 4 z" fill="#fff" />
        <path d="M8 12 h24 M8 22 h18 M8 32 h22" stroke="#bbb" strokeWidth="3" />
      </g>
      <Figure sid={id} x={520} y={490} s={1.25} top="#8a8f9e" bottom="#2f3442" hair="#4a3426" mood="wow" hand={[-46, -150]} />
      <rect x="449" y="262" width="76" height="52" rx="9" fill="#16171c" />
      <rect x="455" y="268" width="64" height="40" fill="#fff" />
      <ellipse cx="487" cy="288" rx="44" ry="30" fill="#bfe6ff" opacity=".35" filter={`url(#${id}-glow)`} />
    </Svg>
  );
}

// ③ 휴대폰 화면: 도매가가 그대로 보이는 상품 페이지 (다음 장면으로는 페이드)
export function M3() {
  const id = "m3";
  return (
    <Svg id={id}>
      <rect width="800" height="500" fill="#f4f5f8" />
      <rect width="800" height="56" fill="#121318" />
      <circle cx="40" cy="28" r="12" fill="#ff5a36" />
      <rect x="62" y="22" width="90" height="12" rx="6" fill="#fff" opacity=".85" />
      {[680, 712, 744].map((x) => <rect key={x} x={x} y="20" width="22" height="16" rx="4" fill="#fff" opacity=".5" />)}
      <rect x="470" y="86" width="270" height="270" rx="22" fill="#fff" />
      <rect x="470" y="86" width="270" height="270" rx="22" fill="none" stroke="#e6e7ec" strokeWidth="2" />
      <g transform="translate(605 230)">
        <ellipse cx="0" cy="78" rx="96" ry="12" fill="rgba(0,0,0,.12)" filter={`url(#${id}-soft)`} />
        <polygon points="-80,-10 60,-10 60,74 -80,74" fill="#e6b27c" />
        <polygon points="60,-10 92,-36 92,48 60,74" fill="#c58c55" />
        <polygon points="-80,-10 -48,-36 92,-36 60,-10" fill="#f2c592" />
        <rect x="-18" y="-10" width="24" height="84" fill="#ff5a36" opacity=".6" />
        <polygon points="-18,-10 6,-10 38,-36 14,-36" fill="#ff5a36" opacity=".6" />
      </g>
      <rect x="70" y="96" width="320" height="22" rx="8" fill="#1d1e24" />
      <rect x="70" y="130" width="230" height="14" rx="7" fill="#c9cbd3" />
      <rect x="70" y="170" width="132" height="32" rx="16" fill="#ff2e5b" />
      <rect x="86" y="182" width="100" height="8" rx="4" fill="#fff" />
      <rect x="70" y="218" width="250" height="64" rx="14" fill="#fff" stroke="#ffd1d9" strokeWidth="3" />
      <text x="92" y="264" fontSize="40" fontWeight="800" fill="#ff2e5b" fontFamily="var(--font-inter), Inter, Arial, sans-serif">$</text>
      {[124, 162, 200, 238].map((x, i) => <rect key={x} x={x} y="236" width={i === 2 ? 10 : 30} height="34" rx="6" fill="#ff2e5b" opacity={i === 2 ? 1 : 0.9} />)}
      <g className="cm-pop" style={{ transformOrigin: "352px 250px" }}>
        <circle cx="352" cy="250" r="26" fill="#ff2e5b" />
        <path d="M344 248 v-8 a8 8 0 0 1 16 0" stroke="#fff" strokeWidth="4" fill="none" transform="rotate(-25 360 248)" />
        <rect x="341" y="248" width="22" height="16" rx="4" fill="#fff" />
      </g>
      <ellipse cx="352" cy="250" rx="46" ry="46" fill="#ff2e5b" opacity=".18" filter={`url(#${id}-glow)`} className="cm-blink" />
      <rect x="70" y="300" width="200" height="12" rx="6" fill="#dcdee5" />
      <rect x="70" y="322" width="160" height="12" rx="6" fill="#dcdee5" />
    </Svg>
  );
}

// ④ 어두운 화면에 테이블 7개와 공개 키 하나
export function M4() {
  const id = "m4";
  const cards = [[70, 40], [250, 26], [430, 26], [610, 40], [120, 380], [345, 400], [570, 380]];
  return (
    <Svg id={id}>
      <defs>
        <radialGradient id={`${id}-bg`} cx="50%" cy="50%" r="70%"><stop offset="0" stopColor="#1b1f33" /><stop offset="1" stopColor="#07080d" /></radialGradient>
      </defs>
      <rect width="800" height="500" fill={`url(#${id}-bg)`} />
      {cards.map(([x, y], i) => (
        <g key={i}>
          <path d={`M400 470 L${x + 60} ${y + (y < 200 ? 80 : 0)}`} stroke="#ff5a36" strokeWidth="2" strokeDasharray="6 7" opacity=".55" />
          <rect x={x - 6} y={y - 6} width="132" height="92" rx="14" fill="#ff5a36" opacity=".18" filter={`url(#${id}-glow)`} className="cm-blink" style={{ animationDelay: `${i * 0.25}s` }} />
          <rect x={x} y={y} width="120" height="80" rx="10" fill="#151827" stroke="#ff5a36" strokeWidth="2" />
          <rect x={x} y={y} width="120" height="20" rx="10" fill="#ff5a36" />
          {[32, 46, 60].map((dy) => <rect key={dy} x={x + 12} y={y + dy} width={dy === 46 ? 70 : 92} height="6" rx="3" fill="#3a3f5c" />)}
        </g>
      ))}
      <g transform="translate(400 470)">
        <circle cx="-16" cy="0" r="12" fill="none" stroke="#ffd34d" strokeWidth="5" />
        <path d="M-4 0 H26 M18 0 v9 M25 0 v7" stroke="#ffd34d" strokeWidth="5" strokeLinecap="round" />
      </g>
    </Svg>
  );
}

// ⑤ 복도: 문 하나를 닫으면 옆 문이 열려 있음 (다음은 아래로 내려가기)
export function M5() {
  const id = "m5";
  return (
    <Svg id={id}>
      <defs>
        <LG id={`${id}-wall`} stops={[[0, "#fde3ea"], [1, "#f5c9d6"]]} />
        <LG id={`${id}-floor`} stops={[[0, "#e7aebf"], [1, "#cf8ea2"]]} />
        <LG id={`${id}-door`} stops={[[0, "#ff9cba"], [1, "#f27aa0"]]} x2={1} y2={0} />
      </defs>
      <rect width="800" height="500" fill={`url(#${id}-wall)`} />
      <rect y="380" width="800" height="120" fill={`url(#${id}-floor)`} />
      <rect y="372" width="800" height="10" fill="#d98aa3" />
      {[0, 1, 2, 3, 4].map((i) => {
        const x = 130 + i * 118;
        const open = i > 0;
        return (
          <g key={i}>
            <rect x={x - 8} y="150" width="96" height="230" rx="4" fill="#c46e8a" />
            <rect x={x} y="158" width="80" height="222" fill={open ? "#3a1f2b" : `url(#${id}-door)`} />
            {open && (
              <>
                <polygon points={`${x},380 ${x + 80},380 ${x + 120},500 ${x - 30},500`} fill="#ffe08a" opacity=".35" filter={`url(#${id}-soft)`} />
                <rect x={x + 10} y="170" width="60" height="200" fill="#ffcf6b" opacity=".25" />
                <polygon points={`${x},158 ${x + 34},172 ${x + 34},366 ${x},380`} fill={`url(#${id}-door)`} className="cm-swing" style={{ animationDelay: `${i * 0.35}s` }} />
              </>
            )}
            {!open && <circle cx={x + 66} cy="272" r="5" fill="#ffd34d" />}
          </g>
        );
      })}
      <Figure sid={id} x={248} y={440} s={1.3} top="#ff7a3d" bottom="#33405c" mood="worry" hand={[-70, -96]} />
    </Svg>
  );
}

// ⑥ 건물 단면: 위는 매장, 아래 바닥(데이터베이스)에 규칙. 포털: 매장 창문 (330,95) 폭 140
export function M6() {
  const id = "m6";
  return (
    <Svg id={id}>
      <defs>
        <LG id={`${id}-sky`} stops={[[0, "#9fd3ff"], [1, "#d8efff"]]} />
        <LG id={`${id}-soil`} stops={[[0, "#8a5a3c"], [1, "#4a2e1d"]]} />
        <LG id={`${id}-slab`} stops={[[0, "#d6d7de"], [1, "#a9abb6"]]} />
      </defs>
      <rect width="800" height="215" fill={`url(#${id}-sky)`} />
      <rect y="215" width="800" height="285" fill={`url(#${id}-soil)`} />
      {[[80, 250, 18], [700, 270, 14], [620, 460, 20], [110, 470, 16], [520, 250, 10]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.7} fill="#3b2416" opacity=".6" />)}
      <rect x="230" y="40" width="340" height="175" fill="#fff8ef" />
      <rect x="230" y="40" width="340" height="175" fill="none" stroke="#e8d6c2" strokeWidth="3" />
      <path d="M215 40 H585 L565 66 H235 Z" fill="#ff5a36" />
      {[...Array(9)].map((_, i) => <path key={i} d={`M${235 + i * 37} 66 l18 0 l-4 14 l-10 0 z`} fill={i % 2 ? "#ff5a36" : "#fff"} />)}
      <rect x="322" y="88" width="156" height="101.5" rx="4" fill="#5a3b26" />
      <rect x="330" y="95" width="140" height="87.5" fill="#fff6dc" />
      <rect x="245" y="100" width="60" height="115" rx="3" fill="#ffcf9e" />
      <rect x="495" y="100" width="60" height="70" rx="3" fill="#bde3ff" />
      <path d="M0 215 H800" stroke="#5e3a24" strokeWidth="6" />
      <ellipse cx="400" cy="360" rx="300" ry="110" fill="#ff7a3d" opacity=".25" filter={`url(#${id}-glow)`} />
      <rect x="140" y="280" width="520" height="160" rx="14" fill={`url(#${id}-slab)`} />
      {[...Array(13)].map((_, i) => {
        const col = i % 7, row = Math.floor(i / 7);
        return (
          <g key={i}>
            <rect x={170 + col * 66 + row * 33} y={300 + row * 62} width="48" height="44" rx="8" fill="#ff7a3d" className="cm-blink" style={{ animationDelay: `${i * 0.14}s` }} />
            <rect x={170 + col * 66 + row * 33 + 8} y={300 + row * 62 + 10} width="32" height="5" rx="2" fill="#fff" opacity=".7" />
          </g>
        );
      })}
      {[300, 400, 500].map((x, i) => (
        <g key={x} transform={`translate(${x} 425)`}>
          <circle cx="-12" cy="0" r="9" fill="none" stroke={["#c58a00", "#d01e5e", "#6b6b74"][i]} strokeWidth="4" />
          <path d="M-3 0 H20 M14 0 v7" stroke={["#c58a00", "#d01e5e", "#6b6b74"][i]} strokeWidth="4" strokeLinecap="round" />
        </g>
      ))}
    </Svg>
  );
}

// ⑦ 매장 안: 관리자가 단골 가격을 "예전 그대로"로 설정, 단골은 웃음
export function M7() {
  const id = "m7";
  return (
    <Svg id={id}>
      <defs>
        <LG id={`${id}-wall`} stops={[[0, "#fff6dc"], [1, "#ffe9b8"]]} />
        <LG id={`${id}-desk`} stops={[[0, "#c08a5c"], [1, "#9c6a41"]]} />
      </defs>
      <rect width="800" height="500" fill={`url(#${id}-wall)`} />
      <rect y="400" width="800" height="100" fill="#e8c98a" />
      <rect x="560" y="70" width="170" height="110" rx="8" fill="#fff" opacity=".7" />
      <path d="M580 160 q40 -60 80 -20 t60 -30" stroke="#ffb020" strokeWidth="5" fill="none" />
      <g transform="translate(90 330)">
        <rect x="-18" y="40" width="36" height="34" rx="6" fill="#c8693e" />
        <path d="M0 40 q-30 -40 -8 -76 M0 40 q24 -36 10 -70 M0 40 q-4 -46 4 -84" stroke="#3f9b5f" strokeWidth="9" fill="none" strokeLinecap="round" />
      </g>
      <rect x="150" y="320" width="330" height="18" rx="6" fill={`url(#${id}-desk)`} />
      <rect x="170" y="338" width="14" height="70" fill="#8a5a36" />
      <rect x="446" y="338" width="14" height="70" fill="#8a5a36" />
      <Figure sid={id} x={210} y={420} s={1.05} top="#2d6cdf" bottom="#1f2937" mood="smile" hand={[60, -100]} />
      <rect x="258" y="196" width="196" height="124" rx="10" fill="#1a1b21" />
      <rect x="266" y="204" width="180" height="108" rx="4" fill="#fff" />
      <rect x="250" y="318" width="212" height="8" rx="4" fill="#3a3b44" />
      <rect x="280" y="220" width="96" height="26" rx="8" fill="#ff2e7e" />
      <path d="M402 226 a12 12 0 1 1 -10 5" stroke="#1a1b21" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <path d="M388 223 l5 10 l7 -9 z" fill="#1a1b21" />
      <rect x="280" y="262" width="54" height="26" rx="13" fill="#2fbf71" />
      <circle cx="321" cy="275" r="10" fill="#fff" />
      <rect x="346" y="268" width="80" height="12" rx="6" fill="#d9dbe2" />
      <Figure sid={id} x={620} y={470} s={1.3} top="#ff6f9c" bottom="#4a3b5c" hair="#111" mood="smile" hand={[-36, -80]} />
      <g transform="translate(548 330) rotate(-8)" className="cm-bob">
        <path d="M0 0 h44 v56 l-5 -4 l-5 4 l-5 -4 l-5 4 l-5 -4 l-5 4 l-5 -4 l-5 4 z" fill="#fff" />
        <rect x="8" y="14" width="28" height="10" rx="4" fill="#ff2e7e" />
        <path d="M8 32 h22 M8 42 h18" stroke="#bbb" strokeWidth="3" />
      </g>
      <path className="cm-pop" style={{ transformOrigin: "640px 250px" }} d="M640 252 c-10 -16 -32 -6 -22 12 l22 20 l22 -20 c10 -18 -12 -28 -22 -12z" fill="#ff3b5c" />
    </Svg>
  );
}
