import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Scavio } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const P = (seg: string) => `/api/v1/farmandfleet/${seg}`;
const BLAIN = "725537";
const PURL =
  "https://www.farmandfleet.com/products/725537-the-original-muck-boot-company-mens-mid-chore-waterproof-insulated-rubber-boots.html";
const CAT_URL = "https://www.farmandfleet.com/dog-food/";
const ENDPOINTS: Row[] = [
  ["search", { query: "muck boots" }, P("search")],
  [
    "search",
    {
      query: "muck boots",
      sort: "price_asc",
      page: 2,
      filters: { brand: ["The Original Muck Boot Company", "Tamarack"], size: "11" },
      country: "us",
    },
    P("search"),
  ],
  ["category", { slug: "dog-food", sort: "price_asc", page: 2 }, P("category")],
  ["category", { slug: "dog-food", filters: { brand: "Royal Canin", flavor: "Brown Rice, Chicken" } }, P("category")],
  ["category", { url: CAT_URL }, P("category")],
  ["deals", { offer: "clearance", sort: "price_asc" }, P("deals")],
  ["deals", { offer: ["on_sale", "rewards_offer"], filters: { brand: "Carhartt" }, page: 3 }, P("deals")],
  ["product", { blain_number: BLAIN }, P("product")],
  ["product", { url: PURL, country: "us" }, P("product")],
  ["storeStock", { store: "22", blain_number: BLAIN }, P("store-stock")],
  ["storeStock", { store: "22", url: PURL }, P("store-stock")],
  [
    "storeStock",
    { store: "22", query: "muck boots", sort: "best_sellers", page: 1, filters: { offer_category: "On Sale" } },
    P("store-stock"),
  ],
  ["stores", { state: "WI" }, P("stores")],
  ["stores", { zip: "53716", max_stores: 5, country: "us" }, P("stores")],
];

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

describe("farmandfleet namespace", () => {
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

  it.each(ENDPOINTS)("farmandfleet.%s posts its body", async (method, args, path) => {
    await (client.farmandfleet as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(body()).toEqual(args);
  });

  it("farmandfleet.search keeps the wire field name query and filters unchanged", async () => {
    await client.farmandfleet.search({ query: "muck boots", filters: { brand: "Tamarack" } });
    expect(body()).toEqual({ query: "muck boots", filters: { brand: "Tamarack" } });
  });

  it("farmandfleet.deals works with no options (all five offers)", async () => {
    await client.farmandfleet.deals();
    expect(vi.mocked(fetch).mock.calls[0]![0]).toBe(`https://api.scavio.dev${P("deals")}`);
    expect(body()).toEqual({});
  });

  it("farmandfleet.stores works with no options (every store)", async () => {
    await client.farmandfleet.stores();
    expect(vi.mocked(fetch).mock.calls[0]![0]).toBe(`https://api.scavio.dev${P("stores")}`);
    expect(body()).toEqual({});
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.farmandfleet))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["category", "deals", "product", "search", "storeStock", "stores"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  const firstOfEach = ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0]) === i);

  it.each(firstOfEach)("farmandfleet.%s keeps the client's own timeout", async (method, args) => {
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);

    await (client.farmandfleet as unknown as Ns)[method]!(args);
    expect(delays()).not.toContain(180_000);

    spy.mockClear();
    const own = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 60_000 });
    await (own.farmandfleet as unknown as Ns)[method]!(args);
    expect(delays()).toContain(60_000);
    expect(delays()).not.toContain(180_000);
  });
});
