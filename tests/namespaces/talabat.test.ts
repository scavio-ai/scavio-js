import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Scavio, TALABAT_TIMEOUT } from "../../src/index.js";

const CALLS: [method: string, body: Record<string, unknown>][] = [
  ["areas", { city: "dubai", language: "ar" }],
  ["stores", { area_id: 1207, cuisine: "pizza", page: 2, language: "en" }],
  ["stores", { url: "https://www.talabat.com/uae/restaurants/1207/al-quoz-1" }],
  ["store", { url: "https://www.talabat.com/uae/restaurant/643028/oregano?aid=1207" }],
  ["store", { store_id: "643028", language: "ar" }],
];

describe("talabat namespace", () => {
  let client: Scavio;
  beforeEach(() => {
    client = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50 });
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: () => Promise.resolve({ data: {} }) } as Response));
  });
  afterEach(() => vi.unstubAllGlobals());

  it.each(CALLS)("talabat.%s posts its body", async (method, body) => {
    await (client.talabat as unknown as Record<string, (o: object) => Promise<unknown>>)[method]!(body);
    const [url, init] = vi.mocked(fetch).mock.calls[0]!;
    expect(url).toBe(`https://api.scavio.dev/api/v1/talabat/${method}`);
    expect(JSON.parse((init as RequestInit).body as string)).toEqual(body);
  });

  it("covers every method", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.talabat)).filter((m) => m !== "constructor" && m !== "post");
    expect(methods.sort()).toEqual([...new Set(CALLS.map((c) => c[0]))].sort());
  });

  it.each(CALLS)("%s raises the timeout to 100 s", async (method, body) => {
    const post = vi.spyOn(client, "_post");
    await (client.talabat as unknown as Record<string, (o: object) => Promise<unknown>>)[method]!(body);
    expect(TALABAT_TIMEOUT).toBe(100_000);
    expect(post.mock.calls[0]![3]).toBe(TALABAT_TIMEOUT);
  });

  it("areas works without options", async () => {
    await client.talabat.areas();
    expect(JSON.parse((vi.mocked(fetch).mock.calls[0]![1] as RequestInit).body as string)).toEqual({});
  });
});
