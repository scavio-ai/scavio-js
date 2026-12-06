import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Scavio, PACSUN_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const P = (seg: string) => `/api/v1/pacsun/${seg}`;
const PID = "0193519271044";
const PURL = "https://www.pacsun.com/pacsun/parallel-applique-striped-fleece-hoodie-0193519271044.html";
const CAT = "/mens/graphic-tees/";
const CAT_URL = "https://www.pacsun.com/mens/graphic-tees/";
const STORE = "fashion-island-newport-beach-ca-1237";
const STORE_URL = "https://www.pacsun.com/store/fashion-island-newport-beach-ca-1237";
const TEES = { "mens-shop-by-style": "Graphics & Tees" };
const MANY = { brand: "Fear of God ESSENTIALS", size: ["M", "L"] };
const ENDPOINTS: Row[] = [
  ["search", { query: "hoodie" }, P("search")],
  [
    "search",
    { query: "hoodie", sort: "newest", page: 2, page_size: 12, filters: MANY, country: "us" },
    P("search"),
  ],
  ["category", { path: CAT, sort: "best_sellers", page: 2 }, P("category")],
  ["category", { url: CAT_URL, filters: { size: ["M", "L"] } }, P("category")],
  ["brand", { brand: "adidas" }, P("brand")],
  ["brand", { brand: "adidas", department: "mens", sort: "price_desc", filters: TEES }, P("brand")],
  ["sale", {}, P("sale")],
  ["sale", { department: "womens", filters: { "special-offers": "Now 15% Off" } }, P("sale")],
  ["product", { pid: PID }, P("product")],
  ["product", { url: PURL, country: "us" }, P("product")],
  ["storeStock", { sku: "10043635", zip: "60601" }, P("store-stock")],
  ["storeStock", { pid: PID, size: "MED", zip: "60601", country: "us" }, P("store-stock")],
  ["stores", { zip: "92627", radius: 50 }, P("stores")],
  ["stores", { latitude: 33.648, longitude: -117.921 }, P("stores")],
  ["store", { slug: STORE }, P("store")],
  ["store", { url: STORE_URL, country: "us" }, P("store")],
  ["suggestions", { query: "jean" }, P("suggestions")],
];
const SLOW = new Set(["category", "brand", "product", "storeStock"]);

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

describe("pacsun namespace", () => {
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

  it.each(ENDPOINTS)("pacsun.%s posts its body", async (method, args, path) => {
    await (client.pacsun as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(body()).toEqual(args);
  });

  it("pacsun.search keeps the wire field name query", async () => {
    await client.pacsun.search({ query: "graphic tee", sort: "price_asc" });
    expect(body()).toEqual({ query: "graphic tee", sort: "price_asc" });
  });

  it("pacsun.sale works with no options", async () => {
    await client.pacsun.sale();
    expect(vi.mocked(fetch).mock.calls[0]![0]).toBe(`https://api.scavio.dev${P("sale")}`);
    expect(body()).toEqual({});
  });

  it("pacsun.storeStock posts to the store-stock route", async () => {
    await client.pacsun.storeStock({ pid: PID, size: "MED", zip: "60601" });
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev${P("store-stock")}`);
    expect(body()).toEqual({ pid: PID, size: "MED", zip: "60601" });
  });

  it("pacsun filters go out unchanged: Graphics & Tees, hyphenated ids, arrays, encoded values", async () => {
    const filters = {
      "mens-shop-by-style": "Graphics & Tees",
      size: ["M", "L"],
      brand: ["Fear of God ESSENTIALS", "adidas"],
      "womens-shop-by-style": "Bags%20%26%20Backpacks",
    };
    await client.pacsun.brand({ brand: "adidas", department: "mens", filters });
    expect(body()).toEqual({ brand: "adidas", department: "mens", filters });
    expect(body().filters["mens-shop-by-style"]).toBe("Graphics & Tees");
    expect(body().filters.size).toEqual(["M", "L"]);
    expect(body().filters.brand).toEqual(["Fear of God ESSENTIALS", "adidas"]);
    expect(body().filters["womens-shop-by-style"]).toBe("Bags%20%26%20Backpacks");
    expect(Object.keys(body().filters)).toEqual(["mens-shop-by-style", "size", "brand", "womens-shop-by-style"]);
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.pacsun))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual([
      "brand",
      "category",
      "product",
      "sale",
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
    expect(PACSUN_TIMEOUT).toBe(180_000);
  });

  const firstOfEach = ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0]) === i);

  it.each(firstOfEach.filter((r) => SLOW.has(r[0])))(
    "pacsun.%s raises the request timeout, never lowers it",
    async (method, args) => {
      const spy = vi.spyOn(globalThis, "setTimeout");
      const delays = () => spy.mock.calls.map((c) => c[1]);
      const call = (c: Scavio) => (c.pacsun as unknown as Ns)[method]!(args);

      await call(client);
      expect(delays()).toContain(PACSUN_TIMEOUT);

      spy.mockClear();
      await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
      expect(delays()).toContain(400_000);
      expect(delays()).not.toContain(PACSUN_TIMEOUT);
    },
  );

  it.each(firstOfEach.filter((r) => !SLOW.has(r[0])))(
    "pacsun.%s keeps the client's own timeout",
    async (method, args) => {
      const spy = vi.spyOn(globalThis, "setTimeout");
      const delays = () => spy.mock.calls.map((c) => c[1]);

      await (client.pacsun as unknown as Ns)[method]!(args);
      expect(delays()).not.toContain(PACSUN_TIMEOUT);

      spy.mockClear();
      const slow = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 });
      await (slow.pacsun as unknown as Ns)[method]!(args);
      expect(delays()).toContain(400_000);
    },
  );
});
