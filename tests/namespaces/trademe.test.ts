import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, TRADEME_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string, body: Record<string, unknown>];

const LISTING = "https://www.trademe.co.nz/a/marketplace/home-living/kitchen/small-appliances/kettles-jugs/listing/6278616424";
const CATEGORY = "https://www.trademe.co.nz/a/marketplace/toys-models/lego-building-toys";
const row = (method: string, args: Record<string, unknown>, body?: Record<string, unknown>): Row => [
  method,
  args,
  method,
  body ?? args,
];
const ENDPOINTS: Row[] = [
  row("search", { query: "kettle" }),
  row("search", { query: "kettle", condition: "new", shipping: "free", sort: "closing_soon" }),
  row("search", {
    query: "star wars",
    category: "toys-models/lego-building-toys",
    buy_now: true,
    min_price: 20,
    max_price: 100,
    sort: "price_asc",
  }),
  row("search", { query: "dyson", clearance: "on_sale", sort: "buy_now_asc" }),
  row("search", {
    category: "home-living/kitchen",
    condition: "used",
    buy_now: false,
    shipping: "pickup",
    clearance: "clearance",
    region: "hawkes_bay",
    sort: "largest_discount",
    page: 2,
  }),
  row("search", { category: CATEGORY, region: "canterbury" }),
  row("listing", { id: "6278616424" }),
  row("listing", { id: 6276732375 }),
  row("listing", { url: LISTING }),
  // an unknown key is a wire field: sent as is (the transport is stubbed below)
  row("listing", { id: "6278616424", photos: false }),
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

describe("trademe namespace", () => {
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

  it.each(ENDPOINTS)("trademe.%s posts its body", async (method, args, path, body) => {
    await (client.trademe as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/trademe/${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(body);
  });

  it("has every endpoint and nothing else", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.trademe))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["listing", "search"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("trademe is its own namespace and shadows no client member", () => {
    expect(client.trademe.constructor.name).toBe("TrademeNamespace");
    let proto: object | null = Object.getPrototypeOf(client);
    while (proto) {
      expect(Object.getOwnPropertyNames(proto)).not.toContain("trademe");
      proto = Object.getPrototypeOf(proto);
    }
    expect(fetch).not.toHaveBeenCalled();
  });

  it("retries a 503 as usual", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(fail(503)).mockResolvedValueOnce(ok);
    await client.trademe.search({ query: "kettle" });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("states the credits, the time, the market and the privacy rules and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/trademe.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/|\|)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(2);
    // TRADEME_CREDIT_COST = 1 on every endpoint in the backend
    expect(flat.match(/Costs 1 credit\./g)?.length).toBe(2);
    expect(flat).toContain("Credits: 1 per call. Failed calls and refused inputs are not charged; a not-found is charged.");
    // the backend TIME const, verbatim: once per method, plus the const doc
    expect(flat.match(/Usually 6 to 10 s, up to 20 s; allow 90 s\./g)?.length).toBe(2);
    expect(flat.match(/usually 6 to 10 s, up to 20 s; allow 90 s\)/g)?.length).toBe(1);
    expect(flat).toContain("Scavio fetches the public page on request");
    // the route's MARKET and PRICES consts
    expect(flat).toContain(
      "Trade Me (trademe.co.nz, New Zealand's online marketplace): New Zealand, prices in NZD, Marketplace listings (Motors, Property and Jobs are not included).",
    );
    expect(flat).toContain("Prices are as shown on Trade Me, in NZD; savings are never computed");
    expect(flat).toContain("was_price and percentage_off are set where Trade Me shows them, else null.");
    // privacy: never a bidder; a private seller by member id, type, region and feedback only
    expect(flat).toContain("No bidder is ever returned: bid counts and amounts are returned as shown.");
    expect(flat).toContain(
      "Private sellers' names are never returned: a private seller is a Trade Me member id, seller type, region and feedback figures only; an in-trade seller adds its business name and its Trade Me Store link where it has one.",
    );
    expect(flat).toContain("[phone removed] / [email removed] / [bank account removed]");
    expect(flat).toContain("the seller's Trade Me member id and region only");
    expect(flat).toContain("A listing Trade Me does not have is a charged 404.");
    expect(flat).toContain("Questions and answers are not returned.");
    expect(flat).toContain("/** Send query, category or both. */");
    // the interface doc, query and category
    expect(flat.match(/Send query, category or both\./g)?.length).toBe(3);
    expect(flat).toContain("/** Send id or url, not both. */");
    // the interface doc, id and url
    expect(flat.match(/Send id or url, not both\./g)?.length).toBe(3);
    expect(src.replace(/\s+/g, " ")).toContain(
      'export type TrademeSort = | "relevance" | "featured" | "price_asc" | "price_desc" | "buy_now_asc" | "buy_now_desc" | "most_bids" | "newest" | "closing_soon" | "title" | "largest_discount";',
    );
    const regions = src.replace(/\s+/g, " ").match(/export type TrademeRegion = ([^;]+);/)![1]!;
    expect(regions.split("|").map((r) => r.trim()).filter(Boolean)).toHaveLength(22);
    expect(flat).toContain('export type TrademeCondition = "new" | "used";');
    expect(flat).toContain('export type TrademeShipping = "free" | "pickup";');
    expect(flat).toContain('export type TrademeClearance = "clearance" | "on_sale";');
    expect(flat).toContain("/** Page number, 56 results per page, 1 to 500. Default 1. */");
    expect(flat).toContain("Needs a category: Trade Me offers its price filter on a category search only.");
    expect(flat).toContain("refused with a 400 (add words for the first seven)");
    expect(flat).toContain("items[].id of search");
    expect(flat).toContain("items[].url of search");
    // one market: no country, currency, language, store or postal code option
    expect(src).not.toMatch(/^\s*(country|currency|language|store|store_id|postal_code|zip)\??:/m);
    // descriptive copy only (Trade Me's terms): Trade Me's own prices, bids and figures as shown, savings never
    // computed; no use cases, no fetching method, no site software, no ownership, no bidding tools, no official API or
    // keys
    expect(flat).not.toMatch(
      /\b(ai|browser|render\w*|proxy|proxies|cookies?|session|official|api keys?|partner\w*|affiliat\w*|scrap\w*|crawl\w*|harvest\w*|embedded|pool\w*|monitor\w*|mining|resale|resell\w*|on-sell\w*|flip\w*|carts?|checkout\w*|upstream|retr(y|ies|ied)|live|alerts?|track\w*|notif\w*|bots?|robots?|cheapest|real-time|training|rag|grounding|database|dataset|benchmark\w*|restock\w*|drops?|hunt\w*|blocked|xhr|script|junk|vendor|automated|savings? of|true price|real price|market value|resale value|deep links?|deals?|bargains?|nicknames?|suburbs?|avatars?|snip\w*|auto-?bid\w*|bidding tools?|leads?|lead generation|owned|owners?|subsidiar\w*|network log|data host|captur\w*)\b/i,
    );
  });

  it("uses a 90 s floor on every endpoint", () => {
    expect(TRADEME_TIMEOUT).toBe(90_000);
  });

  it.each(firstOfEach)("trademe.%s raises the request timeout to its floor, never lowers it", async (method, args) => {
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);
    const call = (c: Scavio) => (c.trademe as unknown as Ns)[method]!(args);

    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 10_000 }));
    expect(delays()).toContain(TRADEME_TIMEOUT);

    spy.mockClear();
    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 300_000 }));
    expect(delays()).toContain(300_000);
    expect(delays()).not.toContain(TRADEME_TIMEOUT);
    expect(fetch).toHaveBeenCalledTimes(2);
  });
});
