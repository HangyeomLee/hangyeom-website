"use client";

import { useEffect, useState } from "react";

// 글 화면 도구: 코드 블록에 복사 버튼을 붙이고, 링크 복사 버튼을 보여 줘요.
export function PostTools({ copyLabel, copiedLabel, codeLabel }: { copyLabel: string; copiedLabel: string; codeLabel: string }) {
  const [done, setDone] = useState(false);
  useEffect(() => {
    document.querySelectorAll<HTMLPreElement>(".prose pre").forEach((pre) => {
      if (pre.querySelector(".code-copy")) return;
      const b = document.createElement("button");
      b.type = "button";
      b.className = "code-copy mono";
      b.textContent = codeLabel;
      b.onclick = async () => {
        try {
          await navigator.clipboard.writeText(pre.innerText.replace(codeLabel, "").trim());
          b.textContent = copiedLabel;
          setTimeout(() => (b.textContent = codeLabel), 1500);
        } catch {}
      };
      pre.appendChild(b);
    });
  }, [codeLabel, copiedLabel]);
  return (
    <button
      type="button"
      className="link-copy mono"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(window.location.href);
          setDone(true);
          setTimeout(() => setDone(false), 1500);
        } catch {}
      }}
    >
      {done ? copiedLabel : copyLabel}
    </button>
  );
}
