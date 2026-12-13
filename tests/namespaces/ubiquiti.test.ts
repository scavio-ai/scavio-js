import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, UBIQUITI_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown> | undefined, path: string, body: Record<string, unknown>];

const PRODUCT = "https://store.ui.com/us/en/products/u7-pro";
const CATEGORY_LINK = "https://store.ui.com/us/en/category/all-wifi";
const row = (method: string, args: Record<string, unknown> | undefined, body?: Record<string, unknown>): Row => [
  method,
  args,
  method,
  body ?? args ?? {},
];
const ENDPOINTS: Row[] = [
  row("search", { query: "u7 pro" }),
  row("search", { query: "u7 pro", category: "all-wifi", limit: 10 }),
  row("search", { query: "poe switch 24", category: CATEGORY_LINK, limit: 100 }),
  row("search", { query: "doorbell", country: "jp", language: "ja" }),
  row("category", { category: "all-cloud-gateways" }),
  row("category", { category: "wifi-flagship", country: "uk" }),
  row("category", { category: CATEGORY_LINK }),
  row("category", { category: "all-switching", country: "br", language: "pt" }),
  row("product", { slug: "u7-pro" }),
  row("product", { url: PRODUCT }),
  row("product", { slug: "udm-pro-max", country: "tw", language: "zh" }),
  row("product", { slug: "e7", country: "me" }),
  // an unknown key is a wire field: sent as is (the transport is stubbed below)
  row("product", { slug: "u7-pro", variant: "x" }),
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

describe("ubiquiti namespace", () => {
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

  it.each(ENDPOINTS)("ubiquiti.%s posts its body", async (method, args, path, body) => {
    await (client.ubiquiti as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/ubiquiti/${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(body);
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.ubiquiti))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["category", "product", "search"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("ubiquiti is its own namespace and shadows no client member", () => {
    expect(client.ubiquiti.constructor.name).toBe("UbiquitiNamespace");
    let proto: object | null = Object.getPrototypeOf(client);
    while (proto) {
      expect(Object.getOwnPropertyNames(proto)).not.toContain("ubiquiti");
      proto = Object.getPrototypeOf(proto);
    }
    expect(fetch).not.toHaveBeenCalled();
  });

  it("retries a 503 as usual", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(fail(503)).mockResolvedValueOnce(ok);
    await client.ubiquiti.product({ slug: "u7-pro" });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("states the credits, the time and the stores and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/ubiquiti.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(3);
    // UBIQUITI_STORE_SEARCH_CREDIT_COST (7 pages) = 2, one category 1, in the backend
    expect(flat.match(/Costs 1 credit\./g)?.length).toBe(2);
    expect(flat).toContain("Costs 2 credits for a search of the whole store, 1 with category.");
    expect(flat).toContain("Credits: search 2 for the whole store, 1 with category; category and product 1.");
    expect(flat).toContain("Failed calls and refused inputs are not charged; a not-found is charged.");
    expect(flat).toContain("Words that match nothing answer no_match true with no items (charged).");
    // the backend TIME const, verbatim: once per method, plus the timeout const doc
    expect(flat.match(/Usually 3 to 15 s; allow 60 s\./g)?.length).toBe(3);
    expect(flat.match(/usually 3 to 15 s; allow 60 s\)/g)?.length).toBe(1);
    expect(flat).toContain("Scavio fetches the public page on request");
    expect(flat).toContain(
      "Ten regional Ubiquiti Stores (us default, ca, uk, eu, jp, br, mx, sg, tw, me), each in its own currency; English everywhere, also Japanese, Portuguese, Spanish or Chinese where that store offers it.",
    );
    expect(flat).toContain(
      "Prices are as shown on the Ubiquiti Store to a visitor who is not signed in: the price, the price with the store's surcharges included and the surcharge types it names (e.g. Memory, Tariff), and the struck regular price where it shows one. Savings and surcharge amounts are never computed.",
    );
    expect(flat).toContain(
      "status is the store's own state (available, sold_out, coming_soon); sold_out_at and back_in_stock_eta are the dates the store shows for a variant. Units in stock are not shown by the store and are not returned.",
    );
    expect(flat).toContain(
      'export type UbiquitiCountry = "us" | "ca" | "uk" | "eu" | "jp" | "br" | "mx" | "sg" | "tw" | "me";',
    );
    expect(flat).toContain('export type UbiquitiLanguage = "en" | "ja" | "pt" | "es" | "zh";');
    expect(flat).toContain(
      "The Ubiquiti Store to read: us (default), ca, uk, eu, jp, br, mx, sg, tw or me (Middle East). Prices come in that store's own currency (USD, CAD, GBP, EUR, JPY, BRL, MXN, SGD, TWD, AED).",
    );
    expect(flat).toContain(
      "The store's language: en in every store; jp also ja (its default), br pt (default), mx es (default), tw zh (default).",
    );
    // UBIQUITI_SEARCH_LIMIT 50, UBIQUITI_SEARCH_MAX_LIMIT 100 in the backend
    expect(flat).toContain("How many matching items to return (default 50, at most 100); total is always the full number of matches.");
    expect(flat).toContain("Search one category or section only (1 credit)");
    expect(flat).toContain("Without it the whole store is searched (2 credits).");
    expect(flat).toContain("Items come in match order (an exact model or SKU first)");
    expect(flat).toContain("a country or language that differs from the link's is refused.");
    expect(flat).toContain("An unknown category is a charged 404.");
    expect(flat).toContain("An old slug answers the product's current slug with a note.");
    expect(flat).toContain("An unknown slug is a charged 404.");
    expect(flat).toContain("/** Send slug or url. */");
    // personal-use licence: descriptive copy; a sold-out time or back-in-stock date is the date shown, never restock
    // alerts, tracking or watching; surcharges are shown, never computed or commented on
    expect(flat).not.toMatch(
      /\b(ai|browser|render\w*|proxy|proxies|cookies?|official|partner\w*|affiliat\w*|scrap\w*|crawl\w*|harvest\w*|embedded|pool\w*|monitoring|mining|resale|resell\w*|flip\w*|upstream|retr(y|ies|ied)|live|alerts?|track\w*|watch\w*|notif\w*|bots?|robots?|geocod\w*|cheapest|real-time|training|rag|grounding|dataset|benchmark\w*|comparisons?|restock\w*|hunt\w*|suggestions?|blocked|xhr|script|reviews?|hidden|junk|unfair|lawsuits?)\b/i,
    );
  });

  it("uses a 60 s floor on every endpoint", () => {
    expect(UBIQUITI_TIMEOUT).toBe(60_000);
  });

  it.each(firstOfEach)("ubiquiti.%s raises the request timeout to its floor, never lowers it", async (method, args) => {
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);
    const call = (c: Scavio) => (c.ubiquiti as unknown as Ns)[method]!(args);

    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 10_000 }));
    expect(delays()).toContain(UBIQUITI_TIMEOUT);

    spy.mockClear();
    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 300_000 }));
    expect(delays()).toContain(300_000);
    expect(delays()).not.toContain(UBIQUITI_TIMEOUT);
    expect(fetch).toHaveBeenCalledTimes(2);
  });
});
