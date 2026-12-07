import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, LOUISVUITTON_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>];

const CAT_URL = "https://us.louisvuitton.com/eng-us/women/handbags/all-handbags/_/N-tfr7qdp";
const URL_US = "https://us.louisvuitton.com/eng-us/products/high-rise-monogram-nvprod4690067v/M46784";
const URL_FR = "https://fr.louisvuitton.com/fra-fr/produits/mocassin-major-nvprod8010184v/1AL23Y";
const ENDPOINTS: Row[] = [
  ["categories", {}],
  ["categories", { country: "jp" }],
  ["category", { url: CAT_URL }],
  ["category", { url: CAT_URL, page: 2, country: "us" }],
  ["product", { url: URL_US }],
  ["product", { url: URL_FR, country: "fr" }],
  ["stores", {}],
  ["stores", { state: "NY", city: "New York" }],
];

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

describe("louisvuitton namespace", () => {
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

  it.each(ENDPOINTS)("louisvuitton.%s posts its body", async (method, args) => {
    await (client.louisvuitton as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/louisvuitton/${method}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(args);
  });

  it.each(["categories", "stores"])("louisvuitton.%s needs no options", async (method) => {
    await (client.louisvuitton as unknown as Ns)[method]!();
    expect(JSON.parse((vi.mocked(fetch).mock.calls[0]![1] as RequestInit).body as string)).toEqual({});
  });

  it("has every endpoint and no search", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.louisvuitton))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["categories", "category", "product", "stores"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("states 2 credits and the time on every method and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/louisvuitton.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(4);
    expect(flat.match(/Costs 2 credits\./g)?.length).toBe(4);
    expect(flat).not.toMatch(/Costs [013-9]/);
    expect(flat.match(/Usually takes 3 to 15 s, up to about 120 s;/g)?.length).toBe(4);
    expect(flat.match(/answered as an unbilled 502/g)?.length).toBe(4);
    expect(flat).toContain("Scavio fetches the public page on request");
    expect(flat).toContain("Keyword search is not available");
    expect(flat).toContain("Prices are as shown by Louis Vuitton");
    expect(flat).toContain("has price_on_request true and no price");
    expect(flat).toContain("it is not stock and can stay true while the item is out of stock");
    expect(flat).toContain("gives no unit counts");
    expect(flat).toContain("Product stock in a store is not available");
    expect(flat).not.toMatch(
      /\b(browser|render\w*|proxy|proxies|cookies?|official|scrap\w*|crawl\w*|harvest\w*|index|embedded|pool\w*|monitor\w*|mining|resale|authentic\w*|upstream|retr(y|ies|ied)|salesforce|demandware|live|shelf stock|every store|geocode|timeout floor|https)\b/i,
    );
  });

  const firstOfEach = ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0]) === i);

  it.each(firstOfEach)("louisvuitton.%s raises the request timeout, never lowers it", async (method, args) => {
    expect(LOUISVUITTON_TIMEOUT).toBe(120_000);
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);
    const call = (c: Scavio) => (c.louisvuitton as unknown as Ns)[method]!(args);

    await call(client);
    expect(delays()).toContain(LOUISVUITTON_TIMEOUT);

    spy.mockClear();
    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
    expect(delays()).toContain(400_000);
    expect(delays()).not.toContain(LOUISVUITTON_TIMEOUT);
  });
});
