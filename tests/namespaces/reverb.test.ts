import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Scavio, REVERB_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const P = (seg: string) => `/api/v1/reverb/${seg}`;
const ENDPOINTS: Row[] = [
  ["search", { query: "fender stratocaster" }, P("search")],
  [
    "search",
    {
      query: "fender stratocaster",
      condition: "used",
      sort: "price_low",
      make: ["fender", "squier"],
      product_type: "electric-guitars",
      category: "solid-body",
      price_min: 100,
      price_max: 999.99,
      year_min: 1960,
      year_max: 1979,
      sold: true,
      filters: "decades=1970s",
      page: 2,
      currency: "GBP",
      shipping_region: "GB",
      language: "de",
    },
    P("search"),
  ],
  ["search", { make: "fender", deals: true, free_shipping: true }, P("search")],
  ["listing", { id: 95766244 }, P("listing")],
  ["listing", { id: "95766244", currency: "EUR", shipping_region: "DE" }, P("listing")],
  ["listing", { url: "https://reverb.com/item/95766244-fender-stratocaster" }, P("listing")],
  ["product", { slug: "boss-ds-1-distortion" }, P("product")],
  ["product", { url: "https://reverb.com/p/boss-ds-1-distortion" }, P("product")],
  ["productListings", { slug: "boss-ds-1-distortion", condition: "used" }, P("product-listings")],
  ["productListings", { slug: "boss-ds-1-distortion", sort: "price_low", page: 2, currency: "JPY" }, P("product-listings")],
  ["priceGuideSearch", { query: "boss ds-1" }, P("price-guide-search")],
  ["priceGuideSearch", { query: "boss ds-1", page: 2, page_size: 24, country: "US" }, P("price-guide-search")],
  ["priceGuide", { price_guide_id: 881 }, P("price-guide")],
  ["priceGuide", { price_guide_id: "881", conditions: ["mint", "excellent"], currency: "AUD" }, P("price-guide")],
  ["priceGuideTransactions", { price_guide_id: 881 }, P("price-guide-transactions")],
  [
    "priceGuideTransactions",
    { price_guide_id: 881, since: "2025-01-01", page: 3, page_size: 50 },
    P("price-guide-transactions"),
  ],
  ["priceGuideHistory", { price_guide_id: 881 }, P("price-guide-history")],
  ["priceGuideHistory", { price_guide_id: 881, conditions: ["good"], since: "2025-01-01" }, P("price-guide-history")],
  ["shop", { slug: "guitarpedalshoppe" }, P("shop")],
  ["shop", { url: "https://reverb.com/shop/guitarpedalshoppe", shipping_region: "CA" }, P("shop")],
  ["shopListings", { slug: "guitarpedalshoppe" }, P("shop-listings")],
  ["shopListings", { slug: "guitarpedalshoppe", status: "sold", page: 2 }, P("shop-listings")],
  ["sellerFeedback", { slug: "guitarpedalshoppe" }, P("seller-feedback")],
  ["sellerFeedback", { slug: "guitarpedalshoppe", type: "as_seller", page: 2, page_size: 50 }, P("seller-feedback")],
  ["productReviews", { product_id: 61 }, P("product-reviews")],
  ["productReviews", { slug: "boss-ds-1-distortion", verified_only: true, page: 2 }, P("product-reviews")],
  ["suggestions", { query: "fender jazz" }, P("suggestions")],
  ["suggestions", { query: "fender jazz", language: "ja" }, P("suggestions")],
  ["brands", { query: "fender" }, P("brands")],
  ["categories", {}, P("categories")],
  ["categories", { shipping_region: "GB", currency: "GBP" }, P("categories")],
];

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

describe("reverb namespace", () => {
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

  it.each(ENDPOINTS)("reverb.%s posts its body", async (method, args, path) => {
    await (client.reverb as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(body()).toEqual(args);
  });

  it("reverb.categories, reverb.brands and reverb.search with no options post an empty body", async () => {
    for (const method of ["categories", "brands", "search"]) {
      vi.mocked(fetch).mockClear();
      await (client.reverb as unknown as Ns)[method]!();
      expect(vi.mocked(fetch).mock.calls[0]![0]).toBe(`https://api.scavio.dev/api/v1/reverb/${method}`);
      expect(body()).toEqual({});
    }
  });

  it("reverb.listing with no options posts an empty body (the API answers 400, not charged)", async () => {
    await client.reverb.listing();
    expect(vi.mocked(fetch).mock.calls[0]![0]).toBe("https://api.scavio.dev/api/v1/reverb/listing");
    expect(body()).toEqual({});
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.reverb))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual([
      "brands",
      "categories",
      "listing",
      "priceGuide",
      "priceGuideHistory",
      "priceGuideSearch",
      "priceGuideTransactions",
      "product",
      "productListings",
      "productReviews",
      "search",
      "sellerFeedback",
      "shop",
      "shopListings",
      "suggestions",
    ]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("timeout", () => {
    expect(REVERB_TIMEOUT).toBe(180_000);
  });

  it.each(ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0]) === i))(
    "reverb.%s raises the request timeout, never lowers it",
    async (method, args) => {
      const spy = vi.spyOn(globalThis, "setTimeout");
      const delays = () => spy.mock.calls.map((c) => c[1]);
      const call = (c: Scavio) => (c.reverb as unknown as Ns)[method]!(args);

      await call(client);
      expect(delays()).toContain(REVERB_TIMEOUT);

      spy.mockClear();
      await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
      expect(delays()).toContain(400_000);
      expect(delays()).not.toContain(REVERB_TIMEOUT);
    },
  );
});
