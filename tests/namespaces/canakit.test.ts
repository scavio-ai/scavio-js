import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, CANAKIT_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown> | undefined, path: string, body: Record<string, unknown>];

const PRODUCT = "https://www.canakit.com/raspberry-pi-5-8gb.html";
const CATEGORY_LINK = "https://www.canakit.com/raspberry-pi-5";
const row = (method: string, args: Record<string, unknown> | undefined, body?: Record<string, unknown>): Row => [
  method,
  args,
  method,
  body ?? args ?? {},
];
const ENDPOINTS: Row[] = [
  row("category", { category: "raspberry-pi-5" }),
  row("category", { category: "arduino/boards", country: "us" }),
  row("category", { category: "raspberry-pi" }),
  row("category", { category: CATEGORY_LINK }),
  row("product", { slug: "canakit-raspberry-pi-5-starter-kit-turbine-black" }),
  row("product", { slug: "raspberry-pi-5-8gb", country: "ca" }),
  row("product", { url: PRODUCT }),
  row("product", { url: PRODUCT, country: "us" }),
  // an unknown key is a wire field: sent as is (the transport is stubbed below)
  row("product", { slug: "raspberry-pi-5-8gb", color: "x" }),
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

describe("canakit namespace", () => {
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

  it.each(ENDPOINTS)("canakit.%s posts its body", async (method, args, path, body) => {
    await (client.canakit as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/canakit/${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(body);
  });

  it("has every endpoint and no search", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.canakit))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["category", "product"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("canakit is its own namespace and shadows no client member", () => {
    expect(client.canakit.constructor.name).toBe("CanakitNamespace");
    let proto: object | null = Object.getPrototypeOf(client);
    while (proto) {
      expect(Object.getOwnPropertyNames(proto)).not.toContain("canakit");
      proto = Object.getPrototypeOf(proto);
    }
    expect(fetch).not.toHaveBeenCalled();
  });

  it("retries a 503 as usual", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(fail(503)).mockResolvedValueOnce(ok);
    await client.canakit.product({ slug: "raspberry-pi-5-8gb" });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("states the credits, the time and the store and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/canakit.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(2);
    // CANAKIT_CREDIT_COST = 1 on every endpoint in the backend
    expect(flat.match(/Costs 1 credit\./g)?.length).toBe(2);
    expect(flat).toContain("Credits: 1 per call. Failed calls and refused inputs are not charged; a not-found is charged.");
    // the backend TIME const, verbatim: once per method, plus the timeout const doc
    expect(flat.match(/Usually 1 to 5 s; allow 30 s\./g)?.length).toBe(2);
    expect(flat.match(/usually 1 to 5 s; allow 30 s\)/g)?.length).toBe(1);
    expect(flat).toContain("Scavio fetches the public page on request");
    // the route's STORE const, verbatim
    expect(flat).toContain(
      "CanaKit (www.canakit.com, CanaKit's own online store: Raspberry Pi kits and boards, Arduino, electronic kits and parts).",
    );
    expect(flat).toContain("Keyword search is not available: use a category path.");
    // the route's PRICES const, verbatim
    expect(flat).toContain("Prices are as shown on canakit.com, before tax and shipping. Savings are never computed.");
    // category prices are USD only; product us (USD) or ca (CAD)
    expect(flat).toContain('export type CanakitCategoryCountry = "us";');
    expect(flat).toContain('export type CanakitCountry = "us" | "ca";');
    expect(flat).toContain("us (the default): category prices are in USD.");
    expect(flat).toContain("us (the default, prices in USD) or ca (prices in CAD, as canakit.com shows them for Canada).");
    expect(flat).toContain("Prices in USD, or in CAD with country ca.");
    expect(flat).toContain(
      "The store shows no pages, sorting, filters or stock on a category: the whole category is answered at once.",
    );
    expect(flat).toContain("raspberry-pi, arduino, electronic-kits, accessories or categories list subcategories");
    expect(flat).toContain("https://www.canakit.com/raspberry-pi-5 (without a query).");
    expect(flat).toContain("subcategories[].category gives the paths below a category.");
    expect(flat).toContain("An unknown category is a charged 404.");
    expect(flat).toContain("An unknown product is a charged 404.");
    expect(flat).toContain("Stock units, ratings and review texts are not shown by the store.");
    expect(flat).toContain("/** Send slug or url. */");
    expect(flat.match(/Send slug or url\./g)?.length).toBe(3);
    // no language, search, paging, sort, filters or page size
    expect(flat).not.toMatch(/\b(language|query|page|per_page|sort|filters|brand|store_id|zip)\?/);
    // descriptive copy: the store's own prices, labels and flags; no computed savings, no use cases, no fetching
    // method, no partnership, no reason for the missing search
    expect(flat).not.toMatch(
      /\b(ai|browser|render\w*|proxy|proxies|cookies?|official|partner\w*|affiliat\w*|scrap\w*|crawl\w*|harvest\w*|embedded|pool\w*|monitor\w*|mining|resale|resell\w*|flip\w*|upstream|retr(y|ies|ied)|live|alerts?|track\w*|watch|watching|notif\w*|bots?|robots?|geocod\w*|cheapest|real-time|training|rag|grounding|dataset|benchmark\w*|compar\w*|restock\w*|hunt\w*|blocked|xhr|script|hidden|junk|unfair|lawsuits?|vendor|automated|markup|cid|conver\w*|exchange rate|savings? of|you save|true price|real price|holding a space)\b/i,
    );
  });

  it("uses a 30 s floor on every endpoint", () => {
    expect(CANAKIT_TIMEOUT).toBe(30_000);
  });

  it.each(firstOfEach)("canakit.%s raises the request timeout to its floor, never lowers it", async (method, args) => {
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);
    const call = (c: Scavio) => (c.canakit as unknown as Ns)[method]!(args);

    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 10_000 }));
    expect(delays()).toContain(CANAKIT_TIMEOUT);

    spy.mockClear();
    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 300_000 }));
    expect(delays()).toContain(300_000);
    expect(delays()).not.toContain(CANAKIT_TIMEOUT);
    expect(fetch).toHaveBeenCalledTimes(2);
  });
});
