import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Scavio, TACKLEDIRECT_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const P = (seg: string) => `/api/v1/tackledirect/${seg}`;
const PURL = "https://www.tackledirect.com/ocean-tackle-international-oti-5106-10-raptor-lure-hooks-10-0-3pk.html";
const SKU = "OTI-5106-10";
const GROUP_URL = "https://www.tackledirect.com/penn-ally-ii-boat-conventional-rods.html";
const REVIEWS_URL = "https://www.tackledirect.com/seaguar-invisx-fluorocarbon-line.html";
const ENDPOINTS: Row[] = [
  ["search", { query: "gamakatsu octopus hook" }, P("search")],
  [
    "search",
    {
      query: "gamakatsu octopus hook",
      sort: "price_asc",
      page: 2,
      filters: { manufacturer: ["Gamakatsu", "Owner"], nt_hooks: "Circle", ss_price: "*-10" },
      country: "us",
    },
    P("search"),
  ],
  ["search", { filters: { nt_item_availability: "On Sale", pd_rating: { low: 4, high: 5 } } }, P("search")],
  ["product", { url: PURL }, P("product")],
  ["product", { sku: SKU, country: "us" }, P("product")],
  ["productGroup", { url: GROUP_URL }, P("product-group")],
  ["reviews", { url: REVIEWS_URL, country: "us" }, P("reviews")],
  ["suggestions", { query: "penn re" }, P("suggestions")],
];
const SLOW = new Set(["productGroup"]);

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

describe("tackledirect namespace", () => {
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

  const body = () => JSON.parse((vi.mocked(fetch).mock.calls[0]![1] as RequestInit).body as string);

  it.each(ENDPOINTS)("tackledirect.%s posts its body", async (method, args, path) => {
    await (client.tackledirect as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(body()).toEqual(args);
  });

  it("tackledirect.search keeps the wire field name query and filters unchanged", async () => {
    await client.tackledirect.search({
      query: "gamakatsu octopus hook",
      filters: { manufacturer: "Gamakatsu", ss_price: { low: 10, high: "24.99" } },
    });
    expect(body()).toEqual({
      query: "gamakatsu octopus hook",
      filters: { manufacturer: "Gamakatsu", ss_price: { low: 10, high: "24.99" } },
    });
  });

  it("tackledirect.search works with filters alone (a browse by filters)", async () => {
    await client.tackledirect.search({ filters: { nt_item_availability: "On Sale" } });
    expect(vi.mocked(fetch).mock.calls[0]![0]).toBe(`https://api.scavio.dev${P("search")}`);
    expect(body()).toEqual({ filters: { nt_item_availability: "On Sale" } });
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.tackledirect))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["product", "productGroup", "reviews", "search", "suggestions"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("timeout", () => {
    expect(TACKLEDIRECT_TIMEOUT).toBe(180_000);
  });

  const firstOfEach = ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0]) === i);

  it.each(firstOfEach.filter((r) => SLOW.has(r[0])))(
    "tackledirect.%s raises the request timeout, never lowers it",
    async (method, args) => {
      const spy = vi.spyOn(globalThis, "setTimeout");
      const delays = () => spy.mock.calls.map((c) => c[1]);
      const call = (c: Scavio) => (c.tackledirect as unknown as Ns)[method]!(args);

      await call(client);
      expect(delays()).toContain(TACKLEDIRECT_TIMEOUT);

      spy.mockClear();
      await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
      expect(delays()).toContain(400_000);
      expect(delays()).not.toContain(TACKLEDIRECT_TIMEOUT);
    },
  );

  it.each(firstOfEach.filter((r) => !SLOW.has(r[0])))(
    "tackledirect.%s keeps the client's own timeout",
    async (method, args) => {
      const spy = vi.spyOn(globalThis, "setTimeout");
      const delays = () => spy.mock.calls.map((c) => c[1]);

      await (client.tackledirect as unknown as Ns)[method]!(args);
      expect(delays()).not.toContain(TACKLEDIRECT_TIMEOUT);

      spy.mockClear();
      const own = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 60_000 });
      await (own.tackledirect as unknown as Ns)[method]!(args);
      expect(delays()).toContain(60_000);
      expect(delays()).not.toContain(TACKLEDIRECT_TIMEOUT);
    },
  );
});
