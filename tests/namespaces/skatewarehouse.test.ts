import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Scavio, SKATEWAREHOUSE_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const P = (seg: string) => `/api/v1/skatewarehouse/${seg}`;
const CODE = "INELSTR";
const PURL = "https://www.skatewarehouse.com/Independent_Stage_11_Standard_Truck/descpage-INELSTR.html";
const CAT_URL = "https://www.skatewarehouse.com/decks.html";
const FILTERS = [
  { facet: "Brand", value: "Independent, Inc" },
  { facet: "Price", value: "[* TO 19.99]" },
  { facet: "Clearance", value: "true" },
  { facet: "Truck Sizes", value: '8"' },
];
const ENDPOINTS: Row[] = [
  ["search", { query: "bones reds bearings" }, P("search")],
  ["search", { query: "trucks", sort: "price_asc", page: 2, page_size: 20, filters: FILTERS }, P("search")],
  ["category", { category: "SALESHOE", sort: "price_asc", page_size: 20 }, P("category")],
  ["category", { category: "decks.html", product_type: "Decks", page: 3, page_size: 100 }, P("category")],
  ["category", { url: CAT_URL, filters: [{ facet: "Brand", value: "Adidas" }], sort: "name_desc" }, P("category")],
  ["product", { code: CODE }, P("product")],
  ["product", { code: CODE, color: "SI" }, P("product")],
  ["product", { url: PURL }, P("product")],
  ["reviews", { code: "SFBNWH" }, P("reviews")],
  ["reviews", { url: PURL }, P("reviews")],
  ["brands", {}, P("brands")],
  ["categories", {}, P("categories")],
];

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

describe("skatewarehouse namespace", () => {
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

  it.each(ENDPOINTS)("skatewarehouse.%s posts its body", async (method, args, path) => {
    await (client.skatewarehouse as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(body()).toEqual(args);
  });

  it("skatewarehouse.search keeps the wire field name query", async () => {
    await client.skatewarehouse.search({ query: "black hoodie" });
    expect(body()).toEqual({ query: "black hoodie" });
  });

  it("skatewarehouse.brands and skatewarehouse.categories take no input", async () => {
    await client.skatewarehouse.brands();
    await client.skatewarehouse.categories();
    const calls = vi.mocked(fetch).mock.calls;
    expect(calls[0]![0]).toBe(`https://api.scavio.dev${P("brands")}`);
    expect(calls[1]![0]).toBe(`https://api.scavio.dev${P("categories")}`);
    for (const c of calls) expect(JSON.parse((c[1] as RequestInit).body as string)).toEqual({});
  });

  it("skatewarehouse filters are {facet, value} objects sent unchanged; a comma in a value is never split", async () => {
    const filters = [
      { facet: "Brand", value: "Independent, Inc" },
      { facet: "Brand", value: "Bones Bearings" },
      { facet: "Size", value: "8, 8.5" },
    ];
    await client.skatewarehouse.search({ query: "trucks", filters });
    expect(body().filters).toEqual(filters);
    expect(body().filters[0].value).toBe("Independent, Inc");
    expect(body().filters).toHaveLength(3);
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.skatewarehouse))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["brands", "categories", "category", "product", "reviews", "search"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("timeout", () => {
    expect(SKATEWAREHOUSE_TIMEOUT).toBe(180_000);
  });

  it.each(ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0]) === i))(
    "skatewarehouse.%s raises the request timeout, never lowers it",
    async (method, args) => {
      const spy = vi.spyOn(globalThis, "setTimeout");
      const delays = () => spy.mock.calls.map((c) => c[1]);
      const call = (c: Scavio) => (c.skatewarehouse as unknown as Ns)[method]!(args);

      await call(client);
      expect(delays()).toContain(SKATEWAREHOUSE_TIMEOUT);

      spy.mockClear();
      await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
      expect(delays()).toContain(400_000);
      expect(delays()).not.toContain(SKATEWAREHOUSE_TIMEOUT);
    },
  );
});
