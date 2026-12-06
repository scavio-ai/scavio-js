import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Scavio, PARTYCITY_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const P = (seg: string) => `/api/v1/partycity/${seg}`;
const HANDLE = "modern-birthday-latex-balloons-15ct";
const PURL = "https://www.partycity.com/products/modern-birthday-latex-balloons-15ct";
const ENDPOINTS: Row[] = [
  ["search", { query: "birthday balloons" }, P("search")],
  [
    "search",
    {
      query: "birthday balloons",
      page: 2,
      sort: "price_asc",
      in_stock: true,
      filters: { occasion: "Birthday Party", color: ["1", "2"] },
    },
    P("search"),
  ],
  ["suggestions", { query: "plate" }, P("suggestions")],
  ["suggestions", { query: "balloon", limit: 5 }, P("suggestions")],
  ["product", { handle: HANDLE }, P("product")],
  ["product", { url: PURL }, P("product")],
  ["collections", {}, P("collections")],
  ["collections", { page: 2, limit: 50 }, P("collections")],
  ["collectionProducts", { handle: "balloons" }, P("collection-products")],
  ["collectionProducts", { handle: "balloons", sort: "price-ascending", page: 2 }, P("collection-products")],
  ["collectionProducts", { handle: "balloons", page: 3, limit: 100 }, P("collection-products")],
  ["pickup", { variant_id: "52439124738327" }, P("pickup")],
  ["pickup", { handle: "34in-number-balloon", sku: "AM1100055-19-NS" }, P("pickup")],
  ["pickup", { url: PURL }, P("pickup")],
  ["stores", { zip: "75201", radius: 25 }, P("stores")],
  ["stores", { state: "TX", city: "Dallas" }, P("stores")],
  ["stores", { url: "https://stores.partycity.com/us/tx/dallas/" }, P("stores")],
  ["reviews", { handle: "34in-number-balloon" }, P("reviews")],
  ["reviews", { url: PURL }, P("reviews")],
  ["deals", {}, P("deals")],
];

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

describe("partycity namespace", () => {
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

  it.each(ENDPOINTS)("partycity.%s posts its body", async (method, args, path) => {
    await (client.partycity as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(body()).toEqual(args);
  });

  it("partycity.deals with no options posts an empty body", async () => {
    await client.partycity.deals();
    expect(vi.mocked(fetch).mock.calls[0]![0]).toBe("https://api.scavio.dev/api/v1/partycity/deals");
    expect(body()).toEqual({});
  });

  it("partycity.collections with no options posts an empty body", async () => {
    await client.partycity.collections();
    expect(vi.mocked(fetch).mock.calls[0]![0]).toBe("https://api.scavio.dev/api/v1/partycity/collections");
    expect(body()).toEqual({});
  });

  it("partycity.pickup with only a sku posts it as is (the API answers 400, not charged)", async () => {
    await client.partycity.pickup({ sku: "AM1100055-19-NS" });
    expect(vi.mocked(fetch).mock.calls[0]![0]).toBe("https://api.scavio.dev/api/v1/partycity/pickup");
    expect(body()).toEqual({ sku: "AM1100055-19-NS" });
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.partycity))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual([
      "collectionProducts",
      "collections",
      "deals",
      "pickup",
      "product",
      "reviews",
      "search",
      "stores",
      "suggestions",
    ]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("timeout", () => {
    expect(PARTYCITY_TIMEOUT).toBe(180_000);
  });

  it.each(ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0]) === i))(
    "partycity.%s raises the request timeout, never lowers it",
    async (method, args) => {
      const spy = vi.spyOn(globalThis, "setTimeout");
      const delays = () => spy.mock.calls.map((c) => c[1]);
      const call = (c: Scavio) => (c.partycity as unknown as Ns)[method]!(args);

      await call(client);
      expect(delays()).toContain(PARTYCITY_TIMEOUT);

      spy.mockClear();
      await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
      expect(delays()).toContain(400_000);
      expect(delays()).not.toContain(PARTYCITY_TIMEOUT);
    },
  );
});
