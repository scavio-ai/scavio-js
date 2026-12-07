import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, YETI_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const P = (seg: string) => `/api/v1/yeti/${seg}`;
const PID = "21071503813";
const URL_US = "https://www.yeti.com/drinkware/tumblers/21071503813.html";
const CA_PID = "70000005735";
const CAT = "/bags/backpacks";
const CAT_URL = "https://www.yeti.com/coolers/hard-coolers";
const VARIANT = "21071503808";
const STORE = "houston-store";
const STORE_URL = "https://www.yeti.com/houston-store.html";
const ENDPOINTS: Row[] = [
  ["search", { query: "tumbler" }, P("search")],
  ["search", { query: "tumbler", sort: "price_asc", filters: { productType: "Gift Sets" } }, P("search")],
  [
    "search",
    {
      query: "cooler",
      page: 2,
      filters: { color: ["Navy", "Black"] },
      min_price: 100,
      max_price: 300.5,
      country: "ca",
      language: "fr",
    },
    P("search"),
  ],
  ["category", { path: CAT }, P("category")],
  ["category", { path: "/drinkware/tumblers", sort: "newest", page: 2, language: "es" }, P("category")],
  ["category", { url: CAT_URL }, P("category")],
  ["product", { pid: PID }, P("product")],
  ["product", { pid: 21071503813 }, P("product")],
  ["product", { pid: CA_PID, country: "ca", language: "fr" }, P("product")],
  ["product", { url: URL_US }, P("product")],
  ["variant", { variant_id: VARIANT }, P("variant")],
  ["variant", { master_id: "rambler", color: "black", size: "30-oz" }, P("variant")],
  ["variant", { master_id: "rambler", size: "20-oz", country: "us", language: "es" }, P("variant")],
  ["suggestions", { query: "rambler" }, P("suggestions")],
  ["suggestions", { query: "glaciere", country: "ca", language: "fr" }, P("suggestions")],
  ["reviews", { pid: PID }, P("reviews")],
  ["reviews", { url: URL_US, country: "us", language: "en" }, P("reviews")],
  ["stores", { store_id: STORE }, P("stores")],
  ["stores", { url: STORE_URL, country: "us" }, P("stores")],
];
const SLOW = new Set(["search", "category", "reviews"]);

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

describe("yeti namespace", () => {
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

  it.each(ENDPOINTS)("yeti.%s posts its body", async (method, args, path) => {
    await (client.yeti as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(body()).toEqual(args);
  });

  it("yeti.stores works with no options (the store list)", async () => {
    await client.yeti.stores();
    expect(vi.mocked(fetch).mock.calls[0]![0]).toBe(`https://api.scavio.dev${P("stores")}`);
    expect(body()).toEqual({});
  });

  it("yeti.variant posts master_id, color and size under their wire names", async () => {
    await client.yeti.variant({ master_id: "rambler", color: "black", size: "30-oz" });
    expect(body()).toEqual({ master_id: "rambler", color: "black", size: "30-oz" });
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.yeti))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["category", "product", "reviews", "search", "stores", "suggestions", "variant"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("timeout", () => {
    expect(YETI_TIMEOUT).toBe(180_000);
  });

  it("states 1 credit on every method and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/yeti.ts", import.meta.url)), "utf8");
    expect(src.split("\n  async ").length - 1).toBe(7);
    const flat = src.replace(/\s*\n\s*\*\s*/g, " ");
    const stated = flat.match(/Costs 1 credit\./g) ?? [];
    expect(flat).not.toMatch(/Costs [02-9]/);
    expect(stated.length).toBe(7);
    expect(flat).toContain("Scavio fetches the public page on request");
    expect(flat).toContain("savings are never computed");
    expect(flat).toContain("YETI shows no unit counts");
    expect(flat).toContain("Usually takes 2 to 25 s, up to about 95 s");
    expect(flat).toContain("Usually takes 20 to 75 s, up to about 180 s");
    expect(flat).toContain("answered as an unbilled 502");
    expect(flat).toContain("Older reviews are not available");
    expect(flat).toContain("Reviewer names, nicknames, ids and locations are never returned");
    expect(flat).toContain("An item sold to signed-in members only carries no price");
    expect(flat).not.toMatch(
      /\b(browser|render\w*|proxy|proxies|cookies?|official|scrap\w*|crawl\w*|harvest\w*|index|embedded|pool\w*|monitor\w*|mining|upstream|retr(y|ies|ied)|shopify|salesforce|demandware|bazaarvoice|geocode|timeout floor)\b/i,
    );
  });

  const firstOfEach = ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0]) === i);

  it.each(firstOfEach.filter((r) => SLOW.has(r[0])))(
    "yeti.%s raises the request timeout, never lowers it",
    async (method, args) => {
      const spy = vi.spyOn(globalThis, "setTimeout");
      const delays = () => spy.mock.calls.map((c) => c[1]);
      const call = (c: Scavio) => (c.yeti as unknown as Ns)[method]!(args);

      await call(client);
      expect(delays()).toContain(YETI_TIMEOUT);

      spy.mockClear();
      await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
      expect(delays()).toContain(400_000);
      expect(delays()).not.toContain(YETI_TIMEOUT);
    },
  );

  it.each(firstOfEach.filter((r) => !SLOW.has(r[0])))(
    "yeti.%s keeps the client's own timeout",
    async (method, args) => {
      const spy = vi.spyOn(globalThis, "setTimeout");
      const delays = () => spy.mock.calls.map((c) => c[1]);

      await (client.yeti as unknown as Ns)[method]!(args);
      expect(delays()).not.toContain(YETI_TIMEOUT);

      spy.mockClear();
      const own = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 60_000 });
      await (own.yeti as unknown as Ns)[method]!(args);
      expect(delays()).toContain(60_000);
      expect(delays()).not.toContain(YETI_TIMEOUT);
    },
  );
});
