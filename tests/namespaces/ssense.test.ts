import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Scavio, SSENSE_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const P = (seg: string) => `/api/v1/ssense/${seg}`;
const ENDPOINTS: Row[] = [
  ["search", { query: "hoodie", gender: "men" }, P("search")],
  ["search", { query: "hoodie", gender: "men", sort: "price_desc" }, P("search")],
  [
    "search",
    {
      query: "sneakers",
      gender: "women",
      designer: "rick-owens",
      category: "sneakers",
      sale: true,
      color: "black",
      size: "38",
      page: 2,
      country: "ca",
      language: "fr",
    },
    P("search"),
  ],
  ["product", { id: "19660831" }, P("product")],
  ["product", { id: 19660831, country: "gb" }, P("product")],
  ["product", { url: "https://www.ssense.com/en-us/men/product/vetements/x/19660831" }, P("product")],
  ["designer", { designer: "acne-studios", gender: "women" }, P("designer")],
  ["designer", { designer: "acne-studios", gender: "men", sale: true, sort: "newest" }, P("designer")],
  ["category", { category: "sneakers", gender: "men" }, P("category")],
  ["category", { category: "sacs", gender: "women", country: "fr", query: "cuir" }, P("category")],
  ["sale", { gender: "women", sort: "discount_desc" }, P("sale")],
  ["sale", { gender: "everything-else", category: "home", page: 3 }, P("sale")],
  ["designers", { gender: "men" }, P("designers")],
  ["designers", { gender: "women", country: "jp", language: "ja" }, P("designers")],
  ["categories", { gender: "women" }, P("categories")],
];

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

describe("ssense namespace", () => {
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

  it.each(ENDPOINTS)("ssense.%s posts its body", async (method, args, path) => {
    await (client.ssense as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(body()).toEqual(args);
  });

  it("ssense.product with no options posts an empty body (the API answers 400, not charged)", async () => {
    await client.ssense.product();
    expect(vi.mocked(fetch).mock.calls[0]![0]).toBe("https://api.scavio.dev/api/v1/ssense/product");
    expect(body()).toEqual({});
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.ssense))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual([
      "categories",
      "category",
      "designer",
      "designers",
      "product",
      "sale",
      "search",
    ]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("timeout", () => {
    expect(SSENSE_TIMEOUT).toBe(180_000);
  });

  it.each(ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0]) === i))(
    "ssense.%s raises the request timeout, never lowers it",
    async (method, args) => {
      const spy = vi.spyOn(globalThis, "setTimeout");
      const delays = () => spy.mock.calls.map((c) => c[1]);
      const call = (c: Scavio) => (c.ssense as unknown as Ns)[method]!(args);

      await call(client);
      expect(delays()).toContain(SSENSE_TIMEOUT);

      spy.mockClear();
      await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
      expect(delays()).toContain(400_000);
      expect(delays()).not.toContain(SSENSE_TIMEOUT);
    },
  );
});
