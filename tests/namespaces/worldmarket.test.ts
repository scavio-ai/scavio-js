import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Scavio, WORLDMARKET_TIMEOUT } from "../../src/index.js";

const CALLS: [method: string, path: string, body: Record<string, unknown>][] = [
  ["search", "search", { query: "coffee mug", sort_by: "relevance", page: 1 }],
  ["category", "category", { category: "c/rugs/rugs-by-style/wool-rugs", sort_by: "price_asc", page: 1 }],
  ["product", "product", { url: "https://www.worldmarket.com/p/bistro-distressed-wood-dining-chair-set-of-2-10360.html" }],
  ["product", "product", { product_id: "10360" }],
];

describe("worldmarket namespace", () => {
  let client: Scavio;
  beforeEach(() => {
    client = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50 });
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: () => Promise.resolve({ data: {} }) } as Response));
  });
  afterEach(() => vi.unstubAllGlobals());

  it.each(CALLS)("worldmarket.%s posts to %s", async (method, path, body) => {
    await (client.worldmarket as unknown as Record<string, (o: object) => Promise<unknown>>)[method]!(body);
    const [url, init] = vi.mocked(fetch).mock.calls[0]!;
    expect(url).toBe(`https://api.scavio.dev/api/v1/worldmarket/${path}`);
    expect(JSON.parse((init as RequestInit).body as string)).toEqual(body);
  });

  it("covers every method", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.worldmarket)).filter((m) => m !== "constructor" && m !== "post");
    expect(methods.sort()).toEqual([...new Set(CALLS.map((c) => c[0]))].sort());
  });

  it.each(CALLS)("%s raises the timeout to 100 s", async (method, _path, body) => {
    const post = vi.spyOn(client, "_post");
    await (client.worldmarket as unknown as Record<string, (o: object) => Promise<unknown>>)[method]!(body);
    expect(WORLDMARKET_TIMEOUT).toBe(100_000);
    expect(post.mock.calls[0]![3]).toBe(WORLDMARKET_TIMEOUT);
  });
});
