"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import type { Lang } from "@/lib/i18n";

// 누르면 쿠키(lang)를 바꾸고 서버에서 화면을 다시 그려요. 주소는 그대로예요.
export function LangToggle({ lang, label }: { lang: Lang; label: string }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const set = (next: Lang) => {
    if (next === lang) return;
    document.cookie = `lang=${next}; path=/; max-age=31536000; samesite=lax`;
    start(() => router.refresh());
  };
  return (
    <div role="group" aria-label={label} className="lang-toggle" aria-busy={pending}>
      <button type="button" aria-pressed={lang === "en"} onClick={() => set("en")} lang="en">
        EN
      </button>
      <button type="button" aria-pressed={lang === "ko"} onClick={() => set("ko")} lang="ko">
        한국어
      </button>
    </div>
  );
}
