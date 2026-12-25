import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Scavio, SKECHERS_TIMEOUT } from "../../src/index.js";

const CALLS: [method: string, path: string, body: Record<string, unknown>][] = [
  ["search", "search", { query: "sandals", sort_by: "relevance", page: 1 }],
  ["category", "category", { category: "women/shoes", sort_by: "price_asc", page: 1 }],
  ["product", "product", { url: "https://www.skechers.com/go-walk-arch-fit-2.0-sandal---exhilarate/140876_NAT.html" }],
  ["product", "product", { product_id: "140876_NAT" }],
];

describe("skechers namespace", () => {
  let client: Scavio;
  beforeEach(() => {
    client = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50 });
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: () => Promise.resolve({ data: {} }) } as Response));
  });
  afterEach(() => vi.unstubAllGlobals());

  it.each(CALLS)("skechers.%s posts to %s", async (method, path, body) => {
    await (client.skechers as unknown as Record<string, (o: object) => Promise<unknown>>)[method]!(body);
    const [url, init] = vi.mocked(fetch).mock.calls[0]!;
    expect(url).toBe(`https://api.scavio.dev/api/v1/skechers/${path}`);
    expect(JSON.parse((init as RequestInit).body as string)).toEqual(body);
  });

  it("covers every method", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.skechers)).filter((m) => m !== "constructor" && m !== "post");
    expect(methods.sort()).toEqual([...new Set(CALLS.map((c) => c[0]))].sort());
  });

  it.each(CALLS)("%s raises the timeout to 100 s", async (method, _path, body) => {
    const post = vi.spyOn(client, "_post");
    await (client.skechers as unknown as Record<string, (o: object) => Promise<unknown>>)[method]!(body);
    expect(SKECHERS_TIMEOUT).toBe(100_000);
    expect(post.mock.calls[0]![3]).toBe(SKECHERS_TIMEOUT);
  });
});
