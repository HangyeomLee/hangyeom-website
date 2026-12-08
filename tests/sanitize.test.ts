import { describe, expect, it } from "vitest";
import { sanitizePostHtml } from "@/lib/sanitize";

describe("sanitizePostHtml", () => {
  it("removes scripts, handlers and javascript: links", () => {
    const out = sanitizePostHtml('<p onclick="x()">a</p><script>alert(1)</script><a href="javascript:alert(1)">l</a>');
    expect(out).not.toMatch(/script|onclick|javascript/);
  });
  it("keeps language classes on code blocks", () => {
    const html = '<pre class="language-ts"><code class="language-ts">x</code></pre>';
    expect(sanitizePostHtml(html)).toBe(html);
  });
  it("keeps https images and drops http ones", () => {
    expect(sanitizePostHtml('<img src="https://a.supabase.co/x.png" alt="a">')).toContain("src=");
    expect(sanitizePostHtml('<img src="http://a/x.png">')).not.toContain("src=");
  });
});
