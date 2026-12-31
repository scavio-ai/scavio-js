import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Scavio, BOOTBARN_TIMEOUT } from "../../src/index.js";

const CALLS: [method: string, path: string, body: Record<string, unknown>][] = [
  ["search", "search", { query: "ariat boots", sort_by: "best_sellers", page: 2 }],
  ["category", "category", { category: "mens/boots-shoes", sort_by: "customer_favorites", page: 1 }],
  ["product", "product", { url: "https://www.bootbarn.com/ariat-mens-booker-chelsea-boots---square-toe/2000293990.html" }],
  ["product", "product", { product_id: "2000293990" }],
  ["clearance", "clearance", { sort_by: "newest", page: 1 }],
  ["stores", "stores", { zip: "84045", radius_miles: 100 }],
  ["storeStock", "store-stock", { sku: "36459600037", zip: "84045" }],
  ["storeStock", "store-stock", { sku: "36459600037", store_id: "0287" }],
];

describe("bootbarn namespace", () => {
  let client: Scavio;
  beforeEach(() => {
    client = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50 });
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: () => Promise.resolve({ data: {} }) } as Response));
  });
  afterEach(() => vi.unstubAllGlobals());

  it.each(CALLS)("bootbarn.%s posts to %s", async (method, path, body) => {
    await (client.bootbarn as unknown as Record<string, (o: object) => Promise<unknown>>)[method]!(body);
    const [url, init] = vi.mocked(fetch).mock.calls[0]!;
    expect(url).toBe(`https://api.scavio.dev/api/v1/bootbarn/${path}`);
    expect(JSON.parse((init as RequestInit).body as string)).toEqual(body);
  });

  it("covers every method", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.bootbarn)).filter((m) => m !== "constructor" && m !== "post");
    expect(methods.sort()).toEqual([...new Set(CALLS.map((c) => c[0]))].sort());
  });

  it.each(CALLS)("%s raises the timeout to 100 s", async (method, _path, body) => {
    const post = vi.spyOn(client, "_post");
    await (client.bootbarn as unknown as Record<string, (o: object) => Promise<unknown>>)[method]!(body);
    expect(BOOTBARN_TIMEOUT).toBe(100_000);
    expect(post.mock.calls[0]![3]).toBe(BOOTBARN_TIMEOUT);
  });

  it("clearance works without options", async () => {
    await client.bootbarn.clearance();
    expect(JSON.parse((vi.mocked(fetch).mock.calls[0]![1] as RequestInit).body as string)).toEqual({});
  });
});
