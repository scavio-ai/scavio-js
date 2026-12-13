import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, WATERSTONES_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown> | undefined, path: string, body: Record<string, unknown>];

const PRODUCT = "https://www.waterstones.com/book/dune/frank-herbert/9780340960196";
const COLLECTION = "https://www.waterstones.com/campaign/special-editions";
const SHOP = "https://www.waterstones.com/bookshops/leeds-93";
const row = (method: string, args: Record<string, unknown> | undefined, body?: Record<string, unknown>): Row => [
  method,
  args,
  method,
  body ?? args ?? {},
];
const ENDPOINTS: Row[] = [
  row("search", { query: "dune" }),
  row("search", {
    query: "terry pratchett",
    page: 2,
    sort: "pub_date_desc",
    category_id: "4899",
    publisher_id: 271,
    format: "hardback",
    facets: ["732", "352"],
    min_price: 10,
    max_price: 30,
    min_rating: 4,
  }),
  row("search", { query: "9780340960196" }),
  row("product", { isbn: "9780340960196" }),
  row("product", { isbn: "0-340-96019-1" }),
  row("product", { url: PRODUCT }),
  row("category", { category: "fiction/science-fiction-fantasy-horror/science-fiction" }),
  row("category", { category: "non-fiction/food-drink", sort: "price_asc", page: 3, format: 17, facets: ["499"], min_rating: 5 }),
  row("category", { collection: "special-editions", category_id: 2602, publisher_id: "271" }),
  row("category", { url: COLLECTION }),
  row("bookshops", { location: "Leeds" }),
  row("bookshops", { location: "EH2 2AN" }),
  row("bookshops", undefined, {}),
  row("bookshops", { page: 3 }),
  row("bookshop", { shop: "leeds-93" }),
  row("bookshop", { url: SHOP }),
  // an unknown key is a wire field: sent as is (the transport is stubbed below)
  row("product", { isbn: "9780340960196", country: "gb" }),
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

describe("waterstones namespace", () => {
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

  it.each(ENDPOINTS)("waterstones.%s posts its body", async (method, args, path, body) => {
    await (client.waterstones as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/waterstones/${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(body);
  });

  it("has every endpoint and nothing else", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.waterstones))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["bookshop", "bookshops", "category", "product", "search"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("waterstones is its own namespace and shadows no client member", () => {
    expect(client.waterstones.constructor.name).toBe("WaterstonesNamespace");
    let proto: object | null = Object.getPrototypeOf(client);
    while (proto) {
      expect(Object.getOwnPropertyNames(proto)).not.toContain("waterstones");
      proto = Object.getPrototypeOf(proto);
    }
    expect(fetch).not.toHaveBeenCalled();
  });

  it("retries a 503 as usual", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(fail(503)).mockResolvedValueOnce(ok);
    await client.waterstones.product({ isbn: "9780340960196" });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("states the credits, the time and the market and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/waterstones.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(5);
    // WATERSTONES_CREDIT_COST = 1 on every endpoint in the backend
    expect(flat.match(/Costs 1 credit\./g)?.length).toBe(5);
    expect(flat).toContain("Credits: 1 per call. Failed calls and refused inputs are not charged; a not-found is charged.");
    // the backend TIME const, verbatim: once per method, plus the const doc
    expect(flat.match(/Usually 3 to 20 s; allow 60 s\./g)?.length).toBe(5);
    expect(flat.match(/usually 3 to 20 s; allow 60 s\)/g)?.length).toBe(1);
    expect(flat).toContain("Scavio fetches the public page on request");
    // the route's STORE and PRICES consts, verbatim
    expect(flat).toContain(
      "Waterstones (www.waterstones.com, the UK bookseller: books, stationery, games and gifts), prices in GBP.",
    );
    expect(flat).toContain(
      'Prices are as shown on waterstones.com: the price and, where the site prints them, the RRP and its "Save" line. Savings are never computed.',
    );
    expect(flat).toContain("One market: the United Kingdom, prices in GBP, so no country option.");
    // 2400 is the most the site lists for one listing, never a total
    expect(flat).toContain(
      'where the site shows "2400 items", total is null and total_label carries the text as shown (the most the site lists for one listing, not a count).',
    );
    expect(flat).toContain("A collection shows no total.");
    expect(flat).toContain("Review texts and stock per shop are not returned.");
    // WS_MAX_PAGE 100 at WS_PER_PAGE 24, WS_SORTS / CATEGORY_SORTS, WS_MAX_FACETS 5, WS_SHOP_DIRECTORY_MAX_PAGE 30
    expect(flat).toContain("1 (the default) to 100: 24 items a page.");
    expect(src.replace(/\s+/g, " ")).toContain(
      'export type WaterstonesSort = | "relevance" | "bestselling" | "price_asc" | "price_desc" | "rating" | "pub_date_asc" | "pub_date_desc";',
    );
    expect(flat).toContain('export type WaterstonesCategorySort = Exclude<WaterstonesSort, "relevance">;');
    expect(flat).toContain("export type WaterstonesMinRating = 1 | 2 | 3 | 4 | 5;");
    expect(flat).toContain("499 Ages 9-12 under Interest age / level), as a list; up to 5.");
    expect(flat).toContain("Lowest price in whole pounds (GBP), 0 to 5000.");
    expect(flat).toContain("up to 150 characters and 15 words");
    expect(flat).toContain("query: string;");
    expect(flat).toContain("1 (the default) to 30. Sending page with a location is refused.");
    expect(flat).toContain("/** Send one of category, collection or url. */");
    expect(flat.match(/Send one of category, collection or url\./g)?.length).toBe(4);
    expect(flat).toContain("/** Send isbn or url. */");
    expect(flat.match(/Send isbn or url\./g)?.length).toBe(3);
    expect(flat).toContain("/** Send shop or url. */");
    expect(flat.match(/Send shop or url\./g)?.length).toBe(3);
    expect(flat.match(/For a collection only: /g)?.length).toBe(2);
    expect(flat).toContain("page_type is product and items holds that one item.");
    expect(flat).toContain(
      "A search that matches nothing is an empty answer with page_type no_results (charged); a page past the last is a charged 404.",
    );
    expect(flat).toContain("An unknown ISBN is a charged 404.");
    expect(flat).toContain("An unknown category or collection, or a page past the last, is a charged 404.");
    expect(flat).toContain("An unknown shop is a charged 404.");
    // one market: no country, language, page size, store or zip option
    expect(flat).not.toMatch(/\b(country|language|per_page|store_id|zip)\?/);
    // descriptive copy (the site's terms bar text and data mining): the site's own prices, labels and figures; no
    // computed savings, no use cases, no fetching method, no partnership
    expect(flat).not.toMatch(
      /\b(ai|browser|render\w*|proxy|proxies|cookies?|session|jquery|official|partner\w*|affiliat\w*|scrap\w*|crawl\w*|harvest\w*|embedded|pool\w*|monitor\w*|mining|resale|resell\w*|flip\w*|upstream|retr(y|ies|ied)|live|alerts?|track\w*|watch|watching|notif\w*|bots?|robots?|geocod\w*|cheapest|real-time|training|rag|grounding|dataset|benchmark\w*|compar\w*|restock\w*|launch\w*|faster|drops?|hunt\w*|blocked|xhr|script|hidden|junk|unfair|lawsuits?|vendor|automated|savings? of|you save|true price|real price|total of 2400|2400 results|2400 books)\b/i,
    );
  });

  it("uses a 60 s floor on every endpoint", () => {
    expect(WATERSTONES_TIMEOUT).toBe(60_000);
  });

  it.each(firstOfEach)("waterstones.%s raises the request timeout to its floor, never lowers it", async (method, args) => {
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);
    const call = (c: Scavio) => (c.waterstones as unknown as Ns)[method]!(args);

    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 10_000 }));
    expect(delays()).toContain(WATERSTONES_TIMEOUT);

    spy.mockClear();
    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 300_000 }));
    expect(delays()).toContain(300_000);
    expect(delays()).not.toContain(WATERSTONES_TIMEOUT);
    expect(fetch).toHaveBeenCalledTimes(2);
  });
});
