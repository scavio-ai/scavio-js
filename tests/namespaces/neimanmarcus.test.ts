import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Scavio, NEIMANMARCUS_TIMEOUT } from "../../src/index.js";

const CALLS: [method: string, path: string, body: Record<string, unknown>][] = [
  ["search", "search", { query: "dress", sort_by: "relevance", page: 1 }],
  ["category", "category", { category: "c/sale-all-sale-cat56750744", sort_by: "price_asc", page: 1 }],
  ["product", "product", { url: "https://www.neimanmarcus.com/p/cinq-a-sept-emin-stripe-sleeveless-a-line-midi-dress-prod288030125" }],
  ["product", "product", { product_id: "prod288030125" }],
];

describe("neimanmarcus namespace", () => {
  let client: Scavio;
  beforeEach(() => {
    client = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50 });
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: () => Promise.resolve({ data: {} }) } as Response));
  });
  afterEach(() => vi.unstubAllGlobals());

  it.each(CALLS)("neimanmarcus.%s posts to %s", async (method, path, body) => {
    await (client.neimanmarcus as unknown as Record<string, (o: object) => Promise<unknown>>)[method]!(body);
    const [url, init] = vi.mocked(fetch).mock.calls[0]!;
    expect(url).toBe(`https://api.scavio.dev/api/v1/neimanmarcus/${path}`);
    expect(JSON.parse((init as RequestInit).body as string)).toEqual(body);
  });

  it("covers every method", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.neimanmarcus)).filter((m) => m !== "constructor" && m !== "post");
    expect(methods.sort()).toEqual([...new Set(CALLS.map((c) => c[0]))].sort());
  });

  it.each(CALLS)("%s raises the timeout to 100 s", async (method, _path, body) => {
    const post = vi.spyOn(client, "_post");
    await (client.neimanmarcus as unknown as Record<string, (o: object) => Promise<unknown>>)[method]!(body);
    expect(NEIMANMARCUS_TIMEOUT).toBe(100_000);
    expect(post.mock.calls[0]![3]).toBe(NEIMANMARCUS_TIMEOUT);
  });
});
