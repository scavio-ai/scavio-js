import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, VERIZON_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown> | undefined, path: string, body: Record<string, unknown>];

const PRODUCT = "https://www.verizon.com/smartphones/samsung-galaxy-z-fold8/";
const CATEGORY_LINK = "https://www.verizon.com/smartphones/apple/";
const row = (method: string, args: Record<string, unknown> | undefined, body?: Record<string, unknown>): Row => [
  method,
  args,
  method,
  body ?? args ?? {},
];
const ENDPOINTS: Row[] = [
  row("category", { category: "smartphones" }),
  row("category", { category: "smartphones", brand: "samsung", page: 2 }),
  row("category", { category: "products/phone-cases", brand: "otterbox" }),
  row("category", { category: "connected-smartwatches", page: 1 }),
  row("category", { category: CATEGORY_LINK }),
  row("product", { slug: "smartphones/samsung-galaxy-z-fold8" }),
  row("product", { url: PRODUCT }),
  // an unknown key is a wire field: sent as is (the transport is stubbed below)
  row("product", { slug: "smartphones/samsung-galaxy-z-fold8", sku: "x" }),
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

describe("verizon namespace", () => {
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

  it.each(ENDPOINTS)("verizon.%s posts its body", async (method, args, path, body) => {
    await (client.verizon as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/verizon/${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(body);
  });

  it("has every endpoint and no search", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.verizon))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["category", "product"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("verizon is its own namespace and shadows no client member", () => {
    expect(client.verizon.constructor.name).toBe("VerizonNamespace");
    let proto: object | null = Object.getPrototypeOf(client);
    while (proto) {
      expect(Object.getOwnPropertyNames(proto)).not.toContain("verizon");
      proto = Object.getPrototypeOf(proto);
    }
    expect(fetch).not.toHaveBeenCalled();
  });

  it("retries a 503 as usual", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(fail(503)).mockResolvedValueOnce(ok);
    await client.verizon.product({ slug: "smartphones/samsung-galaxy-z-fold8" });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("states the credits, the time and the shop and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/verizon.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(2);
    // VERIZON_CREDIT_COST = 1 on every endpoint in the backend
    expect(flat.match(/Costs 1 credit\./g)?.length).toBe(2);
    expect(flat).toContain("Credits: 1 per call. Failed calls and refused inputs are not charged; a not-found is charged.");
    // the backend TIME const, verbatim: once per method, plus the timeout const doc
    expect(flat.match(/Usually 3 to 25 s; allow 90 s\./g)?.length).toBe(2);
    expect(flat.match(/usually 3 to 25 s; allow 90 s\)/g)?.length).toBe(1);
    expect(flat).toContain("Scavio fetches the public page on request");
    expect(flat).toContain("Verizon's online shop in the United States (www.verizon.com), prices in USD.");
    expect(flat).toContain(
      "Keyword search, sorting and the shop's other filters are not offered: browse with category and brand.",
    );
    // the route's PRICES const, verbatim
    expect(flat).toContain(
      "Prices are as shown by Verizon, before tax: the full retail price (original and, where shown, discounted), the monthly device-payment price with its term, and Verizon's own promotion lines as written with the buying paths they apply to (new customer, add a line, upgrade) and their line and plan conditions. Savings are never computed and a plan price is never part of a device price.",
    );
    // VZ_MAX_PAGE 100, VZ_PAGE_SIZE 24
    expect(flat).toContain("Page number (default 1, up to 100); 24 products a page.");
    expect(flat).toContain(
      "One brand as facets.brands[].value gives it (e.g. apple, samsung, google, motorola, otterbox). Leave it out for every brand. Not with a category link that already names a brand.",
    );
    expect(flat).toContain("(its brand and page are read from the link)");
    expect(flat).toContain("A category with no products answers total 0 with no items.");
    expect(flat).toContain("An unknown category or brand, or a page past the last, is a charged 404.");
    expect(flat).toContain("An unknown product is a charged 404.");
    expect(flat).toContain("Review texts and images are not returned.");
    expect(flat).toContain("/** Send slug or url. */");
    // one US shop: no country, language, query, sort, filters or page size
    expect(flat).not.toMatch(/\b(country|language|query|sort|filters|per_page)\?/);
    // descriptive copy: Verizon's own prices, flags and offer lines; no computed savings, no monthly or offer price
    // called the device's price, no carrier comparison, no use cases, no fetching method, no partnership
    expect(flat).not.toMatch(
      /\b(ai|browser|render\w*|proxy|proxies|cookies?|official|partner\w*|affiliat\w*|scrap\w*|crawl\w*|harvest\w*|embedded|pool\w*|monitor\w*|mining|resale|resell\w*|flip\w*|upstream|retr(y|ies|ied)|live|alerts?|track\w*|watch|watching|notif\w*|bots?|robots?|geocod\w*|cheapest|real-time|training|rag|grounding|dataset|benchmark\w*|compar\w*|carriers?|t-mobile|restock\w*|hunt\w*|blocked|xhr|script|hidden|junk|unfair|lawsuits?|vendor|automated|savings? of|you save|device's price|effective price|true price|real price)\b/i,
    );
  });

  it("uses a 90 s floor on every endpoint", () => {
    expect(VERIZON_TIMEOUT).toBe(90_000);
  });

  it.each(firstOfEach)("verizon.%s raises the request timeout to its floor, never lowers it", async (method, args) => {
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);
    const call = (c: Scavio) => (c.verizon as unknown as Ns)[method]!(args);

    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 10_000 }));
    expect(delays()).toContain(VERIZON_TIMEOUT);

    spy.mockClear();
    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 300_000 }));
    expect(delays()).toContain(300_000);
    expect(delays()).not.toContain(VERIZON_TIMEOUT);
    expect(fetch).toHaveBeenCalledTimes(2);
  });
});
