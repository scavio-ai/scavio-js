import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Scavio, HOTTOPIC_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const P = (seg: string) => `/api/v1/hottopic/${seg}`;
const PID = "35215555";
const PURL = "https://www.hottopic.com/product/dungeons-dragons-hell-creature-hoodie/35215555.html";
const ENDPOINTS: Row[] = [
  ["search", { query: "funko" }, P("search")],
  [
    "search",
    {
      query: "funko",
      brand: "boxlunch",
      sort: "price_asc",
      page: 2,
      page_size: 120,
      filters: { license: ["Pokemon", "Disney"], product_type: "Toys & Collectibles" },
      clearance: true,
      min_price: 5,
      max_price: 34.9,
      store_id: "0809",
    },
    P("search"),
  ],
  ["category", { path: "/toys-collectibles/funko/pop-vinyl/", sort: "new_arrivals" }, P("category")],
  ["category", { url: "https://www.boxlunch.com/sale/shop-all-clearance/", page: 3 }, P("category")],
  ["category", { category_id: "funko-pop", filters: { license: "Pokemon" } }, P("category")],
  ["categories", {}, P("categories")],
  ["categories", { brand: "boxlunch" }, P("categories")],
  ["product", { pid: PID }, P("product")],
  ["product", { url: PURL }, P("product")],
  ["product", { pid: "35215567", brand: "hottopic" }, P("product")],
  ["suggestions", { query: "funk" }, P("suggestions")],
  ["suggestions", { query: "funk", brand: "boxlunch" }, P("suggestions")],
  ["stores", { zip: "60601" }, P("stores")],
  ["stores", { latitude: 43.65, longitude: -79.38, radius: 100 }, P("stores")],
  ["storeStock", { pid: "36606204", zip: "11234" }, P("store-stock")],
  ["storeStock", { url: PURL, latitude: 40.608, longitude: -73.911, radius: 25 }, P("store-stock")],
  ["reviews", { pid: PID }, P("reviews")],
  ["reviews", { url: PURL, brand: "hottopic" }, P("reviews")],
];

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

describe("hottopic namespace", () => {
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

  it.each(ENDPOINTS)("hottopic.%s posts its body", async (method, args, path) => {
    await (client.hottopic as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(body()).toEqual(args);
  });

  it("hottopic.categories with no options posts an empty body", async () => {
    await client.hottopic.categories();
    expect(vi.mocked(fetch).mock.calls[0]![0]).toBe("https://api.scavio.dev/api/v1/hottopic/categories");
    expect(body()).toEqual({});
  });

  it("hottopic.product with only a brand posts it as is (the API answers 400, not charged)", async () => {
    await client.hottopic.product({ brand: "boxlunch" });
    expect(vi.mocked(fetch).mock.calls[0]![0]).toBe("https://api.scavio.dev/api/v1/hottopic/product");
    expect(body()).toEqual({ brand: "boxlunch" });
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.hottopic))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual([
      "categories",
      "category",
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

  it("timeout", () => {
    expect(HOTTOPIC_TIMEOUT).toBe(180_000);
  });

  it.each(ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0]) === i))(
    "hottopic.%s raises the request timeout, never lowers it",
    async (method, args) => {
      const spy = vi.spyOn(globalThis, "setTimeout");
      const delays = () => spy.mock.calls.map((c) => c[1]);
      const call = (c: Scavio) => (c.hottopic as unknown as Ns)[method]!(args);

      await call(client);
      expect(delays()).toContain(HOTTOPIC_TIMEOUT);

      spy.mockClear();
      await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
      expect(delays()).toContain(400_000);
      expect(delays()).not.toContain(HOTTOPIC_TIMEOUT);
    },
  );
});
