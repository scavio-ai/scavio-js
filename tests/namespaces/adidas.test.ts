import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Scavio } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const P = (seg: string) => `/api/v1/adidas/${seg}`;
const ARTICLE = "B75806";
const PURL = "https://www.adidas.com/us/samba-og-shoes/B75806.html";
const CAT_URL = "https://www.adidas.com/us/women-running-shoes";
const ENDPOINTS: Row[] = [
  ["search", { query: "running shorts" }, P("search")],
  [
    "search",
    {
      query: "samba",
      sort: "price_asc",
      page: 2,
      filters: { searchcolor: ["white", "black"], price_max: 100 },
      country: "us",
    },
    P("search"),
  ],
  ["category", { path: "women-running-shoes", sort: "newest", page: 2 }, P("category")],
  ["category", { path: "samba", filters: { division: "shoes" } }, P("category")],
  ["category", { url: CAT_URL }, P("category")],
  ["deals", { sort: "price_asc", page: 3, filters: { division: "shoes" } }, P("deals")],
  ["product", { article: ARTICLE }, P("product")],
  ["product", { url: PURL, country: "us" }, P("product")],
  ["availability", { article: ARTICLE }, P("availability")],
  ["availability", { url: PURL }, P("availability")],
  ["reviews", { model: "SAMBAU2312" }, P("reviews")],
  ["reviews", { model: "SAMBAU2312", sort: "helpful", limit: 5, offset: 10, country: "us" }, P("reviews")],
  ["stores", { zip: "90012" }, P("stores")],
  ["stores", { latitude: 34.066, longitude: -118.239, country: "us" }, P("stores")],
  ["storeStock", { store_id: "9990004026", sku: "B75806_590" }, P("store-stock")],
];

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

describe("adidas namespace", () => {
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

  it.each(ENDPOINTS)("adidas.%s posts its body", async (method, args, path) => {
    await (client.adidas as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(body()).toEqual(args);
  });

  it("adidas.search keeps the wire field name query and filters unchanged", async () => {
    await client.adidas.search({ query: "samba", filters: { searchcolor: "white" } });
    expect(body()).toEqual({ query: "samba", filters: { searchcolor: "white" } });
  });

  it("adidas.storeStock posts store_id and sku under their wire names", async () => {
    await client.adidas.storeStock({ store_id: "9990004026", sku: "B75806_590" });
    expect(vi.mocked(fetch).mock.calls[0]![0]).toBe(`https://api.scavio.dev${P("store-stock")}`);
    expect(body()).toEqual({ store_id: "9990004026", sku: "B75806_590" });
  });

  it("adidas.deals works with no options (the whole Sale page)", async () => {
    await client.adidas.deals();
    expect(vi.mocked(fetch).mock.calls[0]![0]).toBe(`https://api.scavio.dev${P("deals")}`);
    expect(body()).toEqual({});
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.adidas))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual([
      "availability",
      "category",
      "deals",
      "product",
      "reviews",
      "search",
      "storeStock",
      "stores",
    ]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  const firstOfEach = ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0]) === i);

  it.each(firstOfEach)("adidas.%s keeps the client's own timeout", async (method, args) => {
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);

    await (client.adidas as unknown as Ns)[method]!(args);
    expect(delays()).not.toContain(180_000);

    spy.mockClear();
    const own = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 60_000 });
    await (own.adidas as unknown as Ns)[method]!(args);
    expect(delays()).toContain(60_000);
    expect(delays()).not.toContain(180_000);
  });
});
