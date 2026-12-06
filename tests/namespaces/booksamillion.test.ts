import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Scavio, BOOKSAMILLION_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const P = (seg: string) => `/api/v1/booksamillion/${seg}`;
const ID = "9780441172719";
const PURL = "https://www.booksamillion.com/p/Dune/Frank-Herbert/9780441172719";
const LIST_URL = "https://www.booksamillion.com/features?cat=bestfiction";
const FILTERS = [
  { facet: "product_type", value: "Books" },
  { facet: "bisac_descriptions", value: "Courses & Dishes - General" },
];
const AUTHOR = { facet: "authors", value: "Frost, Mark" };
const ENDPOINTS: Row[] = [
  ["search", { query: "dune" }, P("search")],
  ["search", { query: "cookbook", sort: "price_asc", page: 2, filters: FILTERS, in_stores_only: true }, P("search")],
  ["deals", {}, P("deals")],
  ["deals", { query: "fantasy", sort: "release_date", filters: [AUTHOR], page: 3 }, P("deals")],
  ["product", { id: "9780593201886" }, P("product")],
  ["product", { isbn: "0441172717" }, P("product")],
  ["product", { url: PURL }, P("product")],
  ["storeStock", { zip: "32801", id: ID }, P("store-stock")],
  ["storeStock", { zip: "35203", url: PURL }, P("store-stock")],
  ["stores", { zip: "30303" }, P("stores")],
  ["lists", { list: "bestfiction" }, P("lists")],
  ["lists", { url: LIST_URL }, P("lists")],
  ["reviews", { id: ID }, P("reviews")],
  ["reviews", { isbn: ID, page: 2 }, P("reviews")],
];

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

describe("booksamillion namespace", () => {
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

  it.each(ENDPOINTS)("booksamillion.%s posts its body", async (method, args, path) => {
    await (client.booksamillion as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(body()).toEqual(args);
  });

  it("booksamillion.search keeps the wire field name query", async () => {
    await client.booksamillion.search({ query: "dune" });
    expect(body()).toEqual({ query: "dune" });
  });

  it("booksamillion.deals takes no input", async () => {
    await client.booksamillion.deals();
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev${P("deals")}`);
    expect(body()).toEqual({});
  });

  it("booksamillion.storeStock posts to the store-stock route with zip and id", async () => {
    await client.booksamillion.storeStock({ zip: "32801", id: ID });
    expect(vi.mocked(fetch).mock.calls[0]![0]).toBe(`https://api.scavio.dev${P("store-stock")}`);
    expect(body()).toEqual({ zip: "32801", id: ID });
  });

  it("booksamillion filters are {facet, value} objects sent unchanged; a comma in a value is never split", async () => {
    const filters = [
      { facet: "authors", value: "Frost, Mark" },
      { facet: "binding", value: "Bargain - Paperback" },
      { facet: "our_price", value: "10-25" },
    ];
    await client.booksamillion.deals({ filters });
    expect(body().filters).toEqual(filters);
    expect(body().filters[0].value).toBe("Frost, Mark");
    expect(body().filters).toHaveLength(3);
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.booksamillion))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["deals", "lists", "product", "reviews", "search", "storeStock", "stores"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("timeout", () => {
    expect(BOOKSAMILLION_TIMEOUT).toBe(180_000);
  });

  it.each(ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0]) === i))(
    "booksamillion.%s raises the request timeout, never lowers it",
    async (method, args) => {
      const spy = vi.spyOn(globalThis, "setTimeout");
      const delays = () => spy.mock.calls.map((c) => c[1]);
      const call = (c: Scavio) => (c.booksamillion as unknown as Ns)[method]!(args);

      await call(client);
      expect(delays()).toContain(BOOKSAMILLION_TIMEOUT);

      spy.mockClear();
      await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
      expect(delays()).toContain(400_000);
      expect(delays()).not.toContain(BOOKSAMILLION_TIMEOUT);
    },
  );
});
