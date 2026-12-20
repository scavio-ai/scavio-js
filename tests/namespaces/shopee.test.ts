import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Scavio } from "../../src/index.js";

const CALLS: [method: string, path: string, body: Record<string, unknown>][] = [
  ["search", "search", {"query": "wireless earbuds", "country": "sg", "limit": 40}],
  ["product", "product", {"url": "https://shopee.sg/product/1175473958/28152111233"}],
  ["productSpecs", "product/specs", {"shop_id": "1175473958", "item_id": "28152111233", "country": "sg"}],
  ["reviews", "reviews", {"url": "https://shopee.sg/product/1175473958/28152111233", "rating": 5}],
  ["shop", "shop", {"shop": "crysvia.sg", "country": "sg"}],
  ["categories", "categories", {"country": "tw"}],
  ["trending", "trending", {"country": "my"}],
  ["suggestions", "suggestions", {"query": "wireless", "country": "sg"}],
];

describe("shopee namespace", () => {
  let client: Scavio;
  beforeEach(() => {
    client = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50 });
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: () => Promise.resolve({ data: {} }) } as Response));
  });
  afterEach(() => vi.unstubAllGlobals());

  it.each(CALLS)("shopee.%s posts to %s", async (method, path, body) => {
    await (client.shopee as unknown as Record<string, (o: object) => Promise<unknown>>)[method]!(body);
    const [url, init] = vi.mocked(fetch).mock.calls[0]!;
    expect(url).toBe(`https://api.scavio.dev/api/v1/shopee/${path}`);
    expect(JSON.parse((init as RequestInit).body as string)).toEqual(body);
  });

  it("covers every method", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.shopee)).filter((m) => m !== "constructor" && m !== "post");
    expect(methods.sort()).toEqual(CALLS.map((c) => c[0]).sort());
  });
});
