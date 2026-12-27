"use client";

import { useState } from "react";

// 직접 만져 보는 데모 1: 같은 카탈로그가 계정 종류에 따라 다르게 보이는 것.
// 정책 SQL은 구조만 보여 주는 예시예요. 실제 mask12 정책 코드가 아니에요.

type Role = "guest" | "wholesale" | "admin";

const T = {
  en: {
    roles: [
      { id: "guest", label: "Guest", who: "Not signed in (anon key)" },
      { id: "wholesale", label: "Wholesale", who: "Signed in, approved B2B account" },
      { id: "admin", label: "Admin", who: "Signed in, store staff" },
    ] as { id: Role; label: string; who: string }[],
    items: [
      { name: "Sample item A", pack: "Case of 50" },
      { name: "Sample item B", pack: "Case of 20" },
      { name: "Sample item C", pack: "Case of 100" },
    ],
    result: {
      guest: "The database returns no price rows. The page shows a register prompt instead of a number.",
      wholesale: "The database returns price rows. The page shows them, but nothing on it can change them.",
      admin: "The database returns price rows and also accepts updates, so the edit control appears.",
    } as Record<Role, string>,
    tag: "Try it · 01",
    title: "One catalog, three kinds of visitor",
    intro: "Switch the account type. The same page asks the same table, and the database decides what comes back.",
    group: "Account type",
    shows: "What the page shows",
    lock: "Register to see price",
    edit: "Edit",
    rule: "The rule that decided it",
    codeLabel: "Example row-level security policy",
    wordsLead: "In words:",
    words:
      "prices live behind row-level security (a database rule that filters rows by who is asking). A visitor without an account matches no rule and gets nothing back. An approved wholesale account matches the read rule. Staff also match the update rule. Item names and the SQL here are placeholders.",
  },
  ko: {
    roles: [
      { id: "guest", label: "손님", who: "로그인하지 않음 (anon 키)" },
      { id: "wholesale", label: "도매", who: "로그인, 승인된 B2B 계정" },
      { id: "admin", label: "관리자", who: "로그인, 쇼핑몰 직원" },
    ] as { id: Role; label: string; who: string }[],
    items: [
      { name: "예시 상품 A", pack: "50개 한 상자" },
      { name: "예시 상품 B", pack: "20개 한 상자" },
      { name: "예시 상품 C", pack: "100개 한 상자" },
    ],
    result: {
      guest: "데이터베이스가 가격 행을 하나도 돌려주지 않아요. 페이지에는 숫자 대신 가입 안내가 보여요.",
      wholesale: "데이터베이스가 가격 행을 돌려줘요. 페이지에 보이지만 바꿀 수는 없어요.",
      admin: "데이터베이스가 가격 행을 돌려주고 수정도 받아 줘서, 수정 버튼이 나타나요.",
    } as Record<Role, string>,
    tag: "해 보기 · 01",
    title: "카탈로그 하나, 방문자 세 종류",
    intro: "계정 종류를 바꿔 보세요. 같은 페이지가 같은 테이블에 물어보고, 무엇을 돌려줄지는 데이터베이스가 정해요.",
    group: "계정 종류",
    shows: "페이지에 보이는 것",
    lock: "가입하면 가격이 보여요",
    edit: "수정",
    rule: "이렇게 정한 규칙",
    codeLabel: "행 단위 보안 정책 예시",
    wordsLead: "쉽게 말하면:",
    words:
      "가격은 행 단위 보안(RLS, 누가 묻는지에 따라 행을 걸러 주는 데이터베이스 규칙) 뒤에 있어요. 계정이 없는 방문자는 어떤 규칙에도 맞지 않아 아무것도 받지 못해요. 승인된 도매 계정은 읽기 규칙에 맞고, 직원은 수정 규칙에도 맞아요. 상품 이름과 SQL은 예시예요.",
  },
};

const PRICE = "$—.—";

// 줄 번호와 이 줄이 어떤 역할에 해당하는지 (SQL은 언어와 상관없이 그대로)
const sql: { text: string; roles?: Role[] }[] = [
  { text: "-- Example only. Same shape, not the store's real policy." },
  { text: "alter table prices enable row level security;" },
  { text: "" },
  { text: "-- No policy names the anon role, so guests get 0 rows.", roles: ["guest"] },
  { text: "" },
  { text: 'create policy "b2b reads prices" on prices', roles: ["wholesale", "admin"] },
  { text: "  for select to authenticated", roles: ["wholesale", "admin"] },
  { text: "  using (auth.jwt() -> 'app_metadata' ->> 'tier'", roles: ["wholesale", "admin"] },
  { text: "         in ('wholesale', 'admin'));", roles: ["wholesale", "admin"] },
  { text: "" },
  { text: 'create policy "staff edits prices" on prices', roles: ["admin"] },
  { text: "  for update to authenticated", roles: ["admin"] },
  { text: "  using (auth.jwt() -> 'app_metadata' ->> 'tier' = 'admin');", roles: ["admin"] },
];

export function PermissionDemo({ lang = "en" }: { lang?: "en" | "ko" }) {
  const [role, setRole] = useState<Role>("guest");
  const L = T[lang];
  const { roles, items, result } = L;

  return (
    <section className="demo" aria-labelledby="demo-perm-title">
      <div className="demo-head">
        <span className="mono signal">{L.tag}</span>
        <h2 id="demo-perm-title">{L.title}</h2>
        <p className="muted">{L.intro}</p>
      </div>

      <div className="seg" role="radiogroup" aria-label={L.group}>
        {roles.map((r) => (
          <button
            key={r.id}
            role="radio"
            aria-checked={role === r.id}
            className={role === r.id ? "on" : ""}
            onClick={() => setRole(r.id)}
            onKeyDown={(e) => {
              const i = roles.findIndex((x) => x.id === role);
              if (e.key === "ArrowRight" || e.key === "ArrowDown") {
                e.preventDefault();
                setRole(roles[(i + 1) % roles.length].id);
              }
              if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
                e.preventDefault();
                setRole(roles[(i + roles.length - 1) % roles.length].id);
              }
            }}
            tabIndex={role === r.id ? 0 : -1}
          >
            {r.label}
          </button>
        ))}
      </div>
      <p className="mono" style={{ marginTop: 10 }}>{roles.find((r) => r.id === role)?.who}</p>

      <div className="demo-grid">
        <div className="demo-panel" aria-live="polite">
          <span className="mono">{L.shows}</span>
          <ul className="cat">
            {items.map((it) => (
              <li key={it.name}>
                <div>
                  <b>{it.name}</b>
                  <span className="mono">{it.pack}</span>
                </div>
                {role === "guest" ? (
                  <span className="lock">{L.lock}</span>
                ) : (
                  <span className="price">
                    {PRICE}
                    {role === "admin" && <span className="edit">{L.edit}</span>}
                  </span>
                )}
              </li>
            ))}
          </ul>
          <p className="demo-note">{result[role]}</p>
        </div>

        <div className="demo-panel code-panel">
          <span className="mono">{L.rule}</span>
          <pre aria-label={L.codeLabel}>
            {sql.map((l, i) => (
              <code key={i} className={l.roles?.includes(role) ? "hit" : l.roles ? "dim" : ""}>
                {l.text || " "}
              </code>
            ))}
          </pre>
        </div>
      </div>

      <p className="demo-words">
        <b>{L.wordsLead}</b> {L.words}
      </p>
    </section>
  );
}
