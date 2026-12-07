import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const P = (seg: string) => `/api/v1/coach/${seg}`;
const ID = "CCX04-B4BAT";
const PURL = "https://www.coach.com/products/tabby-shoulder-bag-26/CCX04-B4BAT.html";
const CAT_URL = "https://www.coach.com/shop/sale/view-all";
const KSO = "katespadeoutlet";
const ENDPOINTS: Row[] = [
  ["search", { query: "tabby" }, P("search")],
  [
    "search",
    {
      query: "tabby",
      sort: "price_asc",
      page: 2,
      filters: { filterCategory: ["Bags", "Wallets and Wristlets"], colorVal: "Black" },
      brand: "coach",
      country: "ca",
      language: "fr",
    },
    P("search"),
  ],
  ["search", { query: "crossbody", brand: KSO, sort: "price_asc" }, P("search")],
  [
    "category",
    { path: "women/handbags/shoulder-bags-hobos", filters: { fabrication: "Smooth Leather" }, page_size: 24 },
    P("category"),
  ],
  ["category", { path: "deals/clearance", brand: KSO, sort: "almost_gone", page: 2 }, P("category")],
  ["category", { url: CAT_URL, country: "us" }, P("category")],
  ["categories", { brand: KSO }, P("categories")],
  ["product", { id: ID }, P("product")],
  ["product", { url: PURL }, P("product")],
  ["product", { id: "KP075-001", brand: KSO, country: "us" }, P("product")],
  ["inventory", { vg_id: "CGT55-BRB" }, P("inventory")],
  ["inventory", { vg_id: ID, country: "au" }, P("inventory")],
  ["inventory", { vg_id: "KJ773-201", brand: KSO }, P("inventory")],
  ["storeStock", { product_id: "CCX04 B4BAT", zip: "10001" }, P("store-stock")],
  ["storeStock", { product_id: "CCX04 B4BAT", zip: "10001", start: 5 }, P("store-stock")],
  ["storeStock", { product_id: "KP075 BLK", zip: "10001", page: 2, brand: KSO }, P("store-stock")],
  ["stores", { zip: "10001" }, P("stores")],
  ["stores", { zip: "77056", radius: 20 }, P("stores")],
  ["reviews", { upc: "198685389098" }, P("reviews")],
  ["reviews", { upc: "198685389098", sort: "lowest_rating", limit: 100, offset: 100 }, P("reviews")],
  ["suggestions", { query: "wallet" }, P("suggestions")],
  ["suggestions", { query: "wallet", brand: KSO }, P("suggestions")],
];

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

describe("coach namespace", () => {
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

  it.each(ENDPOINTS)("coach.%s posts its body", async (method, args, path) => {
    await (client.coach as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(body()).toEqual(args);
  });

  it("coach.search sends brand katespadeoutlet and filters unchanged", async () => {
    await client.coach.search({ query: "crossbody", brand: "katespadeoutlet", filters: { colorVal: ["Black", "Pink"] } });
    expect(body()).toEqual({ query: "crossbody", brand: "katespadeoutlet", filters: { colorVal: ["Black", "Pink"] } });
  });

  it("coach.storeStock posts product_id and zip under their wire names", async () => {
    await client.coach.storeStock({ product_id: "CCX04 B4BAT", zip: "10001" });
    expect(vi.mocked(fetch).mock.calls[0]![0]).toBe(`https://api.scavio.dev${P("store-stock")}`);
    expect(body()).toEqual({ product_id: "CCX04 B4BAT", zip: "10001" });
  });

  it("coach.categories works with no options (the coach navigation)", async () => {
    await client.coach.categories();
    expect(vi.mocked(fetch).mock.calls[0]![0]).toBe(`https://api.scavio.dev${P("categories")}`);
    expect(body()).toEqual({});
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.coach))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual([
      "categories",
      "category",
      "inventory",
      "product",
      "reviews",
      "search",
      "storeStock",
      "stores",
      "suggestions",
    ]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("states the credits per brand on every method", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/coach.ts", import.meta.url)), "utf8");
    expect(src.split("\n  async ").length - 1).toBe(9);
    const flat = src.replace(/\s*\n\s*\*\s*/g, " ");
    const stated = flat.match(/Costs 1 credit with brand coach \(the default\), 2 credits with brand katespadeoutlet\./g) ?? [];
    expect(stated.length).toBe(9);
    expect(flat).not.toMatch(/Costs 1 credit\.(?! )/);
    expect(flat).not.toMatch(/\b(browser|render|proxy|cookie|tapestry|official)\b/i);
  });

  const firstOfEach = ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0]) === i);

  it.each(firstOfEach)("coach.%s keeps the client's own timeout", async (method, args) => {
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);

    await (client.coach as unknown as Ns)[method]!(args);
    expect(delays()).not.toContain(180_000);

    spy.mockClear();
    const own = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 60_000 });
    await (own.coach as unknown as Ns)[method]!(args);
    expect(delays()).toContain(60_000);
    expect(delays()).not.toContain(180_000);
  });
});
