import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, SHOPPERSDRUGMART_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string, body: Record<string, unknown>];

const PRODUCT =
  "https://www.shoppersdrugmart.ca/cerave-gentle-hydrating-conditioner/p/BB_3606000638020?variantCode=3606000638020";
const SHAMPOO =
  "https://www.shoppersdrugmart.ca/dove-intensive-repair-shampoo-for-damaged-hair-with-liq/p/BB_079400516442?variantCode=079400516442";
const CATEGORY = "https://www.shoppersdrugmart.ca/shop/categories/beauty/skin-care/c/57129";
const row = (method: string, args: Record<string, unknown>, body?: Record<string, unknown>): Row => [
  method,
  args,
  method,
  body ?? args,
];
const ENDPOINTS: Row[] = [
  row("search", { query: "shampoo" }),
  row("search", { query: "sunscreen", brand: "SDM_NEUTROGENA", in_stock: true, sort: "price_low_to_high" }),
  row("search", {
    query: "shampoo",
    brand: ["SDM_CERAVE", "SDM_DOVE"],
    deals: ["sale", "gift_with_purchase"],
    filters: { price: "under25", preferences: ["SULFATE_FREE", "PARABEN_FREE"] },
    sort: "top_rated",
    page: 2,
  }),
  row("category", { category: "57129", deals: "pc_optimum_offer", sort: "price_high_to_low" }),
  row("category", { category: 57129 }),
  row("category", { category: "CERAVE" }),
  row("category", {
    category: CATEGORY,
    filters: { shopByCollection: "Thoughtful Choices" },
    in_stock: false,
    page: 2,
  }),
  row("product", { code: "3606000638020" }),
  row("product", { url: SHAMPOO }),
  row("product", { url: PRODUCT }),
  // an unknown key is a wire field: sent as is (the transport is stubbed below)
  row("product", { code: "3606000638020", images: false }),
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

describe("shoppersdrugmart namespace", () => {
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

  it.each(ENDPOINTS)("shoppersdrugmart.%s posts its body", async (method, args, path, body) => {
    await (client.shoppersdrugmart as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/shoppersdrugmart/${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(body);
  });

  it("has every endpoint and nothing else", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.shoppersdrugmart))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["category", "product", "search"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("shoppersdrugmart is its own namespace and shadows no client member", () => {
    expect(client.shoppersdrugmart.constructor.name).toBe("ShoppersdrugmartNamespace");
    let proto: object | null = Object.getPrototypeOf(client);
    while (proto) {
      expect(Object.getOwnPropertyNames(proto)).not.toContain("shoppersdrugmart");
      proto = Object.getPrototypeOf(proto);
    }
    expect(fetch).not.toHaveBeenCalled();
  });

  it("retries a 503 as usual", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(fail(503)).mockResolvedValueOnce(ok);
    await client.shoppersdrugmart.search({ query: "shampoo" });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("states the credits, the time, the market and the data rules and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/shoppersdrugmart.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/|\|)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(3);
    // SHOPPERSDRUGMART_CREDIT_COST = 2 on every endpoint in the backend
    expect(flat.match(/Costs 2 credits\./g)?.length).toBe(3);
    expect(flat).toContain("Credits: 2 per call. Failed calls and refused inputs are not charged; a not-found is charged.");
    // the backend TIME const, verbatim: once per method, plus the const doc; never a ceiling
    expect(flat.match(/Usually 2 to 6 s; allow 90 s\./g)?.length).toBe(3);
    expect(flat.match(/usually 2 to 6 s; allow 90 s\)/g)?.length).toBe(1);
    expect(flat).not.toMatch(/up to \d+ s/);
    expect(flat).toContain("Scavio fetches the public page on request");
    // the route's MARKET, PRICES and RATINGS consts
    expect(flat).toContain(
      "Shoppers Drug Mart (shoppersdrugmart.ca, the Canadian retail and drugstore chain): the English site, prices in Canadian dollars as shown on Shoppers Drug Mart, with no store chosen.",
    );
    expect(flat).toContain(
      "Prices are as shown on Shoppers Drug Mart: price, the price as written, was price and the set value written on gift sets; savings are never computed.",
    );
    expect(flat).toContain(
      "Ratings and review counts are Shoppers Drug Mart's own figures; review text and reviewer details are never returned.",
    );
    expect(flat).toContain("A category Shoppers Drug Mart does not have is a charged 404.");
    expect(flat).toContain("A product Shoppers Drug Mart does not have is a charged 404.");
    expect(flat).toContain("The search counts about 500 results at most: a total near 500 means at least that many.");
    expect(flat).toContain("/** Send code or url, not both. */");
    // the interface doc, code and url
    expect(flat.match(/Send code or url, not both\./g)?.length).toBe(3);
    expect(flat).toContain(
      'export type ShoppersdrugmartSort = "relevance" | "price_low_to_high" | "price_high_to_low" | "newest" | "top_rated";',
    );
    expect(src.replace(/\s+/g, " ")).toContain(
      'export type ShoppersdrugmartDeal = | "sale" | "clearance" | "gift_with_purchase" | "purchase_with_purchase" | "pc_optimum_offer";',
    );
    expect(flat).toContain("/** Page number, 1 to 200, 36 results a page. Default 1. */");
    expect(flat).toContain("up to 8 facets, and at most 20 filter values per request");
    expect(flat).toContain("a comma is part of a code, never a separator");
    expect(flat).toContain("items[].code of search or category");
    expect(flat).toContain('e.g. "3606000638020"');
    // required inputs: query on search, category on category
    expect(src).toMatch(/^\s*query: string;/m);
    expect(src).toMatch(/^\s*category: string \| number;/m);
    // one site: no country, currency, language, store or postal code option
    expect(src).not.toMatch(/^\s*(country|currency|language|store|store_id|postal_code|zip)\??:/m);
    // descriptive copy only (copying allowed for personal, non-commercial use): Shoppers Drug Mart's own prices and
    // figures as shown, savings never computed; no use cases, no fetching method, no site software or image hosts, no
    // ownership, no health or wellness angle and no examples but the captured shampoo, sunscreen, skin care and
    // conditioner ones
    expect(flat).not.toMatch(
      /\b(ai|browser|render\w*|proxy|proxies|cookies?|session|official|partner\w*|affiliat\w*|scrap\w*|crawl\w*|harvest\w*|embedded|pool\w*|monitor\w*|mining|resale|resell\w*|flip\w*|carts?|checkout\w*|upstream|retr(y|ies|ied)|live|alerts?|watch|watching|track\w*|notif\w*|bots?|robots?|geocod\w*|cheapest|real-time|training|rag|grounding|database|dataset|benchmark\w*|restock\w*|drops?|hunt\w*|blocked|xhr|script|junk|vendor|automated|savings? of|true price|real price|market value|resale value|deep links?|conver\w*|exchange rate|bargains?|owned|owners?|subsidiar\w*|breach\w*|hack\w*|leak\w*|lawsuits?|class actions?|franchis\w*|health\w*|medic\w*|pharmac\w*|prescri\w*|cures?|treat\w*|heal\w*|clinical\w*|wellness|vitamin\w*|supplement\w*|derm\w*|064642070340|cdn|next_data|next\.js)\b/i,
    );
  });

  it("uses a 90 s floor on every endpoint", () => {
    expect(SHOPPERSDRUGMART_TIMEOUT).toBe(90_000);
  });

  it.each(firstOfEach)(
    "shoppersdrugmart.%s raises the request timeout to its floor, never lowers it",
    async (method, args) => {
      const spy = vi.spyOn(globalThis, "setTimeout");
      const delays = () => spy.mock.calls.map((c) => c[1]);
      const call = (c: Scavio) => (c.shoppersdrugmart as unknown as Ns)[method]!(args);

      await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 10_000 }));
      expect(delays()).toContain(SHOPPERSDRUGMART_TIMEOUT);

      spy.mockClear();
      await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 300_000 }));
      expect(delays()).toContain(300_000);
      expect(delays()).not.toContain(SHOPPERSDRUGMART_TIMEOUT);
      expect(fetch).toHaveBeenCalledTimes(2);
    },
  );
});
