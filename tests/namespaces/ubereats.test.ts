import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Scavio, UBEREATS_TIMEOUT } from "../../src/index.js";

const CALLS: [method: string, body: Record<string, unknown>][] = [
  ["stores", { city: "Phoenix, AZ", page: 2 }],
  ["stores", { city: "phoenix-az", cuisine: "mexican" }],
  ["store", { url: "https://www.ubereats.com/store/taco-bell-7153-e-thomas-rd/GE3Aei6BSX-3sz4ryggrrg" }],
  ["store", { store_id: "GE3Aei6BSX-3sz4ryggrrg" }],
];

describe("ubereats namespace", () => {
  let client: Scavio;
  beforeEach(() => {
    client = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50 });
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: () => Promise.resolve({ data: {} }) } as Response));
  });
  afterEach(() => vi.unstubAllGlobals());

  it.each(CALLS)("ubereats.%s posts its body", async (method, body) => {
    await (client.ubereats as unknown as Record<string, (o: object) => Promise<unknown>>)[method]!(body);
    const [url, init] = vi.mocked(fetch).mock.calls[0]!;
    expect(url).toBe(`https://api.scavio.dev/api/v1/ubereats/${method}`);
    expect(JSON.parse((init as RequestInit).body as string)).toEqual(body);
  });

  it("covers every method", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.ubereats)).filter((m) => m !== "constructor" && m !== "post");
    expect(methods.sort()).toEqual([...new Set(CALLS.map((c) => c[0]))].sort());
  });

  it.each(CALLS)("%s raises the timeout to 100 s", async (method, body) => {
    const post = vi.spyOn(client, "_post");
    await (client.ubereats as unknown as Record<string, (o: object) => Promise<unknown>>)[method]!(body);
    expect(UBEREATS_TIMEOUT).toBe(100_000);
    expect(post.mock.calls[0]![3]).toBe(UBEREATS_TIMEOUT);
  });
});
