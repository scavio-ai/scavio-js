import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Scavio, DOORDASH_TIMEOUT } from "../../src/index.js";

const CALLS: [method: string, body: Record<string, unknown>][] = [
  ["stores", { city: "Phoenix, AZ", cuisine: "mexican" }],
  ["stores", { city: "phoenix-az" }],
  ["store", { url: "https://www.doordash.com/store/rainbow-donuts-phoenix-2160069/" }],
  ["store", { store_id: "2160069" }],
  ["store", { store_id: 2160069 }],
];

describe("doordash namespace", () => {
  let client: Scavio;
  beforeEach(() => {
    client = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50 });
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: () => Promise.resolve({ data: {} }) } as Response));
  });
  afterEach(() => vi.unstubAllGlobals());

  it.each(CALLS)("doordash.%s posts its body", async (method, body) => {
    await (client.doordash as unknown as Record<string, (o: object) => Promise<unknown>>)[method]!(body);
    const [url, init] = vi.mocked(fetch).mock.calls[0]!;
    expect(url).toBe(`https://api.scavio.dev/api/v1/doordash/${method}`);
    expect(JSON.parse((init as RequestInit).body as string)).toEqual(body);
  });

  it("covers every method", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.doordash)).filter((m) => m !== "constructor" && m !== "post");
    expect(methods.sort()).toEqual([...new Set(CALLS.map((c) => c[0]))].sort());
  });

  it.each(CALLS)("%s raises the timeout to 100 s", async (method, body) => {
    const post = vi.spyOn(client, "_post");
    await (client.doordash as unknown as Record<string, (o: object) => Promise<unknown>>)[method]!(body);
    expect(DOORDASH_TIMEOUT).toBe(100_000);
    expect(post.mock.calls[0]![3]).toBe(DOORDASH_TIMEOUT);
  });
});
