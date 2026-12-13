import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, VIDAXL_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown> | undefined, path: string, body: Record<string, unknown>];

const PRODUCT =
  "https://www.vidaxl.co.uk/e/vidaxl-2-seater-folding-sofa-bed-black-124-x-71-x-78-cm-fabric/8721364635661.html";
const CATEGORY = "https://www.vidaxl.co.uk/g/460/sofas";
const row = (method: string, args: Record<string, unknown> | undefined, body?: Record<string, unknown>): Row => [
  method,
  args,
  method,
  body ?? args ?? {},
];
const ENDPOINTS: Row[] = [
  row("search", { query: "planter" }),
  row("search", {
    query: "planter",
    country: "ie",
    page: 2,
    sort: "price_asc",
    category_id: "721",
    filters: { colourText: "Light Grey", materialText: ["Plastic", "Polyester"] },
    min_price: 10,
    max_price: 49.99,
  }),
  row("search", { query: "8721364635661", sort: "recommended", country: "ae" }),
  row("category", { category_id: "460" }),
  row("category", {
    category_id: "460",
    country: "au",
    sort: "best_selling",
    page: 3,
    filters: { colourText: ["Grey", "Black"], quantityText: 1 },
    min_price: 100,
    max_price: 500,
  }),
  row("category", { url: CATEGORY, sort: "newest" }),
  row("category", { category_id: "721", sort: "z_to_a" }),
  row("product", { ean: "8721364635661" }),
  row("product", { ean: 8721364635647, country: "ie" }),
  row("product", { url: PRODUCT }),
  row("product", { url: PRODUCT, country: "gb" }),
  // an unknown key is a wire field: sent as is (the transport is stubbed below)
  row("product", { ean: "8721364635661", language: "en" }),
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

describe("vidaxl namespace", () => {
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

  it.each(ENDPOINTS)("vidaxl.%s posts its body", async (method, args, path, body) => {
    await (client.vidaxl as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/vidaxl/${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(body);
  });

  it("has every endpoint and nothing else", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.vidaxl))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["category", "product", "search"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("vidaxl is its own namespace and shadows no client member", () => {
    expect(client.vidaxl.constructor.name).toBe("VidaxlNamespace");
    let proto: object | null = Object.getPrototypeOf(client);
    while (proto) {
      expect(Object.getOwnPropertyNames(proto)).not.toContain("vidaxl");
      proto = Object.getPrototypeOf(proto);
    }
    expect(fetch).not.toHaveBeenCalled();
  });

  it("retries a 503 as usual", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(fail(503)).mockResolvedValueOnce(ok);
    await client.vidaxl.product({ ean: "8721364635661" });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("states the credits, the time and the storefronts and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/vidaxl.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(3);
    // VIDAXL_CREDIT_COST = 1 on every endpoint and storefront in the backend
    expect(flat.match(/Costs 1 credit\./g)?.length).toBe(3);
    expect(flat).toContain("Credits: 1 per call. Failed calls and refused inputs are not charged; a not-found is charged.");
    // the backend TIME const, verbatim: once per method, plus the const doc
    expect(flat.match(/Usually 3 to 15 s; allow 60 s\./g)?.length).toBe(3);
    expect(flat.match(/usually 3 to 15 s; allow 60 s\)/g)?.length).toBe(1);
    expect(flat).toContain("Scavio fetches the public page on request");
    // the route's STORE and PRICES consts, verbatim
    expect(flat).toContain(
      "vidaXL (the online home, garden and furniture store) on its English storefronts: vidaxl.co.uk (gb, GBP, the default), vidaxl.ie (ie, EUR), vidaxl.com.au (au, AUD) and en.vidaxl.ae (ae, AED), each with its own range and prices.",
    );
    expect(flat).toContain(
      'Prices are as shown on vidaXL in the storefront\'s currency: the price, the struck "lowest price in the last 30 days" figure and the "You save" line where the site prints them. Savings are never computed.',
    );
    // VX_COUNTRIES, VX_SORTS, VX_PER_PAGE 30, VX_MAX_PAGE 400, VX_MAX_FILTERS 5, VX_MAX_VALUES 10
    expect(flat).toContain('export type VidaxlCountry = "gb" | "ie" | "au" | "ae";');
    expect(src.replace(/\s+/g, " ")).toContain(
      'export type VidaxlSort = "recommended" | "best_selling" | "price_asc" | "price_desc" | "newest" | "a_to_z" | "z_to_a";',
    );
    expect(flat).toContain(
      "30 items a page and up to 400 pages; total is the site's own count of matching items. An item the page lists twice is returned once.",
    );
    expect(flat).toContain("/** 1 (the default) to 400; 30 items a page. */");
    expect(flat).toContain("several values of one key match any of them; up to 5 keys and 10 values a key.");
    expect(flat).toContain("at most 2 decimals, below max_price.");
    expect(flat).toContain("at most 2 decimals, above min_price.");
    expect(flat).toContain("up to 150 characters");
    expect(flat).toContain("query: string;");
    expect(flat.match(/country\?: VidaxlCountry;/g)?.length).toBe(3);
    expect(flat.match(/A vidaXL link sets it by itself; a different country beside a link is refused\./g)?.length).toBe(2);
    expect(flat).toContain("/** Send category_id or url. */");
    expect(flat.match(/Send category_id or url\./g)?.length).toBe(3);
    expect(flat).toContain("/** Send ean or url. */");
    expect(flat.match(/Send ean or url\./g)?.length).toBe(3);
    expect(flat).toContain("items[].ean or variants[].ean");
    expect(flat).toContain("the answer is that category's list, with page_type category.");
    expect(flat).toContain(
      "A search that matches nothing is an empty answer (charged); a page past the last is a charged 404.",
    );
    expect(flat).toContain("An unknown category, or a page past the last, is a charged 404.");
    expect(flat).toContain("An EAN the storefront does not sell is a charged 404.");
    expect(flat).toContain("up to 200 variants are listed, the one asked for always among them");
    expect(flat).toContain("Send a variant's ean to product for its price.");
    expect(flat).toContain("Ratings and reviews are not returned.");
    // no language, store, postcode, zip or per_page option
    expect(flat).not.toMatch(/\b(language|store_id|postcode|zip|per_page)\?/);
    // descriptive copy (the site's terms bar copying to another website and deep links without written permission):
    // the site's own prices, labels and figures; no computed savings, no use cases, no fetching method, no partnership
    expect(flat).not.toMatch(
      /\b(ai|browser|render\w*|proxy|proxies|cookies?|session|jquery|official|partner\w*|affiliat\w*|scrap\w*|crawl\w*|harvest\w*|embedded|pool\w*|monitor\w*|mining|resale|resell\w*|flip\w*|upstream|retr(y|ies|ied)|live|alerts?|track\w*|watch|watching|notif\w*|bots?|robots?|geocod\w*|cheapest|real-time|training|rag|grounding|dataset|benchmark\w*|compar\w*|restock\w*|launch\w*|faster|drops?|hunt\w*|blocked|xhr|script|hidden|junk|unfair|lawsuits?|vendor|automated|demandware|savings? of|true price|real price|deep links?|conver\w*|exchange rate|us store|united states)\b/i,
    );
  });

  it("uses a 60 s floor on every endpoint", () => {
    expect(VIDAXL_TIMEOUT).toBe(60_000);
  });

  it.each(firstOfEach)("vidaxl.%s raises the request timeout to its floor, never lowers it", async (method, args) => {
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);
    const call = (c: Scavio) => (c.vidaxl as unknown as Ns)[method]!(args);

    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 10_000 }));
    expect(delays()).toContain(VIDAXL_TIMEOUT);

    spy.mockClear();
    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 300_000 }));
    expect(delays()).toContain(300_000);
    expect(delays()).not.toContain(VIDAXL_TIMEOUT);
    expect(fetch).toHaveBeenCalledTimes(2);
  });
});
