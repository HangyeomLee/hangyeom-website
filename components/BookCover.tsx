import { bookTitle, slugOf, type Book } from "@/lib/books";
import covers from "@/lib/covers.json";

export { slugOf };
import type { Lang } from "@/lib/i18n";

// 책 표지. scripts/fetch-covers.ts 가 받아 온 사진(public/covers/, lib/covers.json)이나 books.ts 의 cover 를 써요.
// 사진이 없으면 제목과 작가로 만든 글자 표지를 보여 줘요 (색은 제목으로 정해져서 매번 같아요).
const palette = [
  ["#1f47d6", "#ffffff"],
  ["#0c0c0c", "#f7f7f5"],
  ["#e4e4e0", "#0c0c0c"],
  ["#2b2b29", "#e9e6df"],
  ["#dfe6ff", "#1f47d6"],
  ["#f2efe8", "#2b2b29"],
  ["#5a5a56", "#ffffff"],
];

function pick(s: string) {
  let h = 0;
  for (const ch of s) h = (h * 31 + ch.codePointAt(0)!) >>> 0;
  return palette[h % palette.length];
}

export function BookCover({ book, lang }: { book: Book; lang: Lang }) {
  const title = bookTitle(book, lang);
  const author = lang === "ko" ? book.author.ko : book.author.en;
  const [bg, fg] = pick(book.ko);
  const file = book.cover ?? (covers as Record<string, string>)[slugOf(book.ko)];
  return (
    <figure className="cover" style={{ viewTransitionName: `book-${slugOf(book.ko)}` }}>
      <div className="cover-face" style={{ background: bg, color: fg }}>
        {file ? (
          <img src={`/covers/${file}`} alt={title} loading="lazy" />
        ) : (
          <>
            <span className="cover-title" lang={lang === "en" && book.en ? "en" : "ko"}>{title}</span>
            <span className="cover-author">{author}</span>
          </>
        )}
      </div>
      <figcaption>
        <b lang={lang === "en" && book.en ? "en" : "ko"}>{title}</b>
        <span className="mono">{author}</span>
      </figcaption>
    </figure>
  );
}
