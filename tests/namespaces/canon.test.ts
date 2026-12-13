import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, CANON_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown> | undefined, path: string, body: Record<string, unknown>];

const PRODUCT = "https://www.usa.canon.com/shop/p/eos-r6-mark-iii";
const CATEGORY_LINK = "https://www.usa.canon.com/shop/printers/megatank-printers?product_list_order=price_asc";
const row = (method: string, args: Record<string, unknown> | undefined, body?: Record<string, unknown>): Row => [
  method,
  args,
  method,
  body ?? args ?? {},
];
const ENDPOINTS: Row[] = [
  row("category", { category: "digital-cameras/mirrorless-cameras" }),
  row("category", {
    category: "printers/megatank-printers",
    page: 2,
    per_page: 36,
    sort: "price_asc",
    filters: ["current_deals=1000", "price=500-1000"],
    in_stock_only: true,
    country: "us",
  }),
  row("category", { category: "ink-toner/ink", filters: "facet_ink_color=924", sort: "rating", per_page: 12 }),
  row("category", { category: "digital-cameras/refurbished-cameras", in_stock_only: false }),
  row("category", { category: CATEGORY_LINK }),
  row("product", { slug: "eos-r6-mark-iii" }),
  row("product", { url: PRODUCT }),
  row("product", { product_id: 203033 }),
  row("product", { product_id: "201473", country: "us" }),
  // an unknown key is a wire field: sent as is (the transport is stubbed below)
  row("product", { slug: "eos-r6-mark-iii", color: "x" }),
];
const firstOfEach = ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0]) === i);

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

const ok = { ok: true, json: () => Promise.resolve({ data: {} }) } as Response;
const fail = (status: number) =>
  ({
    ok: false,
    status,
    headers: new Headers({ "Retry-After": "0" }),
    json: () => Promise.resolve({ error: "Data source temporarily unavailable." }),
  }) as Response;

describe("canon namespace", () => {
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

  it.each(ENDPOINTS)("canon.%s posts its body", async (method, args, path, body) => {
    await (client.canon as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/canon/${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(body);
  });

  it("has every endpoint and no search", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.canon))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["category", "product"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("canon is its own namespace and shadows no client member", () => {
    expect(client.canon.constructor.name).toBe("CanonNamespace");
    let proto: object | null = Object.getPrototypeOf(client);
    while (proto) {
      expect(Object.getOwnPropertyNames(proto)).not.toContain("canon");
      proto = Object.getPrototypeOf(proto);
    }
    expect(fetch).not.toHaveBeenCalled();
  });

  it("retries a 503 as usual", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(fail(503)).mockResolvedValueOnce(ok);
    await client.canon.product({ slug: "eos-r6-mark-iii" });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("states the credits, the time and the store and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/canon.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(2);
    // CANON_CREDIT_COST = 1 on every endpoint in the backend
    expect(flat.match(/Costs 1 credit\./g)?.length).toBe(2);
    expect(flat).toContain("Credits: 1 per call. Failed calls and refused inputs are not charged; a not-found is charged.");
    // the backend TIME const, verbatim: once per method, plus the timeout const doc
    expect(flat.match(/Usually 5 to 60 s; allow 180 s\./g)?.length).toBe(2);
    expect(flat.match(/usually 5 to 60 s; allow 180 s\)/g)?.length).toBe(1);
    expect(flat).toContain("Scavio fetches the public page on request");
    // the route's MARKET const, verbatim
    expect(flat).toContain("The Canon USA Store (www.usa.canon.com, Canon U.S.A.'s own online store), prices in USD.");
    expect(flat).toContain("Keyword search is not available: use a category path.");
    // the route's PRICES const, verbatim
    expect(flat).toContain(
      'Prices are as shown on the Canon USA store, before tax and shipping: the price with its own label ("Special Price", or "As low as" for items with options) and the struck regular price where shown. Offers are the store\'s own offer lines as written. Savings are never computed.',
    );
    expect(flat).toContain(
      "sellable is false for items the store lists without an online price (no price is returned for them).",
    );
    // CN_MAX_PAGE 100, CN_PAGE_SIZES 12 / 24 / 36 (default 24), CN_SORTS, CN_MAX_FILTERS 8, MAX_PER_FAMILY 2
    expect(flat).toContain("Page number (default 1, up to 100).");
    expect(flat).toContain("Products a page: 12, 24 (default) or 36.");
    expect(flat).toContain('export type CanonPerPage = 12 | 24 | 36;');
    expect(flat).toContain(
      'export type CanonSort = "recommended" | "price_asc" | "price_desc" | "rating";',
    );
    expect(flat).toContain("One of recommended, price_asc, price_desc, rating (default recommended, the store's own order).");
    expect(flat).toContain("up to 8 ids. Several ids of one filter match any of them.");
    expect(flat).toContain(
      "One price range at most, and at most 2 different filters of one facet_printer, facet_lens or facet_cameras family.",
    );
    expect(flat).toContain("true to list the items the store shows as in stock.");
    expect(flat).toContain("(its page, sort and filters are read from the link)");
    expect(flat).toContain('export type CanonCountry = "us";');
    expect(flat).toContain("A category with no products (or none for the filters) answers total 0 with no items.");
    expect(flat).toContain("An unknown category or a page past the last is a charged 404.");
    expect(flat).toContain("An unknown product is a charged 404.");
    expect(flat).toContain(
      "units_in_stock is the store's own stock quantity for the option where the store shows it in stock (null otherwise and for items without options).",
    );
    expect(flat).toContain("Review texts are not returned.");
    expect(flat).toContain("/** Send url, slug or product_id. */");
    expect(flat.match(/Send url, slug or product_id\./g)?.length).toBe(4);
    // one US store: no language, query or brand
    expect(flat).not.toMatch(/\b(language|query|brand|store_id|zip)\?/);
    // descriptive copy: the store's own prices, labels, flags and offer lines; no computed savings, no use cases,
    // no fetching method, no partnership
    expect(flat).not.toMatch(
      /\b(ai|browser|render\w*|proxy|proxies|cookies?|official|partner\w*|affiliat\w*|scrap\w*|crawl\w*|harvest\w*|embedded|pool\w*|monitor\w*|mining|resale|resell\w*|flip\w*|upstream|retr(y|ies|ied)|live|alerts?|track\w*|watch|watching|notif\w*|bots?|robots?|geocod\w*|cheapest|real-time|training|rag|grounding|dataset|benchmark\w*|compar\w*|restock\w*|hunt\w*|blocked|xhr|script|hidden|junk|unfair|lawsuits?|vendor|automated|magento|graphql|savings? of|you save|true price|real price|member prices?)\b/i,
    );
  });

  it("uses a 180 s floor on every endpoint", () => {
    expect(CANON_TIMEOUT).toBe(180_000);
  });

  it.each(firstOfEach)("canon.%s raises the request timeout to its floor, never lowers it", async (method, args) => {
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);
    const call = (c: Scavio) => (c.canon as unknown as Ns)[method]!(args);

    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 10_000 }));
    expect(delays()).toContain(CANON_TIMEOUT);

    spy.mockClear();
    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 300_000 }));
    expect(delays()).toContain(300_000);
    expect(delays()).not.toContain(CANON_TIMEOUT);
    expect(fetch).toHaveBeenCalledTimes(2);
  });
});
