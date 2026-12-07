import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Scavio, SHOPIFY_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const P = (seg: string) => `/api/v1/shopify/${seg}`;
const LM = "www.leatherman.com";
const ENDPOINTS: Row[] = [
  ["store", { domain: LM }, P("store")],
  ["store", { domain: LM, country: "GB" }, P("store")],
  ["products", { domain: "shop.pbs.org", limit: 5 }, P("products")],
  ["products", { domain: "shop.pbs.org", page: 3, limit: 250, country: "CA" }, P("products")],
  ["product", { domain: LM, handle: "curl" }, P("product")],
  ["product", { domain: LM, url: "https://www.leatherman.com/products/curl" }, P("product")],
  ["collections", { domain: LM, limit: 10 }, P("collections")],
  ["collections", { domain: LM, page: 2, limit: 250 }, P("collections")],
  ["collectionProducts", { domain: LM, handle: "multi-tools" }, P("collection-products")],
  [
    "collectionProducts",
    { domain: LM, handle: "multi-tools", sort: "price-ascending", page: 2, country: "DE" },
    P("collection-products"),
  ],
  ["search", { domain: LM, query: "knife" }, P("search")],
  [
    "search",
    {
      domain: LM,
      query: "knife",
      page: 2,
      sort: "price-descending",
      available_only: true,
      price_min: 20,
      price_max: 99.95,
      country: "AU",
    },
    P("search"),
  ],
  ["suggestions", { domain: LM, query: "knife" }, P("suggestions")],
  ["suggestions", { domain: LM, query: "knife", limit: 5 }, P("suggestions")],
  ["recommendations", { domain: LM, product_id: 7818495262813 }, P("recommendations")],
  ["recommendations", { domain: LM, handle: "curl", limit: 5, country: "GB" }, P("recommendations")],
];

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

describe("shopify namespace", () => {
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

  it.each(ENDPOINTS)("shopify.%s posts its body", async (method, args, path) => {
    await (client.shopify as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(body()).toEqual(args);
  });

  it("shopify.product with only a domain posts it as is (the API answers 400, not charged)", async () => {
    await client.shopify.product({ domain: LM });
    expect(vi.mocked(fetch).mock.calls[0]![0]).toBe("https://api.scavio.dev/api/v1/shopify/product");
    expect(body()).toEqual({ domain: LM });
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.shopify))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual([
      "collectionProducts",
      "collections",
      "product",
      "products",
      "recommendations",
      "search",
      "store",
      "suggestions",
    ]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("timeout", () => {
    expect(SHOPIFY_TIMEOUT).toBe(180_000);
  });

  it.each(ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0]) === i))(
    "shopify.%s raises the request timeout, never lowers it",
    async (method, args) => {
      const spy = vi.spyOn(globalThis, "setTimeout");
      const delays = () => spy.mock.calls.map((c) => c[1]);
      const call = (c: Scavio) => (c.shopify as unknown as Ns)[method]!(args);

      await call(client);
      expect(delays()).toContain(SHOPIFY_TIMEOUT);

      spy.mockClear();
      await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
      expect(delays()).toContain(400_000);
      expect(delays()).not.toContain(SHOPIFY_TIMEOUT);
    },
  );
});
