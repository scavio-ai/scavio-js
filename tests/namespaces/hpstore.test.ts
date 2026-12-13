import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, HPSTORE_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown> | undefined, path: string, body: Record<string, unknown>];

const PRODUCT = "https://www.hp.com/us-en/shop/pdp/hp-officejet-pro-8125-all-in-one-printer";
const CATEGORY_LINK = "https://www.hp.com/us-en/shop/vwa/laptops/segm=Home";
const row = (method: string, args: Record<string, unknown> | undefined, body?: Record<string, unknown>): Row => [
  method,
  args,
  method,
  body ?? args ?? {},
];
const ENDPOINTS: Row[] = [
  row("category", { category: "laptops" }),
  row("category", { category: "printers", page: 2, sort: "price_asc" }),
  row("category", { category: "laptops", filters: ["segm=Home,Business", "proc=Intel-Core-i7"], sort: "name" }),
  row("category", { category: "monitors", filters: "availability=In-Stock&Deal=Sale", sort: "best_deals" }),
  row("category", { category: CATEGORY_LINK }),
  row("product", { slug: "hp-officejet-pro-8125-all-in-one-printer" }),
  row("product", { url: PRODUCT }),
  // an unknown key is a wire field: sent as is (the transport is stubbed below)
  row("product", { slug: "hp-officejet-pro-8125-all-in-one-printer", variant: "x" }),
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

describe("hpstore namespace", () => {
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

  it.each(ENDPOINTS)("hpstore.%s posts its body", async (method, args, path, body) => {
    await (client.hpstore as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/hpstore/${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(body);
  });

  it("has every endpoint and no search", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.hpstore))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["category", "product"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("hpstore is its own namespace and shadows no client member", () => {
    expect(client.hpstore.constructor.name).toBe("HpstoreNamespace");
    let proto: object | null = Object.getPrototypeOf(client);
    while (proto) {
      expect(Object.getOwnPropertyNames(proto)).not.toContain("hpstore");
      proto = Object.getPrototypeOf(proto);
    }
    expect(fetch).not.toHaveBeenCalled();
  });

  it("retries a 503 as usual", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(fail(503)).mockResolvedValueOnce(ok);
    await client.hpstore.product({ slug: "hp-officejet-pro-8125-all-in-one-printer" });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("states the credits, the time and the store and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/hpstore.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(2);
    // HPSTORE_CREDIT_COST = 1 on every endpoint in the backend
    expect(flat.match(/Costs 1 credit\./g)?.length).toBe(2);
    expect(flat).toContain("Credits: 1 per call. Failed calls and refused inputs are not charged; a not-found is charged.");
    // the backend TIME const, verbatim: once per method, plus the timeout const doc
    expect(flat.match(/Usually 5 to 45 s; allow 180 s\./g)?.length).toBe(2);
    expect(flat.match(/usually 5 to 45 s; allow 180 s\)/g)?.length).toBe(1);
    expect(flat).toContain("Scavio fetches the public page on request");
    expect(flat).toContain("The HP Store in the United States (www.hp.com/us-en/shop), prices in USD.");
    expect(flat).toContain("Keyword search is not offered: browse with category.");
    expect(flat).toContain(
      "Prices are as shown on the HP Store, before tax: the price shown, the struck price shown next to it and the store's own instant-savings line. Savings are never computed. Member, employee and rewards prices are never returned: the price is the public price shown to any visitor.",
    );
    // HS_MAX_PAGE 100, HS_PAGE_SIZE 48, HS_MAX_FILTERS 8, HS_SORTS (name included)
    expect(flat).toContain("Page number (default 1, up to 100); 48 products a page.");
    expect(flat).toContain(
      "Up to 8 filter ids as facets[].values[].id gives them (a list, or joined with &): e.g. segm=Home, proc=Intel-Core-i7, scrs=17-, Deal=Sale, availability=In-Stock or subcat=Monitors (in accessories). One item can join several values of one filter with a comma (e.g. segm=Home,Business). Several values of one filter match any of them; different filters must all match.",
    );
    expect(flat).toContain(
      "One of recommended, best_selling, price_asc, price_desc, newest, rating, best_deals, name: the sorts of the store's own sort menu (each category shows some of them; sorts in the answer lists them). Leave it out for the category's own default order.",
    );
    expect(src).toMatch(/export type HpstoreSort =\s*\| "recommended"[\s\S]*\| "name";/);
    expect(flat).toContain("monitors is the accessories category with the filter subcat=Monitors.");
    expect(flat).toContain("(its filters, sort and page are read from the link)");
    expect(flat).toContain("A category with no products for these filters answers total 0 with no items.");
    expect(flat).toContain("An unknown category, or a page past the last, is a charged 404.");
    expect(flat).toContain("An unknown product is a charged 404.");
    expect(flat).toContain("Full tech specs, reviews and images are not returned.");
    expect(flat).toContain("/** Send slug or url. */");
    // one US store: no country, language, query or page size
    expect(flat).not.toMatch(/\b(country|language|query|per_page)\?/);
    // descriptive copy: the store's own stock line, never availability trackers, restock alerts or watching; monitors
    // is the product category, never a verb; no use cases, no fetching method, no partnership
    expect(flat).not.toMatch(
      /\b(ai|browser|render\w*|proxy|proxies|cookies?|official|partner\w*|affiliat\w*|scrap\w*|crawl\w*|harvest\w*|embedded|pool\w*|monitoring|monitor(s|ed)? (prices?|stock|the)|mining|resale|resell\w*|flip\w*|upstream|retr(y|ies|ied)|live|alerts?|track\w*|watch\w*|notif\w*|bots?|robots?|geocod\w*|cheapest|real-time|training|rag|grounding|dataset|benchmark\w*|comparisons?|restock\w*|hunt\w*|blocked|xhr|script|hidden|junk|unfair|lawsuits?|vendor|high-volume)\b/i,
    );
  });

  it("uses a 180 s floor on every endpoint", () => {
    expect(HPSTORE_TIMEOUT).toBe(180_000);
  });

  it.each(firstOfEach)("hpstore.%s raises the request timeout to its floor, never lowers it", async (method, args) => {
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);
    const call = (c: Scavio) => (c.hpstore as unknown as Ns)[method]!(args);

    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 10_000 }));
    expect(delays()).toContain(HPSTORE_TIMEOUT);

    spy.mockClear();
    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 300_000 }));
    expect(delays()).toContain(300_000);
    expect(delays()).not.toContain(HPSTORE_TIMEOUT);
    expect(fetch).toHaveBeenCalledTimes(2);
  });
});
