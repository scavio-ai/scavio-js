import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, LONDONDRUGS_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string, body: Record<string, unknown>];

const PRODUCT = "https://www.londondrugs.com/products/jbl-endurance-peak-3-true-wireless-earbuds/p/M0011787";
const CATEGORY = "https://www.londondrugs.com/category/headphones/c/451";
const row = (method: string, args: Record<string, unknown>, body?: Record<string, unknown>): Row => [
  method,
  args,
  method,
  body ?? args,
];
const ENDPOINTS: Row[] = [
  row("search", { query: "toothpaste" }),
  row("search", { category: "451", brand: ["audio technica", "beats"], sort: "price_low_to_high" }),
  row("search", {
    query: "headphones",
    brand: "apple",
    filters: { department: "noise_cancelling", colour: ["black", "white"] },
    min_price: 20,
    max_price: 49.99,
    proudly_canadian: false,
    sort: "highest_rated",
    page: 2,
    page_size: 48,
  }),
  row("search", { category: 855, filters: { price: "[20 TO 50]" }, proudly_canadian: true }),
  row("search", { category: CATEGORY, page_size: 32 }),
  row("product", { product_code: "M0011787" }),
  row("product", { product_code: "L2677794" }),
  row("product", { url: PRODUCT }),
  row("categories", {}),
  row("stores", {}),
  row("stores", { province: "ab" }),
  row("stores", { province: "Alberta" }),
  row("stores", { latitude: 49.2827, longitude: -123.1207 }),
  // an unknown key is a wire field: sent as is (the transport is stubbed below)
  row("categories", { depth: 2 }),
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

describe("londondrugs namespace", () => {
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

  it.each(ENDPOINTS)("londondrugs.%s posts its body", async (method, args, path, body) => {
    await (client.londondrugs as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/londondrugs/${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(body);
  });

  it("categories and stores need no options", async () => {
    await client.londondrugs.categories();
    await client.londondrugs.stores();
    const calls = vi.mocked(fetch).mock.calls;
    expect(calls.map((c) => c[0])).toEqual([
      "https://api.scavio.dev/api/v1/londondrugs/categories",
      "https://api.scavio.dev/api/v1/londondrugs/stores",
    ]);
    for (const c of calls) expect(JSON.parse((c[1] as RequestInit).body as string)).toEqual({});
  });

  it("has every endpoint and nothing else", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.londondrugs))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["categories", "product", "search", "stores"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("londondrugs is its own namespace and shadows no client member", () => {
    expect(client.londondrugs.constructor.name).toBe("LondondrugsNamespace");
    let proto: object | null = Object.getPrototypeOf(client);
    while (proto) {
      expect(Object.getOwnPropertyNames(proto)).not.toContain("londondrugs");
      proto = Object.getPrototypeOf(proto);
    }
    expect(fetch).not.toHaveBeenCalled();
  });

  it("retries a 503 as usual", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(fail(503)).mockResolvedValueOnce(ok);
    await client.londondrugs.search({ query: "toothpaste" });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("states the credits, the time, the market and the data rules and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/londondrugs.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/|\|)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(4);
    // LONDONDRUGS_CREDIT_COST = 1 on every endpoint in the backend
    expect(flat.match(/Costs 1 credit\./g)?.length).toBe(4);
    expect(flat).toContain("Credits: 1 per call. Failed calls and refused inputs are not charged; a not-found is charged.");
    // the backend TIME const, verbatim: once per method, plus the const doc
    expect(flat.match(/Usually 2 to 20 s; allow 90 s\./g)?.length).toBe(4);
    expect(flat.match(/usually 2 to 20 s; allow 90 s\)/g)?.length).toBe(1);
    expect(flat).toContain("Scavio fetches the public page on request");
    // the route's MARKET, PRICES and RATINGS consts
    expect(flat).toContain(
      "London Drugs (londondrugs.com, the Canadian retail and drugstore chain): the English site, prices in Canadian dollars as shown on London Drugs.",
    );
    expect(flat).toContain(
      "Prices are as shown on London Drugs: price, sale_price while a sale price is shown and list_price, the regular price; savings are never computed.",
    );
    expect(flat).toContain(
      "Ratings and review counts are London Drugs' own figures; review text and reviewer details are never returned.",
    );
    expect(flat).toContain("Store phones are the stores' published business numbers.");
    expect(flat).toContain("Product names and descriptions are as London Drugs gives them.");
    expect(flat).toContain("A product London Drugs does not have is a charged 404.");
    expect(flat).toContain("A variant's L code returns its item with that variant as selected_variant.");
    expect(flat).toContain("British Columbia, Alberta, Saskatchewan and Manitoba");
    expect(flat).toContain("/** Send query or category, not both. */");
    // the interface doc, query and category
    expect(flat.match(/Send query or category, not both\./g)?.length).toBe(3);
    expect(flat).toContain("/** Send product_code or url, not both. */");
    // the interface doc, product_code and url
    expect(flat.match(/Send product_code or url, not both\./g)?.length).toBe(3);
    expect(flat).toContain("Send province or latitude / longitude, not both.");
    expect(src.replace(/\s+/g, " ")).toContain(
      'export type LondondrugsSort = | "recommended" | "price_low_to_high" | "price_high_to_low" | "highest_rated" | "name_a_z" | "name_z_a";',
    );
    expect(flat).toContain("page_size?: 16 | 32 | 48;");
    expect(flat).toContain("/** Page number, 1 to 250. Default 1. */");
    expect(flat).toContain("page is 1 to 250 and page_size 16, 32 or 48 (anything else is refused with a 400).");
    expect(flat).toContain("up to 10 facets of up to 20 values. filters.price is not sent with min_price / max_price.");
    expect(flat).toContain("items[].product_code of search");
    expect(flat).toContain("items[].url of search");
    expect(flat).toContain("an L or M followed by 7 digits");
    // one site: no country, currency, language, store or postal code option
    expect(src).not.toMatch(/^\s*(country|currency|language|store|store_id|postal_code|zip)\??:/m);
    // the hours named are the weekly, store, post office and insurance hours, nothing else
    const hours = flat.match(/\b\w+ hours\b/g) ?? [];
    expect(hours.length).toBeGreaterThan(0);
    for (const h of hours) expect(["with hours", "weekly hours", "insurance hours"]).toContain(h);
    // descriptive copy (the copyright clause allows one copy for personal, non-commercial home use): London Drugs' own
    // prices and figures as shown, savings never computed; no use cases, no fetching method, no site software, no
    // ownership, no health or medical claims, nothing about the breach or the class action
    expect(flat).not.toMatch(
      /\b(ai|browser|render\w*|proxy|proxies|cookies?|session|official|partner\w*|affiliat\w*|scrap\w*|crawl\w*|harvest\w*|embedded|pool\w*|monitor\w*|mining|resale|resell\w*|flip\w*|carts?|checkout\w*|upstream|retr(y|ies|ied)|live|alerts?|watch|watching|track\w*|notif\w*|bots?|robots?|geocod\w*|cheapest|real-time|training|rag|grounding|database|dataset|benchmark\w*|restock\w*|drops?|hunt\w*|blocked|xhr|script|junk|vendor|automated|savings? of|true price|real price|market value|resale value|deep links?|conver\w*|exchange rate|deals?|bargains?|owned|owners?|subsidiar\w*|breach\w*|hack\w*|leak\w*|lawsuits?|class action|health\w*|medic\w*|pharmac\w*|prescri\w*|cures?|treat\w*|heal\w*|clinical\w*|wellness|mozu|kibo|cdn|next_data|flight)\b/i,
    );
  });

  it("uses a 90 s floor on every endpoint", () => {
    expect(LONDONDRUGS_TIMEOUT).toBe(90_000);
  });

  it.each(firstOfEach)("londondrugs.%s raises the request timeout to its floor, never lowers it", async (method, args) => {
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);
    const call = (c: Scavio) => (c.londondrugs as unknown as Ns)[method]!(args);

    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 10_000 }));
    expect(delays()).toContain(LONDONDRUGS_TIMEOUT);

    spy.mockClear();
    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 300_000 }));
    expect(delays()).toContain(300_000);
    expect(delays()).not.toContain(LONDONDRUGS_TIMEOUT);
    expect(fetch).toHaveBeenCalledTimes(2);
  });
});
