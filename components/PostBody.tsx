// 글 본문. 언어는 사이트 전체 버튼(오른쪽 위)을 따라가요.
export function PostBody({ html, lang }: { html: string; lang: "en" | "ko" }) {
  return <article lang={lang} className={`prose ${lang === "ko" ? "kr" : "en"}`} dangerouslySetInnerHTML={{ __html: html }} />;
}
