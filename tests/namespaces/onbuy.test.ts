import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, ONBUY_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown> | undefined, path: string, body: Record<string, unknown>];

const PRODUCT = "https://www.onbuy.com/gb/p/sony-dualsense-midnight-black-wireless-controller-ps5~p42511267/";
const IE_CATEGORY = "https://www.onbuy.com/ie/kettles~c2584/";
const row = (method: string, args: Record<string, unknown> | undefined, body?: Record<string, unknown>): Row => [
  method,
  args,
  method,
  body ?? args ?? {},
];
const ENDPOINTS: Row[] = [
  row("search", { query: "kettle" }),
  row("search", {
    query: "kettle",
    country: "gb",
    page: 2,
    sort: "price_asc",
    brand_ids: ["4032", "8059"],
    category_id: "2584",
    condition: "new",
    min_price: 20,
    max_price: 39.99,
    min_rating: 4,
    delivery_days: 1,
    hot: true,
    features: ["1-122"],
  }),
  row("search", { query: "kettle", country: "ie" }),
  row("category", { category: "headphones~c3241" }),
  row("category", { category: 2584, sort: "price_desc", page: 10, brand_ids: ["871"], condition: "refurbished" }),
  row("category", { category: IE_CATEGORY }),
  row("brand", { brand: "lego" }),
  row("brand", { brand: "russell-hobbs", country: "ie", category_id: 2584, hot: false, min_rating: 5 }),
  row("product", { url: PRODUCT }),
  row("product", { product_id: "42511267" }),
  row("product", { product_id: 42511267, condition: "refurbished", country: "ie" }),
  // an unknown key is a wire field: sent as is (the transport is stubbed below)
  row("product", { url: PRODUCT, color: "x" }),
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

describe("onbuy namespace", () => {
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

  it.each(ENDPOINTS)("onbuy.%s posts its body", async (method, args, path, body) => {
    await (client.onbuy as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/onbuy/${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(body);
  });

  it("has every endpoint and nothing else", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.onbuy))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["brand", "category", "product", "search"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("onbuy is its own namespace and shadows no client member", () => {
    expect(client.onbuy.constructor.name).toBe("OnbuyNamespace");
    let proto: object | null = Object.getPrototypeOf(client);
    while (proto) {
      expect(Object.getOwnPropertyNames(proto)).not.toContain("onbuy");
      proto = Object.getPrototypeOf(proto);
    }
    expect(fetch).not.toHaveBeenCalled();
  });

  it("retries a 503 as usual", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(fail(503)).mockResolvedValueOnce(ok);
    await client.onbuy.product({ product_id: "42511267" });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("states the credits, the time and the marketplace and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/onbuy.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(4);
    // ONBUY_CREDIT_COST = 1 on every endpoint in the backend
    expect(flat.match(/Costs 1 credit\./g)?.length).toBe(4);
    expect(flat).toContain("Credits: 1 per call. Failed calls and refused inputs are not charged; a not-found is charged.");
    // the backend TIME const, verbatim: once per method, plus the const doc
    expect(flat.match(/Usually 1 to 5 s; allow 30 s\./g)?.length).toBe(4);
    expect(flat.match(/usually 1 to 5 s; allow 30 s\)/g)?.length).toBe(1);
    expect(flat).toContain("Scavio fetches the public page on request");
    // the route's STORE, PRICES and MARKETS consts, verbatim
    expect(flat).toContain("OnBuy (www.onbuy.com, a UK online marketplace where business sellers list their products).");
    expect(flat).toContain(
      "Prices are as shown on onbuy.com, in GBP (or EUR with country ie). Was prices and saving labels are returned as the site shows them; savings are never computed.",
    );
    expect(flat).toContain("Storefronts: gb (the default) and ie.");
    // 600+ is the most the site lists for one request, never a total
    expect(flat).toContain(
      'where the site shows "600+" results, total is null and total_label carries the text as shown (the most the site lists for one request, not a count).',
    );
    expect(flat).toContain("a store name that reads like a private person's name is not returned.");
    expect(flat).toContain("Review texts are not returned.");
    // OB_MAX_PAGE 10 at OB_PER_PAGE 60, OB_SORTS, OB_DELIVERY_DAYS, OB_MAX_BRANDS / OB_MAX_FEATURES 10
    expect(flat).toContain("1 (the default) to 10: 60 items a page, at most 600 results.");
    expect(flat).toContain('export type OnbuyCountry = "gb" | "ie";');
    expect(flat).toContain('export type OnbuySort = "relevance" | "price_asc" | "price_desc";');
    expect(flat).toContain('export type OnbuyCondition = "new" | "refurbished";');
    expect(flat).toContain("export type OnbuyMinRating = 2 | 3 | 4 | 5;");
    expect(flat).toContain("export type OnbuyDeliveryDays = 1 | 3 | 5;");
    expect(flat).toContain("e.g. 4032 for Tefal), as a list; up to 10.");
    expect(flat).toContain("e.g. 1-122 for the colour Black), as a list; up to 10. Several are combined.");
    expect(flat).toContain("up to 150 characters and 15 words");
    expect(flat).toContain("query: string;");
    expect(flat).toContain("category: string | number;");
    expect(flat).toContain("brand: string;");
    expect(flat).toContain("/** Send url or product_id. */");
    expect(flat.match(/Send url or product_id\./g)?.length).toBe(3);
    expect(flat).toContain("new (the default) or refurbished: the sellers of that condition.");
    expect(flat).toContain("A search that matches nothing with the chosen filters is an empty page (charged).");
    expect(flat).toContain("An unknown category is a charged 404.");
    expect(flat).toContain("An unknown brand page is a charged 404.");
    expect(flat).toContain("An unknown product is a charged 404.");
    // no language, page size, store or zip
    expect(flat).not.toMatch(/\b(language|per_page|store_id|zip)\?/);
    // descriptive copy (the site's terms bar data mining): the site's own prices, labels and figures; no computed
    // savings, no use cases, no fetching method, no partnership
    expect(flat).not.toMatch(
      /\b(ai|browser|render\w*|proxy|proxies|cookies?|session|jquery|official|partner\w*|affiliat\w*|scrap\w*|crawl\w*|harvest\w*|embedded|pool\w*|monitor\w*|mining|resale|resell\w*|flip\w*|upstream|retr(y|ies|ied)|live|alerts?|track\w*|watch|watching|notif\w*|bots?|robots?|geocod\w*|cheapest|real-time|training|rag|grounding|dataset|benchmark\w*|compar\w*|restock\w*|launch\w*|faster|drops?|hunt\w*|blocked|xhr|script|hidden|junk|unfair|lawsuits?|vendor|automated|savings? of|you save|true price|real price|reviewer names?)\b/i,
    );
  });

  it("uses a 30 s floor on every endpoint", () => {
    expect(ONBUY_TIMEOUT).toBe(30_000);
  });

  it.each(firstOfEach)("onbuy.%s raises the request timeout to its floor, never lowers it", async (method, args) => {
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);
    const call = (c: Scavio) => (c.onbuy as unknown as Ns)[method]!(args);

    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 10_000 }));
    expect(delays()).toContain(ONBUY_TIMEOUT);

    spy.mockClear();
    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 300_000 }));
    expect(delays()).toContain(300_000);
    expect(delays()).not.toContain(ONBUY_TIMEOUT);
    expect(fetch).toHaveBeenCalledTimes(2);
  });
});
