import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import {
  Scavio,
  METRO_TIMEOUT,
  ANKORSTORE_TIMEOUT,
  ANKORSTORE_LISTING_TIMEOUT,
  VEEPEE_TIMEOUT,
} from "../../src/index.js";

type Row = [ns: "metro" | "ankorstore" | "veepee", method: string, args: Record<string, unknown>, path: string, timeout: number];

const M = "/api/v1/metro/";
const A = "/api/v1/ankorstore/";
const V = "/api/v1/veepee/";
const ENDPOINTS: Row[] = [
  ["metro", "search", { query: "koffie", country: "nl", store_id: "00001" }, M + "search", 120_000],
  ["metro", "search", { query: "cafe", country: "es", page: 2, sort: "price_asc", promotion: true }, M + "search", 120_000],
  ["metro", "product", { country: "nl", article_id: "BTY-X13731" }, M + "product", 120_000],
  ["metro", "product", { country: "es", url: "https://tienda.makro.es/shop/pv/BTY-X1/0001/0021" }, M + "product", 120_000],
  ["metro", "category", { category: "frescos/carne", country: "es", store_id: 6, own_brand: true }, M + "category", 120_000],
  ["metro", "categories", { country: "nl", depth: 2 }, M + "categories", 120_000],
  ["metro", "deals", { country: "pl", store_id: "00095" }, M + "deals", 120_000],
  ["metro", "stores", { country: "es" }, M + "stores", 120_000],
  ["metro", "store", { country: "nl", store_id: "00001" }, M + "store", 120_000],
  ["metro", "recommendations", { country: "nl", article_id: "BTY-X13731", bundle: "0021" }, M + "recommendations", 120_000],
  ["ankorstore", "search", { query: "candle", language: "en", country: "GB" }, A + "search", 180_000],
  ["ankorstore", "product", { brand: "koukee-6996", product: "koukee-der-mandelsnack-1000580" }, A + "product", 120_000],
  ["ankorstore", "product", { url: "https://www.ankorstore.com/brand/small-foot-12652/wal-1010892" }, A + "product", 120_000],
  ["ankorstore", "brand", { brand: "small-foot-12652", language: "de" }, A + "brand", 120_000],
  ["ankorstore", "categories", {}, A + "categories", 120_000],
  ["ankorstore", "categories", { language: "fr" }, A + "categories", 120_000],
  ["ankorstore", "category", { category: "beauty-wellness-1279/fragrance-1281", country: "GB", page: 2 }, A + "category", 180_000],
  ["veepee", "categories", {}, V + "categories", 120_000],
  ["veepee", "categories", { category: "loisirs/high-tech-10491" }, V + "categories", 120_000],
  [
    "veepee",
    "category",
    { category: "maison/petit-electromenager-11228/aspirateur-11281", brand: "Dyson", price_min: 200, price_max: 600 },
    V + "category",
    120_000,
  ],
  ["veepee", "product", { item_id: "bppf98101260", category: "maison/art-de-la-table-11291" }, V + "product", 120_000],
  ["veepee", "brand", { brand: "dyson", sort: "price_asc" }, V + "brand", 120_000],
];

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

describe("batch 10 namespaces: metro, ankorstore, veepee", () => {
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

  it.each(ENDPOINTS)("%s.%s posts its body", async (ns, method, args, path) => {
    await (client[ns] as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(body()).toEqual(args);
  });

  it("has every endpoint", () => {
    const methods = (ns: "metro" | "ankorstore" | "veepee") =>
      Object.getOwnPropertyNames(Object.getPrototypeOf(client[ns]))
        .filter((m) => m !== "constructor" && m !== "post")
        .sort();
    expect(methods("metro")).toEqual(
      ["categories", "category", "deals", "product", "recommendations", "search", "store", "stores"],
    );
    expect(methods("ankorstore")).toEqual(["brand", "categories", "category", "product", "search"]);
    expect(methods("veepee")).toEqual(["brand", "categories", "category", "product"]);
  });

  it("timeouts", () => {
    expect(METRO_TIMEOUT).toBe(120_000);
    expect(ANKORSTORE_TIMEOUT).toBe(120_000);
    expect(ANKORSTORE_LISTING_TIMEOUT).toBe(180_000);
    expect(VEEPEE_TIMEOUT).toBe(120_000);
  });

  it.each(ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0] && x[1] === r[1]) === i))(
    "%s.%s raises the request timeout, never lowers it",
    async (ns, method, args, _path, timeout) => {
      const spy = vi.spyOn(globalThis, "setTimeout");
      const delays = () => spy.mock.calls.map((c) => c[1]);
      const call = (c: Scavio) => (c[ns] as unknown as Ns)[method]!(args);

      await call(client);
      expect(delays()).toContain(timeout);

      spy.mockClear();
      await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
      expect(delays()).toContain(400_000);
      expect(delays()).not.toContain(timeout);
    },
  );
});
