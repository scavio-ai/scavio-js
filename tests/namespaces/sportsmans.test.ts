import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Scavio, SPORTSMANS_TIMEOUT } from "../../src/index.js";

const CALLS: [method: string, path: string, body: Record<string, unknown>][] = [
  ["search", "search", { query: "tent", sort_by: "top_rated", page: 2 }],
  ["category", "category", { category: "camping-gear-supplies/tents-shelters/tents/c/cat100834", sort_by: "sale", page: 1 }],
  ["product", "product", { url: "https://www.sportsmans.com/footwear-outdoor-casual-men-women-youth/mens-winter-boots/tamarack-mens-tundra-ii-waterproof-winter-boots/p/p201543" }],
  ["product", "product", { product_id: "p201543" }],
  ["clearance", "clearance", { department: "footwear", sort_by: "newest", page: 1 }],
  ["stores", "stores", { state: "UT" }],
  ["stores", "stores", { url: "https://stores.sportsmans.com/sportsmans-warehouse/us/ut/saratoga-springs/851-n.-redwood-rd" }],
];

describe("sportsmans namespace", () => {
  let client: Scavio;
  beforeEach(() => {
    client = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50 });
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: () => Promise.resolve({ data: {} }) } as Response));
  });
  afterEach(() => vi.unstubAllGlobals());

  it.each(CALLS)("sportsmans.%s posts to %s", async (method, path, body) => {
    await (client.sportsmans as unknown as Record<string, (o: object) => Promise<unknown>>)[method]!(body);
    const [url, init] = vi.mocked(fetch).mock.calls[0]!;
    expect(url).toBe(`https://api.scavio.dev/api/v1/sportsmans/${path}`);
    expect(JSON.parse((init as RequestInit).body as string)).toEqual(body);
  });

  it("covers every method", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.sportsmans)).filter((m) => m !== "constructor" && m !== "post");
    expect(methods.sort()).toEqual([...new Set(CALLS.map((c) => c[0]))].sort());
  });

  it.each(CALLS)("%s raises the timeout to 100 s", async (method, _path, body) => {
    const post = vi.spyOn(client, "_post");
    await (client.sportsmans as unknown as Record<string, (o: object) => Promise<unknown>>)[method]!(body);
    expect(SPORTSMANS_TIMEOUT).toBe(100_000);
    expect(post.mock.calls[0]![3]).toBe(SPORTSMANS_TIMEOUT);
  });
});
