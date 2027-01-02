import { afterEach, describe, expect, it, vi } from "vitest";
import { CREDITS_FROM, STARTS_AT, creditsNow, creditsText } from "../src/credit-changes.js";
import { toolCatalog } from "../src/index.js";

const JOB = "/api/v1/linkedin/job";

afterEach(() => vi.useRealTimers());

describe("announced credit prices", () => {
  it("switch at the date", () => {
    expect(creditsNow(JOB, 30, STARTS_AT - 1)).toBe(30);
    expect(creditsText(JOB, 30, STARTS_AT - 1)).toBe("30 credits (72 from January 31, 2027)");
    expect(creditsNow(JOB, 30, STARTS_AT)).toBe(72);
    expect(creditsText(JOB, 30, STARTS_AT)).toBe("72 credits");
    expect(creditsNow("/api/v1/etsy/search", 2, STARTS_AT)).toBe(2);
  });

  it.each(["/api/v1/qvc/search", "/api/v1/sallybeauty/product"])("%s switches at its own date", (path) => {
    const own = Date.UTC(2027, 0, 10);
    expect(creditsText(path, 1, own - 1)).toBe("1 credit (2 from January 10, 2027)");
    expect([creditsNow(path, 1, own - 1), creditsNow(path, 1, own)]).toEqual([1, 2]);
    expect(creditsNow("/api/v1/redfin/search", 1, own)).toBe(1);
  });

  it.each([
    [STARTS_AT - 1, 30, "Costs 30 credits (72 from January 31, 2027)."],
    [STARTS_AT, 72, "Costs 72 credits."],
  ])("client.tools reports the price of the day (%i)", async (now, credits, text) => {
    vi.useFakeTimers({ toFake: ["Date"], now });
    expect((await toolCatalog.describe("linkedin_job")).credits).toBe(credits);
    expect((await toolCatalog.list("linkedin")).find((t) => t.name === "linkedin_job")!.credits).toBe(credits);
    const [def] = await toolCatalog.definitions({ names: ["linkedin_job"], format: "anthropic" });
    expect((def!.description as string).endsWith(text)).toBe(true);
  });

  it("every change is in the catalog, with both prices in the description", async () => {
    vi.useFakeTimers({ toFake: ["Date"], now: Date.UTC(2027, 0, 10) - 1 });
    for (const { name } of await toolCatalog.list()) {
      const t = await toolCatalog.describe(name);
      const next = CREDITS_FROM[t.path];
      if (next === undefined) continue;
      expect(next, t.path).toBeGreaterThan(t.credits);
      expect(t.description, t.path).toContain(creditsText(t.path, t.credits));
    }
    // These two moved to v2 in the SDK, where the price stays.
    expect(CREDITS_FROM["/api/v2/youtube/transcript"]).toBeUndefined();
    expect(CREDITS_FROM["/api/v2/youtube/channel"]).toBeUndefined();
  });
});
