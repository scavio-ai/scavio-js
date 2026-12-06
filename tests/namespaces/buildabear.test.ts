import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Scavio, BUILDABEAR_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const P = (seg: string) => `/api/v1/buildabear/${seg}`;
const PID = "028682";
const SET = "35078_35060";
const PURL = "https://www.buildabear.com/disney-stitch-plush/028682.html";
const LIST_URL = "https://www.buildabear.com/sale";
const FILTERS = { color: "Pink", filtersAnimal: ["Teddy Bears", "Bunnies"] };
const COMMA = { filtersCollections: "Sanrio, Hello Kitty & Friends" };
const ENDPOINTS: Row[] = [
  ["search", { query: "stitch" }, P("search")],
  [
    "search",
    {
      query: "unicorn",
      sort: "price_asc",
      page: 2,
      page_size: 48,
      filters: FILTERS,
      min_price: 10,
      max_price: 39.99,
      country: "us",
    },
    P("search"),
  ],
  ["listing", { path: "/stuffed-animals" }, P("listing")],
  ["listing", { url: LIST_URL, sort: "newest", filters: COMMA, page_size: 24 }, P("listing")],
  ["product", { pid: PID }, P("product")],
  ["product", { pid: SET }, P("product")],
  ["product", { url: PURL, country: "us" }, P("product")],
  ["stores", { zip: "63103", radius: 50 }, P("stores")],
  ["stores", { latitude: 43.6532, longitude: -79.3832, radius: 15 }, P("stores")],
  ["storeAvailability", { pid: PID, zip: "10001" }, P("store-availability")],
  [
    "storeAvailability",
    { url: PURL, latitude: 40.751, longitude: -73.997, radius: 30, country: "us" },
    P("store-availability"),
  ],
  ["suggestions", { query: "poke" }, P("suggestions")],
  ["categories", {}, P("categories")],
  ["categories", { country: "us" }, P("categories")],
];

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

describe("buildabear namespace", () => {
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

  it.each(ENDPOINTS)("buildabear.%s posts its body", async (method, args, path) => {
    await (client.buildabear as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(body()).toEqual(args);
  });

  it("buildabear.search keeps the wire field name query", async () => {
    await client.buildabear.search({ query: "stitch", sort: "price_asc" });
    expect(body()).toEqual({ query: "stitch", sort: "price_asc" });
  });

  it("buildabear.storeAvailability posts to the store-availability route", async () => {
    await client.buildabear.storeAvailability({ pid: PID, zip: "10001" });
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev${P("store-availability")}`);
    expect(body()).toEqual({ pid: PID, zip: "10001" });
  });

  it("buildabear.product keeps the leading zeros of a pid", async () => {
    await client.buildabear.product({ pid: "028682" });
    expect(body()).toEqual({ pid: "028682" });
  });

  it("buildabear.categories takes no input", async () => {
    await client.buildabear.categories();
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev${P("categories")}`);
    expect(body()).toEqual({});
  });

  it("buildabear filters are an object of free-form ids sent unchanged; a comma in a value is never split", async () => {
    const filters = {
      filtersAnimal: ["Teddy Bears", "Bunnies"],
      filtersCollections: "Sanrio, Hello Kitty & Friends",
      groupingType: "Show Gift Sets & Bundles",
    };
    await client.buildabear.search({ query: "bear", filters });
    expect(body()).toEqual({ query: "bear", filters });
    expect(body().filters.filtersCollections).toBe("Sanrio, Hello Kitty & Friends");
    expect(body().filters.filtersAnimal).toEqual(["Teddy Bears", "Bunnies"]);
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.buildabear))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual([
      "categories",
      "listing",
      "product",
      "search",
      "storeAvailability",
      "stores",
      "suggestions",
    ]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("timeout", () => {
    expect(BUILDABEAR_TIMEOUT).toBe(180_000);
  });

  it.each(ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0]) === i))(
    "buildabear.%s raises the request timeout, never lowers it",
    async (method, args) => {
      const spy = vi.spyOn(globalThis, "setTimeout");
      const delays = () => spy.mock.calls.map((c) => c[1]);
      const call = (c: Scavio) => (c.buildabear as unknown as Ns)[method]!(args);

      await call(client);
      expect(delays()).toContain(BUILDABEAR_TIMEOUT);

      spy.mockClear();
      await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
      expect(delays()).toContain(400_000);
      expect(delays()).not.toContain(BUILDABEAR_TIMEOUT);
    },
  );
});
