import { describe, expect, it } from "vitest";
import { createRateLimiter } from "@/lib/rate-limit";

describe("createRateLimiter", () => {
  it("blocks after max failures within the window", () => {
    const l = createRateLimiter(3, 1000);
    for (let i = 0; i < 3; i++) l.recordFailure("ip", 0);
    expect(l.isBlocked("ip", 500)).toBe(true);
    expect(l.isBlocked("other", 500)).toBe(false);
  });
  it("unblocks once failures age out", () => {
    const l = createRateLimiter(2, 1000);
    l.recordFailure("ip", 0);
    l.recordFailure("ip", 0);
    expect(l.isBlocked("ip", 1001)).toBe(false);
  });
  it("reset clears failures", () => {
    const l = createRateLimiter(1, 1000);
    l.recordFailure("ip", 0);
    l.reset("ip");
    expect(l.isBlocked("ip", 1)).toBe(false);
  });
});
