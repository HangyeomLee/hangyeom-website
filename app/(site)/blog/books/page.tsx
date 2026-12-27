import type { Metadata } from "next";
import { books, type Shelf } from "@/lib/books";
import { getLang, t } from "@/lib/i18n";
import { PageTurn } from "@/components/PageTurn";
import { BlogTabs } from "@/components/BlogTabs";
import { BookCover } from "@/components/BookCover";

export async function generateMetadata(): Promise<Metadata> {
  const ui = t(await getLang());
  return { title: ui.blog.tabBooks, description: ui.library.intro, alternates: { canonical: "/blog/books" } };
}

const order: Shelf[] = ["novel", "thinking", "behavior"];

export default async function Bookshelf() {
  const lang = await getLang();
  const ui = t(lang);
  const L = ui.library;
  const reading = books.filter((b) => b.status === "reading");
  const read = books.filter((b) => b.status === "read");

  return (
    <PageTurn>
      <main className="wrap library" style={{ paddingTop: 64, paddingBottom: 96 }}>
        <div className="split">
          <div style={{ paddingTop: 14, display: "flex", flexDirection: "column", gap: 6 }}>
            <span className="mono signal">{L.label}</span>
            <span className="mono">{L.count(books.length)}</span>
          </div>
          <div>
            <h1 className="serif ink-in page-title">{ui.blog.tabBooks}</h1>
            <p className="rise-2 page-intro">{L.intro}</p>
            <BlogTabs active="books" posts={ui.blog.tabPosts} books={ui.blog.tabBooks} />
          </div>
        </div>

        <section className="shelf split" aria-labelledby="reading-now">
          <h2 id="reading-now" className="mono signal shelf-title">{L.readingNow}</h2>
          <div className="covers now">
            {reading.map((b) => (
              <BookCover key={b.ko} book={b} lang={lang} />
            ))}
          </div>
        </section>

        {order.map((shelf) => {
          const list = read.filter((b) => b.shelf === shelf);
          if (list.length === 0) return null;
          return (
            <section key={shelf} className="shelf split" aria-labelledby={`shelf-${shelf}`}>
              <h2 id={`shelf-${shelf}`} className="mono shelf-title">
                {L.shelves[shelf]} · {L.count(list.length)}
              </h2>
              <div className="covers">
                {list.map((b, i) => (
                  <div key={b.ko} className="cover-slot" style={{ "--i": i } as React.CSSProperties}>
                    <BookCover book={b} lang={lang} />
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </main>
    </PageTurn>
  );
}
