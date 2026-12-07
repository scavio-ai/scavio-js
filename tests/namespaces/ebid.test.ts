import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Scavio, EBID_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const P = (seg: string) => `/api/v1/ebid/${seg}`;
const ENDPOINTS: Row[] = [
  ["search", { query: "lego" }, P("search")],
  ["search", { query: "lego", sort: "price_asc", page: 2, country: "us" }, P("search")],
  [
    "search",
    {
      category: 642,
      condition: "used",
      min_price: 1,
      max_price: 50.5,
      buy_now_only: true,
      located_in: "au",
      postcode: "SW1A 1AA",
      distance: 25,
      min_feedback: 10,
      search_descriptions: true,
    },
    P("search"),
  ],
  ["completed", { query: "lego" }, P("completed")],
  ["completed", { category: "642", sort: "price_desc", country: "de" }, P("completed")],
  ["listing", { id: "230666573" }, P("listing")],
  ["listing", { id: 230666573, country: "au" }, P("listing")],
  ["listing", { url: "https://www.ebid.net/uk/for-sale/item-224996915.htm" }, P("listing")],
  ["categories", {}, P("categories")],
  ["categories", { path: "coins-banknotes/banknotes", country: "uk" }, P("categories")],
  ["seller", { username: "gusfirefly" }, P("seller")],
  ["seller", { username: "gusfirefly", country: "us" }, P("seller")],
  ["sellerFeedback", { username: "gusfirefly", page: 2 }, P("seller-feedback")],
  ["sellerListings", { username: "gusfirefly", sort: "newest", country: "us" }, P("seller-listings")],
  ["store", { store: "CoinOtter" }, P("store")],
  ["store", { store: "CoinOtter", page: 2, country: "uk" }, P("store")],
  ["stores", {}, P("stores")],
  ["stores", { query: "coins", sort: "listings_desc", page: 2 }, P("stores")],
  ["stores", { query: "amcoins", by: "owner" }, P("stores")],
  ["home", {}, P("home")],
  ["home", { country: "us" }, P("home")],
];

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

describe("ebid namespace", () => {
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

  it.each(ENDPOINTS)("ebid.%s posts its body", async (method, args, path) => {
    await (client.ebid as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(body()).toEqual(args);
  });

  it("ebid.listing with no options posts an empty body (the API answers 400, not charged)", async () => {
    await client.ebid.listing();
    expect(vi.mocked(fetch).mock.calls[0]![0]).toBe("https://api.scavio.dev/api/v1/ebid/listing");
    expect(body()).toEqual({});
  });

  it("ebid.home takes no options", async () => {
    await client.ebid.home();
    expect(vi.mocked(fetch).mock.calls[0]![0]).toBe("https://api.scavio.dev/api/v1/ebid/home");
    expect(body()).toEqual({});
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.ebid))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual([
      "categories",
      "completed",
      "home",
      "listing",
      "search",
      "seller",
      "sellerFeedback",
      "sellerListings",
      "store",
      "stores",
    ]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("timeout", () => {
    expect(EBID_TIMEOUT).toBe(180_000);
  });

  it.each(ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0]) === i))(
    "ebid.%s raises the request timeout, never lowers it",
    async (method, args) => {
      const spy = vi.spyOn(globalThis, "setTimeout");
      const delays = () => spy.mock.calls.map((c) => c[1]);
      const call = (c: Scavio) => (c.ebid as unknown as Ns)[method]!(args);

      await call(client);
      expect(delays()).toContain(EBID_TIMEOUT);

      spy.mockClear();
      await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
      expect(delays()).toContain(400_000);
      expect(delays()).not.toContain(EBID_TIMEOUT);
    },
  );
});
