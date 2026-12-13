import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, BROTHER_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown> | undefined, path: string, body: Record<string, unknown>];

const PRODUCT = "https://www.brother-usa.com/p/laser-printers/HLL2405W";
const CATEGORY_LINK =
  "https://www.brother-usa.com/c/shop/printers/laser-printers?prefn1=c_productCondition&prefv1=Refurbished";
const row = (method: string, args: Record<string, unknown> | undefined, body?: Record<string, unknown>): Row => [
  method,
  args,
  method,
  body ?? args ?? {},
];
const ENDPOINTS: Row[] = [
  row("category", { category: "shop/printers/laser-printers" }),
  row("category", {
    category: "shop/printers/laser-printers",
    page: 2,
    sort: "price_asc",
    filters: ["c_productCondition=Refurbished", "c_productSeries=Laser|Workgroup"],
    country: "us",
  }),
  row("category", { category: "shop/ink-toner/toner", filters: "c_productCondition=New", sort: "price_desc" }),
  row("category", { category: "outlet", page: 300 }),
  row("category", { category: CATEGORY_LINK }),
  row("product", { product_id: "HLL2405W" }),
  row("product", { product_id: "RMFCL2807DW", country: "us" }),
  row("product", { url: PRODUCT }),
  // an unknown key is a wire field: sent as is (the transport is stubbed below)
  row("product", { product_id: "HLL2405W", color: "x" }),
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

describe("brother namespace", () => {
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

  it.each(ENDPOINTS)("brother.%s posts its body", async (method, args, path, body) => {
    await (client.brother as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/brother/${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(body);
  });

  it("has every endpoint and no search", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.brother))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["category", "product"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("brother is its own namespace and shadows no client member", () => {
    expect(client.brother.constructor.name).toBe("BrotherNamespace");
    let proto: object | null = Object.getPrototypeOf(client);
    while (proto) {
      expect(Object.getOwnPropertyNames(proto)).not.toContain("brother");
      proto = Object.getPrototypeOf(proto);
    }
    expect(fetch).not.toHaveBeenCalled();
  });

  it("retries a 503 as usual", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(fail(503)).mockResolvedValueOnce(ok);
    await client.brother.product({ product_id: "HLL2405W" });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("states the credits, the time and the store and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/brother.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(2);
    // BROTHER_CREDIT_COST = 1 on every endpoint in the backend
    expect(flat.match(/Costs 1 credit\./g)?.length).toBe(2);
    expect(flat).toContain("Credits: 1 per call. Failed calls and refused inputs are not charged; a not-found is charged.");
    // the backend TIME const, verbatim: once per method, plus the timeout const doc
    expect(flat.match(/Usually 2 to 15 s; allow 60 s\./g)?.length).toBe(2);
    expect(flat.match(/usually 2 to 15 s; allow 60 s\)/g)?.length).toBe(1);
    expect(flat).toContain("Scavio fetches the public page on request");
    // the route's MARKET const, verbatim
    expect(flat).toContain(
      "The Brother USA Store (www.brother-usa.com, Brother International's own US online store), prices in USD.",
    );
    expect(flat).toContain("Keyword search is not available: use a category path.");
    // the route's PRICES const, verbatim
    expect(flat).toContain(
      "Prices are as shown on the Brother USA store, before tax and shipping: the promotional price where the store shows one, with the list price it replaces as regular_price, else the list price. Items listed without an online price have no price and sellable false. Savings are never computed.",
    );
    // BR_MAX_PAGE 300, BR_PAGE_SIZE 15 (fixed), BR_SORTS, BR_MAX_FILTERS 8
    expect(flat).toContain("Page number (default 1, up to 300); 15 products a page.");
    expect(flat).toContain('export type BrotherSort = "recommended" | "price_asc" | "price_desc";');
    expect(flat).toContain("One of recommended, price_asc, price_desc (default recommended, the store's own order).");
    expect(flat).toContain("as a list or one comma-separated string; up to 8 values.");
    expect(flat).toContain("c_productSeries=Laser|Workgroup");
    expect(flat).toContain("Values whose id is null are listed for information only and cannot be used as filters.");
    expect(flat).toContain("(its page, sort and filters are read from the link)");
    expect(flat).toContain("subcategories[].category gives the paths below a category.");
    expect(flat).toContain('export type BrotherCountry = "us";');
    expect(flat).toContain("A category with no products (or none for the filters) answers total 0 with no items.");
    expect(flat).toContain("An unknown category or a page past the last is a charged 404.");
    expect(flat).toContain("An unknown product is a charged 404.");
    expect(flat).toContain("Ratings and review texts are not returned.");
    expect(flat).toContain("HL-L2405W is HLL2405W");
    expect(flat).toContain("/** Send url or product_id. */");
    expect(flat.match(/Send url or product_id\./g)?.length).toBe(3);
    // one US store: no language, query, page size, brand or slug
    expect(flat).not.toMatch(/\b(language|query|per_page|brand|store_id|zip|slug)\?/);
    // descriptive copy: the store's own prices, flags, stock figures and promotion lines; no computed savings, no
    // use cases, no fetching method, no partnership, no reason why some filter values cannot be applied
    expect(flat).not.toMatch(
      /\b(ai|browser|render\w*|proxy|proxies|cookies?|official|partner\w*|affiliat\w*|scrap\w*|crawl\w*|harvest\w*|embedded|pool\w*|monitor\w*|mining|resale|resell\w*|flip\w*|upstream|retr(y|ies|ied)|live|alerts?|track\w*|watch|watching|notif\w*|bots?|robots?|geocod\w*|cheapest|real-time|training|rag|grounding|dataset|benchmark\w*|compar\w*|restock\w*|hunt\w*|blocked|xhr|script|hidden|junk|unfair|lawsuits?|vendor|automated|salesforce|graphql|savings? of|you save|true price|real price|member prices?|holding a space)\b/i,
    );
  });

  it("uses a 60 s floor on every endpoint", () => {
    expect(BROTHER_TIMEOUT).toBe(60_000);
  });

  it.each(firstOfEach)("brother.%s raises the request timeout to its floor, never lowers it", async (method, args) => {
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);
    const call = (c: Scavio) => (c.brother as unknown as Ns)[method]!(args);

    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 10_000 }));
    expect(delays()).toContain(BROTHER_TIMEOUT);

    spy.mockClear();
    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 300_000 }));
    expect(delays()).toContain(300_000);
    expect(delays()).not.toContain(BROTHER_TIMEOUT);
    expect(fetch).toHaveBeenCalledTimes(2);
  });
});
