import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, THEWORKS_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown> | undefined, path: string, body: Record<string, unknown>];

const PRODUCT = "https://www.theworks.co.uk/p/jigsaws/teatime-trouble-1000-piece-jigsaw-puzzle/5052089426665.html";
const CATEGORY = "https://www.theworks.co.uk/c/toys-and-games/jigsaws";
const row = (method: string, args: Record<string, unknown> | undefined, body?: Record<string, unknown>): Row => [
  method,
  args,
  method,
  body ?? args ?? {},
];
const ENDPOINTS: Row[] = [
  row("search", { query: "notebook" }),
  row("search", {
    query: "notebook",
    page: 2,
    per_page: 100,
    sort: "price_asc",
    category_id: "art-paper",
    filters: { brand: "Jotz!" },
    min_price: 5,
    max_price: 9.99,
  }),
  row("search", { query: "9780241810309", sort: "default" }),
  row("category", { category: "toys-and-games/jigsaws" }),
  row("category", {
    category: "toys-and-games/jigsaws",
    sort: "best_selling",
    page: 3,
    per_page: 50,
    filters: { brand: "Corner Piece", numOfPieces: ["1000", "500"], offer: "2 for £16 Jigsaw Puzzles" },
    min_price: 5,
    max_price: 10,
  }),
  row("category", { category_id: "fiction-books" }),
  row("category", { url: CATEGORY, sort: "new_arrivals" }),
  row("product", { ean: "5052089426665" }),
  row("product", { ean: 9780241810309 }),
  row("product", { ean: "12345670" }),
  row("product", { ean: "WKS_5052089426665" }),
  row("product", { url: PRODUCT }),
  row("stores", { latitude: 53.7997, longitude: -1.5492 }),
  row("stores", { latitude: 51.5072, longitude: -0.1276, radius: 300 }),
  // an unknown key is a wire field: sent as is (the transport is stubbed below)
  row("product", { ean: "5052089426665", country: "gb" }),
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

describe("theworks namespace", () => {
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

  it.each(ENDPOINTS)("theworks.%s posts its body", async (method, args, path, body) => {
    await (client.theworks as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/theworks/${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(body);
  });

  it("has every endpoint and nothing else", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.theworks))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["category", "product", "search", "stores"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("theworks is its own namespace and shadows no client member", () => {
    expect(client.theworks.constructor.name).toBe("TheworksNamespace");
    let proto: object | null = Object.getPrototypeOf(client);
    while (proto) {
      expect(Object.getOwnPropertyNames(proto)).not.toContain("theworks");
      proto = Object.getPrototypeOf(proto);
    }
    expect(fetch).not.toHaveBeenCalled();
  });

  it("retries a 503 as usual", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(fail(503)).mockResolvedValueOnce(ok);
    await client.theworks.product({ ean: "5052089426665" });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("states the credits, the time and the market and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/theworks.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(4);
    // THEWORKS_CREDIT_COST = 1 on every endpoint in the backend
    expect(flat.match(/Costs 1 credit\./g)?.length).toBe(4);
    expect(flat).toContain("Credits: 1 per call. Failed calls and refused inputs are not charged; a not-found is charged.");
    // the backend TIME const, verbatim: once per method, plus the const doc
    expect(flat.match(/Usually 1 to 8 s; allow 45 s\./g)?.length).toBe(4);
    expect(flat.match(/usually 1 to 8 s; allow 45 s\)/g)?.length).toBe(1);
    expect(flat).toContain("Scavio fetches the public page on request");
    // the route's STORE and PRICES consts and the service's in-store note, verbatim
    expect(flat).toContain(
      "The Works (www.theworks.co.uk, the UK books, toys, games, stationery and crafts store), prices in GBP.",
    );
    expect(flat).toContain(
      'Prices are as shown on theworks.co.uk: the price and, where the site prints them, the RRP or the "Was" price and its "Save" line. Savings are never computed.',
    );
    expect(flat).toContain(
      "The Works describes itself as an in-store retailer with 500+ stores in the UK and Ireland: theworks.co.uk shows the range and its prices, and its product pages ask shoppers to check stock with their local store.",
    );
    expect(flat).toContain("One market: the United Kingdom, prices in GBP, so no country option.");
    expect(flat).toContain("Review texts and stock per store are not returned.");
    // TW_MAX_PER_PAGE 100 (default 20), TW_MAX_PAGE 500, TW_SORTS, TW_RADII, TW_MAX_FILTERS 5, TW_MAX_VALUES 10
    expect(flat).toContain("Up to 100 items a page (20 by default) and 500 pages; total is the site's own count of matching items.");
    expect(flat).toContain("/** 1 (the default) to 500. */");
    expect(flat).toContain("/** Items a page, 1 to 100 (default 20). */");
    expect(src.replace(/\s+/g, " ")).toContain(
      'export type TheworksSort = | "default" | "best_selling" | "new_arrivals" | "a_to_z" | "z_to_a" | "price_asc" | "price_desc";',
    );
    expect(flat).toContain("export type TheworksRadius = 15 | 30 | 50 | 100 | 300;");
    expect(flat).toContain("several values of one key match any of them; up to 5 keys and 10 values a key.");
    expect(flat).toContain("0 to 10000, at most 2 decimals, below max_price.");
    expect(flat).toContain("0 to 10000, at most 2 decimals, above min_price.");
    expect(flat).toContain("up to 150 characters");
    expect(flat).toContain("query: string;");
    expect(flat).toContain("latitude: number;");
    expect(flat).toContain("longitude: number;");
    expect(flat).toContain("49 to 61 (the UK and Ireland)");
    expect(flat).toContain("-11 to 2.5");
    expect(flat).toContain("/** Send one of category, category_id or url. */");
    expect(flat.match(/Send one of category, category_id or url\./g)?.length).toBe(4);
    expect(flat).toContain("/** Send ean or url. */");
    expect(flat.match(/Send ean or url\./g)?.length).toBe(3);
    expect(flat).toContain("an 8-digit EAN, an ISBN-10");
    expect(flat).toContain("WKS_<EAN>");
    expect(flat).toContain("the answer is that category's list, with page_type category.");
    expect(flat).toContain(
      "A search that matches nothing is an empty answer (charged); a page past the last is a charged 404.",
    );
    expect(flat).toContain("An unknown category, or a page past the last, is a charged 404.");
    expect(flat).toContain("An unknown EAN is a charged 404.");
    expect(flat).toContain("Coordinates only: a postcode is not accepted.");
    expect(flat).toContain("A point with no store in range is an empty answer (charged).");
    expect(flat).toContain("its published phone number");
    // a published store phone is described, never printed
    expect(flat).not.toMatch(/\b0\d{3,4} ?\d{3} ?\d{3,4}\b/);
    // one market: no country, language, store, postcode or zip option
    expect(flat).not.toMatch(/\b(country|language|store_id|postcode|zip)\?/);
    // descriptive copy (the site's terms need written consent for copying and commercial reuse): the site's own
    // prices, labels and figures; no computed savings, no use cases, no fetching method, no partnership; an in-store
    // retailer: nothing reads as ordering
    expect(flat).not.toMatch(
      /\b(ai|browser|render\w*|proxy|proxies|cookies?|session|jquery|official|partner\w*|affiliat\w*|scrap\w*|crawl\w*|harvest\w*|embedded|pool\w*|monitor\w*|mining|resale|resell\w*|flip\w*|upstream|retr(y|ies|ied)|live|alerts?|track\w*|watch|watching|notif\w*|bots?|robots?|geocod\w*|cheapest|real-time|training|rag|grounding|dataset|benchmark\w*|compar\w*|restock\w*|launch\w*|faster|drops?|hunt\w*|blocked|xhr|script|hidden|junk|unfair|lawsuits?|vendor|automated|demandware|savings? of|you save|true price|real price|ordering|orderable|order online|buy online|basket|cart|checkout|deliver\w*|dispatch\w*|shipping|click and collect|store stock|units)\b/i,
    );
  });

  it("uses a 45 s floor on every endpoint", () => {
    expect(THEWORKS_TIMEOUT).toBe(45_000);
  });

  it.each(firstOfEach)("theworks.%s raises the request timeout to its floor, never lowers it", async (method, args) => {
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);
    const call = (c: Scavio) => (c.theworks as unknown as Ns)[method]!(args);

    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 10_000 }));
    expect(delays()).toContain(THEWORKS_TIMEOUT);

    spy.mockClear();
    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 300_000 }));
    expect(delays()).toContain(300_000);
    expect(delays()).not.toContain(THEWORKS_TIMEOUT);
    expect(fetch).toHaveBeenCalledTimes(2);
  });
});
