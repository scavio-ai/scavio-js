import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Scavio, FIVEBELOW_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const P = (seg: string) => `/api/v1/fivebelow/${seg}`;
const SLUG = "bluetooth-elite-wireless-headphones-with-mic";
const PURL = "https://www.fivebelow.com/products/bluetooth-elite-wireless-headphones-with-mic";
const STORE_URL = "https://locations.fivebelow.com/ny/astoria/22-23-31st-street";
const ENDPOINTS: Row[] = [
  ["search", { query: "headphones" }, P("search")],
  ["search", { query: "headphones", page: 2 }, P("search")],
  ["category", { path: "tech/headphone-shop" }, P("category")],
  ["category", { path: "tech/headphone-shop", sort: "price_asc", page: 2 }, P("category")],
  ["category", { url: "https://www.fivebelow.com/categories/tech/headphone-shop" }, P("category")],
  ["categories", {}, P("categories")],
  ["product", { slug: SLUG }, P("product")],
  ["product", { url: PURL }, P("product")],
  ["storeStock", { slug: SLUG, store_id: "8116", latitude: 40.775507, longitude: -73.91115 }, P("store-stock")],
  ["storeStock", { url: PURL, store_id: 8116, latitude: 40.775507, longitude: -73.91115 }, P("store-stock")],
  ["stores", { state: "TX" }, P("stores")],
  ["stores", { state: "TX", city: "Dallas" }, P("stores")],
  ["stores", { url: "https://locations.fivebelow.com/tx/dallas" }, P("stores")],
  ["store", { url: STORE_URL }, P("store")],
  ["store", { state: "NY", city: "Astoria", store_id: "8116" }, P("store")],
  ["suggestions", { query: "slime" }, P("suggestions")],
];

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

describe("fivebelow namespace", () => {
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

  it.each(ENDPOINTS)("fivebelow.%s posts its body", async (method, args, path) => {
    await (client.fivebelow as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(body()).toEqual(args);
  });

  it("fivebelow.categories with no options posts an empty body", async () => {
    await client.fivebelow.categories();
    expect(vi.mocked(fetch).mock.calls[0]![0]).toBe("https://api.scavio.dev/api/v1/fivebelow/categories");
    expect(body()).toEqual({});
  });

  it("fivebelow.store with only a store_id posts it as is (the API answers 400, not charged)", async () => {
    await client.fivebelow.store({ store_id: "8116" });
    expect(vi.mocked(fetch).mock.calls[0]![0]).toBe("https://api.scavio.dev/api/v1/fivebelow/store");
    expect(body()).toEqual({ store_id: "8116" });
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.fivebelow))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual([
      "categories",
      "category",
      "product",
      "search",
      "store",
      "storeStock",
      "stores",
      "suggestions",
    ]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("timeout", () => {
    expect(FIVEBELOW_TIMEOUT).toBe(180_000);
  });

  it.each(ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0]) === i))(
    "fivebelow.%s raises the request timeout, never lowers it",
    async (method, args) => {
      const spy = vi.spyOn(globalThis, "setTimeout");
      const delays = () => spy.mock.calls.map((c) => c[1]);
      const call = (c: Scavio) => (c.fivebelow as unknown as Ns)[method]!(args);

      await call(client);
      expect(delays()).toContain(FIVEBELOW_TIMEOUT);

      spy.mockClear();
      await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
      expect(delays()).toContain(400_000);
      expect(delays()).not.toContain(FIVEBELOW_TIMEOUT);
    },
  );
});
