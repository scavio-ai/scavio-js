import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Scavio, SCHEELS_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const P = (seg: string) => `/api/v1/scheels/${seg}`;
const ID = "35481-104050";
const SKU = "19277618041";
const PURL = "https://www.scheels.com/p/35481-104050";
const CAT_URL = "https://www.scheels.com/c/running-shoes/b/hoka/sale";
const ENDPOINTS: Row[] = [
  ["search", { query: "yeti cooler" }, P("search")],
  ["search", { query: "yeti cooler", sort: "price_asc", on_sale: true, country: "us" }, P("search")],
  ["category", { slug: "fishing-reels", sort: "price_asc", on_sale: true }, P("category")],
  ["category", { slug: "running-shoes", brand: "HOKA", sort: "newest" }, P("category")],
  ["category", { url: CAT_URL }, P("category")],
  ["brand", { brand: "YETI" }, P("brand")],
  ["brand", { brand: "YETI", category: "drinkware", sort: "price_desc", on_sale: false }, P("brand")],
  ["product", { product_id: ID }, P("product")],
  ["product", { sku: SKU, country: "us" }, P("product")],
  ["product", { url: PURL }, P("product")],
  ["storeStock", { product_id: ID, zip: "58103", max_stores: 3 }, P("store-stock")],
  ["storeStock", { sku: SKU }, P("store-stock")],
  [
    "storeStock",
    { url: PURL, sku: [SKU, "19277618034"], store: ["064", "084"], in_stock_only: true },
    P("store-stock"),
  ],
  ["storeStock", { product_id: ID, store: "064", state: "ND", country: "us" }, P("store-stock")],
  ["stores", { state: "ND" }, P("stores")],
  ["stores", { zip: "58103", country: "us" }, P("stores")],
  ["reviews", { product_id: ID }, P("reviews")],
  ["reviews", { sku: SKU }, P("reviews")],
  ["reviews", { url: PURL }, P("reviews")],
  ["suggestions", { query: "yet" }, P("suggestions")],
  ["suggestions", { query: "yeti", country: "us" }, P("suggestions")],
];
const SLOW = new Set(["search", "category", "brand", "reviews", "suggestions"]);

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

describe("scheels namespace", () => {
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

  it.each(ENDPOINTS)("scheels.%s posts its body", async (method, args, path) => {
    await (client.scheels as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(body()).toEqual(args);
  });

  it("scheels.search keeps the wire field name query", async () => {
    await client.scheels.search({ query: "yeti cooler", sort: "newest" });
    expect(body()).toEqual({ query: "yeti cooler", sort: "newest" });
  });

  it("scheels.stores works with no options (every store)", async () => {
    await client.scheels.stores();
    expect(vi.mocked(fetch).mock.calls[0]![0]).toBe(`https://api.scavio.dev${P("stores")}`);
    expect(body()).toEqual({});
  });

  it("scheels.storeStock posts to the store-stock route with arrays unchanged", async () => {
    await client.scheels.storeStock({ product_id: ID, sku: [SKU], store: ["064", "020"] });
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev${P("store-stock")}`);
    expect(body()).toEqual({ product_id: ID, sku: [SKU], store: ["064", "020"] });
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.scheels))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual([
      "brand",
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
    expect(SCHEELS_TIMEOUT).toBe(180_000);
  });

  const firstOfEach = ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0]) === i);

  it.each(firstOfEach.filter((r) => SLOW.has(r[0])))(
    "scheels.%s raises the request timeout, never lowers it",
    async (method, args) => {
      const spy = vi.spyOn(globalThis, "setTimeout");
      const delays = () => spy.mock.calls.map((c) => c[1]);
      const call = (c: Scavio) => (c.scheels as unknown as Ns)[method]!(args);

      await call(client);
      expect(delays()).toContain(SCHEELS_TIMEOUT);

      spy.mockClear();
      await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
      expect(delays()).toContain(400_000);
      expect(delays()).not.toContain(SCHEELS_TIMEOUT);
    },
  );

  it.each(firstOfEach.filter((r) => !SLOW.has(r[0])))(
    "scheels.%s keeps the client's own timeout",
    async (method, args) => {
      const spy = vi.spyOn(globalThis, "setTimeout");
      const delays = () => spy.mock.calls.map((c) => c[1]);

      await (client.scheels as unknown as Ns)[method]!(args);
      expect(delays()).not.toContain(SCHEELS_TIMEOUT);

      spy.mockClear();
      const slow = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 });
      await (slow.scheels as unknown as Ns)[method]!(args);
      expect(delays()).toContain(400_000);
    },
  );
});
