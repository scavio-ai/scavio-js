import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, DELL_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown> | undefined, path: string, body: Record<string, unknown>];

const PRODUCT = "https://www.dell.com/en-us/shop/laptop-computers/spd/dell16laptopdc16250/dc16250_fixed_16";
const ACCESSORY = "https://www.dell.com/en-us/shop/monitors/apd/dell-24-monitor-se2426h/se2426h/-";
const row = (method: string, args: Record<string, unknown> | undefined, body?: Record<string, unknown>): Row => [
  method,
  args,
  method,
  body ?? args ?? {},
];
const ENDPOINTS: Row[] = [
  row("search", { query: "laptop" }),
  row("search", { query: "laptop", sort: "price_asc", filters: ["xps-product-line", "16-gb-memory"], page: 2, country: "us" }),
  row("search", { query: "monitor", filters: "1001-3000-price", country: "uk" }),
  row("search", { query: "laptop", country: "jp" }),
  row("product", { url: PRODUCT }),
  row("product", { url: ACCESSORY, country: "us" }),
  // an unknown key is a wire field: sent as is (the transport is stubbed below)
  row("product", { url: PRODUCT, variant: "x" }),
  row("deals", undefined, {}),
  row("deals", { category: "laptop-deals", country: "us" }),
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

describe("dell namespace", () => {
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

  it.each(ENDPOINTS)("dell.%s posts its body", async (method, args, path, body) => {
    await (client.dell as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/dell/${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(body);
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.dell))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["deals", "product", "search"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("dell is its own namespace and shadows no client member", () => {
    expect(client.dell.constructor.name).toBe("DellNamespace");
    let proto: object | null = Object.getPrototypeOf(client);
    while (proto) {
      expect(Object.getOwnPropertyNames(proto)).not.toContain("dell");
      proto = Object.getPrototypeOf(proto);
    }
    expect(fetch).not.toHaveBeenCalled();
  });

  it("retries a 503 as usual", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(fail(503)).mockResolvedValueOnce(ok);
    await client.dell.product({ url: PRODUCT });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("states the credits, the time and the markets and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/dell.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(3);
    expect(flat.match(/Costs 1 credit\./g)?.length).toBe(3);
    expect(flat).toContain("Credits: 1 per call.");
    expect(flat).toContain("Failed calls and refused inputs are not charged; a not-found is charged.");
    // the backend TIME const, verbatim: once per method, plus the timeout const doc
    expect(flat.match(/Usually 4 to 15 s; allow 60 s\./g)?.length).toBe(3);
    expect(flat.match(/usually 4 to 15 s; allow 60 s\)/g)?.length).toBe(1);
    expect(flat).toContain("Scavio fetches the public page on request");
    expect(flat).toContain(
      "Markets: us (USD), ca (CAD), gb (GBP), de (EUR, German store), fr (EUR, French store), au (AUD) and jp (JPY, Japanese store), each in its own currency and language;",
    );
    expect(flat).toContain(
      "Prices are as shown by Dell: the price asked now and, when Dell shows one, the struck-through compare price with Dell's own label for it (Estimated Value in the US store) and the saving Dell shows. Savings are never computed.",
    );
    // DELL_COUNTRIES (uk accepted for gb), DELL_SORTS, DELL_PAGE_SIZE 12, DELL_MAX_PAGE 50, DELL_MAX_FILTERS 10 and
    // DELL_DEAL_CATEGORIES in the backend
    expect(flat).toContain('export type DellCountry = "us" | "ca" | "gb" | "uk" | "de" | "fr" | "au" | "jp";');
    expect(flat).toContain('export type DellSort = "relevance" | "price_asc" | "price_desc";');
    expect(src).toMatch(
      /export type DellDealCategory =\s*\| "all"\s*\| "laptop-deals"\s*\| "desktop-deals"\s*\| "gaming-pc-deals"\s*\| "monitor-deals"\s*\| "pc-accessories-deals"\s*\| "business-deals";/,
    );
    expect(flat).toContain("One of us, ca, gb, de, fr, au, jp (default us). uk is accepted for gb.");
    expect(flat).toContain("One of relevance, price_asc, price_desc (default relevance): the sorts of Dell's own Sort By menu.");
    expect(flat).toContain("Page of 12 items, 1 to 50 (default 1).");
    expect(flat).toContain("Up to 10 refinement ids as facets[].values[].id lists them (a list or comma-separated)");
    expect(flat).toContain("us (the only market offered for deals).");
    expect(flat).toContain("One page of Dell's own store search (12 items)");
    expect(flat).toContain("Words Dell matches nothing for answer no_match true with no items.");
    expect(flat).toContain("the newest reviews the page carries (up to 10, no reviewer names)");
    expect(flat).toContain("A configuration Dell no longer offers, or an item it does not list, is a charged 404.");
    expect(flat).toContain("US store only: any other country is refused.");
    expect(flat).not.toMatch(
      /\b(ai|browser|render\w*|proxy|proxies|cookies?|official|partner\w*|affiliat\w*|scrap\w*|crawl\w*|harvest\w*|embedded|pool\w*|monitoring|mining|resale|resell\w*|flip\w*|upstream|retr(y|ies|ied)|live|alerts?|track\w*|bots?|robots?|geocod\w*|cheapest|real-time|training|rag|grounding|dataset|benchmark\w*|comparisons?|alienware)\b/i,
    );
  });

  it("uses a 60 s floor on every endpoint", () => {
    expect(DELL_TIMEOUT).toBe(60_000);
  });

  it.each(firstOfEach)("dell.%s raises the request timeout to its floor, never lowers it", async (method, args) => {
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);
    const call = (c: Scavio) => (c.dell as unknown as Ns)[method]!(args);

    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 10_000 }));
    expect(delays()).toContain(DELL_TIMEOUT);

    spy.mockClear();
    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 100_000 }));
    expect(delays()).toContain(100_000);
    expect(delays()).not.toContain(DELL_TIMEOUT);
    expect(fetch).toHaveBeenCalledTimes(2);
  });
});
