import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Scavio, OFFICEDEPOT_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const P = (seg: string) => `/api/v1/officedepot/${seg}`;
const SKU = "196517";
const PURL = "https://www.officedepot.com/a/products/196517/Boise-X-9-Multi-Use-Printer/";
const CAT_URL = "https://www.officedepot.com/b/electronics/N-9021";
const ENDPOINTS: Row[] = [
  ["search", { query: "stapler" }, P("search")],
  ["search", { query: "stapler", sort: "price_asc", page: 2, filters: ["Brand--Swingline"] }, P("search")],
  ["category", { category: "paper/N-530715", sort: "newest", page: 3 }, P("category")],
  ["category", { category: 530715 }, P("category")],
  ["category", { url: CAT_URL, filters: ["Featured_Items--On_Sale"], sort: "price_desc" }, P("category")],
  ["product", { sku: SKU }, P("product")],
  ["product", { url: PURL }, P("product")],
  ["reviews", { sku: 196517 }, P("reviews")],
  ["reviews", { url: PURL }, P("reviews")],
  ["suggestions", { query: "toner" }, P("suggestions")],
  ["store", { store_id: "3248" }, P("store")],
  ["store", { store_id: 3248 }, P("store")],
];

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

describe("officedepot namespace", () => {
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

  it.each(ENDPOINTS)("officedepot.%s posts its body", async (method, args, path) => {
    await (client.officedepot as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(body()).toEqual(args);
  });

  it("officedepot.search keeps the wire field name query", async () => {
    await client.officedepot.search({ query: "stapler" });
    expect(body()).toEqual({ query: "stapler" });
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.officedepot))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["category", "product", "reviews", "search", "store", "suggestions"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("timeout", () => {
    expect(OFFICEDEPOT_TIMEOUT).toBe(180_000);
  });

  it.each(ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0]) === i))(
    "officedepot.%s raises the request timeout, never lowers it",
    async (method, args) => {
      const spy = vi.spyOn(globalThis, "setTimeout");
      const delays = () => spy.mock.calls.map((c) => c[1]);
      const call = (c: Scavio) => (c.officedepot as unknown as Ns)[method]!(args);

      await call(client);
      expect(delays()).toContain(OFFICEDEPOT_TIMEOUT);

      spy.mockClear();
      await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
      expect(delays()).toContain(400_000);
      expect(delays()).not.toContain(OFFICEDEPOT_TIMEOUT);
    },
  );
});
