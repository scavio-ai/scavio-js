import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Scavio, CURTSY_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const P = (seg: string) => `/api/v1/curtsy/${seg}`;
const ENDPOINTS: Row[] = [
  ["search", { query: "red dress" }, P("search")],
  [
    "search",
    {
      query: "red dress",
      sort: "price_asc",
      category: "clothing > dresses, jumpsuits & sets > dress",
      brand_id: ["atwxW4EuDt", "Xv6VMC4Huu"],
      size: ["S", "M"],
      color: "red",
      price_min: 5,
      price_max: 60.5,
      nwt: true,
      free_shipping: false,
      occasion: "cocktail party",
      page: 2,
    },
    P("search"),
  ],
  ["product", { id: "XKLVmgckr0" }, P("product")],
  ["product", { id: "XKLVmgckr0", include_comments: true }, P("product")],
  ["product", { url: "https://curtsyapp.com/item/free-people-barrel-flare-jeans/XKLVmgckr0" }, P("product")],
  ["similar", { id: "XKLVmgckr0" }, P("similar")],
  ["similar", { url: "https://curtsyapp.com/item/free-people-barrel-flare-jeans/XKLVmgckr0" }, P("similar")],
  ["brand", { brand: "free-people" }, P("brand")],
  ["brand", { brand: "Free People", category: "/jeans-and-denim", pant_size: "26", sort: "recent" }, P("brand")],
  ["category", { category: "/footwear", size: "8" }, P("category")],
  ["category", { category: "/footwear/boots", shoe_size: ["7", "7.5"], page: 3 }, P("category")],
  ["collection", { id: "NJWfxwpxrH", slug: "hiking-layers" }, P("collection")],
  ["collection", { url: "https://curtsyapp.com/collection/hiking-layers/NJWfxwpxrH", sort: "popularity" }, P("collection")],
  ["closet", { seller_id: "0C7Dv1HWNQ" }, P("closet")],
  ["closet", { seller_id: "https://curtsyapp.com/closet/0C7Dv1HWNQ", page: 2 }, P("closet")],
  ["sellerReviews", { seller_id: "vY8q0ubhYQ" }, P("seller-reviews")],
  ["brands", { letter: "f" }, P("brands")],
  ["categories", {}, P("categories")],
  ["suggestions", { query: "lulu" }, P("suggestions")],
  ["trending", {}, P("trending")],
];

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

describe("curtsy namespace", () => {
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

  it.each(ENDPOINTS)("curtsy.%s posts its body", async (method, args, path) => {
    await (client.curtsy as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(body()).toEqual(args);
  });

  it("curtsy.categories, curtsy.trending and curtsy.brands with no options post an empty body", async () => {
    for (const method of ["categories", "trending", "brands"]) {
      vi.mocked(fetch).mockClear();
      await (client.curtsy as unknown as Ns)[method]!();
      expect(vi.mocked(fetch).mock.calls[0]![0]).toBe(`https://api.scavio.dev/api/v1/curtsy/${method}`);
      expect(body()).toEqual({});
    }
  });

  it("curtsy.product with no options posts an empty body (the API answers 400, not charged)", async () => {
    await client.curtsy.product();
    expect(vi.mocked(fetch).mock.calls[0]![0]).toBe("https://api.scavio.dev/api/v1/curtsy/product");
    expect(body()).toEqual({});
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.curtsy))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual([
      "brand",
      "brands",
      "categories",
      "category",
      "closet",
      "collection",
      "product",
      "search",
      "sellerReviews",
      "similar",
      "suggestions",
      "trending",
    ]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("timeout", () => {
    expect(CURTSY_TIMEOUT).toBe(180_000);
  });

  it.each(ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0]) === i))(
    "curtsy.%s raises the request timeout, never lowers it",
    async (method, args) => {
      const spy = vi.spyOn(globalThis, "setTimeout");
      const delays = () => spy.mock.calls.map((c) => c[1]);
      const call = (c: Scavio) => (c.curtsy as unknown as Ns)[method]!(args);

      await call(client);
      expect(delays()).toContain(CURTSY_TIMEOUT);

      spy.mockClear();
      await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
      expect(delays()).toContain(400_000);
      expect(delays()).not.toContain(CURTSY_TIMEOUT);
    },
  );
});
