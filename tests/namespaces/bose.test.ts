import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Scavio, BOSE_TIMEOUT } from "../../src/index.js";

const CALLS: [method: string, path: string, body: Record<string, unknown>][] = [
  ["search", "search", { query: "speaker", sort_by: "relevance", page: 1 }],
  ["category", "category", { category: "c/headphones", sort_by: "name_asc", page: 1 }],
  ["product", "product", { url: "https://www.bose.com/p/headphones/bose-quietcomfort-headphones-2nd-gen/QC2G-HEADPHONEARN.html" }],
  ["product", "product", { product_id: "QC2G-HEADPHONEARN" }],
];

describe("bose namespace", () => {
  let client: Scavio;
  beforeEach(() => {
    client = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50 });
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: () => Promise.resolve({ data: {} }) } as Response));
  });
  afterEach(() => vi.unstubAllGlobals());

  it.each(CALLS)("bose.%s posts to %s", async (method, path, body) => {
    await (client.bose as unknown as Record<string, (o: object) => Promise<unknown>>)[method]!(body);
    const [url, init] = vi.mocked(fetch).mock.calls[0]!;
    expect(url).toBe(`https://api.scavio.dev/api/v1/bose/${path}`);
    expect(JSON.parse((init as RequestInit).body as string)).toEqual(body);
  });

  it("covers every method", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.bose)).filter((m) => m !== "constructor" && m !== "post");
    expect(methods.sort()).toEqual([...new Set(CALLS.map((c) => c[0]))].sort());
  });

  it.each(CALLS)("%s raises the timeout to 100 s", async (method, _path, body) => {
    const post = vi.spyOn(client, "_post");
    await (client.bose as unknown as Record<string, (o: object) => Promise<unknown>>)[method]!(body);
    expect(BOSE_TIMEOUT).toBe(100_000);
    expect(post.mock.calls[0]![3]).toBe(BOSE_TIMEOUT);
  });
});
