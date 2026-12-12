import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, ASUS_TIMEOUT, ASUS_LISTING_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const PRODUCT = "https://eshop.asus.com/us/90nr0k11-m000y0-asus-tuf-gaming-f16-2026.html";
const CONFIG = "https://eshop.asus.com/us/rog-strix-scar-18-2026-gaming-laptop.html?config=90NR0LI1-M00D70";
const ENDPOINTS: Row[] = [
  ["category", { category: "laptops" }, "category"],
  ["category", { category: "laptops", subcategory: "for-gaming", sort: "price_asc", page: 2, country: "us" }, "category"],
  ["category", { category: "laptops", country: "gb", sort: "in_stock" }, "category"],
  ["product", { url: PRODUCT }, "product"],
  ["product", { url: CONFIG }, "product"],
  ["product", { slug: "90nr0k11-m000y0-asus-tuf-gaming-f16-2026", country: "us" }, "product"],
  // an unknown key is a wire field: sent as is (the transport is stubbed below)
  ["product", { url: PRODUCT, variant: "x" }, "product"],
];
const firstOfEach = ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0]) === i);
// The two backend time consts: TIME_LISTING on category, TIME on product.
const FLOOR: Record<string, number> = { category: ASUS_LISTING_TIMEOUT, product: ASUS_TIMEOUT };

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

const ok = { ok: true, json: () => Promise.resolve({ data: {} }) } as Response;
const fail = (status: number) =>
  ({
    ok: false,
    status,
    headers: new Headers({ "Retry-After": "0" }),
    json: () => Promise.resolve({ error: "Data source temporarily unavailable." }),
  }) as Response;

describe("asus namespace", () => {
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

  it.each(ENDPOINTS)("asus.%s posts its body", async (method, args, path) => {
    await (client.asus as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/asus/${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(args);
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.asus))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["category", "product"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("asus is its own namespace and shadows no client member", () => {
    expect(client.asus.constructor.name).toBe("AsusNamespace");
    let proto: object | null = Object.getPrototypeOf(client);
    while (proto) {
      expect(Object.getOwnPropertyNames(proto)).not.toContain("asus");
      proto = Object.getPrototypeOf(proto);
    }
    // the asos namespace (a neighbour by name) is untouched
    expect(client.asos.constructor.name).toBe("AsosNamespace");
    expect(fetch).not.toHaveBeenCalled();
  });

  it("retries a 503 as usual", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(fail(503)).mockResolvedValueOnce(ok);
    await client.asus.product({ url: PRODUCT });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("states the credits, both times and the markets and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/asus.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(2);
    expect(flat.match(/Costs 1 credit\./g)?.length).toBe(2);
    expect(flat).toContain("Credits: 1 per call.");
    // the backend TIME and TIME_LISTING consts, verbatim: once per method, plus the timeout const docs
    expect(flat.match(/Usually 3 to 12 s; allow 60 s\./g)?.length).toBe(1);
    expect(flat.match(/usually 3 to 12 s; allow 60 s\)/g)?.length).toBe(1);
    expect(flat.match(/Usually 12 to 40 s; allow 180 s\./g)?.length).toBe(1);
    expect(flat.match(/usually 12 to 40 s; allow 180 s\)/g)?.length).toBe(1);
    expect(flat).toContain("Scavio fetches the public page on request");
    expect(flat).toContain(
      "Markets: us (USD), ca (CAD), gb (GBP), au (AUD) and de (EUR, German store), each in its own currency.",
    );
    expect(flat).toContain("Keyword search is not offered: browse with category.");
    expect(flat).toContain(
      "Prices are as shown by ASUS: the price asked now and, when ASUS shows one, the higher regular price with the site's own discount wording. Savings are never computed.",
    );
    // ASUS_COUNTRIES (uk accepted for gb), ASUS_SORTS, ASUS_PAGE_SIZE 12 and ASUS_MAX_PAGE 5 in the backend
    expect(flat).toContain('export type AsusCountry = "us" | "ca" | "gb" | "uk" | "au" | "de";');
    expect(flat).toContain('export type AsusSort = "newest" | "in_stock" | "price_asc" | "price_desc";');
    expect(flat).toContain("One of us, ca, gb, au, de (default us). uk is accepted for gb.");
    expect(flat).toContain(
      "the store's own default (newest in us, ca and au; in_stock, the store's In Stock order, in gb and de) or a price sort (price_asc, price_desc; not in gb, where only the store's default is offered)",
    );
    expect(flat).toContain("Page of 12 items, 1 to 5 (default 1).");
    expect(flat).toContain("or one of its subcategories (12 items) in the store's default order or by price");
    expect(flat).toContain("an item without buy_url has no single store page.");
    expect(flat).toContain("echoes its SKU as requested_sku and its row as selected_variant.");
    expect(flat).toContain("A category or subcategory the store does not list is a charged 404.");
    expect(flat).toContain("A page the store does not have is a charged 404.");
    expect(flat).not.toMatch(
      /\b(ai|browser|render\w*|proxy|proxies|cookies?|official|partner\w*|affiliat\w*|scrap\w*|crawl\w*|harvest\w*|embedded|pool\w*|monitoring|mining|resale|resell\w*|flip\w*|upstream|retr(y|ies|ied)|live|alerts?|track\w*|bots?|robots?|geocod\w*|cheapest|real-time|training|rag|grounding|dataset|database|restock\w*|drops?|third-party|suggestions?|super|you save|breach\w*|lawsuits?|protection|blocked|press\w*|show more|clicks?|rog)\b/i,
    );
  });

  it("uses a 180 s floor on category and a 60 s floor on product", () => {
    expect(ASUS_LISTING_TIMEOUT).toBe(180_000);
    expect(ASUS_TIMEOUT).toBe(60_000);
  });

  it.each(firstOfEach)("asus.%s raises the request timeout to its floor, never lowers it", async (method, args) => {
    const floor = FLOOR[method]!;
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);
    const call = (c: Scavio) => (c.asus as unknown as Ns)[method]!(args);

    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 10_000 }));
    expect(delays()).toContain(floor);

    // 100 s: kept on product, raised to 180 s on category
    spy.mockClear();
    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 100_000 }));
    expect(delays()).toContain(Math.max(floor, 100_000));

    spy.mockClear();
    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
    expect(delays()).toContain(400_000);
    expect(delays()).not.toContain(floor);
    expect(fetch).toHaveBeenCalledTimes(3);
  });
});
