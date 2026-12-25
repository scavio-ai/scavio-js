import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Scavio, COLUMBIA_TIMEOUT } from "../../src/index.js";

const CALLS: [method: string, path: string, body: Record<string, unknown>][] = [
  ["search", "search", { query: "jacket", sort_by: "relevance", page: 1 }],
  ["category", "category", { category: "c/womens-jackets", sort_by: "price_asc", page: 1 }],
  ["product", "product", { url: "https://www.columbia.com/p/womens-powder-lite-ii-hooded-jacket-2089391.html" }],
  ["product", "product", { product_id: "2089391" }],
];

describe("columbia namespace", () => {
  let client: Scavio;
  beforeEach(() => {
    client = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50 });
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: () => Promise.resolve({ data: {} }) } as Response));
  });
  afterEach(() => vi.unstubAllGlobals());

  it.each(CALLS)("columbia.%s posts to %s", async (method, path, body) => {
    await (client.columbia as unknown as Record<string, (o: object) => Promise<unknown>>)[method]!(body);
    const [url, init] = vi.mocked(fetch).mock.calls[0]!;
    expect(url).toBe(`https://api.scavio.dev/api/v1/columbia/${path}`);
    expect(JSON.parse((init as RequestInit).body as string)).toEqual(body);
  });

  it("covers every method", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.columbia)).filter((m) => m !== "constructor" && m !== "post");
    expect(methods.sort()).toEqual([...new Set(CALLS.map((c) => c[0]))].sort());
  });

  it.each(CALLS)("%s raises the timeout to 100 s", async (method, _path, body) => {
    const post = vi.spyOn(client, "_post");
    await (client.columbia as unknown as Record<string, (o: object) => Promise<unknown>>)[method]!(body);
    expect(COLUMBIA_TIMEOUT).toBe(100_000);
    expect(post.mock.calls[0]![3]).toBe(COLUMBIA_TIMEOUT);
  });
});
