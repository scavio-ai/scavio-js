import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, ANTONLINE_SEARCH_TIMEOUT, ANTONLINE_PRODUCT_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown> | undefined, path: string, body: Record<string, unknown>];

const PRODUCT = "https://www.antonline.com/HP/Computers/Computer_Systems/Notebooks/1578372";
const LISTING = "https://www.antonline.com/rtx/5070/Product_Type=Notebook";
const row = (method: string, args: Record<string, unknown> | undefined, body?: Record<string, unknown>): Row => [
  method,
  args,
  method,
  body ?? args ?? {},
];
const ENDPOINTS: Row[] = [
  row("search", { query: "rtx 5070" }),
  row("search", {
    query: "rtx 5070",
    brand: "HP",
    filters: ["Product Type=Notebook", "Computer Systems"],
    page: 2,
    per_page: 40,
    sort: "price_asc",
    country: "us",
  }),
  row("search", { category: "Computers/Computer_Displays/Monitors", sort: "price_desc", page: 100 }),
  row("search", { url: LISTING, per_page: 80 }),
  row("product", { url: PRODUCT }),
  row("product", { product_id: "1578372", brand: "HP" }),
  row("product", { product_id: 1584969, brand: "Asus", country: "us" }),
  // an unknown key is a wire field: sent as is (the transport is stubbed below)
  row("product", { url: PRODUCT, color: "x" }),
];
const firstOfEach = ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0]) === i);
const FLOOR: Record<string, number> = { search: 180_000, product: 60_000 };

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

const ok = { ok: true, json: () => Promise.resolve({ data: {} }) } as Response;
const fail = (status: number) =>
  ({
    ok: false,
    status,
    headers: new Headers({ "Retry-After": "0" }),
    json: () => Promise.resolve({ error: "Data source temporarily unavailable." }),
  }) as Response;

