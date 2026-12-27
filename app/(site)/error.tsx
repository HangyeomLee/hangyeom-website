"use client";

import { useEffect } from "react";

export default function SiteError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  const ko = typeof document !== "undefined" && document.documentElement.lang === "ko";
  return (
    <main className="wrap" style={{ paddingTop: 96, paddingBottom: 120 }}>
      <h1 className="serif page-title">{ko ? "제 쪽에서 문제가 생겼어요" : "Something broke on my end"}</h1>
      <p className="page-intro">{ko ? "다시 시도하면 대부분 괜찮아져요." : "Trying again usually works."}</p>
      <button type="button" className="btn solid" style={{ marginTop: 28 }} onClick={reset}>{ko ? "다시 시도" : "Try again"}</button>
    </main>
  );
}
