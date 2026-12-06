import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Scavio, ALBERTSONS_TIMEOUT } from "../../src/index.js";
import type { AlbertsonsBanner } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const P = (seg: string) => `/api/v1/albertsons/${seg}`;
const PRODUCT = "960536091";
const PURL = "https://www.safeway.com/shop/pd/oatly-full-fat-oatmilk-64-oz/960536091";
const DEPT_URL = "https://www.safeway.com/shop/mf/aisles/breakfast-cereal?loc=1635";
const BANNERS: AlbertsonsBanner[] = [
  "safeway",
  "vons",
  "pavilions",
  "albertsons",
  "jewelosco",
  "acmemarkets",
  "shaws",
  "starmarket",
  "tomthumb",
  "randalls",
  "carrsqc",
  "haggen",
];
const ENDPOINTS: Row[] = [
  ["product", { product_id: PRODUCT }, P("product")],
  ["product", { product_id: 960536091, banner: "vons" }, P("product")],
  ["product", { url: PURL }, P("product")],
  ["department", { department: "breakfast-cereal", store_id: "1635" }, P("department")],
  ["department", { department: "beverages", store_id: 3514, banner: "jewelosco" }, P("department")],
  ["department", { url: DEPT_URL }, P("department")],
  ["categories", {}, P("categories")],
  ["categories", { banner: "vons", store_id: "2053" }, P("categories")],
  ["stores", { zip: "94611" }, P("stores")],
  ["stores", { zip: "60657", banner: "jewelosco" }, P("stores")],
  ["weeklyAd", {}, P("weekly-ad")],
  ["weeklyAd", { banner: "vons" }, P("weekly-ad")],
  ["suggestions", { query: "chees" }, P("suggestions")],
  ["suggestions", { query: "chees", banner: "acmemarkets" }, P("suggestions")],
];

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

describe("albertsons namespace", () => {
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

  it.each(ENDPOINTS)("albertsons.%s posts its body", async (method, args, path) => {
    await (client.albertsons as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(body()).toEqual(args);
  });

  it("albertsons.suggestions keeps the wire field name query", async () => {
    await client.albertsons.suggestions({ query: "chees" });
    expect(body()).toEqual({ query: "chees" });
  });

  it("albertsons.weeklyAd posts to the weekly-ad path", async () => {
    await client.albertsons.weeklyAd({ banner: "vons" });
    expect(vi.mocked(fetch).mock.calls[0]![0]).toBe(`https://api.scavio.dev${P("weekly-ad")}`);
    expect(body()).toEqual({ banner: "vons" });
  });

  it("albertsons.categories and albertsons.weeklyAd take no input", async () => {
    await client.albertsons.categories();
    await client.albertsons.weeklyAd();
    const calls = vi.mocked(fetch).mock.calls;
    expect(calls[0]![0]).toBe(`https://api.scavio.dev${P("categories")}`);
    expect(calls[1]![0]).toBe(`https://api.scavio.dev${P("weekly-ad")}`);
    for (const c of calls) expect(JSON.parse((c[1] as RequestInit).body as string)).toEqual({});
  });

  it.each(BANNERS)("albertsons sends banner %s as given", async (banner) => {
    await client.albertsons.stores({ zip: "94611", banner });
    expect(body()).toEqual({ zip: "94611", banner });
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.albertsons))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["categories", "department", "product", "stores", "suggestions", "weeklyAd"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("timeout", () => {
    expect(ALBERTSONS_TIMEOUT).toBe(180_000);
  });

  it.each(ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0]) === i))(
    "albertsons.%s raises the request timeout, never lowers it",
    async (method, args) => {
      const spy = vi.spyOn(globalThis, "setTimeout");
      const delays = () => spy.mock.calls.map((c) => c[1]);
      const call = (c: Scavio) => (c.albertsons as unknown as Ns)[method]!(args);

      await call(client);
      expect(delays()).toContain(ALBERTSONS_TIMEOUT);

      spy.mockClear();
      await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
      expect(delays()).toContain(400_000);
      expect(delays()).not.toContain(ALBERTSONS_TIMEOUT);
    },
  );
});
