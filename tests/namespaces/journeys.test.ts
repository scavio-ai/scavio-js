import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Scavio, JOURNEYS_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const P = (seg: string) => `/api/v1/journeys/${seg}`;
const HANDLE = "vans-old-skool-skate-shoe-black-498066";
const PURL = "https://www.journeys.com/product/vans-old-skool-skate-shoe-black-498066";
const CAT = "/products/athletic-shoes-and-sneakers";
const CAT_URL = "https://www.journeys.com/products/athletic-shoes-and-sneakers";
const BRAND_URL = "https://www.journeys.com/kidz/brand/nike";
const STORE = "journeys-tanger-outlets-nashville";
const STORE_URL = "https://www.journeys.com/store/journeys-tanger-outlets-nashville";
const PRICE = { price: "$50 - $75" };
const MANY = { "product-type": ["casual shoes", "sneakers"], price: "$50 - $75" };
const ENDPOINTS: Row[] = [
  ["search", { query: "vans" }, P("search")],
  [
    "search",
    { query: "vans", kidz: true, sort: "price_asc", page: 2, page_size: 48, filters: MANY, country: "us" },
    P("search"),
  ],
  ["category", { path: CAT, page: 2, filters: PRICE }, P("category")],
  ["category", { url: CAT_URL, sort: "newest" }, P("category")],
  ["brand", { brand: "vans", filters: { "brand-style": "vans old skool" } }, P("brand")],
  ["brand", { url: BRAND_URL, kidz: true }, P("brand")],
  ["product", { handle: HANDLE }, P("product")],
  ["product", { url: PURL, kidz: false, country: "us" }, P("product")],
  ["storeStock", { handle: HANDLE, size: "8", zip: "30301" }, P("store-stock")],
  ["storeStock", { url: PURL, size: "Mens 8/Womens 9.5", zip: "90210", country: "us" }, P("store-stock")],
  ["stores", { state: "tn" }, P("stores")],
  ["store", { slug: STORE }, P("store")],
  ["store", { url: STORE_URL, country: "us" }, P("store")],
  ["suggestions", { query: "nik" }, P("suggestions")],
  ["suggestions", { query: "nik", kidz: true }, P("suggestions")],
  ["reviews", { handle: HANDLE }, P("reviews")],
  ["reviews", { url: PURL }, P("reviews")],
];
const SLOW = new Set(["search", "category", "brand", "storeStock", "suggestions", "reviews"]);

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

describe("journeys namespace", () => {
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

  it.each(ENDPOINTS)("journeys.%s posts its body", async (method, args, path) => {
    await (client.journeys as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(body()).toEqual(args);
  });

  it("journeys.search keeps the wire field name query", async () => {
    await client.journeys.search({ query: "vans", sort: "price_asc" });
    expect(body()).toEqual({ query: "vans", sort: "price_asc" });
  });

  it("journeys.storeStock posts to the store-stock route with size and zip", async () => {
    await client.journeys.storeStock({ handle: HANDLE, size: "8", zip: "30301" });
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev${P("store-stock")}`);
    expect(body()).toEqual({ handle: HANDLE, size: "8", zip: "30301" });
  });

  it("journeys filters go out unchanged: hyphenated facet names, the $50 - $75 band, arrays, encoded values", async () => {
    const filters = {
      price: "$50 - $75",
      "product-type": ["casual shoes", "sneakers"],
      "womens-sizes": ["7", "7.5"],
      "brand-style": "vans%20old%20skool",
    };
    await client.journeys.category({ path: CAT, filters });
    expect(body()).toEqual({ path: CAT, filters });
    expect(body().filters.price).toBe("$50 - $75");
    expect(body().filters["product-type"]).toEqual(["casual shoes", "sneakers"]);
    expect(body().filters["womens-sizes"]).toEqual(["7", "7.5"]);
    expect(body().filters["brand-style"]).toBe("vans%20old%20skool");
    expect(Object.keys(body().filters)).toEqual(["price", "product-type", "womens-sizes", "brand-style"]);
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.journeys))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual([
      "brand",
      "category",
      "product",
      "reviews",
      "search",
      "store",
      "storeStock",
      "stores",
      "suggestions",
    ]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("timeout", () => {
    expect(JOURNEYS_TIMEOUT).toBe(180_000);
  });

  const firstOfEach = ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0]) === i);

  it.each(firstOfEach.filter((r) => SLOW.has(r[0])))(
    "journeys.%s raises the request timeout, never lowers it",
    async (method, args) => {
      const spy = vi.spyOn(globalThis, "setTimeout");
      const delays = () => spy.mock.calls.map((c) => c[1]);
      const call = (c: Scavio) => (c.journeys as unknown as Ns)[method]!(args);

      await call(client);
      expect(delays()).toContain(JOURNEYS_TIMEOUT);

      spy.mockClear();
      await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
      expect(delays()).toContain(400_000);
      expect(delays()).not.toContain(JOURNEYS_TIMEOUT);
    },
  );

  it.each(firstOfEach.filter((r) => !SLOW.has(r[0])))(
    "journeys.%s keeps the client's own timeout",
    async (method, args) => {
      const spy = vi.spyOn(globalThis, "setTimeout");
      const delays = () => spy.mock.calls.map((c) => c[1]);

      await (client.journeys as unknown as Ns)[method]!(args);
      expect(delays()).not.toContain(JOURNEYS_TIMEOUT);

      spy.mockClear();
      const slow = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 });
      await (slow.journeys as unknown as Ns)[method]!(args);
      expect(delays()).toContain(400_000);
    },
  );
});
