import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import {
  Scavio,
  ALIBABA_TIMEOUT,
  ALIBABA1688_TIMEOUT,
  MERCATO_TIMEOUT,
  MERCATO_PRODUCT_GLOBAL_TIMEOUT,
} from "../../src/index.js";

type NsName = "alibaba" | "alibaba1688" | "mercato";
type Row = [ns: NsName, method: string, args: Record<string, unknown>, path: string, timeout: number];

const A = "/api/v1/alibaba/";
const C = "/api/v1/1688/";
const M = "/api/v1/mercato/";
const ENDPOINTS: Row[] = [
  ["alibaba", "search", { query: "led strip lights" }, A + "search", 180_000],
  [
    "alibaba",
    "search",
    {
      query: "led strip lights",
      language: "de",
      currency: "EUR",
      page: 2,
      sort: "orders",
      supplier_country: "CN",
      trade_assurance: true,
      price_min: 0.5,
      moq_max: 100,
      category_id: 39,
      min_review_score: 4.5,
      delivery_by: 12,
    },
    A + "search",
    180_000,
  ],
  ["alibaba", "product", { product_id: "11000028381310" }, A + "product", 180_000],
  ["alibaba", "buyingRequests", { query: "led strip", country: "US", posted_within: "3d", sort: "newest", page: 2 }, A + "buying-requests", 180_000],
  ["alibaba", "buyingRequest", { buying_request_id: "ID1VgqCSCuuC9axASlReOqEHKvKNUcFsj4BvVlRL8QKfZNZ6Q1zSzroJ9bgasHe8pcx" }, A + "buying-request", 180_000],
  ["alibaba", "shipping", { product_id: "1601691744495" }, A + "shipping", 180_000],
  ["alibaba", "related", { url: "https://www.alibaba.com/product-detail/_1601603779705.html" }, A + "related", 180_000],
  ["alibaba", "product", { url: "https://www.alibaba.com/product-detail/_11000028381310.html", currency: "GBP" }, A + "product", 180_000],
  ["alibaba", "suppliers", { query: "led strip lights", page: 2 }, A + "suppliers", 180_000],
  ["alibaba", "supplier", { supplier: "coxo" }, A + "supplier", 180_000],
  ["alibaba", "supplierProducts", { supplier: "chishuo.en.alibaba.com", page: 2 }, A + "supplier-products", 180_000],
  ["alibaba", "category", { category: "Lights-Lighting_39" }, A + "category", 180_000],
  ["alibaba", "category", { category: 39, page: 3 }, A + "category", 180_000],
  ["alibaba", "suggestions", { query: "led str" }, A + "suggestions", 180_000],
  ["alibaba1688", "search", { query: "保温杯", sort: "sales" }, C + "search", 180_000],
  ["alibaba1688", "search", { query: "thermos cup", language: "en", moq_min: 10, city: "义乌市" }, C + "search", 180_000],
  ["alibaba1688", "product", { offer_id: "844959449618" }, C + "product", 180_000],
  ["alibaba1688", "product", { url: "https://detail.1688.com/offer/844959449618.html" }, C + "product", 180_000],
  ["alibaba1688", "product", { offer_id: "844959449618", premium: true }, C + "product", 180_000],
  ["alibaba1688", "productReviews", { offer_id: 821623781953 }, C + "product-reviews", 180_000],
  ["mercato", "search", { query: "olive oil", zip: "11201" }, M + "search", 120_000],
  ["mercato", "stores", { zip: "94110", page: 2 }, M + "stores", 120_000],
  ["mercato", "store", { store: "sahadis" }, M + "store", 120_000],
  [
    "mercato",
    "storeProducts",
    { store: "captain-mardens-seafoods", query: "salmon", sort: "price", order: "asc" },
    M + "store-products",
    120_000,
  ],
  ["mercato", "deals", { store: "dumbo-market-66-front-st" }, M + "deals", 120_000],
  ["mercato", "product", { store_product_id: 2898940 }, M + "product", 120_000],
  ["mercato", "productGlobal", { product_id: 55043, zip: "11201" }, M + "product-global", 180_000],
  ["mercato", "categories", { store_id: 59 }, M + "categories", 120_000],
  ["mercato", "storeReviews", { store_id: "59", page: 2 }, M + "store-reviews", 120_000],
  ["mercato", "storeInfo", { store: 59 }, M + "store-info", 120_000],
  ["mercato", "deliverySlots", { store_id: 782, zip: "02481" }, M + "delivery-slots", 120_000],
];

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

describe("batch 11 namespaces: alibaba, alibaba1688, mercato", () => {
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
    const methods = (ns: NsName) =>
      Object.getOwnPropertyNames(Object.getPrototypeOf(client[ns]))
        .filter((m) => m !== "constructor" && m !== "post")
        .sort();
    expect(methods("alibaba")).toEqual(
      ["buyingRequest", "buyingRequests", "category", "product", "related", "search", "shipping", "suggestions", "supplier", "supplierProducts", "suppliers"],
    );
    expect(methods("alibaba1688")).toEqual(["product", "productReviews", "search"]);
    expect(methods("mercato")).toEqual([
      "categories",
      "deals",
      "deliverySlots",
      "product",
      "productGlobal",
      "search",
      "store",
      "storeInfo",
      "storeProducts",
      "storeReviews",
      "stores",
    ]);
  });

  it("timeouts", () => {
    expect(ALIBABA_TIMEOUT).toBe(180_000);
    expect(ALIBABA1688_TIMEOUT).toBe(180_000);
    expect(MERCATO_TIMEOUT).toBe(120_000);
    expect(MERCATO_PRODUCT_GLOBAL_TIMEOUT).toBe(180_000);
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
