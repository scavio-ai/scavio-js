import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Scavio, DISCOGS_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const P = (seg: string) => `/api/v1/discogs/${seg}`;
const ENDPOINTS: Row[] = [
  ["search", { query: "nirvana nevermind" }, P("search")],
  ["search", { query: "nirvana nevermind", type: "release", format: "Vinyl", sort: "year_asc" }, P("search")],
  ["search", { genre: "Electronic", style: "House", country: "UK", decade: 1990, page: 2 }, P("search")],
  ["search", { year: 1991, type: "master", sort: "have_desc" }, P("search")],
  ["release", { release_id: "249504" }, P("release")],
  ["release", { release_id: 249504 }, P("release")],
  ["release", { url: "https://www.discogs.com/release/249504" }, P("release")],
  ["master", { master_id: "13814" }, P("master")],
  ["master", { url: "https://www.discogs.com/master/13814" }, P("master")],
  ["releaseListings", { release_id: "249504" }, P("release-listings")],
  [
    "releaseListings",
    {
      release_id: 249504,
      sort: "price_asc",
      page: 2,
      per_page: 50,
      ships_from: "United Kingdom",
      condition: "very_good_plus",
      currency: "GBP",
    },
    P("release-listings"),
  ],
  ["listing", { listing_id: "3742297405" }, P("listing")],
  ["listing", { url: "https://www.discogs.com/sell/item/3742297405" }, P("listing")],
  ["marketplaceSearch", { query: "miles davis kind of blue" }, P("marketplace-search")],
  [
    "marketplaceSearch",
    {
      query: "miles davis kind of blue",
      format: "Vinyl",
      condition: "near_mint",
      ships_from: "United States",
      sort: "price_asc",
    },
    P("marketplace-search"),
  ],
  ["marketplaceSearch", { style: "Techno" }, P("marketplace-search")],
  ["artist", { artist_id: "125246" }, P("artist")],
  ["artist", { url: "https://www.discogs.com/artist/125246" }, P("artist")],
  ["label", { label_id: 281 }, P("label")],
  ["label", { url: "https://www.discogs.com/label/281" }, P("label")],
  ["seller", { username: "recordsale-de" }, P("seller")],
  [
    "seller",
    {
      username: "recordsale-de",
      sort: "price_desc",
      page: 3,
      per_page: 100,
      format: "Vinyl",
      genre: "Electronic",
      style: "House",
    },
    P("seller"),
  ],
  ["sellerFeedback", { username: "decks.de" }, P("seller-feedback")],
  ["sellerFeedback", { username: "decks.de", rating: "negative", page: 2 }, P("seller-feedback")],
];

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

describe("discogs namespace", () => {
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

  it.each(ENDPOINTS)("discogs.%s posts its body", async (method, args, path) => {
    await (client.discogs as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(body()).toEqual(args);
  });

  it("discogs.release with no options posts an empty body (the API answers 400, not charged)", async () => {
    await client.discogs.release();
    expect(vi.mocked(fetch).mock.calls[0]![0]).toBe("https://api.scavio.dev/api/v1/discogs/release");
    expect(body()).toEqual({});
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.discogs))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual([
      "artist",
      "label",
      "listing",
      "marketplaceSearch",
      "master",
      "release",
      "releaseListings",
      "search",
      "seller",
      "sellerFeedback",
    ]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("timeout", () => {
    expect(DISCOGS_TIMEOUT).toBe(180_000);
  });

  it.each(ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0]) === i))(
    "discogs.%s raises the request timeout, never lowers it",
    async (method, args) => {
      const spy = vi.spyOn(globalThis, "setTimeout");
      const delays = () => spy.mock.calls.map((c) => c[1]);
      const call = (c: Scavio) => (c.discogs as unknown as Ns)[method]!(args);

      await call(client);
      expect(delays()).toContain(DISCOGS_TIMEOUT);

      spy.mockClear();
      await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
      expect(delays()).toContain(400_000);
      expect(delays()).not.toContain(DISCOGS_TIMEOUT);
    },
  );
});
