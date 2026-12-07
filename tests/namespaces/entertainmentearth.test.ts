import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Scavio, ENTERTAINMENTEARTH_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const P = (seg: string) => `/api/v1/entertainmentearth/${seg}`;
const SKU = "SUP82734Z";
const PURL =
  "https://www.entertainmentearth.com/product/godzilla-ultimates-wave-09-king-ghidorah-minus-zero-action-figure/sup82734z";
const LIST_URL = "https://www.entertainmentearth.com/s/funko/c";
const FILTERS = { Theme: "Monsters, Inc.", "Product Type": "Vinyl Figures" };
const MANY = { "Product Type": ["Vinyl Figures", "Action Figures"], Price: "$251+" };
const ENDPOINTS: Row[] = [
  ["search", { query: "black series" }, P("search")],
  [
    "search",
    {
      query: "black series",
      sort: "price_desc",
      page: 2,
      page_size: 99,
      filters: MANY,
      availability: "pre_order",
      country: "us",
    },
    P("search"),
  ],
  ["listing", { path: "/s/funko/c", filters: FILTERS }, P("listing")],
  [
    "listing",
    { url: LIST_URL, sort: "newly_added", page_size: 198, availability: "in_stock" },
    P("listing"),
  ],
  ["product", { sku: SKU }, P("product")],
  ["product", { url: PURL, country: "us" }, P("product")],
  ["categories", {}, P("categories")],
  ["categories", { kind: "theme", letter: "g" }, P("categories")],
  ["deals", {}, P("deals")],
  ["deals", { section: "not_mint", sort: "price_asc", page: 2, filters: FILTERS }, P("deals")],
  ["dropZone", {}, P("drop-zone")],
  ["dropZone", { country: "us" }, P("drop-zone")],
  ["suggestions", { query: "godz" }, P("suggestions")],
];

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

describe("entertainmentearth namespace", () => {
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

  it.each(ENDPOINTS)("entertainmentearth.%s posts its body", async (method, args, path) => {
    await (client.entertainmentearth as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(body()).toEqual(args);
  });

  it("entertainmentearth.search keeps the wire field name query", async () => {
    await client.entertainmentearth.search({ query: "black series", sort: "price_desc" });
    expect(body()).toEqual({ query: "black series", sort: "price_desc" });
  });

  it("entertainmentearth.dropZone posts to the drop-zone route", async () => {
    await client.entertainmentearth.dropZone();
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev${P("drop-zone")}`);
    expect(body()).toEqual({});
  });

  it("entertainmentearth.categories and deals take no input", async () => {
    await client.entertainmentearth.categories();
    await client.entertainmentearth.deals();
    const calls = vi.mocked(fetch).mock.calls;
    expect(calls[0]![0]).toBe(`https://api.scavio.dev${P("categories")}`);
    expect(calls[1]![0]).toBe(`https://api.scavio.dev${P("deals")}`);
    expect(JSON.parse((calls[0]![1] as RequestInit).body as string)).toEqual({});
    expect(JSON.parse((calls[1]![1] as RequestInit).body as string)).toEqual({});
  });

  it("entertainmentearth filters go out unchanged: facet names with spaces, plain values, a comma is never split", async () => {
    const filters = {
      Theme: "Monsters, Inc.",
      "Product Type": ["Vinyl Figures", "Action Figures"],
      Price: "$251+",
      Company: "Monsters%2C%20Inc.",
    };
    await client.entertainmentearth.listing({ path: "/s/funko/c", filters });
    expect(body()).toEqual({ path: "/s/funko/c", filters });
    expect(body().filters.Theme).toBe("Monsters, Inc.");
    expect(body().filters["Product Type"]).toEqual(["Vinyl Figures", "Action Figures"]);
    expect(body().filters.Price).toBe("$251+");
    expect(body().filters.Company).toBe("Monsters%2C%20Inc.");
    expect(Object.keys(body().filters)).toEqual(["Theme", "Product Type", "Price", "Company"]);
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.entertainmentearth))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual([
      "categories",
      "deals",
      "dropZone",
      "listing",
      "product",
      "search",
      "suggestions",
    ]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("timeout", () => {
    expect(ENTERTAINMENTEARTH_TIMEOUT).toBe(180_000);
  });

  it.each(ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0]) === i))(
    "entertainmentearth.%s raises the request timeout, never lowers it",
    async (method, args) => {
      const spy = vi.spyOn(globalThis, "setTimeout");
      const delays = () => spy.mock.calls.map((c) => c[1]);
      const call = (c: Scavio) => (c.entertainmentearth as unknown as Ns)[method]!(args);

      await call(client);
      expect(delays()).toContain(ENTERTAINMENTEARTH_TIMEOUT);

      spy.mockClear();
      await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
      expect(delays()).toContain(400_000);
      expect(delays()).not.toContain(ENTERTAINMENTEARTH_TIMEOUT);
    },
  );
});
