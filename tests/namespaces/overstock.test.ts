import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, OVERSTOCK_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown> | undefined, path: string, body: Record<string, unknown>];

const CATEGORY = "https://www.overstock.com/c/rugs?t=17602";
const PATH = "/c/lighting?t=31087";
const PRODUCT = "https://www.overstock.com/Home-Garden/Alexander-Home-Charlotte-Modern-Ombre-Area-Rug/33416090/product.html";
const row = (method: string, args: Record<string, unknown> | undefined, body?: Record<string, unknown>): Row => [
  method,
  args,
  method,
  body ?? args ?? {},
];
const ENDPOINTS: Row[] = [
  row("category", { url: CATEGORY }),
  row("category", { path: PATH }),
  row("product", { url: PRODUCT }),
  // an unknown key is a wire field: sent as is (the transport is stubbed below)
  row("category", { url: CATEGORY, page: 1 }),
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

describe("overstock namespace", () => {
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

  it.each(ENDPOINTS)("overstock.%s posts its body", async (method, args, path, body) => {
    await (client.overstock as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/overstock/${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(body);
  });

  it("has every endpoint and nothing else", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.overstock))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["category", "product"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("overstock is its own namespace and shadows no client member", () => {
    expect(client.overstock.constructor.name).toBe("OverstockNamespace");
    let proto: object | null = Object.getPrototypeOf(client);
    while (proto) {
      expect(Object.getOwnPropertyNames(proto)).not.toContain("overstock");
      proto = Object.getPrototypeOf(proto);
    }
    expect(fetch).not.toHaveBeenCalled();
  });

  it("retries a 503 as usual", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(fail(503)).mockResolvedValueOnce(ok);
    await client.overstock.product({ url: PRODUCT });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("states the credits, the time and the market and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/overstock.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(2);
    // OVERSTOCK_CREDIT_COST = 1 on every endpoint in the backend
    expect(flat.match(/Costs 1 credit\./g)?.length).toBe(2);
    expect(flat).toContain("Credits: 1 per call. Failed calls and refused inputs are not charged; a not-found is charged.");
    // the backend TIME const, verbatim: once per method, plus the const doc
    expect(flat.match(/Usually 3 to 12 s; allow 60 s\./g)?.length).toBe(2);
    expect(flat.match(/usually 3 to 12 s; allow 60 s\)/g)?.length).toBe(1);
    expect(flat).toContain("Scavio fetches the public page on request");
    // the route's STORE and PRICES consts, verbatim
    expect(flat).toContain("Overstock (overstock.com, the online furniture, rugs and home store): United States, prices in USD.");
    expect(flat).toContain(
      "Prices are as shown on Overstock: the price and, where the page prints one, the struck-through reference price with its type (e.g. MSRP) and the saving as printed. Savings are never computed.",
    );
    expect(flat).toContain("/** Send url or path. */");
    expect(flat.match(/Send url or path\./g)?.length).toBe(3);
    expect(flat).toContain("(/c/<name>?t=<number>)");
    expect(flat).toContain("categories[].url");
    expect(flat).toContain("items[].url");
    expect(flat).toContain("url: string;");
    expect(flat).toContain("Keyword search and later pages are not available.");
    expect(flat).toContain("A link without an item list is a charged 404.");
    expect(flat).toContain("An unknown item is a charged 404.");
    expect(flat).toContain("Review texts are not returned.");
    // no keyword search, page, sort, country or filters option
    expect(flat).not.toMatch(/\b(query|page|sort|country|language|store_id|postcode|zip|per_page|filters|min_price|max_price)\??:/);
    // descriptive copy (terms not read): the site's own prices and lines; no computed savings, no use cases, no
    // fetching method, no partnership
    expect(flat).not.toMatch(
      /\b(ai|browser|render\w*|proxy|proxies|cookies?|session|jquery|official|partner\w*|affiliat\w*|scrap\w*|crawl\w*|harvest\w*|embedded|pool\w*|monitor\w*|mining|resale|resell\w*|flip\w*|upstream|retr(y|ies|ied)|live|alerts?|watch|watching|track\w*|notif\w*|bots?|robots?|geocod\w*|cheapest|real-time|training|rag|grounding|database|dataset|benchmark\w*|restock\w*|launch\w*|faster|drops?|hunt\w*|blocked|xhr|script|hidden|junk|unfair|lawsuits?|vendor|automated|savings? of|true price|real price|deep links?|conver\w*|exchange rate|discount\w*)\b/i,
    );
  });

  it("uses a 60 s floor on every endpoint", () => {
    expect(OVERSTOCK_TIMEOUT).toBe(60_000);
  });

  it.each(firstOfEach)("overstock.%s raises the request timeout to its floor, never lowers it", async (method, args) => {
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);
    const call = (c: Scavio) => (c.overstock as unknown as Ns)[method]!(args);

    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 10_000 }));
    expect(delays()).toContain(OVERSTOCK_TIMEOUT);

    spy.mockClear();
    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 300_000 }));
    expect(delays()).toContain(300_000);
    expect(delays()).not.toContain(OVERSTOCK_TIMEOUT);
    expect(fetch).toHaveBeenCalledTimes(2);
  });
});
