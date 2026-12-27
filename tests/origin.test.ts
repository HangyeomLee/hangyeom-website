import { describe, expect, it } from "vitest";
import { isSameOrigin } from "@/lib/origin";

function req(headers: Record<string, string>) {
  return new Request("http://localhost/api/posts", { method: "POST", headers });
}

describe("isSameOrigin", () => {
  it("allows a matching Origin and Host", () => {
    expect(isSameOrigin(req({ origin: "https://example.com", host: "example.com" }))).toBe(true);
  });
  it("prefers x-forwarded-host over host", () => {
    expect(
      isSameOrigin(req({ origin: "https://example.com", host: "internal:3000", "x-forwarded-host": "example.com" })),
    ).toBe(true);
  });
  it("rejects a cross-site Origin", () => {
    expect(isSameOrigin(req({ origin: "https://evil.test", host: "example.com" }))).toBe(false);
  });
  it("rejects a malformed or opaque Origin", () => {
    expect(isSameOrigin(req({ origin: "null", host: "example.com" }))).toBe(false);
  });
  it("allows requests without an Origin header (non-browser clients)", () => {
    expect(isSameOrigin(req({ host: "example.com" }))).toBe(true);
  });
});
