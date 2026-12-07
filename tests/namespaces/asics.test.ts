import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, ASICS_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>];

const ID = "1011C167-001";
const URL_GB = "https://www.asics.com/gb/en-gb/gel-kayano-33/p/1011C167-001.html";
const CAT_URL = "https://www.asics.com/gb/en-gb/mens-running-shoes/c/as10201000/";
const LIST = { sort: "price_asc", page: 2, country: "gb" };
const ENDPOINTS: Row[] = [
  ["search", { query: "gel-kayano" }],
  ["search", { query: "gel-kayano", ...LIST }],
  ["category", { url: CAT_URL }],
  ["category", { url: CAT_URL, ...LIST }],
  ["categories", {}],
  ["categories", { country: "nl" }],
  ["product", { product_id: ID }],
  ["product", { product_id: ID, country: "de" }],
  ["product", { url: URL_GB }],
];
const firstOfEach = ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0]) === i);

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

describe("asics namespace", () => {
  let client: Scavio;

  beforeEach(() => {
    client = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50 });
    vi.stubGlobal("fetch", vi.fn());
    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ data: {} }),
    } as Response);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it.each(ENDPOINTS)("asics.%s posts its body", async (method, args) => {
    await (client.asics as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/asics/${method}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(args);
  });

  it("categories needs no options", async () => {
    await client.asics.categories();
    expect((vi.mocked(fetch).mock.calls[0]![1] as RequestInit).body).toBe("{}");
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.asics))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["categories", "category", "product", "search"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("states 2 credits and the time on every method and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/asics.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(4);
    expect(flat.match(/Costs 2 credits\./g)?.length).toBe(4);
    expect(flat).not.toMatch(/Costs [013-9]/);
    expect(flat.match(/Usually takes 2 to 20 s, up to about 120 s;/g)?.length).toBe(4);
    expect(flat.match(/answered as an unbilled 502/g)?.length).toBe(4);
    expect(flat).toContain("Scavio fetches the public page on request");
    expect(flat).toContain("The US storefront is not available.");
    expect(flat).toContain("Prices are as shown by ASICS");
    expect(flat).toContain("Ratings and reviews are not available.");
    expect(flat).toContain("filtering by them is not available");
    expect(flat).toContain("there is no unit count per size and no store stock");
    expect(flat).not.toMatch(
      /\b(browser|render\w*|proxy|proxies|cookies?|official|scrap\w*|crawl\w*|harvest\w*|embedded|pool\w*|monitor\w*|track\w*|mining|resale|upstream|retr(y|ies|ied)|geocode|live|cheap\w*|https)\b/i,
    );
  });

  it.each(firstOfEach)("asics.%s raises the request timeout, never lowers it", async (method, args) => {
    expect(ASICS_TIMEOUT).toBe(120_000);
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);
    const call = (c: Scavio) => (c.asics as unknown as Ns)[method]!(args);

    await call(client);
    expect(delays()).toContain(ASICS_TIMEOUT);

    spy.mockClear();
    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
    expect(delays()).toContain(400_000);
    expect(delays()).not.toContain(ASICS_TIMEOUT);
  });
});
