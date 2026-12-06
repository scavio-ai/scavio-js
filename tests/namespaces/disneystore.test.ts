import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Scavio, DISNEYSTORE_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const P = (seg: string) => `/api/v1/disneystore/${seg}`;
const MASTER = "5201058381487M";
const PURL = "https://www.disneystore.com/stitch-gingerbread-plush-lilo-and-stitch-12-415131166349.html";
const LIST_URL = "https://www.disneystore.com/sale/";
const FILTERS = { character: "Stitch", product_type: ["Plush", "Pajamas"] };
const COMMA = { product_type: "Cars, Trains & RC Toys" };
const ENDPOINTS: Row[] = [
  ["search", { query: "lightsaber" }, P("search")],
  [
    "search",
    {
      query: "stitch",
      sort: "price_asc",
      page: 2,
      page_size: 48,
      filters: FILTERS,
      on_sale: true,
      min_price: 10,
      max_price: 49.99,
      country: "us",
    },
    P("search"),
  ],
  ["listing", { path: "/toys-plush/plush/" }, P("listing")],
  ["listing", { url: LIST_URL, sort: "newest", filters: COMMA, page_size: 24 }, P("listing")],
  ["product", { pid: MASTER }, P("product")],
  ["product", { url: PURL }, P("product")],
  ["availability", { pid: MASTER, options: { size: "M" } }, P("availability")],
  ["availability", { url: PURL, country: "us" }, P("availability")],
  ["suggestions", { query: "elsa" }, P("suggestions")],
  ["reviews", { pid: "419079084116" }, P("reviews")],
  ["reviews", { url: PURL }, P("reviews")],
  ["categories", {}, P("categories")],
  ["categories", { country: "us" }, P("categories")],
];

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

describe("disneystore namespace", () => {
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

  it.each(ENDPOINTS)("disneystore.%s posts its body", async (method, args, path) => {
    await (client.disneystore as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(body()).toEqual(args);
  });

  it("disneystore.search keeps the wire field name query", async () => {
    await client.disneystore.search({ query: "lightsaber" });
    expect(body()).toEqual({ query: "lightsaber" });
  });

  it("disneystore.categories takes no input", async () => {
    await client.disneystore.categories();
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev${P("categories")}`);
    expect(body()).toEqual({});
  });

  it("disneystore filters are an object sent unchanged; a comma in a value is never split", async () => {
    const filters = {
      product_type: ["Cars, Trains & RC Toys", "Plush"],
      character: "Stitch",
      movie_show: "Lilo & Stitch",
    };
    await client.disneystore.search({ query: "stitch", filters });
    expect(body()).toEqual({ query: "stitch", filters });
    expect(body().filters.product_type).toEqual(["Cars, Trains & RC Toys", "Plush"]);
    expect(body().filters.character).toBe("Stitch");
  });

  it("disneystore.availability sends options as an object", async () => {
    await client.disneystore.availability({ pid: MASTER, options: { size: "M" } });
    expect(body()).toEqual({ pid: MASTER, options: { size: "M" } });
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.disneystore))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["availability", "categories", "listing", "product", "reviews", "search", "suggestions"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("timeout", () => {
    expect(DISNEYSTORE_TIMEOUT).toBe(180_000);
  });

  it.each(ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0]) === i))(
    "disneystore.%s raises the request timeout, never lowers it",
    async (method, args) => {
      const spy = vi.spyOn(globalThis, "setTimeout");
      const delays = () => spy.mock.calls.map((c) => c[1]);
      const call = (c: Scavio) => (c.disneystore as unknown as Ns)[method]!(args);

      await call(client);
      expect(delays()).toContain(DISNEYSTORE_TIMEOUT);

      spy.mockClear();
      await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
      expect(delays()).toContain(400_000);
      expect(delays()).not.toContain(DISNEYSTORE_TIMEOUT);
    },
  );
});
