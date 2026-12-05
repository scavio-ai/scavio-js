import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Scavio, STOCKX_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const P = (seg: string) => `/api/v1/stockx/${seg}`;
const ENDPOINTS: Row[] = [
  ["search", { query: "jordan 4" }, P("search")],
  ["search", { query: "jordan 4", sort: "most_active" }, P("search")],
  [
    "search",
    {
      query: "dunk low",
      brand: ["nike"],
      condition: "new",
      size_type: "men",
      sizes: ["US M 10", 10.5],
      price_max: 300,
      below_retail: true,
      sort: "lowest_ask",
      page: 2,
    },
    P("search"),
  ],
  ["product", { url_key: "nike-dunk-low-retro-white-black-2021" }, P("product")],
  ["product", { url: "https://stockx.com/nike-dunk-low-retro-white-black-2021" }, P("product")],
  ["market", { style_id: "IX8180-001", size_type: "men" }, P("market")],
  ["market", { url_key: "air-jordan-4-retro-og-bred-2026", sizes: ["US M 10"] }, P("market")],
  ["category", { category: "sneakers", sort: "most_active" }, P("category")],
  ["category", { category: "apparel", sort: "release_date", xpress_ship: true }, P("category")],
  ["brand", { brand: "nike", sort: "most_active" }, P("brand")],
  ["brand", { brand: "new-balance", category: "sneakers", gender: ["women"] }, P("brand")],
  ["filters", { category: "sneakers" }, P("filters")],
];

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

describe("stockx namespace", () => {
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

  it.each(ENDPOINTS)("stockx.%s posts its body", async (method, args, path) => {
    await (client.stockx as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(body()).toEqual(args);
  });

  it("stockx.filters with no options posts an empty body", async () => {
    await client.stockx.filters();
    expect(vi.mocked(fetch).mock.calls[0]![0]).toBe("https://api.scavio.dev/api/v1/stockx/filters");
    expect(body()).toEqual({});
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.stockx))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["brand", "category", "filters", "market", "product", "search"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("timeout", () => {
    expect(STOCKX_TIMEOUT).toBe(180_000);
  });

  it.each(ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0]) === i))(
    "stockx.%s raises the request timeout, never lowers it",
    async (method, args) => {
      const spy = vi.spyOn(globalThis, "setTimeout");
      const delays = () => spy.mock.calls.map((c) => c[1]);
      const call = (c: Scavio) => (c.stockx as unknown as Ns)[method]!(args);

      await call(client);
      expect(delays()).toContain(STOCKX_TIMEOUT);

      spy.mockClear();
      await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
      expect(delays()).toContain(400_000);
      expect(delays()).not.toContain(STOCKX_TIMEOUT);
    },
  );
});
