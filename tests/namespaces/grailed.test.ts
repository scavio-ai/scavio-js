import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Scavio, GRAILED_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const P = (seg: string) => `/api/v1/grailed/${seg}`;
const ENDPOINTS: Row[] = [
  ["search", { query: "rick owens geobasket" }, P("search")],
  [
    "search",
    {
      query: "rick owens geobasket",
      sort: "price_asc",
      designers: ["Rick Owens"],
      category: "footwear.hitop_sneakers",
      size: ["footwear.10", "footwear.10.5"],
      condition: ["is_new", "is_gently_used"],
      department: "menswear",
      strata: "grailed",
      location: ["United States", "Europe"],
      badges: "staff_pick",
      price_min: 100,
      price_max: 900.5,
      page: 7,
    },
    P("search"),
  ],
  ["search", { designers: "Maison Margiela", page: 2 }, P("search")],
  ["listing", { listing_id: 106008416 }, P("listing")],
  ["listing", { listing_id: "106008416" }, P("listing")],
  ["listing", { url: "https://www.grailed.com/listings/106008416-eastpak-walter-mini-bag" }, P("listing")],
  ["similar", { listing_id: 114379905 }, P("similar")],
  ["similar", { url: "https://www.grailed.com/listings/114379905-maison-margiela-gat" }, P("similar")],
  ["sellerSales", { seller_id: 11211389 }, P("seller-sales")],
  ["sellerSales", { seller_id: "11211389", page: 3 }, P("seller-sales")],
  ["seller", { seller_id: 11211389 }, P("seller")],
  ["seller", { listing_id: 114379905 }, P("seller")],
  ["seller", { url: "https://www.grailed.com/listings/114379905-maison-margiela-gat" }, P("seller")],
  ["sellerListings", { seller_id: 1312547 }, P("seller-listings")],
  ["sellerListings", { listing_id: 114379905 }, P("seller-listings")],
  ["designer", { slug: "rick-owens" }, P("designer")],
  ["designer", { slug: "rick-owens", department: "womenswear", category: "footwear" }, P("designer")],
  ["category", { slug: "low-top-sneakers" }, P("category")],
  ["category", { slug: "womens-tops", department: "womenswear" }, P("category")],
  ["designers", { query: "margiela" }, P("designers")],
  ["categories", {}, P("categories")],
];

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

describe("grailed namespace", () => {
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

  it.each(ENDPOINTS)("grailed.%s posts its body", async (method, args, path) => {
    await (client.grailed as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(body()).toEqual(args);
  });

  it("grailed.categories and grailed.designers with no options post an empty body", async () => {
    await client.grailed.categories();
    expect(vi.mocked(fetch).mock.calls[0]![0]).toBe("https://api.scavio.dev/api/v1/grailed/categories");
    expect(body()).toEqual({});
    vi.mocked(fetch).mockClear();
    await client.grailed.designers();
    expect(vi.mocked(fetch).mock.calls[0]![0]).toBe("https://api.scavio.dev/api/v1/grailed/designers");
    expect(body()).toEqual({});
  });

  it("grailed.listing with no options posts an empty body (the API answers 400, not charged)", async () => {
    await client.grailed.listing();
    expect(vi.mocked(fetch).mock.calls[0]![0]).toBe("https://api.scavio.dev/api/v1/grailed/listing");
    expect(body()).toEqual({});
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.grailed))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual([
      "categories",
      "category",
      "designer",
      "designers",
      "listing",
      "search",
      "seller",
      "sellerListings",
      "sellerSales",
      "similar",
    ]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("timeout", () => {
    expect(GRAILED_TIMEOUT).toBe(180_000);
  });

  it.each(ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0]) === i))(
    "grailed.%s raises the request timeout, never lowers it",
    async (method, args) => {
      const spy = vi.spyOn(globalThis, "setTimeout");
      const delays = () => spy.mock.calls.map((c) => c[1]);
      const call = (c: Scavio) => (c.grailed as unknown as Ns)[method]!(args);

      await call(client);
      expect(delays()).toContain(GRAILED_TIMEOUT);

      spy.mockClear();
      await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
      expect(delays()).toContain(400_000);
      expect(delays()).not.toContain(GRAILED_TIMEOUT);
    },
  );
});
