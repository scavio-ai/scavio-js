import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, COSTWAY_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown> | undefined, path: string, body: Record<string, unknown>];

const PRODUCT = "https://www.costway.com/criss-cross-home-office-chair-with-airbag-lumbar-support.html";
const PAGE = "criss-cross-home-office-chair-with-airbag-lumbar-support.html";
const row = (method: string, args: Record<string, unknown> | undefined, body?: Record<string, unknown>): Row => [
  method,
  args,
  method,
  body ?? args ?? {},
];
const ENDPOINTS: Row[] = [
  row("search", { query: "office chair" }),
  row("search", { query: "office chair", page: 2, sort: "price_asc" }),
  row("search", { query: "sofa", sort: "best_sellers", country: "ca" }),
  row("search", { query: "patio set", sort: "rating" }),
  row("product", { url: PRODUCT }),
  row("product", { path: PAGE, country: "ca" }),
  row("product", { path: PAGE }),
  // an unknown key is a wire field: sent as is (the transport is stubbed below)
  row("search", { query: "sofa", color: "gray" }),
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

describe("costway namespace", () => {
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

  it.each(ENDPOINTS)("costway.%s posts its body", async (method, args, path, body) => {
    await (client.costway as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/costway/${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(body);
  });

  it("has every endpoint and nothing else", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.costway))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["product", "search"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("costway is its own namespace and shadows no client member", () => {
    expect(client.costway.constructor.name).toBe("CostwayNamespace");
    // costco is Costco; costway is a separate namespace
    expect(client.costco.constructor.name).not.toBe("CostwayNamespace");
    let proto: object | null = Object.getPrototypeOf(client);
    while (proto) {
      expect(Object.getOwnPropertyNames(proto)).not.toContain("costway");
      proto = Object.getPrototypeOf(proto);
    }
    expect(fetch).not.toHaveBeenCalled();
  });

  it("retries a 503 as usual", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(fail(503)).mockResolvedValueOnce(ok);
    await client.costway.product({ url: PRODUCT });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("states the credits, the time and the markets and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/costway.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(2);
    // COSTWAY_CREDIT_COST = 1 on every endpoint and market in the backend
    expect(flat.match(/Costs 1 credit\./g)?.length).toBe(2);
    expect(flat).toContain("Credits: 1 per call. Failed calls and refused inputs are not charged; a not-found is charged.");
    // the backend TIME const, verbatim: once per method, plus the const doc
    expect(flat.match(/Usually 2 to 9 s; allow 45 s\./g)?.length).toBe(2);
    expect(flat.match(/usually 2 to 9 s; allow 45 s\)/g)?.length).toBe(1);
    expect(flat).toContain("Scavio fetches the public page on request");
    // the route's STORE and PRICES consts, verbatim
    expect(flat).toContain(
      "Costway (the online home, furniture, appliance and outdoor store): costway.com for the United States, prices in USD, and costway.ca for Canada, prices in CAD.",
    );
    expect(flat).toContain(
      'Prices are as shown on Costway: the price, the compare figure the site prints next to it ("Comp. Value" on costway.com) and the saving line as printed. Savings are never computed.',
    );
    // COSTWAY_COUNTRIES, COSTWAY_SORTS, COSTWAY_MAX_PAGE 200, 48 / 36 a page
    const one = src.replace(/\s+/g, " ");
    expect(one).toContain('export type CostwayCountry = "us" | "ca";');
    expect(one).toContain(
      'export type CostwaySort = "relevance" | "price_asc" | "price_desc" | "rating" | "best_sellers";',
    );
    expect(flat).toContain("/** 1 (the default) to 200; 48 items a page on costway.com, 36 on costway.ca. */");
    expect(flat.match(/\/\*\* us \(the default: costway\.com, prices in USD\) or ca \(costway\.ca, prices in CAD\)\. \*\//g)?.length).toBe(2);
    expect(flat).toContain("A Costway link sets it by itself; a different country beside a link is refused.");
    expect(flat).toContain("up to 150 characters");
    expect(flat).toContain("query: string;");
    expect(flat).toContain("/** Send url or path. */");
    expect(flat.match(/Send url or path\./g)?.length).toBe(3);
    expect(flat).toContain("items[].url");
    expect(flat).toContain(
      "A search that matches nothing is an empty answer (charged); a page past the last is a charged 404.",
    );
    expect(flat).toContain("An unknown item is a charged 404.");
    expect(flat).toContain("Review texts are not returned.");
    // no filters: no language, store, postcode, per_page, filters or price range option
    expect(flat).not.toMatch(/\b(language|store_id|postcode|zip|per_page|filters|min_price|max_price|category)\?/);
    // descriptive copy (the site's terms bar building a database and competing use): the site's own prices and lines;
    // no computed savings, no use cases, no fetching method, no partnership
    expect(flat).not.toMatch(
      /\b(ai|browser|render\w*|proxy|proxies|cookies?|session|jquery|official|partner\w*|affiliat\w*|scrap\w*|crawl\w*|harvest\w*|embedded|pool\w*|monitor\w*|mining|resale|resell\w*|flip\w*|upstream|retr(y|ies|ied)|live|alerts?|watch|watching|track\w*|notif\w*|bots?|robots?|geocod\w*|cheapest|real-time|training|rag|grounding|database|dataset|benchmark\w*|restock\w*|launch\w*|faster|drops?|hunt\w*|blocked|xhr|script|hidden|junk|unfair|lawsuits?|vendor|automated|savings? of|true price|real price|deep links?|conver\w*|exchange rate|discount\w*)\b/i,
    );
  });

  it("uses a 45 s floor on every endpoint", () => {
    expect(COSTWAY_TIMEOUT).toBe(45_000);
  });

  it.each(firstOfEach)("costway.%s raises the request timeout to its floor, never lowers it", async (method, args) => {
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);
    const call = (c: Scavio) => (c.costway as unknown as Ns)[method]!(args);

    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 10_000 }));
    expect(delays()).toContain(COSTWAY_TIMEOUT);

    spy.mockClear();
    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 300_000 }));
    expect(delays()).toContain(300_000);
    expect(delays()).not.toContain(COSTWAY_TIMEOUT);
    expect(fetch).toHaveBeenCalledTimes(2);
  });
});
