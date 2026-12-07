import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Scavio, VESTIAIRE_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const P = (seg: string) => `/api/v1/vestiaire/${seg}`;
const ENDPOINTS: Row[] = [
  ["search", { query: "chanel bag" }, P("search")],
  ["search", { query: "chanel bag", limit: 12, sort: "price_asc", availability: "all" }, P("search")],
  [
    "search",
    {
      brand_id: [50, "14"],
      category_id: 59,
      condition: ["very_good", "good"],
      price_range: "500+",
      price_drop_min: 30,
      vintage: true,
      direct_shipping: true,
      seller_badge: "expert",
      size: "size3:6#33",
      item_country: ["FR", "IT"],
      universe: "women",
      page: 2,
      country: "GB",
      currency: "GBP",
      language: "en",
    },
    P("search"),
  ],
  ["search", { feed: "we_love" }, P("search")],
  ["sold", { query: "hermes birkin" }, P("sold")],
  ["sold", { query: "hermes birkin", limit: 12, model_id: "7597", country: "FR" }, P("sold")],
  ["product", { id: "74535422" }, P("product")],
  ["product", { id: 74535422, country: "DE", currency: "EUR", language: "de" }, P("product")],
  ["product", { url: "https://us.vestiairecollective.com/women-bags/handbags/chanel/x-74535422.shtml" }, P("product")],
  ["seller", { seller_id: "19199976" }, P("seller")],
  ["seller", { seller_id: 19199976, country: "GB" }, P("seller")],
  ["sellerListings", { seller_id: "19199976" }, P("seller-listings")],
  ["sellerListings", { seller_id: "19199976", status: "sold", sort: "newest", brand_id: 50 }, P("seller-listings")],
  ["brands", {}, P("brands")],
  ["brands", { query: "chanel" }, P("brands")],
  ["brand", { brand_id: "50" }, P("brand")],
  ["brand", { brand_id: 50, availability: "sold", category_id: 59, limit: 60 }, P("brand")],
  ["categories", {}, P("categories")],
  ["categories", { universe: "women", language: "fr", country: "FR" }, P("categories")],
  ["category", { category_id: 59 }, P("category")],
  ["category", { path: "/women-bags/chanel/", sort: "newest" }, P("category")],
  ["suggestions", { query: "birk" }, P("suggestions")],
  ["suggestions", { query: "birk", universe: "men" }, P("suggestions")],
];

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

describe("vestiaire namespace", () => {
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

  it.each(ENDPOINTS)("vestiaire.%s posts its body", async (method, args, path) => {
    await (client.vestiaire as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(body()).toEqual(args);
  });

  it("vestiaire.product with no options posts an empty body (the API answers 400, not charged)", async () => {
    await client.vestiaire.product();
    expect(vi.mocked(fetch).mock.calls[0]![0]).toBe("https://api.scavio.dev/api/v1/vestiaire/product");
    expect(body()).toEqual({});
  });

  it("vestiaire.brands takes no options", async () => {
    await client.vestiaire.brands();
    expect(vi.mocked(fetch).mock.calls[0]![0]).toBe("https://api.scavio.dev/api/v1/vestiaire/brands");
    expect(body()).toEqual({});
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.vestiaire))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual([
      "brand",
      "brands",
      "categories",
      "category",
      "product",
      "search",
      "seller",
      "sellerListings",
      "sold",
      "suggestions",
    ]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("timeout", () => {
    expect(VESTIAIRE_TIMEOUT).toBe(120_000);
  });

  it.each(ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0]) === i))(
    "vestiaire.%s raises the request timeout, never lowers it",
    async (method, args) => {
      const spy = vi.spyOn(globalThis, "setTimeout");
      const delays = () => spy.mock.calls.map((c) => c[1]);
      const call = (c: Scavio) => (c.vestiaire as unknown as Ns)[method]!(args);

      await call(client);
      expect(delays()).toContain(VESTIAIRE_TIMEOUT);

      spy.mockClear();
      await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
      expect(delays()).toContain(400_000);
      expect(delays()).not.toContain(VESTIAIRE_TIMEOUT);
    },
  );
});
