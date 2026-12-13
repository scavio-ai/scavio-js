import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, HMV_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown> | undefined, path: string, body: Record<string, unknown>];

const PRODUCT = "https://hmv.com/store/music/vinyl/knebworth-1996";
const CATEGORY = "https://hmv.com/store/artists/oasis";
const row = (method: string, args: Record<string, unknown> | undefined, body?: Record<string, unknown>): Row => [
  method,
  args,
  method,
  body ?? args ?? {},
];
const ENDPOINTS: Row[] = [
  row("search", { query: "star wars" }),
  row("search", { query: "star wars", page: 2, sort: "price_asc" }),
  row("search", { query: "oasis", sort: "best_sellers" }),
  row("category", { category: "music/all-music-pre-orders" }),
  row("category", { category: "promotions/colouredvinyl", sort: "release_date", page: 3 }),
  row("category", { url: CATEGORY, sort: "price_desc" }),
  row("category", { category: "artists/taylor-swift", sort: "relevance" }),
  row("product", { url: PRODUCT }),
  row("product", { path: "music/vinyl/knebworth-1996" }),
  // an unknown key is a wire field: sent as is (the transport is stubbed below)
  row("product", { url: PRODUCT, country: "gb" }),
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

describe("hmv namespace", () => {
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

  it.each(ENDPOINTS)("hmv.%s posts its body", async (method, args, path, body) => {
    await (client.hmv as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/hmv/${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(body);
  });

  it("has every endpoint and nothing else", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.hmv))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["category", "product", "search"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("hmv is its own namespace and shadows no client member", () => {
    expect(client.hmv.constructor.name).toBe("HmvNamespace");
    // hm is H&M; hmv is a separate namespace
    expect(client.hm.constructor.name).not.toBe("HmvNamespace");
    let proto: object | null = Object.getPrototypeOf(client);
    while (proto) {
      expect(Object.getOwnPropertyNames(proto)).not.toContain("hmv");
      proto = Object.getPrototypeOf(proto);
    }
    expect(fetch).not.toHaveBeenCalled();
  });

  it("retries a 503 as usual", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(fail(503)).mockResolvedValueOnce(ok);
    await client.hmv.product({ url: PRODUCT });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("states the credits, the time and the market and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/hmv.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(3);
    // HMV_CREDIT_COST = 1 on every endpoint in the backend
    expect(flat.match(/Costs 1 credit\./g)?.length).toBe(3);
    expect(flat).toContain("Credits: 1 per call. Failed calls and refused inputs are not charged; a not-found is charged.");
    // the backend TIME const, verbatim: once per method, plus the const doc
    expect(flat.match(/Usually 3 to 9 s; allow 45 s\./g)?.length).toBe(3);
    expect(flat.match(/usually 3 to 9 s; allow 45 s\)/g)?.length).toBe(1);
    expect(flat).toContain("Scavio fetches the public page on request");
    // the route's STORE and PRICES consts, verbatim
    expect(flat).toContain("HMV (hmv.com, the UK music, film and pop-culture retailer), prices in GBP.");
    expect(flat).toContain(
      'Prices are as shown on hmv.com: the price, the offer badge the site prints and the "Was" price where the badge shows one. Savings are never computed.',
    );
    expect(flat).toContain("One market: the United Kingdom, prices in GBP, so no country option.");
    // HMV_SORTS, HMV_PER_PAGE 24, HMV_MAX_PAGE 500
    expect(src.replace(/\s+/g, " ")).toContain(
      'export type HmvSort = "relevance" | "price_asc" | "price_desc" | "release_date" | "best_sellers";',
    );
    expect(flat).toContain("/** 1 (the default) to 500; 24 items a page. */");
    expect(flat).toContain("24 items a page and up to 500 pages; total is the site's own count of matching items.");
    expect(flat).toContain("up to 150 characters");
    expect(flat).toContain("query: string;");
    expect(flat).toContain("/** Send category or url. */");
    expect(flat.match(/Send category or url\./g)?.length).toBe(3);
    expect(flat).toContain("/** Send url or path. */");
    expect(flat.match(/Send url or path\./g)?.length).toBe(3);
    expect(flat).toContain("artists/taylor-swift, music/all-music-pre-orders, promotions/colouredvinyl");
    expect(flat).toContain("the answer is that page's list, with page_type artist.");
    expect(flat).toContain(
      "A search that matches nothing is an empty answer (charged); a page past the last is a charged 404.",
    );
    expect(flat).toContain("A path without a product list, or a page past the last, is a charged 404.");
    expect(flat).toContain("An unknown item is a charged 404.");
    expect(flat).toContain("Review texts are not returned.");
    // one market and no filters: no country, language, store, postcode, per_page, filters or price range option
    expect(flat).not.toMatch(/\b(country|language|store_id|postcode|zip|per_page|filters|min_price|max_price)\?/);
    // descriptive copy (the site's terms were not read): the site's own prices, badges and figures; no computed
    // savings, no use cases, no fetching method, no partnership ("track" is allowed: the track listing is catalogue data)
    expect(flat).not.toMatch(
      /\b(ai|browser|render\w*|proxy|proxies|cookies?|session|jquery|official|partner\w*|affiliat\w*|scrap\w*|crawl\w*|harvest\w*|embedded|pool\w*|monitor\w*|mining|resale|resell\w*|flip\w*|upstream|retr(y|ies|ied)|live|alerts?|watch|watching|notif\w*|bots?|robots?|geocod\w*|cheapest|real-time|training|rag|grounding|dataset|benchmark\w*|compar\w*|restock\w*|launch\w*|faster|drops?|hunt\w*|blocked|xhr|script|hidden|junk|unfair|lawsuits?|vendor|automated|savings? of|true price|real price|deep links?|conver\w*|exchange rate|us store|united states|discount\w*)\b/i,
    );
  });

  it("uses a 45 s floor on every endpoint", () => {
    expect(HMV_TIMEOUT).toBe(45_000);
  });

  it.each(firstOfEach)("hmv.%s raises the request timeout to its floor, never lowers it", async (method, args) => {
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);
    const call = (c: Scavio) => (c.hmv as unknown as Ns)[method]!(args);

    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 10_000 }));
    expect(delays()).toContain(HMV_TIMEOUT);

    spy.mockClear();
    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 300_000 }));
    expect(delays()).toContain(300_000);
    expect(delays()).not.toContain(HMV_TIMEOUT);
    expect(fetch).toHaveBeenCalledTimes(2);
  });
});
