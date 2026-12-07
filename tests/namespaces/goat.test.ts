import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Scavio, GOAT_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const P = (seg: string) => `/api/v1/goat/${seg}`;
const ENDPOINTS: Row[] = [
  ["search", { query: "jordan 4" }, P("search")],
  ["search", { sku: "IX8180 001", country: "UK", currency: "GBP" }, P("search")],
  [
    "search",
    {
      brand: ["air-jordan"],
      condition: "used",
      size: [10, "10.5"],
      year: 2025,
      price_max: 300,
      instant_ship: true,
      sort: "price_asc",
      page: 2,
    },
    P("search"),
  ],
  ["product", { product_id: "1730008" }, P("product")],
  ["product", { slug: "air-jordan-4-retro-og-bred-2026-ix8180-001", currency: "EUR" }, P("product")],
  ["prices", { product_id: "1068308", country: "JP" }, P("prices")],
  ["sales", { slug: "990v6-made-in-usa-castlerock-m990gl6" }, P("sales")],
  ["sales", { slug: "990v6-made-in-usa-castlerock-m990gl6", cursor: "abc=" }, P("sales")],
  ["brands", { category: ["apparel"] }, P("brands")],
  ["categories", { query: "dunk low" }, P("categories")],
  ["related", { product_id: "1068308" }, P("related")],
  ["countries", { ships_to: true }, P("countries")],
];

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

describe("goat namespace", () => {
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

  it.each(ENDPOINTS)("goat.%s posts its body", async (method, args, path) => {
    await (client.goat as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(body()).toEqual(args);
  });

  it.each(["search", "product", "brands", "categories", "countries"])(
    "goat.%s with no options posts an empty body",
    async (method) => {
      await (client.goat as unknown as Ns)[method]!();
      expect(vi.mocked(fetch).mock.calls[0]![0]).toBe(`https://api.scavio.dev/api/v1/goat/${method}`);
      expect(body()).toEqual({});
    },
  );

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.goat))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual([
      "brands",
      "categories",
      "countries",
      "prices",
      "product",
      "related",
      "sales",
      "search",
    ]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("timeout", () => {
    expect(GOAT_TIMEOUT).toBe(120_000);
  });

  it.each(ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0]) === i))(
    "goat.%s raises the request timeout, never lowers it",
    async (method, args) => {
      const spy = vi.spyOn(globalThis, "setTimeout");
      const delays = () => spy.mock.calls.map((c) => c[1]);
      const call = (c: Scavio) => (c.goat as unknown as Ns)[method]!(args);

      await call(client);
      expect(delays()).toContain(GOAT_TIMEOUT);

      spy.mockClear();
      await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
      expect(delays()).toContain(400_000);
      expect(delays()).not.toContain(GOAT_TIMEOUT);
    },
  );
});
