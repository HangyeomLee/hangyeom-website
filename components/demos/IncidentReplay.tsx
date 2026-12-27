"use client";

import Link from "next/link";
import { useState } from "react";

// 직접 만져 보는 데모 2: "The door that kept being left open"을 단계별로 다시 보기.
// 숫자(7, 3, 3, 13)는 블로그 글에 적힌 그대로예요. 테이블 이름은 일부러 감췄어요.

type State = "unknown" | "open" | "locked";

const steps = [
  {
    tag: "Detect",
    title: "A warning: seven tables open to anyone",
    body: "A Supabase warning showed seven tables that anyone holding the public anon key could read, write and delete. No login needed. Patched, and it looked finished.",
    found: 7,
    locked: 0,
  },
  {
    tag: "Again",
    title: "Two weeks later, three more",
    body: "Working in a different part of the same codebase turned up three more tables in the same state. One held customer contact messages, so real personal data had been open.",
    found: 10,
    locked: 7,
  },
  {
    tag: "Again",
    title: "The next day, three more",
    body: "A third pass found three more. Thirteen tables over three separate dates.",
    found: 13,
    locked: 10,
  },
  {
    tag: "Cause",
    title: "One small mistake, repeated",
    body: "Every table had the same root problem: row-level security was never turned on, or its policy was too loose to matter. Whoever added a table didn't always lock it.",
    found: 13,
    locked: 10,
  },
  {
    tag: "Fix",
    title: "Write a real policy, then check the app",
    body: "The fix is always the same: a real row-level security policy per table, then confirming nothing in the app relied on the anon key having full access.",
    found: 13,
    locked: 13,
  },
  {
    tag: "Lesson",
    title: "Closing the door isn't the job",
    body: "New tables keep getting added. The real job is checking on a schedule for any new door left open, not fixing once after a scary banner.",
    found: 13,
    locked: 13,
  },
];

const stepsKo = [
  { tag: "발견", title: "경고: 누구나 열 수 있는 테이블 7개", body: "Supabase 경고에 공개 anon 키만 있으면 로그인 없이 읽고 쓰고 지울 수 있는 테이블 7개가 떴어요. 고치고 나니 끝난 것 같았어요.", found: 7, locked: 0 },
  { tag: "또", title: "2주 뒤, 3개 더", body: "같은 코드베이스의 다른 부분을 보다가 같은 상태의 테이블 3개를 더 찾았어요. 하나는 고객 문의 메시지를 담고 있어서, 실제 개인정보가 열려 있었어요.", found: 10, locked: 7 },
  { tag: "또", title: "다음 날, 3개 더", body: "세 번째로 살펴보니 3개가 더 있었어요. 세 번에 걸쳐 모두 13개.", found: 13, locked: 10 },
  { tag: "원인", title: "작은 실수 하나의 반복", body: "모든 테이블의 원인이 같았어요. 행 단위 보안을 켜지 않았거나, 정책이 너무 느슨해서 의미가 없었어요. 테이블을 추가한 사람이 늘 잠그지는 않았어요.", found: 13, locked: 10 },
  { tag: "수정", title: "제대로 된 정책을 쓰고 앱을 확인하기", body: "고치는 방법은 늘 같아요. 테이블마다 제대로 된 행 단위 보안 정책을 쓰고, 앱에서 anon 키의 전체 권한에 기대던 곳이 없는지 확인해요.", found: 13, locked: 13 },
  { tag: "교훈", title: "문을 닫는 게 일의 끝이 아니에요", body: "새 테이블은 계속 생겨요. 진짜 일은 무서운 경고가 뜬 뒤 한 번 고치는 게 아니라, 새로 열린 문이 없는지 정해진 때마다 확인하는 거예요.", found: 13, locked: 13 },
];

