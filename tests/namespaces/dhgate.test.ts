import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, DHGATE_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string, body: Record<string, unknown>];

const PRODUCT = "https://www.dhgate.com/product/brazilian-water-wave-13x6-lace-front-wigs/1044406541.html";
const STORE = "https://www.dhgate.com/store/21866484";
const row = (method: string, args: Record<string, unknown>, body?: Record<string, unknown>): Row => [
  method,
  args,
  method,
  body ?? args,
];
const ENDPOINTS: Row[] = [
  row("search", { query: "led strip lights" }),
  row("search", { query: "bluetooth earbuds", ship_to: "us", rating_4_up: true, sort: "bestselling" }),
  row("search", {
    category_id: "117",
    ship_to: "uk",
    min_price: 5,
    max_price: 19.99,
    free_shipping: true,
    buyers_picks: true,
    free_samples: false,
    customizable: true,
    ship_from: "cn",
    max_min_order: 2,
    sort: "price_asc",
    page: 3,
  }),
  row("search", { query: "lace front wigs", category_id: 130001, ship_to: "gb", sort: "top_rated" }),
  row("product", { item_code: "1044406541" }),
  row("product", { item_code: 668298580, ship_to: "de" }),
  row("product", { url: PRODUCT }),
  row("store", { store_id: "21866484" }),
  row("store", { store_id: 21866484, page: 2 }),
  row("store", { url: STORE }),
  // an unknown key is a wire field: sent as is (the transport is stubbed below)
  row("store", { store_id: "21866484", sort: "newest" }),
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

describe("dhgate namespace", () => {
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

  it.each(ENDPOINTS)("dhgate.%s posts its body", async (method, args, path, body) => {
    await (client.dhgate as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/dhgate/${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(body);
  });

  it("has every endpoint and nothing else", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.dhgate))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["product", "search", "store"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("dhgate is its own namespace and shadows no client member", () => {
    expect(client.dhgate.constructor.name).toBe("DhgateNamespace");
    let proto: object | null = Object.getPrototypeOf(client);
    while (proto) {
      expect(Object.getOwnPropertyNames(proto)).not.toContain("dhgate");
      proto = Object.getPrototypeOf(proto);
    }
    expect(fetch).not.toHaveBeenCalled();
  });

  it("retries a 503 as usual", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(fail(503)).mockResolvedValueOnce(ok);
    await client.dhgate.search({ query: "led strip lights" });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("states the credits, the time, the market and the data rules and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/dhgate.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/|\|)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(3);
    // DHGATE_CREDIT_COST = 1 on every endpoint in the backend
    expect(flat.match(/Costs 1 credit\./g)?.length).toBe(3);
    expect(flat).toContain("Credits: 1 per call. Failed calls and refused inputs are not charged; a not-found is charged.");
    // the backend TIME const, verbatim: once per method, plus the const doc
    expect(flat.match(/Usually 2 to 20 s; allow 90 s\./g)?.length).toBe(3);
    expect(flat.match(/usually 2 to 20 s; allow 90 s\)/g)?.length).toBe(1);
    expect(flat).toContain("Scavio fetches the public page on request");
    // the route's MARKET, PRICES and STORES consts, verbatim
    expect(flat).toContain(
      "DHgate (dhgate.com, the cross-border wholesale and retail marketplace): the English site, prices in US dollars as shown on DHgate for the ship_to country (us by default).",
    );
    expect(flat).toContain(
      "Prices are as shown on DHgate; savings are never computed. A new-buyer price (for an account's opening order) is returned as new_buyer_price and a price for members as member_price, never as price.",
    );
    expect(flat).toContain(
      "Sellers are business storefronts: the store name, id and link are returned as DHgate shows them.",
    );
    // data rules: no reviewer data, no coupon codes or internal values; lot items never divided
    expect(flat).toContain(
      "Reviewer names, ids, avatars and countries are never returned, and review photos are counted (photo_count), not returned.",
    );
    expect(flat).toContain("Coupon codes, visitor ids and internal hashes are never returned.");
    expect(flat).toContain("tier prices, min_order and max_order then count lots and are never divided.");
    expect(flat).toContain("A row with new_buyer_price has price null.");
    expect(flat).toContain("recently_sold_text with recently_sold null");
    expect(flat).toContain("/** Send query, category_id or both. */");
    expect(flat.match(/Send query, category_id or both\./g)?.length).toBe(3);
    expect(flat).toContain("/** Send item_code or url, not both. */");
    expect(flat.match(/Send item_code or url, not both\./g)?.length).toBe(3);
    expect(flat).toContain("/** Send store_id or url, not both. */");
    expect(flat.match(/Send store_id or url, not both\./g)?.length).toBe(3);
    expect(flat).toContain(
      'export type DhgateSort = "best_match" | "bestselling" | "price_asc" | "price_desc" | "newest" | "top_rated";',
    );
    expect(flat).toContain("Page number, 40 results per page, 1 to 75 (DHgate pages through at most 3,000 results per search).");
    expect(flat).toContain("Page number, 24 items per page, 1 to 500.");
    expect(flat).toContain("a page above 75 is refused with a 400 naming the cap of 3,000 results per search.");
    expect(flat).toContain("items[].item_code of search");
    expect(flat).toContain("items[].url of search");
    expect(flat).toContain("store.id of search or product");
    expect(flat).toContain("An item DHgate does not have is a charged 404.");
    expect(flat).toContain("A store DHgate does not have is a charged 404.");
    // ship_to on search and product only: the store's Top Selling list is read for the United States
    expect(flat.match(/ship_to\?: string;/g)?.length).toBe(2);
    const storeOpts = src.slice(src.indexOf("export interface DhgateStoreOptions"), src.indexOf("export class"));
    expect(storeOpts).not.toContain("ship_to");
    // one site: no country, currency, language, zip or per-page option
    expect(src).not.toMatch(/^\s*(country|currency|language|postcode|zip|per_page)\??:/m);
    // descriptive copy (s8.1: the compilation of all Contents is DHgate's): DHgate's own prices and lines as shown,
    // savings never computed; no use cases, no fetching method, no partnership, no ownership, no brand-imitation words
    expect(flat).not.toMatch(
      /\b(ai|browser|render\w*|proxy|proxies|cookies?|session|official|partner\w*|affiliat\w*|scrap\w*|crawl\w*|harvest\w*|embedded|pool\w*|monitor\w*|mining|resale|resell\w*|flip\w*|dropship\w*|upstream|retr(y|ies|ied)|live|alerts?|watch|watching|track\w*|notif\w*|bots?|robots?|geocod\w*|cheapest|real-time|training|rag|grounding|database|dataset|benchmark\w*|restock\w*|drops?|hunt\w*|blocked|xhr|script|junk|vendor|automated|savings? of|true price|real price|market value|resale value|deep links?|conver\w*|exchange rate|deals?|bargains?|replicas?|dupes?|counterfeit\w*|knock-?offs?|authentic\w*|genuine|brand name for less|owned|owners?|subsidiar\w*|next_data)\b/i,
    );
  });

  it("uses a 90 s floor on every endpoint", () => {
    expect(DHGATE_TIMEOUT).toBe(90_000);
  });

  it.each(firstOfEach)("dhgate.%s raises the request timeout to its floor, never lowers it", async (method, args) => {
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);
    const call = (c: Scavio) => (c.dhgate as unknown as Ns)[method]!(args);

    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 10_000 }));
    expect(delays()).toContain(DHGATE_TIMEOUT);

    spy.mockClear();
    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 300_000 }));
    expect(delays()).toContain(300_000);
    expect(delays()).not.toContain(DHGATE_TIMEOUT);
    expect(fetch).toHaveBeenCalledTimes(2);
  });
});
