import Link from "next/link";
import { getLang } from "@/lib/i18n";

export default async function NotFound() {
  const ko = (await getLang()) === "ko";
  return (
    <main className="wrap" style={{ paddingTop: 96, paddingBottom: 120 }}>
      <span className="mono signal">404</span>
      <h1 className="serif page-title">{ko ? "여기엔 페이지가 없어요" : "This page isn’t here"}</h1>
      <p className="page-intro">{ko ? "옮겨졌거나, 처음부터 없던 주소예요." : "Either it moved or it never existed. Both happen."}</p>
      <Link href="/" className="btn solid" style={{ marginTop: 28 }}>{ko ? "처음으로" : "Back to home"}</Link>
    </main>
  );
}
