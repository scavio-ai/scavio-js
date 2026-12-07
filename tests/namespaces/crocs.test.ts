import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const P = (seg: string) => `/api/v1/crocs/${seg}`;
const ID = "10001";
const PURL = "https://www.crocs.com/p/classic-clog/10001.html";
const CAT_URL = "https://www.crocs.com/c/sale?sort=newest";
const ENDPOINTS: Row[] = [
  ["search", { query: "clog" }, P("search")],
  [
    "search",
    {
      query: "clog",
      sort: "price_asc",
      page: 2,
      filters: { color: ["black", "white"], jibbitable: true },
      price_min: 20,
      price_max: 49.99,
      country: "us",
    },
    P("search"),
  ],
  ["search", { query: "hausschuhe", country: "de" }, P("search")],
  ["search", { query: "sabot", country: "ca", language: "fr" }, P("search")],
  ["category", { path: "women/footwear", filters: { lifestyle: "Flip Flops" } }, P("category")],
  ["category", { path: "jibbitz-deal", sort: "best_sellers", page: 3, country: "us" }, P("category")],
  ["category", { url: CAT_URL }, P("category")],
  ["product", { id: ID }, P("product")],
  ["product", { id: "10001-001-M4W6" }, P("product")],
  ["product", { url: PURL, color: "001" }, P("product")],
  ["product", { id: "209386", country: "de", language: "de" }, P("product")],
];

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

describe("crocs namespace", () => {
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

  const body = () =>
    JSON.parse((vi.mocked(fetch).mock.calls[0]![1] as RequestInit).body as string);

  it.each(ENDPOINTS)("crocs.%s posts its body", async (method, args, path) => {
    await (client.crocs as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(body()).toEqual(args);
  });

  it("crocs.search sends filters, the price range and the market unchanged", async () => {
    await client.crocs.search({
      query: "clog",
      filters: { size: "W8", jibbitz: ["Food & Drink"] },
      price_min: 10,
      price_max: 40,
      country: "gb",
    });
    expect(body()).toEqual({
      query: "clog",
      filters: { size: "W8", jibbitz: ["Food & Drink"] },
      price_min: 10,
      price_max: 40,
      country: "gb",
    });
  });

  it("crocs.product posts id and color under their wire names", async () => {
    await client.crocs.product({ id: ID, color: "001" });
    expect(vi.mocked(fetch).mock.calls[0]![0]).toBe(`https://api.scavio.dev${P("product")}`);
    expect(body()).toEqual({ id: ID, color: "001" });
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.crocs))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["category", "product", "search"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("states 1 credit on every method and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/crocs.ts", import.meta.url)), "utf8");
    expect(src.split("\n  async ").length - 1).toBe(3);
    const flat = src.replace(/\s*\n\s*\*\s*/g, " ");
    const stated = flat.match(/Costs 1 credit\./g) ?? [];
    expect(flat).not.toMatch(/Costs [02-9]/);
    expect(stated.length).toBe(3);
    expect(flat).toContain("Scavio fetches the public page on request");
    expect(flat).toContain("savings are never computed");
    expect(flat).not.toMatch(
      /\b(browser|render\w*|proxy|proxies|cookies?|official|scrap\w*|crawl\w*|harvest\w*|index|embedded|warehouse|pool|monitor\w*|mining|upstream|timeout floor)\b/i,
    );
  });

  const firstOfEach = ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0]) === i);

  it.each(firstOfEach)("crocs.%s keeps the client's own timeout", async (method, args) => {
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);

    await (client.crocs as unknown as Ns)[method]!(args);
    expect(delays()).not.toContain(180_000);

    spy.mockClear();
    const own = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 60_000 });
    await (own.crocs as unknown as Ns)[method]!(args);
    expect(delays()).toContain(60_000);
    expect(delays()).not.toContain(180_000);
  });
});
