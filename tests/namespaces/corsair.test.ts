import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, CORSAIR_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown> | undefined, path: string, body: Record<string, unknown>];

const PRODUCT =
  "https://www.corsair.com/us/en/p/keyboards/ch-91d401m-na/k65-plus-wireless-75-rgb-mechanical-gaming-keyboard-cyberpunk-2077-arasaka-white-edition-ch-91d401m-na";
const CATEGORY_LINK = "https://www.corsair.com/de/de/c/keyboards";
const row = (method: string, args: Record<string, unknown> | undefined, body?: Record<string, unknown>): Row => [
  method,
  args,
  method,
  body ?? args ?? {},
];
const ENDPOINTS: Row[] = [
  row("search", { query: "keyboard" }),
  row("search", { query: "headset", country: "ca", language: "fr" }),
  row("search", { query: "power supply", country: "uk" }),
  row("category", { category: "keyboards" }),
  row("category", {
    category: "gaming-headsets",
    sort: "price_asc",
    filters: ["headphone-type=wireless", "stock_status=true"],
    country: "us",
  }),
  row("category", { category: "keyboards/tkl-keyboards", filters: "key-switches=corsair-mlx-red", country: "jp" }),
  row("category", { category: CATEGORY_LINK }),
  row("product", { url: PRODUCT }),
  row("product", { sku: "CH-91D401M-NA" }),
  row("product", { sku: "CH-91D401M-NA", country: "ca", language: "fr" }),
  // an unknown key is a wire field: sent as is (the transport is stubbed below)
  row("product", { url: PRODUCT, variant: "x" }),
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

describe("corsair namespace", () => {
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

  it.each(ENDPOINTS)("corsair.%s posts its body", async (method, args, path, body) => {
    await (client.corsair as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/corsair/${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(body);
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.corsair))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["category", "product", "search"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("corsair is its own namespace and shadows no client member", () => {
    expect(client.corsair.constructor.name).toBe("CorsairNamespace");
    let proto: object | null = Object.getPrototypeOf(client);
    while (proto) {
      expect(Object.getOwnPropertyNames(proto)).not.toContain("corsair");
      proto = Object.getPrototypeOf(proto);
    }
    expect(fetch).not.toHaveBeenCalled();
  });

  it("retries a 503 as usual", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(fail(503)).mockResolvedValueOnce(ok);
    await client.corsair.product({ sku: "CH-91D401M-NA" });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("states the credits, the time and the markets and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/corsair.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(3);
    expect(flat.match(/Costs 1 credit\./g)?.length).toBe(3);
    expect(flat).toContain("Credits: 1 per call.");
    expect(flat).toContain("Failed calls and refused inputs are not charged; a not-found is charged.");
    // the backend TIME const, verbatim: once per method, plus the timeout const doc
    expect(flat.match(/Usually 3 to 12 s; allow 60 s\./g)?.length).toBe(3);
    expect(flat.match(/usually 3 to 12 s; allow 60 s\)/g)?.length).toBe(1);
    expect(flat).toContain("Scavio fetches the public page on request");
    expect(flat).toContain(
      "Markets: us (USD), ca (CAD, English or French), gb (GBP), de, fr, es and it (EUR, each in its own language), pl (PLN), se (SEK) and jp (JPY), each in its own currency and language.",
    );
    expect(flat).toContain(
      "Prices are as shown by Corsair: the current price, the original price Corsair shows next to it and the discount it shows. Savings are never computed. Every price field is null when Corsair shows no price.",
    );
    expect(flat).toContain("(0 or below for an item sold on backorder); the gb, de, fr, es, it and se stores share one figure, as do us and ca.");
    // CORSAIR_COUNTRIES (uk accepted for gb), the language param, CORSAIR_SORTS, CORSAIR_SEARCH_SIZE 36,
    // CORSAIR_CATEGORY_SIZE 24 and CORSAIR_MAX_FILTERS 6 in the backend
    expect(flat).toContain(
      'export type CorsairCountry = "us" | "ca" | "gb" | "uk" | "de" | "fr" | "es" | "it" | "pl" | "se" | "jp";',
    );
    expect(flat).toContain('export type CorsairLanguage = "en" | "fr";');
    expect(flat).toContain('export type CorsairSort = "featured" | "newest" | "popular" | "price_asc" | "price_desc";');
    expect(flat).toContain("One of us, ca, gb, de, fr, es, it, pl, se, jp (default us). uk is accepted for gb.");
    expect(flat).toContain("The store's language: en (default) or fr for ca. Every other store answers in its own language.");
    expect(flat).toContain(
      "One of featured, newest, popular, price_asc, price_desc (default featured): the sorts of Corsair's own Sort By menu.",
    );
    expect(flat).toContain("Up to 6 filter ids as facets[].values[].id lists them (a list or comma-separated)");
    expect(flat).toContain("Up to 36 items of Corsair's own store search for some words (one page)");
    expect(flat).toContain("Up to 24 items of one Corsair store category (one page)");
    expect(flat).toContain("Corsair's search offers no further pages, sorts or filters; use category for sorted and filtered listings.");
    expect(flat).toContain("Words Corsair matches nothing for answer no_match true with no items.");
    expect(flat).toContain("Filters Corsair does not apply to the category come back in filters_ignored.");
    expect(flat).toContain("An unknown category is a charged 404.");
    expect(flat).toContain("A SKU the store does not list is a charged 404.");
    expect(flat).toContain("/** Send url or sku. */");
    expect(flat).not.toMatch(
      /\b(ai|browser|render\w*|proxy|proxies|cookies?|official|partner\w*|affiliat\w*|scrap\w*|crawl\w*|harvest\w*|embedded|pool\w*|monitoring|mining|resale|resell\w*|flip\w*|upstream|retr(y|ies|ied)|live|alerts?|track\w*|bots?|robots?|geocod\w*|cheapest|real-time|training|rag|grounding|dataset|benchmark\w*|comparisons?|restock\w*|ratings?|reviews?|suggestions?|protection|blocked)\b/i,
    );
  });

  it("uses a 60 s floor on every endpoint", () => {
    expect(CORSAIR_TIMEOUT).toBe(60_000);
  });

  it.each(firstOfEach)("corsair.%s raises the request timeout to its floor, never lowers it", async (method, args) => {
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);
    const call = (c: Scavio) => (c.corsair as unknown as Ns)[method]!(args);

    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 10_000 }));
    expect(delays()).toContain(CORSAIR_TIMEOUT);

    spy.mockClear();
    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 100_000 }));
    expect(delays()).toContain(100_000);
    expect(delays()).not.toContain(CORSAIR_TIMEOUT);
    expect(fetch).toHaveBeenCalledTimes(2);
  });
});
