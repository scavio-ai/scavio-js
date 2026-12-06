import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Scavio, TJMAXX_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const P = (seg: string) => `/api/v1/tjmaxx/${seg}`;
const STYLE = "1001204350";
const PURL = "https://tjmaxx.tjx.com/store/jump/product/18.5x26-Table-Lamp-With-Linen-Shade/1001204350";
const CAT_URL = "https://tjmaxx.tjx.com/store/shop/clearance/_/N-3951437597";
const STORE_URL = "https://tjmaxx.tjx.com/store/stores/Abington-PA-19001/611/aboutstore";
const ENDPOINTS: Row[] = [
  ["search", { query: "throw blanket" }, P("search")],
  ["search", { query: "throw blanket", sort: "price_asc", page: 2, page_size: 60, filters: ["58827", 896327347] }, P("search")],
  ["category", { category: "clearance/_/N-3951437597", sort: "newest", page: 3 }, P("category")],
  ["category", { category: 3951437597 }, P("category")],
  ["category", { url: CAT_URL, filters: ["4174660242"], sort: "brand_desc" }, P("category")],
  ["categories", {}, P("categories")],
  ["product", { style_id: STYLE }, P("product")],
  ["product", { url: PURL, color_id: "NS16274493" }, P("product")],
  ["revealBrand", { style_id: 1001243798 }, P("reveal-brand")],
  ["revealBrand", { url: PURL }, P("reveal-brand")],
  ["stores", {}, P("stores")],
  ["stores", { state: "PA", city: "Abington", zip: "191", features: ["delivery_service"], page: 2, page_size: 50 }, P("stores")],
  ["store", { store_id: "611" }, P("store")],
  ["store", { url: STORE_URL }, P("store")],
];

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

describe("tjmaxx namespace", () => {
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

  it.each(ENDPOINTS)("tjmaxx.%s posts its body", async (method, args, path) => {
    await (client.tjmaxx as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(body()).toEqual(args);
  });

  it("tjmaxx.search keeps the wire field name query", async () => {
    await client.tjmaxx.search({ query: "throw blanket" });
    expect(body()).toEqual({ query: "throw blanket" });
  });

  it("tjmaxx.categories and tjmaxx.stores take no input", async () => {
    await client.tjmaxx.categories();
    await client.tjmaxx.stores();
    const calls = vi.mocked(fetch).mock.calls;
    expect(calls[0]![0]).toBe(`https://api.scavio.dev${P("categories")}`);
    expect(calls[1]![0]).toBe(`https://api.scavio.dev${P("stores")}`);
    for (const c of calls) expect(JSON.parse((c[1] as RequestInit).body as string)).toEqual({});
  });

  it("tjmaxx.revealBrand posts to the reveal-brand path", async () => {
    await client.tjmaxx.revealBrand({ style_id: "1001243798" });
    expect(vi.mocked(fetch).mock.calls[0]![0]).toBe(`https://api.scavio.dev${P("reveal-brand")}`);
    expect(body()).toEqual({ style_id: "1001243798" });
  });

  it("tjmaxx filters are sent unchanged, as an array", async () => {
    const filters = ["58827", "896327347", 4174660242];
    await client.tjmaxx.search({ query: "throw blanket", filters });
    expect(body().filters).toEqual(filters);
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.tjmaxx))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["categories", "category", "product", "revealBrand", "search", "store", "stores"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("timeout", () => {
    expect(TJMAXX_TIMEOUT).toBe(180_000);
  });

  it.each(ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0]) === i))(
    "tjmaxx.%s raises the request timeout, never lowers it",
    async (method, args) => {
      const spy = vi.spyOn(globalThis, "setTimeout");
      const delays = () => spy.mock.calls.map((c) => c[1]);
      const call = (c: Scavio) => (c.tjmaxx as unknown as Ns)[method]!(args);

      await call(client);
      expect(delays()).toContain(TJMAXX_TIMEOUT);

      spy.mockClear();
      await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
      expect(delays()).toContain(400_000);
      expect(delays()).not.toContain(TJMAXX_TIMEOUT);
    },
  );
});
