import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Scavio, TEMU_TIMEOUT } from "../../src/index.js";

const CALLS: [method: string, path: string, body: Record<string, unknown>][] = [
  ["search", "search", { query: "yoga mat", sort_by: "price_asc" }],
  ["product", "product", { url: "https://www.temu.com/goods.html?goods_id=601099519151014" }],
  ["product", "product", { product_id: "601099519151014" }],
];

describe("temu namespace", () => {
  let client: Scavio;
  beforeEach(() => {
    client = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50 });
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: () => Promise.resolve({ data: {} }) } as Response));
  });
  afterEach(() => vi.unstubAllGlobals());

  it.each(CALLS)("temu.%s posts to %s", async (method, path, body) => {
    await (client.temu as unknown as Record<string, (o: object) => Promise<unknown>>)[method]!(body);
    const [url, init] = vi.mocked(fetch).mock.calls[0]!;
    expect(url).toBe(`https://api.scavio.dev/api/v1/temu/${path}`);
    expect(JSON.parse((init as RequestInit).body as string)).toEqual(body);
  });

  it("covers every method", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.temu)).filter((m) => m !== "constructor" && m !== "post");
    expect(methods.sort()).toEqual([...new Set(CALLS.map((c) => c[0]))].sort());
  });

  it("raises the timeout to 100 s", async () => {
    const post = vi.spyOn(client, "_post");
    await client.temu.search({ query: "yoga mat" });
    expect(TEMU_TIMEOUT).toBe(100_000);
    expect(post.mock.calls[0]![3]).toBe(TEMU_TIMEOUT);
  });
});
