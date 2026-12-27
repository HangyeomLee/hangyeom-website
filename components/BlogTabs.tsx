import Link from "next/link";

// 블로그 안의 두 칸: 글 / 책장. 지금 칸 밑에 파란 막대가 있고, 칸을 바꾸면 막대가 미끄러지듯 옮겨 가요.
export function BlogTabs({ active, posts, books }: { active: "posts" | "books"; posts: string; books: string }) {
  return (
    <nav className="blog-tabs" aria-label="Blog sections">
      <Link href="/blog" aria-current={active === "posts" ? "page" : undefined}>
        {posts}
        {active === "posts" && <i className="tab-bar" style={{ viewTransitionName: "blog-tab-bar" }} />}
      </Link>
      <Link href="/blog/books" aria-current={active === "books" ? "page" : undefined}>
        {books}
        {active === "books" && <i className="tab-bar" style={{ viewTransitionName: "blog-tab-bar" }} />}
      </Link>
    </nav>
  );
}
