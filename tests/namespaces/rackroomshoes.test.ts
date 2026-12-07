import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Scavio, RACKROOMSHOES_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const P = (seg: string) => `/api/v1/rackroomshoes/${seg}`;
const CODE = "402698";
const PURL = "https://www.rackroomshoes.com/p/nike-womens-court-vision-low-sneaker/402698";
const CAT_URL = "https://www.rackroomshoes.com/cs/womens";
const VARIANT = "060724026984";
const BOOTIE = { style: "Bootie & Ankle Boots" };
const PRICE = { priceRange: "$20 - $29.99" };
const MANY = { style: "Bootie & Ankle Boots", sizeWomens: ["8", "8.5"] };
const ENDPOINTS: Row[] = [
  ["search", { query: "boots" }, P("search")],
  [
    "search",
    { query: "boots", sort: "price_asc", page: 2, page_size: 90, filters: MANY, country: "us" },
    P("search"),
  ],
  ["category", { code: "womens", page: 2, filters: BOOTIE }, P("category")],
  ["category", { url: CAT_URL, sort: "top_rated" }, P("category")],
  ["sale", {}, P("sale")],
  ["sale", { sort: "price_asc", filters: PRICE }, P("sale")],
  ["brand", { brand: "crocs" }, P("brand")],
  ["brand", { brand: "nike", sort: "new_arrivals", page_size: 30, filters: MANY }, P("brand")],
  ["product", { code: CODE }, P("product")],
  ["product", { url: PURL, country: "us" }, P("product")],
  ["stores", { zip: "27601" }, P("stores")],
  ["stores", { latitude: 35.78, longitude: -78.64, radius_miles: 50, page: 2, page_size: 20 }, P("stores")],
  ["storeStock", { variant: VARIANT, store: "442" }, P("store-stock")],
  ["storeStock", { variant: "070724026983", zip: "27601", max_stores: 20, country: "us" }, P("store-stock")],
  ["reviews", { code: CODE }, P("reviews")],
  ["reviews", { url: PURL }, P("reviews")],
];
const SLOW = new Set(["search", "category", "sale", "brand", "storeStock", "reviews"]);

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

describe("rackroomshoes namespace", () => {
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

  it.each(ENDPOINTS)("rackroomshoes.%s posts its body", async (method, args, path) => {
    await (client.rackroomshoes as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(body()).toEqual(args);
  });

  it("rackroomshoes.search keeps the wire field name query", async () => {
    await client.rackroomshoes.search({ query: "sneakers", sort: "top_rated" });
    expect(body()).toEqual({ query: "sneakers", sort: "top_rated" });
  });

  it("rackroomshoes.sale works with no options", async () => {
    await client.rackroomshoes.sale();
    expect(vi.mocked(fetch).mock.calls[0]![0]).toBe(`https://api.scavio.dev${P("sale")}`);
    expect(body()).toEqual({});
  });

  it("rackroomshoes.storeStock posts to the store-stock route with zip and max_stores", async () => {
    await client.rackroomshoes.storeStock({ variant: "070724026983", zip: "27601", max_stores: 4 });
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev${P("store-stock")}`);
    expect(body()).toEqual({ variant: "070724026983", zip: "27601", max_stores: 4 });
  });

  it("rackroomshoes filters go out unchanged: Bootie & Ankle Boots, $20 - $29.99, arrays, encoded values", async () => {
    const filters = {
      style: "Bootie & Ankle Boots",
      priceRange: ["$20 - $29.99", "$30 - $39.99"],
      sizeWomens: ["8", "8.5"],
      category: "Athletic%20%26%20Sneakers",
    };
    await client.rackroomshoes.search({ query: "boots", filters });
    expect(body()).toEqual({ query: "boots", filters });
    expect(body().filters.style).toBe("Bootie & Ankle Boots");
    expect(body().filters.priceRange).toEqual(["$20 - $29.99", "$30 - $39.99"]);
    expect(body().filters.sizeWomens).toEqual(["8", "8.5"]);
    expect(body().filters.category).toBe("Athletic%20%26%20Sneakers");
    expect(Object.keys(body().filters)).toEqual(["style", "priceRange", "sizeWomens", "category"]);
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.rackroomshoes))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual([
      "brand",
      "category",
      "product",
      "reviews",
      "sale",
      "search",
      "storeStock",
      "stores",
    ]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("timeout", () => {
    expect(RACKROOMSHOES_TIMEOUT).toBe(180_000);
  });

  const firstOfEach = ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0]) === i);

  it.each(firstOfEach.filter((r) => SLOW.has(r[0])))(
    "rackroomshoes.%s raises the request timeout, never lowers it",
    async (method, args) => {
      const spy = vi.spyOn(globalThis, "setTimeout");
      const delays = () => spy.mock.calls.map((c) => c[1]);
      const call = (c: Scavio) => (c.rackroomshoes as unknown as Ns)[method]!(args);

      await call(client);
      expect(delays()).toContain(RACKROOMSHOES_TIMEOUT);

      spy.mockClear();
      await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
      expect(delays()).toContain(400_000);
      expect(delays()).not.toContain(RACKROOMSHOES_TIMEOUT);
    },
  );

  it.each(firstOfEach.filter((r) => !SLOW.has(r[0])))(
    "rackroomshoes.%s keeps the client's own timeout",
    async (method, args) => {
      const spy = vi.spyOn(globalThis, "setTimeout");
      const delays = () => spy.mock.calls.map((c) => c[1]);

      await (client.rackroomshoes as unknown as Ns)[method]!(args);
      expect(delays()).not.toContain(RACKROOMSHOES_TIMEOUT);

      spy.mockClear();
      const slow = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 });
      await (slow.rackroomshoes as unknown as Ns)[method]!(args);
      expect(delays()).toContain(400_000);
    },
  );
});
