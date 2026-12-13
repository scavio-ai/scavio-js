import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, PISHOP_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown> | undefined, path: string, body: Record<string, unknown>];

const PRODUCT = "https://www.pishop.us/product/raspberry-pi-5-8gb/";
const CA_CATEGORY = "https://www.pishop.ca/product-category/raspberry-pi/pi-boards/";
const row = (method: string, args: Record<string, unknown> | undefined, body?: Record<string, unknown>): Row => [
  method,
  args,
  method,
  body ?? args ?? {},
];
const ENDPOINTS: Row[] = [
  row("search", { query: "raspberry pi 5" }),
  row("search", { query: "raspberry pi 5", page: 2, sort: "price_asc" }),
  row("search", { query: "nvme hat", filters: ["in_stock=1", "brand=38", "category=24"], country: "ca" }),
  row("search", { query: "pico 2 w", filters: "in_stock=1", sort: "bestselling" }),
  row("category", { category: "raspberry-pi/pi-boards" }),
  row("category", { category: "power/power-supplies", sort: "newest", page: 3, filters: ["in_stock=1", "brand=38"] }),
  row("category", { category: CA_CATEGORY, sort: "price_desc" }),
  row("product", { slug: "raspberry-pi-5-8gb" }),
  row("product", { url: PRODUCT }),
  row("product", { slug: "raspberry-pi-5-8gb", country: "ca" }),
  // an unknown key is a wire field: sent as is (the transport is stubbed below)
  row("product", { slug: "raspberry-pi-5-8gb", variant: "x" }),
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

describe("pishop namespace", () => {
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

  it.each(ENDPOINTS)("pishop.%s posts its body", async (method, args, path, body) => {
    await (client.pishop as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/pishop/${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(body);
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.pishop))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["category", "product", "search"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("pishop is its own namespace and shadows no client member", () => {
    expect(client.pishop.constructor.name).toBe("PishopNamespace");
    let proto: object | null = Object.getPrototypeOf(client);
    while (proto) {
      expect(Object.getOwnPropertyNames(proto)).not.toContain("pishop");
      proto = Object.getPrototypeOf(proto);
    }
    expect(fetch).not.toHaveBeenCalled();
  });

  it("retries a 503 as usual", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(fail(503)).mockResolvedValueOnce(ok);
    await client.pishop.product({ slug: "raspberry-pi-5-8gb" });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("states the credits, the time and the stores and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/pishop.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(3);
    // PISHOP_CREDIT_COST = 1 on every endpoint in the backend
    expect(flat.match(/Costs 1 credit\./g)?.length).toBe(3);
    expect(flat).toContain("Credits: 1 per call. Failed calls and refused inputs are not charged; a not-found is charged.");
    expect(flat).toContain("Words PiShop matches nothing for answer no_match true with no items.");
    // the backend TIME const, verbatim: once per method, plus the timeout const doc
    expect(flat.match(/Usually 2 to 15 s; allow 60 s\./g)?.length).toBe(3);
    expect(flat.match(/usually 2 to 15 s; allow 60 s\)/g)?.length).toBe(1);
    expect(flat).toContain("Scavio fetches the public page on request");
    expect(flat).toContain(
      "Two PiShop stores: us (www.pishop.us, USD, default) and ca (www.pishop.ca, CAD), each with its own products, ids, categories, prices and stock.",
    );
    expect(flat).toContain(
      "Prices are as shown by PiShop, before tax: the price and the struck price it shows next to a sale price. Savings are never computed.",
    );
    expect(flat).toContain('export type PishopCountry = "us" | "ca";');
    expect(flat).toContain(
      "The PiShop store to read: us (www.pishop.us, prices in USD, default) or ca (www.pishop.ca, prices in CAD). A store link sent as url or category sets it.",
    );
    // PS_MAX_PAGE 100, PS_PAGE_SIZE 20, PS_MAX_FILTERS 3 (one category in search only, one brand, in stock)
    expect(flat).toContain("Page number (default 1, up to 100); 20 items a page.");
    expect(flat).toContain(
      "Up to 3 filter ids as facets[].values[].id gives them (a list or comma-separated): in_stock=1 (items PiShop lists as in stock), one brand (e.g. brand=38) and one category (e.g. category=24).",
    );
    expect(flat).toContain(
      "Up to 2 filter ids as facets[].values[].id gives them (a list or comma-separated): in_stock=1 (items PiShop lists as in stock) and one brand (e.g. brand=38).",
    );
    expect(flat).toContain(
      "One of relevance, featured, newest, bestselling, name_asc, name_desc, rating, price_asc, price_desc (default relevance): the sorts of PiShop's own sort menu.",
    );
    expect(flat).toContain(
      "One of featured, newest, bestselling, name_asc, name_desc, rating, price_asc, price_desc; leave it out for the category's own default order.",
    );
    expect(src).toMatch(/export type PishopSearchSort =\s*\| "relevance"/);
    expect(src).toMatch(/export type PishopCategorySort =\s*\| "featured"/);
    expect(flat).toContain("PiShop shows no total for a category.");
    expect(flat).toContain("An unknown category is a charged 404.");
    expect(flat).toContain("An unknown product is a charged 404.");
    expect(flat).toContain("the exact units shown as available to sell and on hand");
    expect(flat).toContain("Reviewer names are never returned. Images are not returned.");
    expect(flat).toContain("/** Send slug or url. */");
    expect(flat).not.toContain("language");
    expect(flat).not.toContain("per_page?");
    // descriptive copy: units are the units shown as available, never availability trackers, restock alerts or
    // watching; no use cases, no fetching method, no partnership
    expect(flat).not.toMatch(
      /\b(ai|browser|render\w*|proxy|proxies|cookies?|official|partner\w*|affiliat\w*|scrap\w*|crawl\w*|harvest\w*|embedded|pool\w*|monitoring|mining|resale|resell\w*|flip\w*|upstream|retr(y|ies|ied)|live|alerts?|track\w*|watch\w*|notif\w*|bots?|robots?|geocod\w*|cheapest|real-time|training|rag|grounding|dataset|benchmark\w*|comparisons?|restock\w*|hunt\w*|suggestions?|blocked|xhr|script|hidden|junk|unfair|lawsuits?|bigcommerce|stencil|vendor)\b/i,
    );
  });

  it("uses a 60 s floor on every endpoint", () => {
    expect(PISHOP_TIMEOUT).toBe(60_000);
  });

  it.each(firstOfEach)("pishop.%s raises the request timeout to its floor, never lowers it", async (method, args) => {
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);
    const call = (c: Scavio) => (c.pishop as unknown as Ns)[method]!(args);

    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 10_000 }));
    expect(delays()).toContain(PISHOP_TIMEOUT);

    spy.mockClear();
    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 300_000 }));
    expect(delays()).toContain(300_000);
    expect(delays()).not.toContain(PISHOP_TIMEOUT);
    expect(fetch).toHaveBeenCalledTimes(2);
  });
});