describe("antonline namespace", () => {
  let client: Scavio;

  // Every test runs with fetch stubbed: nothing reaches the network.
  beforeEach(() => {
    client = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50 });
    vi.stubGlobal("fetch", vi.fn());
    vi.mocked(fetch).mockResolvedValue(ok);
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it.each(ENDPOINTS)("antonline.%s posts its body", async (method, args, path, body) => {
    await (client.antonline as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/antonline/${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(body);
  });

  it("has every endpoint and nothing else", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.antonline))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["product", "search"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("antonline is its own namespace and shadows no client member", () => {
    expect(client.antonline.constructor.name).toBe("AntonlineNamespace");
    let proto: object | null = Object.getPrototypeOf(client);
    while (proto) {
      expect(Object.getOwnPropertyNames(proto)).not.toContain("antonline");
      proto = Object.getPrototypeOf(proto);
    }
    expect(fetch).not.toHaveBeenCalled();
  });

  it("retries a 503 as usual", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(fail(503)).mockResolvedValueOnce(ok);
    await client.antonline.product({ product_id: "1578372", brand: "HP" });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("states the credits, the times and the store and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/antonline.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(2);
    // ANTONLINE_CREDIT_COST = 1 on every endpoint in the backend
    expect(flat.match(/Costs 1 credit\./g)?.length).toBe(2);
    expect(flat).toContain("Credits: 1 per call. Failed calls and refused inputs are not charged; a not-found is charged.");
    // the backend TIME (search) and PRODUCT_TIME (product) consts, verbatim: once per method, plus the const docs
    expect(flat.match(/Usually 3 to 35 s; allow 180 s\./g)?.length).toBe(1);
    expect(flat.match(/Usually 3 to 10 s; allow 60 s\./g)?.length).toBe(1);
    expect(flat.match(/usually 3 to 35 s; allow 180 s\)/g)?.length).toBe(1);
    expect(flat.match(/usually 3 to 10 s; allow 60 s\)/g)?.length).toBe(1);
    expect(flat).toContain("Scavio fetches the public page on request");
    // the route's MARKET and PRICES consts, verbatim
    expect(flat).toContain("ANTOnline (www.antonline.com, a US online electronics store), prices in USD.");
    expect(flat).toContain(
      'Prices are as shown on ANTOnline, before tax and shipping: the price, the struck MSRP and the "Save" amount where the store prints them. Savings are never computed.',
    );
    // AO_MAX_PAGE 100, AO_PER_PAGE, AO_SORTS, AO_MAX_FILTERS 6, 8 words
    expect(flat).toContain("Page number (default 1, up to 100).");
    expect(flat).toContain("export type AntonlinePerPage = 20 | 40 | 60 | 80;");
    expect(flat).toContain('export type AntonlineSort = "relevance" | "price_asc" | "price_desc";');
    expect(flat).toContain("One of relevance, price_asc, price_desc (default relevance, the store's own order).");
    expect(flat).toContain("as a list; up to 6. Several filters narrow the list together.");
    expect(flat).toContain("filters?: string[];");
    expect(flat).toContain("up to 8 words");
    expect(flat).toContain('export type AntonlineCountry = "us";');
    expect(flat).toContain("/** Send one of query, category or url. */");
    expect(flat.match(/Send one of query, category or url\./g)?.length).toBe(4);
    expect(flat).toContain("/** Send url, or product_id with brand. */");
    expect(flat.match(/Send url, or product_id with brand\./g)?.length).toBe(3);
    expect(flat).toContain("required with product_id.");
    expect(flat).toContain(
      "page_type says what came back (results; landing_page, a curated page with its products but no total, sort or further pages; product; no_results) and name, url and redirected say where the listing landed.",
    );
    expect(flat).toContain("A page past the last, or an unknown category or link, is a charged 404.");
    expect(flat).toContain("An item the store shows as not available has no price fields.");
    expect(flat).toContain("Ratings and reviews are not shown on ANTOnline product pages.");
    expect(flat).toContain("An unknown product is a charged 404.");
    // one US store: no language, store, zip or slug
    expect(flat).not.toMatch(/\b(language|store_id|zip|slug|sku)\?/);
    // descriptive copy: the store's own prices, labels and pages; no computed savings, no use cases, no release-day
    // or stock-watching pitch, no fetching method, no partnership (monitors are a product category here)
    expect(flat).not.toMatch(
      /\b(ai|browser|render\w*|proxy|proxies|cookies?|session|jquery|official|partner\w*|affiliat\w*|scrap\w*|crawl\w*|harvest\w*|embedded|pool\w*|monitoring|monitored|mining|resale|resell\w*|flip\w*|upstream|retr(y|ies|ied)|live|alerts?|track\w*|watch|watching|notif\w*|bots?|robots?|geocod\w*|cheapest|real-time|training|rag|grounding|dataset|benchmark\w*|compar\w*|restock\w*|launch\w*|release day|faster|drops?|hunt\w*|blocked|xhr|script|hidden|junk|unfair|lawsuits?|vendor|automated|savings? of|you save|true price|real price|member prices?)\b/i,
    );
  });

  it("uses a 180 s floor on search and 60 s on product", () => {
    expect(ANTONLINE_SEARCH_TIMEOUT).toBe(180_000);
    expect(ANTONLINE_PRODUCT_TIMEOUT).toBe(60_000);
  });

  it.each(firstOfEach)("antonline.%s raises the request timeout to its floor, never lowers it", async (method, args) => {
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);
    const call = (c: Scavio) => (c.antonline as unknown as Ns)[method]!(args);
    const floor = FLOOR[method]!;
    const other = method === "search" ? ANTONLINE_PRODUCT_TIMEOUT : ANTONLINE_SEARCH_TIMEOUT;

    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 10_000 }));
    expect(delays()).toContain(floor);
    expect(delays()).not.toContain(other);

    spy.mockClear();
    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 300_000 }));
    expect(delays()).toContain(300_000);
    expect(delays()).not.toContain(floor);
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("keeps a 120 s client timeout on product and raises it to 180 s on search", async () => {
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);
    await new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 120_000 }).antonline.product({ url: PRODUCT });
    expect(delays()).toContain(120_000);
    expect(delays()).not.toContain(ANTONLINE_PRODUCT_TIMEOUT);
    spy.mockClear();
    await new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 120_000 }).antonline.search({ query: "rtx 5070" });
    expect(delays()).toContain(ANTONLINE_SEARCH_TIMEOUT);
    expect(fetch).toHaveBeenCalledTimes(2);
  });
});
