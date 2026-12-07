import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Scavio, HALLMARK_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const P = (seg: string) => `/api/v1/hallmark/${seg}`;
const PID = "5QXR8102";
const PURL = "https://www.hallmark.com/ornaments/keepsake-ornaments/sweet-decade-2026-ornament-5QXR8102.html";
const LIST_URL = "https://www.hallmark.com/sale/";
const FILTERS = { occasion: "Birthday", recipient: ["For Her", "For Him"] };
const ODD = { "Customer Rating": "4,5", characters: "Monsters, Inc." };
const ENDPOINTS: Row[] = [
  ["search", { query: "keepsake ornament" }, P("search")],
  [
    "search",
    {
      query: "snoopy",
      sort: "best_sellers",
      page: 2,
      page_size: 24,
      filters: FILTERS,
      min_price: 10,
      max_price: 29.99,
      country: "us",
    },
    P("search"),
  ],
  ["listing", { path: "/sale/" }, P("listing")],
  ["listing", { url: LIST_URL, sort: "price_asc", filters: ODD, page_size: 99 }, P("listing")],
  ["product", { pid: PID }, P("product")],
  ["product", { url: PURL, country: "us" }, P("product")],
  ["stores", { zip: "64108" }, P("stores")],
  ["stores", { latitude: 39.085, longitude: -94.586, page: 2 }, P("stores")],
  ["storeAvailability", { pid: PID, zip: "64108", page: 3 }, P("store-availability")],
  [
    "storeAvailability",
    { url: PURL, latitude: 39.085, longitude: -94.586, country: "us" },
    P("store-availability"),
  ],
  ["reviews", { pid: PID }, P("reviews")],
  ["reviews", { url: PURL, sort: "most_helpful", page: 2 }, P("reviews")],
  ["suggestions", { query: "snoopy" }, P("suggestions")],
  ["categories", {}, P("categories")],
  ["categories", { country: "us" }, P("categories")],
];

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

describe("hallmark namespace", () => {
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

  it.each(ENDPOINTS)("hallmark.%s posts its body", async (method, args, path) => {
    await (client.hallmark as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(body()).toEqual(args);
  });

  it("hallmark.search keeps the wire field name query", async () => {
    await client.hallmark.search({ query: "keepsake ornament", sort: "best_sellers" });
    expect(body()).toEqual({ query: "keepsake ornament", sort: "best_sellers" });
  });

  it("hallmark.storeAvailability posts to the store-availability route", async () => {
    await client.hallmark.storeAvailability({ pid: PID, zip: "64108" });
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev${P("store-availability")}`);
    expect(body()).toEqual({ pid: PID, zip: "64108" });
  });

  it("hallmark.categories takes no input", async () => {
    await client.hallmark.categories();
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev${P("categories")}`);
    expect(body()).toEqual({});
  });

  it("hallmark filters go out unchanged: ids with spaces and capitals, plain values, a comma is never split", async () => {
    const filters = {
      "Customer Rating": "4,5",
      recipient: ["For Her", "For Him"],
      characters: "Monsters, Inc.",
      occasion: "For%20Her",
    };
    await client.hallmark.search({ query: "ornament", filters });
    expect(body()).toEqual({ query: "ornament", filters });
    expect(body().filters["Customer Rating"]).toBe("4,5");
    expect(body().filters.recipient).toEqual(["For Her", "For Him"]);
    expect(body().filters.characters).toBe("Monsters, Inc.");
    expect(body().filters.occasion).toBe("For%20Her");
    expect(Object.keys(body().filters)).toEqual(["Customer Rating", "recipient", "characters", "occasion"]);
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.hallmark))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual([
      "categories",
      "listing",
      "product",
      "reviews",
      "search",
      "storeAvailability",
      "stores",
      "suggestions",
    ]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("timeout", () => {
    expect(HALLMARK_TIMEOUT).toBe(180_000);
  });

  it.each(ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0]) === i))(
    "hallmark.%s raises the request timeout, never lowers it",
    async (method, args) => {
      const spy = vi.spyOn(globalThis, "setTimeout");
      const delays = () => spy.mock.calls.map((c) => c[1]);
      const call = (c: Scavio) => (c.hallmark as unknown as Ns)[method]!(args);

      await call(client);
      expect(delays()).toContain(HALLMARK_TIMEOUT);

      spy.mockClear();
      await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
      expect(delays()).toContain(400_000);
      expect(delays()).not.toContain(HALLMARK_TIMEOUT);
    },
  );
});
