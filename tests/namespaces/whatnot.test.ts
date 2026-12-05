import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Scavio, WHATNOT_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const P = (seg: string) => `/api/v1/whatnot/${seg}`;
const ENDPOINTS: Row[] = [
  ["search", { query: "charizard" }, P("search")],
  [
    "search",
    {
      query: "charizard",
      country: "gb",
      sort: "price_desc",
      buying_format: "auction",
      price_min: 20,
      price_max: 500.5,
      condition: ["New", "Graded"],
      category: "pokemon_cards",
      ship_from: ["US", "GB"],
      premier_shop: true,
    },
    P("search"),
  ],
  ["listing", { id: "TGlzdGluZ05vZGU6MjY5MjIwMDYwNg==" }, P("listing")],
  ["listing", { id: 2692200606, country: "de" }, P("listing")],
  ["listing", { url: "https://www.whatnot.com/listing/TGlzdGluZ05vZGU6MjY5MjIwMDYwNg==" }, P("listing")],
  ["shows", { query: "jordan" }, P("shows")],
  ["shows", { query: "jordan", status: "upcoming", sort: "viewers_desc", category: [907, "1092"] }, P("shows")],
  ["categoryShows", { category: "pokemon_cards" }, P("category-shows")],
  ["categoryShows", { category: "https://www.whatnot.com/tag/sports_cards" }, P("category-shows")],
  ["show", { id: "21a2274f-7e60-4982-abb0-f808b6aa220f" }, P("show")],
  ["show", { url: "https://www.whatnot.com/live/21a2274f-7e60-4982-abb0-f808b6aa220f" }, P("show")],
  ["categories", {}, P("categories")],
  ["seller", { username: "clovrcards" }, P("seller")],
  ["seller", { url: "https://www.whatnot.com/user/clovrcards" }, P("seller")],
  ["sellerShop", { username: "clovrcards" }, P("seller-shop")],
  ["sellerReviews", { username: "clovrcards" }, P("seller-reviews")],
  ["sellerReviews", { url: "https://www.whatnot.com/user/clovrcards" }, P("seller-reviews")],
  ["sellerSearch", { query: "sneakers" }, P("seller-search")],
];

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

describe("whatnot namespace", () => {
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

  it.each(ENDPOINTS)("whatnot.%s posts its body", async (method, args, path) => {
    await (client.whatnot as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(body()).toEqual(args);
  });

  it("whatnot.categories with no options posts an empty body", async () => {
    await client.whatnot.categories();
    expect(vi.mocked(fetch).mock.calls[0]![0]).toBe("https://api.scavio.dev/api/v1/whatnot/categories");
    expect(body()).toEqual({});
  });

  it("whatnot.listing with no options posts an empty body (the API answers 400, not charged)", async () => {
    await client.whatnot.listing();
    expect(vi.mocked(fetch).mock.calls[0]![0]).toBe("https://api.scavio.dev/api/v1/whatnot/listing");
    expect(body()).toEqual({});
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.whatnot))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual([
      "categories",
      "categoryShows",
      "listing",
      "search",
      "seller",
      "sellerReviews",
      "sellerSearch",
      "sellerShop",
      "show",
      "shows",
    ]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("timeout", () => {
    expect(WHATNOT_TIMEOUT).toBe(180_000);
  });

  it.each(ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0]) === i))(
    "whatnot.%s raises the request timeout, never lowers it",
    async (method, args) => {
      const spy = vi.spyOn(globalThis, "setTimeout");
      const delays = () => spy.mock.calls.map((c) => c[1]);
      const call = (c: Scavio) => (c.whatnot as unknown as Ns)[method]!(args);

      await call(client);
      expect(delays()).toContain(WHATNOT_TIMEOUT);

      spy.mockClear();
      await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
      expect(delays()).toContain(400_000);
      expect(delays()).not.toContain(WHATNOT_TIMEOUT);
    },
  );
});
