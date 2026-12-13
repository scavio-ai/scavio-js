import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, CANADACOMPUTERS_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown> | undefined, path: string, body: Record<string, unknown>];

const PRODUCT =
  "https://www.canadacomputers.com/en/powered-by-nvidia/268300/asus-prime-geforce-rtx-5070-12gb-gddr7-graphics-card-prime-rtx5070-12g.html";
const CATEGORY_LINK = "https://www.canadacomputers.com/en/914/graphics-cards";
const row = (method: string, args: Record<string, unknown> | undefined, body?: Record<string, unknown>): Row => [
  method,
  args,
  method,
  body ?? args ?? {},
];
const ENDPOINTS: Row[] = [
  row("search", { query: "rtx 5070" }),
  row("search", { query: "rtx 5070", filters: ["brand=ASUS", "brand=MSI"], sort: "price_asc", page: 2 }),
  row("search", {
    query: "nvme ssd",
    category: "Graphics Cards|914>Desktop Graphics Cards|915",
    filters: "stockAvailability=Ottawa|OD,currentOffers=On Sale",
    price_min: 1000,
    price_max: 1500.5,
    language: "fr",
    country: "ca",
  }),
  row("category", { category: "914" }),
  row("category", { category: "1291", sort: "best_selling", page: 3, filters: ["customerReviews=4 & Up"], price_max: 300 }),
  row("category", { category: CATEGORY_LINK }),
  row("category", { category: "914", language: "fr" }),
  row("product", { url: PRODUCT }),
  row("product", { id: "268300" }),
  row("product", { id: 268300, language: "fr", country: "ca" }),
  // an unknown key is a wire field: sent as is (the transport is stubbed below)
  row("product", { url: PRODUCT, open_box: "x" }),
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

describe("canadacomputers namespace", () => {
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

  it.each(ENDPOINTS)("canadacomputers.%s posts its body", async (method, args, path, body) => {
    await (client.canadacomputers as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/canadacomputers/${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(body);
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.canadacomputers))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["category", "product", "search"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("canadacomputers is its own namespace and shadows no client member", () => {
    expect(client.canadacomputers.constructor.name).toBe("CanadacomputersNamespace");
    // not to be confused with Canadian Tire, which keeps its own namespace
    expect(client.canadianTire.constructor.name).toBe("CanadianTireNamespace");
    let proto: object | null = Object.getPrototypeOf(client);
    while (proto) {
      expect(Object.getOwnPropertyNames(proto)).not.toContain("canadacomputers");
      proto = Object.getPrototypeOf(proto);
    }
    expect(fetch).not.toHaveBeenCalled();
  });

  it("retries a 503 as usual", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(fail(503)).mockResolvedValueOnce(ok);
    await client.canadacomputers.product({ id: "268300" });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("states the credits, the time and the market and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/canadacomputers.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(3);
    expect(flat.match(/Costs 1 credit\./g)?.length).toBe(3);
    expect(flat).toContain("Credits: 1 per call.");
    expect(flat).toContain("Failed calls and refused inputs are not charged; a not-found is charged.");
    // the backend TIME const, verbatim: once per method, plus the timeout const doc
    expect(flat.match(/Usually 2 to 30 s; allow 180 s\./g)?.length).toBe(3);
    expect(flat.match(/usually 2 to 30 s; allow 180 s\)/g)?.length).toBe(1);
    expect(flat).toContain("Scavio fetches the public page on request");
    expect(flat).toContain("Canada only, prices in CAD; English (default) or French.");
    expect(flat).toContain(
      "Prices are as shown by Canada Computers to a visitor who is not signed in: the price, the struck regular price and the saving it shows. Member deal prices are flagged, never returned. Savings are never computed.",
    );
    // CC_SORTS, CC_PAGE_SIZE 12, CC_MAX_PAGE 500 and CC_MAX_FILTERS 8 in the backend; language en / fr; country ca
    expect(flat).toContain('export type CanadacomputersLanguage = "en" | "fr";');
    expect(flat).toContain('export type CanadacomputersCountry = "ca";');
    expect(src).toMatch(
      /export type CanadacomputersSort =\s*\| "best_match"\s*\| "best_selling"\s*\| "best_rating"\s*\| "price_asc"\s*\| "price_desc"\s*\| "most_reviews";/,
    );
    expect(flat).toContain(
      "One of best_match, best_selling, best_rating, price_asc, price_desc, most_reviews (default best_match): the sorts of Canada Computers' own sort menu.",
    );
    expect(flat).toContain("Page number (default 1, up to 500); 12 items a page.");
    expect(flat).toContain("Up to 8 filter ids as facets[].values[].id gives them (a list or comma-separated)");
    expect(flat).toContain("stockAvailability=Ottawa|OD (in stock at that store). Several values of one facet match any of them.");
    expect(flat).toContain("Lowest price in CAD (Canada Computers' own price filter).");
    expect(flat).toContain("Highest price in CAD (Canada Computers' own price filter).");
    expect(flat).toContain("The store's language: en (default) or fr (French names, descriptions and filter values, prices in CAD).");
    expect(flat).toContain("Optional: ca (Canada Computers serves Canada only).");
    expect(flat).toContain("One page of 12 items of Canada Computers' own store search for some words");
    expect(flat).toContain("One page of 12 items of a Canada Computers store category (e.g. 914 graphics cards, 1291 internal SSDs)");
    expect(flat).toContain("Words Canada Computers matches nothing for answer no_match true with no items.");
    expect(flat).toContain("a language that differs from the link's is refused.");
    expect(flat).toContain("An unknown category is a charged 404.");
    expect(flat).toContain("member deal badge (its member price is not returned)");
    expect(flat).toContain("units exactly as shown, capped figures such as 10+ kept as shown");
    expect(flat).toContain("Review texts are not returned.");
    expect(flat).toContain("An unknown id is a charged 404.");
    expect(flat).toContain("/** Send url or id. */");
    // robots allow everything but opt out of AI training: no AI / RAG use cases; store stock is the units shown,
    // never restock alerts or tracking
    expect(flat).not.toMatch(
      /\b(ai|browser|render\w*|proxy|proxies|cookies?|official|partner\w*|affiliat\w*|scrap\w*|crawl\w*|harvest\w*|embedded|pool\w*|monitoring|mining|resale|resell\w*|flip\w*|upstream|retr(y|ies|ied)|live|alerts?|track\w*|bots?|robots?|geocod\w*|cheapest|real-time|training|rag|grounding|dataset|benchmark\w*|comparisons?|restock\w*|launch\w*|hunt\w*|suggestions?|blocked|xhr|script)\b/i,
    );
  });

  it("uses a 180 s floor on every endpoint", () => {
    expect(CANADACOMPUTERS_TIMEOUT).toBe(180_000);
  });

  it.each(firstOfEach)("canadacomputers.%s raises the request timeout to its floor, never lowers it", async (method, args) => {
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);
    const call = (c: Scavio) => (c.canadacomputers as unknown as Ns)[method]!(args);

    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 10_000 }));
    expect(delays()).toContain(CANADACOMPUTERS_TIMEOUT);

    spy.mockClear();
    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 300_000 }));
    expect(delays()).toContain(300_000);
    expect(delays()).not.toContain(CANADACOMPUTERS_TIMEOUT);
    expect(fetch).toHaveBeenCalledTimes(2);
  });
});
