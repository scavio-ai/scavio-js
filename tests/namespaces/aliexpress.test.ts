import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Scavio, ALIEXPRESS_TIMEOUT, ALIEXPRESS_DETAIL_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string, timeout: number];

const B = "/api/v1/aliexpress/";
const L = 90_000;
const D = 240_000;
const ENDPOINTS: Row[] = [
  ["search", { query: "usb c hub" }, B + "search", L],
  [
    "search",
    { query: "usb c hub", sort_by: "orders", max_price: 40, free_shipping: true, ship_to: "GB", currency: "GBP" },
    B + "search",
    L,
  ],
  ["category", { category_id: "44", sort_by: "orders" }, B + "category", L],
  ["reviews", { product_id: "1005006677984952", page_size: 50, filter: "image" }, B + "reviews", L],
  ["product", { product_id: "1005007097276065", ship_to: "US", currency: "USD" }, B + "product", D],
  ["seller", { store_id: "1101547016" }, B + "seller", D],
  ["sellerProducts", { store_id: "1101547016", page: 2 }, B + "seller-products", D],
];

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

describe("aliexpress namespace", () => {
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

  it.each(ENDPOINTS)("aliexpress.%s posts its body to %s", async (method, args, path) => {
    await (client.aliexpress as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(body()).toEqual(args);
  });

  it("has all 6 endpoints", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.aliexpress)).filter(
      (m) => m !== "constructor" && m !== "post",
    );
    expect(methods.sort()).toEqual(["category", "product", "reviews", "search", "seller", "sellerProducts"]);
  });

  it("timeouts: 90 s listings, 240 s detail", () => {
    expect(ALIEXPRESS_TIMEOUT).toBe(L);
    expect(ALIEXPRESS_DETAIL_TIMEOUT).toBe(D);
  });

  it.each(ENDPOINTS.filter((_, i, all) => all.findIndex((r) => r[0] === _[0]) === i))(
    "aliexpress.%s raises the request timeout, never lowers it",
    async (method, args, _path, timeout) => {
      const spy = vi.spyOn(globalThis, "setTimeout");
      const delays = () => spy.mock.calls.map((c) => c[1]);
      const call = (c: Scavio) => (c.aliexpress as unknown as Ns)[method]!(args);

      await call(client);
      expect(delays()).toContain(timeout);

      spy.mockClear();
      await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
      expect(delays()).toContain(400_000);
      expect(delays()).not.toContain(timeout);
    },
  );
});