const T = {
  en: {
    tag: "Try it · 02",
    replay: "replay",
    intro: "Step through the incident. Arrow keys work too.",
    stepsLabel: "Incident steps",
    found: (f: number, l: number) => `Tables found · ${f} of 13 · locked ${l}`,
    cellsLabel: (f: number, l: number) => `${f} tables found open, ${l} locked`,
    pass: (n: number) => `Found in pass ${n}`,
    open: "open to anon key",
    locked: "policy in place",
    back: "← Back",
    next: "Next step →",
    wordsLead: "In words:",
    words: "thirteen tables were found open on three dates (7, then 3, then 3). Each was fixed with a real policy. The lesson was to check for unlocked tables on a schedule. Full write-up:",
  },
  ko: {
    tag: "해 보기 · 02",
    replay: "다시 보기",
    intro: "사고를 한 단계씩 넘겨 보세요. 화살표 키도 돼요.",
    stepsLabel: "사고 단계",
    found: (f: number, l: number) => `찾은 테이블 · 13개 중 ${f}개 · 잠금 ${l}개`,
    cellsLabel: (f: number, l: number) => `열린 테이블 ${f}개 발견, ${l}개 잠금`,
    pass: (n: number) => `${n}번째에 발견`,
    open: "anon 키로 열림",
    locked: "정책 적용됨",
    back: "← 이전",
    next: "다음 단계 →",
    wordsLead: "쉽게 말하면:",
    words: "열린 테이블 13개를 세 번에 걸쳐(7개, 3개, 3개) 찾았고, 하나씩 제대로 된 정책으로 고쳤어요. 교훈은 잠기지 않은 테이블을 정해진 때마다 확인하는 거였어요. 전체 글:",
  },
};

// 13칸 중 몇 번째가 몇 번째 발견에서 나왔는지 (1, 2, 3)
const batch = [1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 3, 3, 3];

const checkQuery = `-- Example of a scheduled check (not from the post):
-- list public tables where row-level security is off.
select c.relname as table_name
from pg_class c
join pg_namespace n on n.oid = c.relnamespace
where n.nspname = 'public'
  and c.relkind = 'r'
  and not c.relrowsecurity;`;

export function IncidentReplay({ incId, lang = "en", title }: { incId: string; lang?: "en" | "ko"; title?: string }) {
  const [i, setI] = useState(0);
  const L = T[lang];
  const list = lang === "ko" ? stepsKo : steps;
  const s = list[i];
  const cells: State[] = batch.map((_, k) => (k < s.locked ? "locked" : k < s.found ? "open" : "unknown"));
  const go = (n: number) => setI(Math.max(0, Math.min(list.length - 1, n)));

  return (
    <section
      className="demo"
      aria-labelledby="demo-inc-title"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(i + 1);
        if (e.key === "ArrowLeft") go(i - 1);
      }}
    >
      <div className="demo-head">
        <span className="mono signal">{L.tag} · {incId} {L.replay}</span>
        <h2 id="demo-inc-title">{title || "The door that kept being left open"}</h2>
        <p className="muted">{L.intro}</p>
      </div>

      <ol className="steps" aria-label={L.stepsLabel}>
        {list.map((st, k) => (
          <li key={k}>
            <button
              aria-current={k === i ? "step" : undefined}
              className={k === i ? "on" : k < i ? "past" : ""}
              onClick={() => go(k)}
            >
              <span className="mono">{String(k + 1).padStart(2, "0")}</span> {st.tag}
            </button>
          </li>
        ))}
      </ol>

      <div className="demo-grid">
        <div className="demo-panel">
          <span className="mono">{L.found(s.found, s.locked)}</span>
          <div className="cells" role="img" aria-label={L.cellsLabel(s.found, s.locked)}>
            {cells.map((c, k) => (
              <span key={k} className={`cell ${c}`} title={L.pass(batch[k])}>
                {c === "locked" ? "■" : c === "open" ? "□" : ""}
              </span>
            ))}
          </div>
          <div className="legend mono">
            <span><i className="cell open" /> {L.open}</span>
            <span><i className="cell locked" /> {L.locked}</span>
          </div>
        </div>

        <div className="demo-panel" aria-live="polite">
          <span className="mono signal">{s.tag}</span>
          <h3 className="step-title">{s.title}</h3>
          <p>{s.body}</p>
          {i === list.length - 1 && <pre className="small-code"><code>{checkQuery}</code></pre>}
          <div className="btns" style={{ marginTop: 20 }}>
            <button className="btn" onClick={() => go(i - 1)} disabled={i === 0}>
              {L.back}
            </button>
            <button className="btn solid" onClick={() => go(i + 1)} disabled={i === list.length - 1}>
              {L.next}
            </button>
          </div>
        </div>
      </div>

      <p className="demo-words">
        <b>{L.wordsLead}</b> {L.words}{" "}
        <Link href="/blog/the-door-that-kept-being-left-open">{incId}</Link>.
      </p>
    </section>
  );
}
