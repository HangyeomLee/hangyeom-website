import { describe, expect, it } from "vitest";
import { extractExcerpt, readingTimeMinutes } from "@/lib/posts";

describe("readingTimeMinutes", () => {
  it("is at least 1 minute", () => expect(readingTimeMinutes("hi")).toBe(1));
  it("rounds up per 200 words", () => {
    expect(readingTimeMinutes("word ".repeat(201))).toBe(2);
  });
});

describe("extractExcerpt", () => {
  it("strips html tags", () => {
    expect(extractExcerpt("<p>Hello <strong>world</strong></p>")).toBe("Hello world");
  });
  it("strips markdown syntax", () => {
    expect(extractExcerpt("# Title\n\n**bold** `code`")).toBe("Title bold code");
  });
  it("truncates to 180 chars", () => {
    expect(extractExcerpt("a".repeat(500))).toHaveLength(180);
  });
});
