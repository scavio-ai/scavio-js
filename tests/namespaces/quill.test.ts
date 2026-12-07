import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Scavio, QUILL_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const P = (seg: string) => `/api/v1/quill/${seg}`;
const SKU = "200885";
const PURL = "https://www.quill.com/quill-brand-copy-paper-8-1-2-x-11-92-bright-20-lb-10-reams-500-sheets-720222/cbs/200885.html";
const CAT_URL = "https://www.quill.com/copy-paper/cbc/228.html";
const ENDPOINTS: Row[] = [
  ["search", { query: "copy paper" }, P("search")],
  ["search", { query: "copy paper", sort: "price_asc", page: 2, filters: ["Brand_Hammermill"] }, P("search")],
  ["category", { category: "copy-paper/cbc/228", sort: "rating", page: 3 }, P("category")],
  ["category", { category: "cbu/2" }, P("category")],
  ["category", { category: "copy-paper/cbc/228", filters: ["Number of Reams_8,400-Ream", "Delivery_Next day"] }, P("category")],
  ["category", { url: CAT_URL, filters: ["Delivery_Next day"], sort: "on_sale" }, P("category")],
  ["deals", {}, P("deals")],
  ["product", { sku: SKU }, P("product")],
  ["product", { url: PURL }, P("product")],
  ["reviews", { sku: 200885 }, P("reviews")],
  ["reviews", { url: PURL, page: 2, sort: "rating_asc" }, P("reviews")],
  ["suggestions", { query: "toner" }, P("suggestions")],
];

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

describe("quill namespace", () => {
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

  it.each(ENDPOINTS)("quill.%s posts its body", async (method, args, path) => {
    await (client.quill as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(body()).toEqual(args);
  });

  it("quill.search keeps the wire field name query", async () => {
    await client.quill.search({ query: "copy paper" });
    expect(body()).toEqual({ query: "copy paper" });
  });

  it("quill.deals takes no input", async () => {
    await client.quill.deals();
    expect(vi.mocked(fetch).mock.calls[0]![0]).toBe(`https://api.scavio.dev${P("deals")}`);
    expect(body()).toEqual({});
  });

  it("quill filters are sent unchanged (spaces and commas kept)", async () => {
    const filters = ["Number of Reams_8,400-Ream", "Delivery_Next day"];
    await client.quill.search({ query: "copy paper", filters });
    expect(body().filters).toEqual(filters);
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.quill))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["category", "deals", "product", "reviews", "search", "suggestions"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("timeout", () => {
    expect(QUILL_TIMEOUT).toBe(180_000);
  });

  it.each(ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0]) === i))(
    "quill.%s raises the request timeout, never lowers it",
    async (method, args) => {
      const spy = vi.spyOn(globalThis, "setTimeout");
      const delays = () => spy.mock.calls.map((c) => c[1]);
      const call = (c: Scavio) => (c.quill as unknown as Ns)[method]!(args);

      await call(client);
      expect(delays()).toContain(QUILL_TIMEOUT);

      spy.mockClear();
      await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
      expect(delays()).toContain(400_000);
      expect(delays()).not.toContain(QUILL_TIMEOUT);
    },
  );
});
