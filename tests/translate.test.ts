import { afterEach, describe, expect, it, vi } from "vitest";
import { chunkHtml, otherLang, sourceHash, translatePost } from "@/lib/translate";
import { detectLang } from "@/lib/post-translation";

vi.mock("next/cache", () => ({ unstable_cache: (fn: unknown) => fn, revalidateTag: vi.fn(), revalidatePath: () => {} }));

describe("chunkHtml", () => {
  it("keeps whole blocks and never splits a <pre>", () => {
    const pre = `<pre><code>${"x\n".repeat(50)}</code></pre>`;
    const html = `<p>${"a".repeat(40)}</p>${pre}<p>${"b".repeat(40)}</p><h2>Head</h2><ul><li>1</li><li>2</li></ul>`;
    const chunks = chunkHtml(html, 60);
    expect(chunks.join("")).toBe(html);
    expect(chunks.some((c) => c.includes(pre))).toBe(true);
    for (const c of chunks) expect(c.split("<pre>").length).toBe(c.split("</pre>").length);
  });
  it("returns one chunk for short posts", () => {
    expect(chunkHtml("<p>hi</p><p>there</p>")).toEqual(["<p>hi</p><p>there</p>"]);
  });
});

describe("detectLang", () => {
  it("detects Korean and English", () => {
    expect(detectLang("글을 적는다는 것", "<p>나는 어릴때부터 책을 많이 읽어 왔다.</p>")).toBe("ko");
    expect(detectLang("The Order I Almost Deleted", "<p>The request was simple.</p>")).toBe("en");
    expect(detectLang("E-commerce [ep. 1]", "<p>도전의 시작 Butterfly Fashion Trading이라는 회사를 다니게 되었다. 이곳은 잡화 상품을 파는 곳이다.</p>")).toBe("ko");
  });
});

describe("translatePost", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  function mockApi(reply: (body: { messages: { role: string; content: string }[] }) => string) {
    const calls: unknown[] = [];
    vi.stubGlobal("fetch", vi.fn(async (_url: string, init: RequestInit) => {
      const body = JSON.parse(String(init.body));
      calls.push(body);
      return new Response(JSON.stringify({ choices: [{ message: { content: reply(body) } }] }), { status: 200 });
    }));
    return calls;
  }

  const post = { title: "Two Charges", content: "<p>Hello</p>", lang: "en" as const, translations: {} };

  it("translates title and body with thinking off, and sanitizes the output", async () => {
    vi.stubEnv("NVIDIA_API_KEY", "test-key");
    const calls = mockApi((b) =>
      b.messages[0].content.includes("title") ? "두 번의 청구" : "```html\n<p>안녕</p><script>x()</script>\n```",
    );
    const r = await translatePost(post);
    expect(r.status).toBe("done");
    if (r.status !== "done") return;
    expect(r.lang).toBe("ko");
    expect(r.translation.title).toBe("두 번의 청구");
    expect(r.translation.content).toBe("<p>안녕</p>");
    expect(r.translation.sourceHash).toBe(sourceHash(post.title, post.content));
    const first = calls[0] as { model: string; chat_template_kwargs: unknown };
    expect(first.model).toBe("nvidia/nemotron-3-ultra-550b-a55b");
    expect(first.chat_template_kwargs).toEqual({ enable_thinking: false });
  });

  it("skips when the translation is up to date", async () => {
    const t = { title: "t", content: "c", excerpt: "", model: "m", translatedAt: "", sourceHash: sourceHash(post.title, post.content) };
    expect((await translatePost({ ...post, translations: { ko: t } })).status).toBe("skipped");
  });

  it("keeps a hand-written translation and only fills a missing title", async () => {
    vi.stubEnv("NVIDIA_API_KEY", "test-key");
    const calls = mockApi(() => "두 번의 청구");
    const original = { title: "Two Charges", content: "<p>직접 쓴 글</p>", excerpt: "", model: "original", translatedAt: "" };
    const r = await translatePost({ ...post, translations: { ko: original } });
    expect(calls).toHaveLength(1);
    expect(r.status === "done" && r.translation.content).toBe("<p>직접 쓴 글</p>");
    expect(r.status === "done" && r.translation.title).toBe("두 번의 청구");
  });

  it("surfaces API errors", async () => {
    vi.stubEnv("NVIDIA_API_KEY", "test-key");
    vi.stubGlobal("fetch", vi.fn(async () => new Response("rate limited", { status: 429 })));
    await expect(translatePost(post)).rejects.toThrow("NVIDIA API 429");
  });

  it("maps languages both ways", () => {
    expect(otherLang("en")).toBe("ko");
    expect(otherLang("ko")).toBe("en");
  });
});
