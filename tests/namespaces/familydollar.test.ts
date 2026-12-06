import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Scavio, FAMILYDOLLAR_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const P = (seg: string) => `/api/v1/familydollar/${seg}`;
const ITEM = "FD3000628";
const PURL = "https://www.familydollar.com/sparkle-paper-towel-white-6-double-rolls/FD3000628";
const STORE_URL = "https://locations.familydollar.com/tx/abilene/1210-n-mockingbird-ln";
const ENDPOINTS: Row[] = [
  ["search", { q: "paper towels" }, P("search")],
  ["search", { q: "candy", sort: "newest", page: 2, page_size: 24 }, P("search")],
  ["search", { deals: "clearance" }, P("search")],
  ["search", { q: "paper towels", brand: "Bounty", rating: 4, in_store_only: true }, P("search")],
  ["search", { q: "plates", filters: ["3543933063"], price_point: 1.25, max_price: 3 }, P("search")],
  ["category", { category: "2434039999", sort: "price_low", page: 2 }, P("category")],
  ["category", { category: "fd-household", deals: "clearance", q: "towels" }, P("category")],
  ["categories", {}, P("categories")],
  ["categories", { category: "fd-household" }, P("categories")],
  ["product", { item_id: ITEM }, P("product")],
  ["product", { url: PURL }, P("product")],
  ["onlineStock", { item_id: "FD1402341" }, P("online-stock")],
  ["storeStock", { item_id: "FD1402341", store_id: "23635", zip: "79601", state: "TX" }, P("store-stock")],
  ["storeStock", { url: PURL, store_id: 31016 }, P("store-stock")],
  ["stores", { zip: "79603" }, P("stores")],
  ["store", { url: STORE_URL }, P("store")],
  ["store", { slug: "tx/abilene" }, P("store")],
  ["reviews", { item_id: ITEM }, P("reviews")],
  ["coupons", {}, P("coupons")],
  ["coupons", { category: "fd-beauty", q: "save" }, P("coupons")],
  ["weeklyAd", { store_number: "1722", store_id: 21722 }, P("weekly-ad")],
  ["weeklyAd", { store_number: 6259, store_id: "26259", zip: "14605", state: "NY" }, P("weekly-ad")],
];

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

describe("familydollar namespace", () => {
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

  it.each(ENDPOINTS)("familydollar.%s posts its body", async (method, args, path) => {
    await (client.familydollar as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(body()).toEqual(args);
  });

  it("familydollar.categories and coupons with no options post an empty body", async () => {
    await client.familydollar.categories();
    await client.familydollar.coupons();
    const calls = vi.mocked(fetch).mock.calls;
    expect(calls[0]![0]).toBe("https://api.scavio.dev/api/v1/familydollar/categories");
    expect(calls[1]![0]).toBe("https://api.scavio.dev/api/v1/familydollar/coupons");
    expect(JSON.parse((calls[0]![1] as RequestInit).body as string)).toEqual({});
    expect(JSON.parse((calls[1]![1] as RequestInit).body as string)).toEqual({});
  });

  it("familydollar.weeklyAd keeps the wire field names", async () => {
    await client.familydollar.weeklyAd({ store_number: "1722", store_id: "21722" });
    expect(body()).toEqual({ store_number: "1722", store_id: "21722" });
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.familydollar))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual([
      "categories",
      "category",
      "coupons",
      "onlineStock",
      "product",
      "reviews",
      "search",
      "store",
      "storeStock",
      "stores",
      "weeklyAd",
    ]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("timeout", () => {
    expect(FAMILYDOLLAR_TIMEOUT).toBe(180_000);
  });

  it.each(ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0]) === i))(
    "familydollar.%s raises the request timeout, never lowers it",
    async (method, args) => {
      const spy = vi.spyOn(globalThis, "setTimeout");
      const delays = () => spy.mock.calls.map((c) => c[1]);
      const call = (c: Scavio) => (c.familydollar as unknown as Ns)[method]!(args);

      await call(client);
      expect(delays()).toContain(FAMILYDOLLAR_TIMEOUT);

      spy.mockClear();
      await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
      expect(delays()).toContain(400_000);
      expect(delays()).not.toContain(FAMILYDOLLAR_TIMEOUT);
    },
  );
});
