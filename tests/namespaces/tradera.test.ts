import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, TRADERA_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown> | undefined, path: string, body: Record<string, unknown>];

const ITEM = "https://www.tradera.com/item/180405/766244105/lego-6285-black-seas-barracuda";
const row = (method: string, args: Record<string, unknown> | undefined, body?: Record<string, unknown>): Row => [
  method,
  args,
  method,
  body ?? args ?? {},
];
const ENDPOINTS: Row[] = [
  row("search", { query: "klocka" }),
  row("search", { query: "klocka", item_type: "auction", seller_type: "company", sort: "most_bids" }),
  row("search", { query: "lego", status: "sold", seller_type: "company" }),
  row("search", {
    category_id: 1804,
    item_type: "fixed_price",
    status: "unsold",
    county: "vastra_gotaland",
    condition: "very_good",
    min_price: 100,
    max_price: 500,
    sort: "price_with_shipping_asc",
    language: "en",
    page: 2,
  }),
  row("search", { query: "iphone", category_id: "340186", seller_type: "private", county: "stockholm" }),
  row("item", { id: "766757854" }),
  row("item", { id: 766757854, language: "en" }),
  row("item", { url: ITEM }),
  row("categories", undefined, {}),
  row("categories", {}),
  row("categories", { language: "en" }),
  // an unknown key is a wire field: sent as is (the transport is stubbed below)
  row("categories", { page: 1 }),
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

describe("tradera namespace", () => {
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

  it.each(ENDPOINTS)("tradera.%s posts its body", async (method, args, path, body) => {
    await (client.tradera as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/tradera/${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(body);
  });

  it("has every endpoint and nothing else", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.tradera))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["categories", "item", "search"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("tradera is its own namespace and shadows no client member", () => {
    expect(client.tradera.constructor.name).toBe("TraderaNamespace");
    let proto: object | null = Object.getPrototypeOf(client);
    while (proto) {
      expect(Object.getOwnPropertyNames(proto)).not.toContain("tradera");
      proto = Object.getPrototypeOf(proto);
    }
    expect(fetch).not.toHaveBeenCalled();
  });

  it("retries a 503 as usual", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(fail(503)).mockResolvedValueOnce(ok);
    await client.tradera.search({ query: "klocka" });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("states the credits, the time, the market and the privacy rule and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/tradera.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/|\|)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(3);
    // TRADERA_CREDIT_COST = 1 on every endpoint in the backend
    expect(flat.match(/Costs 1 credit\./g)?.length).toBe(3);
    expect(flat).toContain("Credits: 1 per call. Failed calls and refused inputs are not charged; a not-found is charged.");
    // the backend TIME const, verbatim: once per method, plus the const doc
    expect(flat.match(/Usually 1 to 6 s; allow 60 s\./g)?.length).toBe(3);
    expect(flat.match(/usually 1 to 6 s; allow 60 s\)/g)?.length).toBe(1);
    expect(flat).toContain("Scavio fetches the public page on request");
    // the route's MARKET and PRICES consts, verbatim
    expect(flat).toContain(
      "Tradera (tradera.com, Sweden's online marketplace for auctions, fixed-price and second-hand items): Sweden, prices in SEK, Swedish values as Tradera gives them (language en for Tradera's English site).",
    );
    expect(flat).toContain(
      "Prices are as shown on Tradera, in SEK; savings are never computed. Sold prices and ended listings are as shown by Tradera.",
    );
    // privacy: no bidder or buyer ever; private sellers by member id, type, town and rating only
    expect(flat).toContain("Bidder and buyer data is never returned: there is no bidder, buyer or winner field");
    expect(flat).toContain("bid counts and amounts are returned as shown");
    expect(flat).toContain("Private sellers' names are never returned");
    expect(flat).toContain(
      "a private seller is a Tradera member id and seller type with the town the page shows and the rating average and count",
    );
    expect(flat).toContain("[phone removed] / [email removed] / [iban removed]");
    expect(flat).toContain("Result rows carry no seller id");
    expect(flat).toContain("/** Send query, category_id or both. */");
    expect(flat.match(/Send query, category_id or both\./g)?.length).toBe(3);
    expect(flat).toContain("/** Send id or url, not both. */");
    expect(flat.match(/Send id or url, not both\./g)?.length).toBe(3);
    expect(flat).toContain('export type TraderaLanguage = "sv" | "en";');
    expect(flat).toContain('export type TraderaItemType = "all" | "auction" | "fixed_price" | "contact_only";');
    expect(flat).toContain('export type TraderaSellerType = "all" | "private" | "company";');
    expect(flat).toContain('export type TraderaStatus = "active" | "sold" | "unsold";');
    expect(flat).toContain('export type TraderaCondition = "unused" | "very_good" | "good" | "okay" | "defective";');
    expect(flat).toContain(
      'export type TraderaSort = "relevance" "ending_soon" "newest" "price_desc" "price_asc" "price_with_shipping_desc" "price_with_shipping_asc" "most_bids" "fewest_bids" "popular";',
    );
    const counties = src.slice(src.indexOf("export type TraderaCounty ="), src.indexOf("/**", src.indexOf("export type TraderaCounty =")));
    expect(counties.match(/"[a-z_]+"/g)?.length).toBe(21);
    expect(flat).toContain("Swedish spellings (Västra Götaland, Skåne) are accepted.");
    expect(flat).toContain("1 to 125 (Tradera shows at most 125 pages per search)");
    expect(flat).toContain("A page above 125 is refused with a 400.");
    expect(flat).toContain("(total 500, total_capped true)");
    expect(flat).toContain("ended listings as shown by Tradera");
    expect(flat).toContain("items[].id of search");
    expect(flat).toContain("items[].url of search");
    expect(flat).toContain("An /en/ link answers in English unless language is sent.");
    expect(flat).toContain("An item Tradera does not have is a charged 404.");
    expect(flat.match(/language\?: TraderaLanguage;/g)?.length).toBe(3);
    // one market: no country, currency, store, zip or per-page option
    expect(flat).not.toMatch(/\b(country|currency|store_id|postcode|zip|per_page)\??:/);
    // descriptive copy (terms bar automated methods): Tradera's own prices, bids and lines as shown; sold prices "as
    // shown by Tradera", never a value claim; no use cases, no fetching method, no partnership, no ownership, no bid
    // automation
    expect(flat).not.toMatch(
      /\b(ai|browser|render\w*|proxy|proxies|cookies?|session|official|partner\w*|affiliat\w*|scrap\w*|crawl\w*|harvest\w*|embedded|pool\w*|monitor\w*|mining|resale|resell\w*|flip\w*|upstream|retr(y|ies|ied)|live|alerts?|watch|watching|track\w*|notif\w*|bots?|robots?|geocod\w*|cheapest|real-time|training|rag|grounding|database|dataset|benchmark\w*|restock\w*|drops?|hunt\w*|blocked|xhr|script|hidden|junk|vendor|automated|savings? of|true price|real price|market value|resale value|deep links?|conver\w*|exchange rate|deals?|bargains?|avatars?|street|snip\w*|auto-?bid\w*|bid automation|ebay|owned|owners?|subsidiar\w*|price history|bid history)\b/i,
    );
  });

  it("uses a 60 s floor on every endpoint", () => {
    expect(TRADERA_TIMEOUT).toBe(60_000);
  });

  it.each(firstOfEach)("tradera.%s raises the request timeout to its floor, never lowers it", async (method, args) => {
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);
    const call = (c: Scavio) => (c.tradera as unknown as Ns)[method]!(args);

    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 10_000 }));
    expect(delays()).toContain(TRADERA_TIMEOUT);

    spy.mockClear();
    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 300_000 }));
    expect(delays()).toContain(300_000);
    expect(delays()).not.toContain(TRADERA_TIMEOUT);
    expect(fetch).toHaveBeenCalledTimes(2);
  });
});
