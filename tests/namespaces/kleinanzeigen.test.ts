import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, KLEINANZEIGEN_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown> | undefined, path: string, body: Record<string, unknown>];

const AD = "https://www.kleinanzeigen.de/s-anzeige/woom-4-explorer-20-zoll-kinderfahrrad-magnetic-blue/3591749951-217-1146";
const row = (method: string, args: Record<string, unknown> | undefined, body?: Record<string, unknown>): Row => [
  method,
  args,
  method,
  body ?? args ?? {},
];
const ENDPOINTS: Row[] = [
  row("search", { query: "fahrrad" }),
  row("search", { query: "fahrrad", location_id: 3331, radius_km: 10, sort: "newest" }),
  row("search", {
    category_id: 217,
    ad_type: "offered",
    seller_type: "private",
    shipping: "yes",
    buy_now_only: true,
    min_price: 100,
    max_price: 500,
    sort: "price_asc",
    page: 2,
  }),
  row("search", { query: "iphone", category_id: "173", location_id: "6411", ad_type: "wanted", shipping: "no" }),
  row("ad", { id: "3226354265" }),
  row("ad", { id: 3226354265 }),
  row("ad", { url: AD }),
  row("categories", undefined, {}),
  row("categories", {}),
  row("locations", { query: "München" }),
  row("locations", { query: "80331" }),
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

describe("kleinanzeigen namespace", () => {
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

  it.each(ENDPOINTS)("kleinanzeigen.%s posts its body", async (method, args, path, body) => {
    await (client.kleinanzeigen as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/kleinanzeigen/${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(body);
  });

  it("has every endpoint and nothing else", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.kleinanzeigen))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["ad", "categories", "locations", "search"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("kleinanzeigen is its own namespace and shadows no client member", () => {
    expect(client.kleinanzeigen.constructor.name).toBe("KleinanzeigenNamespace");
    let proto: object | null = Object.getPrototypeOf(client);
    while (proto) {
      expect(Object.getOwnPropertyNames(proto)).not.toContain("kleinanzeigen");
      proto = Object.getPrototypeOf(proto);
    }
    expect(fetch).not.toHaveBeenCalled();
  });

  it("retries a 503 as usual", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(fail(503)).mockResolvedValueOnce(ok);
    await client.kleinanzeigen.search({ query: "fahrrad" });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("states the credits, the time, the market and the privacy rule and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/kleinanzeigen.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(4);
    // KLEINANZEIGEN_CREDIT_COST = 1 on every endpoint in the backend
    expect(flat.match(/Costs 1 credit\./g)?.length).toBe(4);
    expect(flat).toContain("Credits: 1 per call. Failed calls and refused inputs are not charged; a not-found is charged.");
    // the backend TIME const, verbatim: once per method, plus the const doc
    expect(flat.match(/Usually 15 to 25 s; allow 90 s\./g)?.length).toBe(4);
    expect(flat.match(/usually 15 to 25 s; allow 90 s\)/g)?.length).toBe(1);
    expect(flat).toContain("Scavio fetches the public page on request");
    // the route's MARKET and PRICES consts, verbatim
    expect(flat).toContain(
      "Kleinanzeigen (kleinanzeigen.de, Germany's classifieds marketplace, formerly eBay Kleinanzeigen): Germany, prices in EUR, values in German as Kleinanzeigen gives them.",
    );
    expect(flat).toContain(
      "Prices are as shown on Kleinanzeigen: VB means negotiable (Verhandlungsbasis), Zu verschenken means given away. The earlier price is the seller's own earlier price as the page shows it. Savings are never computed.",
    );
    // privacy
    expect(flat).toContain("Private sellers' names are never returned");
    expect(flat).toContain("a private seller is returned as a Kleinanzeigen user id and seller type only");
    expect(flat).toContain("[phone removed] / [email removed] / [iban removed]");
    expect(flat).toContain("/** Send query, category_id or both. */");
    expect(flat.match(/Send query, category_id or both\./g)?.length).toBe(3);
    expect(flat).toContain("/** Send id or url, not both. */");
    expect(flat.match(/Send id or url, not both\./g)?.length).toBe(3);
    expect(flat).toContain("export type KleinanzeigenRadius = 5 | 10 | 20 | 30 | 50 | 100 | 150 | 200;");
    expect(flat).toContain('export type KleinanzeigenSort = "relevance" | "newest" | "price_asc" | "price_desc";');
    expect(flat).toContain("Needs location_id");
    expect(flat).toContain("1 to 50 (Kleinanzeigen shows at most 50 pages per search)");
    expect(flat).toContain("A page above 50 is refused with a 400.");
    expect(flat).toContain("items[].id of search");
    expect(flat).toContain("items[].url of search");
    expect(flat).toContain("query: string;");
    expect(flat).toContain("(at least 2 characters)");
    expect(flat).toContain("An ad that was removed or expired is a charged 404.");
    expect(flat).toContain("View counts are not returned. A sold or reserved state is not returned.");
    // one market: no country, language, store, zip or per-page option
    expect(flat).not.toMatch(/\b(country|language|store_id|postcode|zip|per_page|seller_id)\??:/);
    // descriptive copy (terms ban automated collection): the site's own prices and lines; no computed savings, no use
    // cases, no fetching method, no partnership
    expect(flat.replace("A sold or reserved state is not returned.", "")).not.toMatch(
      /\b(ai|browser|render\w*|proxy|proxies|cookies?|session|official|partner\w*|affiliat\w*|scrap\w*|crawl\w*|harvest\w*|embedded|pool\w*|monitor\w*|mining|resale|resell\w*|flip\w*|upstream|retr(y|ies|ied)|live|alerts?|watch|watching|track\w*|notif\w*|bots?|robots?|geocod\w*|cheapest|real-time|training|rag|grounding|database|dataset|benchmark\w*|restock\w*|drops?|hunt\w*|blocked|xhr|script|hidden|junk|vendor|automated|savings? of|true price|real price|deep links?|conver\w*|exchange rate|discount\w*|deals?|bargains?|sold|avatars?|street)\b/i,
    );
  });

  it("uses a 90 s floor on every endpoint", () => {
    expect(KLEINANZEIGEN_TIMEOUT).toBe(90_000);
  });

  it.each(firstOfEach)("kleinanzeigen.%s raises the request timeout to its floor, never lowers it", async (method, args) => {
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);
    const call = (c: Scavio) => (c.kleinanzeigen as unknown as Ns)[method]!(args);

    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 10_000 }));
    expect(delays()).toContain(KLEINANZEIGEN_TIMEOUT);

    spy.mockClear();
    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 300_000 }));
    expect(delays()).toContain(300_000);
    expect(delays()).not.toContain(KLEINANZEIGEN_TIMEOUT);
    expect(fetch).toHaveBeenCalledTimes(2);
  });
});
