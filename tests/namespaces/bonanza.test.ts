import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Scavio, BONANZA_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const P = (seg: string) => `/api/v1/bonanza/${seg}`;
const ENDPOINTS: Row[] = [
  ["search", { query: "nintendo switch" }, P("search")],
  ["search", { query: "nintendo switch", sort: "price_asc", page: 2, currency: "GBP" }, P("search")],
  [
    "search",
    {
      category_id: "1249",
      min_price: 5,
      max_price: 50.5,
      free_shipping: true,
      traits: [{ trait_id: "96625", value_id: "104750044" }, "106211:1"],
    },
    P("search"),
  ],
  ["sold", { query: "pokemon" }, P("sold")],
  ["sold", { category_id: "139973", sort: "newest", page: 2 }, P("sold")],
  ["filters", { query: "nintendo switch" }, P("filters")],
  ["filters", { category_id: "1249" }, P("filters")],
  ["listing", { listing_id: "776539556" }, P("listing")],
  ["listing", { listing_id: "776539556", include_description: true, currency: "CAD" }, P("listing")],
  ["listing", { url: "https://www.bonanza.com/listings/776539556" }, P("listing")],
  ["categories", {}, P("categories")],
  ["category", { category_id: "139973" }, P("category")],
  ["category", { category_id: "139973", sort: "newest", page: 3, currency: "EUR" }, P("category")],
  ["booth", { booth: "RetroGamersUS" }, P("booth")],
  [
    "booth",
    {
      booth: "RetroGamersUS",
      query: "zelda",
      sort: "price_asc",
      category_id: "139973",
      page: 2,
      include_profile: true,
      currency: "AUD",
    },
    P("booth"),
  ],
  ["sellerFeedback", { user_id: "32059770" }, P("seller-feedback")],
  ["sellerFeedback", { user_id: "32059770", page: 2, rating: 1, role: "as_seller" }, P("seller-feedback")],
  ["suggestions", { term: "kitchenaid" }, P("suggestions")],
  ["deals", {}, P("deals")],
  ["deals", { query: "nintendo switch", sort: "price_desc", free_shipping: true }, P("deals")],
];

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

describe("bonanza namespace", () => {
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

  it.each(ENDPOINTS)("bonanza.%s posts its body", async (method, args, path) => {
    await (client.bonanza as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(body()).toEqual(args);
  });

  it("bonanza.listing with no options posts an empty body (the API answers 400, not charged)", async () => {
    await client.bonanza.listing();
    expect(vi.mocked(fetch).mock.calls[0]![0]).toBe("https://api.scavio.dev/api/v1/bonanza/listing");
    expect(body()).toEqual({});
  });

  it("bonanza.deals and bonanza.categories take no options", async () => {
    await client.bonanza.deals();
    await client.bonanza.categories();
    const calls = vi.mocked(fetch).mock.calls;
    expect(calls[0]![0]).toBe("https://api.scavio.dev/api/v1/bonanza/deals");
    expect(calls[1]![0]).toBe("https://api.scavio.dev/api/v1/bonanza/categories");
    expect(body()).toEqual({});
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.bonanza))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual([
      "booth",
      "categories",
      "category",
      "deals",
      "filters",
      "listing",
      "search",
      "sellerFeedback",
      "sold",
      "suggestions",
    ]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("timeout", () => {
    expect(BONANZA_TIMEOUT).toBe(180_000);
  });

  it.each(ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0]) === i))(
    "bonanza.%s raises the request timeout, never lowers it",
    async (method, args) => {
      const spy = vi.spyOn(globalThis, "setTimeout");
      const delays = () => spy.mock.calls.map((c) => c[1]);
      const call = (c: Scavio) => (c.bonanza as unknown as Ns)[method]!(args);

      await call(client);
      expect(delays()).toContain(BONANZA_TIMEOUT);

      spy.mockClear();
      await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
      expect(delays()).toContain(400_000);
      expect(delays()).not.toContain(BONANZA_TIMEOUT);
    },
  );
});
