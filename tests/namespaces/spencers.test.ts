import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Scavio, SPENCERS_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const P = (seg: string) => `/api/v1/spencers/${seg}`;
const PID = "175091";
const PURL = "https://www.spencersonline.com/product/16-inch-black-base-magma-lava-lamp/175091.uts";
const ENDPOINTS: Row[] = [
  ["search", { query: "hoodie" }, P("search")],
  [
    "search",
    {
      query: "lava lamp",
      brand: "spencers",
      sort: "price_asc",
      page: 2,
      page_size: 24,
      filters: { size_display_name: "XL", color_display_name: "Black" },
      in_stock: true,
    },
    P("search"),
  ],
  ["search", { query: "inflatable", brand: "spirithalloween" }, P("search")],
  ["category", { path: "/category/lava-lamps/pc/5531/310.uts", sort: "price_desc" }, P("category")],
  ["category", { url: "https://www.spencersonline.com/category/clearance/3257.uts", page: 3 }, P("category")],
  ["category", { category_id: "310", page_size: 24, in_stock: false }, P("category")],
  ["categories", {}, P("categories")],
  ["categories", { brand: "spirithalloween" }, P("categories")],
  ["product", { product_id: "279305" }, P("product")],
  ["product", { url: PURL }, P("product")],
  ["product", { product_id: PID, brand: "spencers" }, P("product")],
  ["suggestions", { query: "lava" }, P("suggestions")],
  ["suggestions", { query: "lava", brand: "spirithalloween" }, P("suggestions")],
  ["stores", { zip: "60504", radius: 25 }, P("stores")],
  ["stores", { state: "IL", city: "Aurora" }, P("stores")],
  ["stores", { url: "https://stores.spencersonline.com/il/aurora/" }, P("stores")],
  ["storeStock", { product_id: PID, zip: "33101" }, P("store-stock")],
  ["storeStock", { url: PURL, address: "Dallas, TX", variant_id: "412403", store_id: "00622" }, P("store-stock")],
  ["reviews", { product_id: PID }, P("reviews")],
  ["reviews", { url: PURL, page: 2, brand: "spencers" }, P("reviews")],
];

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

describe("spencers namespace", () => {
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

  it.each(ENDPOINTS)("spencers.%s posts its body", async (method, args, path) => {
    await (client.spencers as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(body()).toEqual(args);
  });

  it("spencers.categories with no options posts an empty body", async () => {
    await client.spencers.categories();
    expect(vi.mocked(fetch).mock.calls[0]![0]).toBe("https://api.scavio.dev/api/v1/spencers/categories");
    expect(body()).toEqual({});
  });

  it("spencers.product with only a brand posts it as is (the API answers 400, not charged)", async () => {
    await client.spencers.product({ brand: "spirithalloween" });
    expect(vi.mocked(fetch).mock.calls[0]![0]).toBe("https://api.scavio.dev/api/v1/spencers/product");
    expect(body()).toEqual({ brand: "spirithalloween" });
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.spencers))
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
    expect(SPENCERS_TIMEOUT).toBe(180_000);
  });

  it.each(ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0]) === i))(
    "spencers.%s raises the request timeout, never lowers it",
    async (method, args) => {
      const spy = vi.spyOn(globalThis, "setTimeout");
      const delays = () => spy.mock.calls.map((c) => c[1]);
      const call = (c: Scavio) => (c.spencers as unknown as Ns)[method]!(args);

      await call(client);
      expect(delays()).toContain(SPENCERS_TIMEOUT);

      spy.mockClear();
      await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
      expect(delays()).toContain(400_000);
      expect(delays()).not.toContain(SPENCERS_TIMEOUT);
    },
  );
});
