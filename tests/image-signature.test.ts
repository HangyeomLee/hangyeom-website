import { describe, expect, it } from "vitest";
import { IMAGE_TYPES, matchesImageSignature } from "@/lib/image-signature";

const png = Uint8Array.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0]);
const jpg = Uint8Array.from([0xff, 0xd8, 0xff, 0xe0]);
const gif = Uint8Array.from([0x47, 0x49, 0x46, 0x38, 0x39, 0x61]);
const webp = Uint8Array.from([0x52, 0x49, 0x46, 0x46, 0, 0, 0, 0, 0x57, 0x45, 0x42, 0x50]);

describe("matchesImageSignature", () => {
  it("accepts matching signatures", () => {
    expect(matchesImageSignature("image/png", png)).toBe(true);
    expect(matchesImageSignature("image/jpeg", jpg)).toBe(true);
    expect(matchesImageSignature("image/gif", gif)).toBe(true);
    expect(matchesImageSignature("image/webp", webp)).toBe(true);
  });
  it("rejects mismatched or text content", () => {
    expect(matchesImageSignature("image/png", jpg)).toBe(false);
    expect(matchesImageSignature("image/png", new TextEncoder().encode("<svg></svg>"))).toBe(false);
  });
  it("rejects svg and unknown types", () => {
    expect(matchesImageSignature("image/svg+xml", png)).toBe(false);
    expect("image/svg+xml" in IMAGE_TYPES).toBe(false);
  });
});
