import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, SPARKFUN_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown> | undefined, path: string, body: Record<string, unknown>];

const PRODUCT = "https://www.sparkfun.com/sparkfun-rtk-facet.html";
const CATEGORY_LINK = "https://www.sparkfun.com/gnss.html";
const row = (method: string, args: Record<string, unknown> | undefined, body?: Record<string, unknown>): Row => [
  method,
  args,
  method,
  body ?? args ?? {},
];
const ENDPOINTS: Row[] = [
  row("search", { query: "temperature sensor" }),
  row("search", { query: "temperature sensor", page: 2, per_page: 48, sort: "price_asc" }),
  row("search", { query: "qwiic oled", filters: ["sf_global_qwiic_connector=8262", "sf_our_brands=5815"], country: "us" }),
  row("search", { query: "arduino", filters: "sf_original_product=1", sort: "newest" }),
  row("category", { category: "gnss" }),
  row("category", { category: "sensors/environmental-sensors/temperature", sort: "position", per_page: 12, page: 3 }),
  row("category", { category: CATEGORY_LINK, filters: ["sf_gnss_module=6053"], sort: "price_desc" }),
  row("product", { slug: "temperature-sensor-high-temperature-waterproof-ds18b20" }),
  row("product", { url: PRODUCT }),
  row("product", { slug: "arduino-uno-r3", country: "us" }),
  // an unknown key is a wire field: sent as is (the transport is stubbed below)
  row("product", { slug: "arduino-uno-r3", variant: "x" }),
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

describe("sparkfun namespace", () => {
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

  it.each(ENDPOINTS)("sparkfun.%s posts its body", async (method, args, path, body) => {
    await (client.sparkfun as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/sparkfun/${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(body);
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.sparkfun))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["category", "product", "search"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("sparkfun is its own namespace and shadows no client member", () => {
    expect(client.sparkfun.constructor.name).toBe("SparkfunNamespace");
    let proto: object | null = Object.getPrototypeOf(client);
    while (proto) {
      expect(Object.getOwnPropertyNames(proto)).not.toContain("sparkfun");
      proto = Object.getPrototypeOf(proto);
    }
    expect(fetch).not.toHaveBeenCalled();
  });

  it("retries a 503 as usual", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(fail(503)).mockResolvedValueOnce(ok);
    await client.sparkfun.product({ slug: "arduino-uno-r3" });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("states the credits, the time and the store and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/sparkfun.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(3);
    // SPARKFUN_CREDIT_COST = 1 on every endpoint in the backend
    expect(flat.match(/Costs 1 credit\./g)?.length).toBe(3);
    expect(flat).toContain("Credits: 1 per call. Failed calls and refused inputs are not charged; a not-found is charged.");
    expect(flat).toContain("Words SparkFun matches nothing for answer no_match true with no items.");
    // the backend TIME const, verbatim: once per method, plus the timeout const doc
    expect(flat.match(/Usually 2 to 10 s; allow 60 s\./g)?.length).toBe(3);
    expect(flat.match(/usually 2 to 10 s; allow 60 s\)/g)?.length).toBe(1);
    expect(flat).toContain("Scavio fetches the public page on request");
    expect(flat).toContain("One US store, prices in USD.");
    expect(flat).toContain(
      "Prices are as shown by SparkFun: the price, the struck regular price next to a special price and the lowest quantity price it shows (As low as). Savings are never computed.",
    );
    expect(flat).toContain('export type SparkfunCountry = "us";');
    expect(flat).toContain("export type SparkfunPerPage = 12 | 24 | 36 | 48;");
    expect(flat).toContain("Optional: us (SparkFun's online store is one US store, prices in USD).");
    // SF_MAX_PAGE 200, SF_PAGE_SIZES 12 / 24 / 36 / 48 (24 default), SF_MAX_FILTERS 8
    expect(flat).toContain("Page number (default 1, up to 200).");
    expect(flat).toContain("Items a page: 12, 24, 36, 48 (default 24), the sizes of SparkFun's own items-per-page menu.");
    expect(flat).toContain("Up to 8 filter ids as facets[].values[].id gives them (a list or comma-separated)");
    expect(flat).toContain("Several values of one facet match any of them.");
    expect(flat).toContain(
      "One of relevance, name_asc, name_desc, price_asc, price_desc, newest, oldest (default relevance): the sorts of SparkFun's own sort menu (newest / oldest by release date).",
    );
    expect(flat).toContain(
      "One of position, name_asc, name_desc, price_asc, price_desc, newest, oldest (default position, SparkFun's own category order): the sorts of SparkFun's own sort menu.",
    );
    expect(src).toMatch(/export type SparkfunSearchSort =\s*\| "relevance"/);
    expect(src).toMatch(/export type SparkfunCategorySort =\s*\| "position"/);
    expect(flat).toContain("An unknown category is a charged 404.");
    expect(flat).toContain("An unknown product is a charged 404.");
    expect(flat).toContain("A retired product shows no price and every price field is null.");
    expect(flat).toContain("SparkFun shows no stock count.");
    expect(flat).toContain("/** Send slug or url. */");
    expect(flat).not.toContain("language");
    // descriptive copy: a stock label is the label shown, never restock alerts, tracking or watching; no use cases, no
    // fetching method, no partnership
    expect(flat).not.toMatch(
      /\b(ai|browser|render\w*|proxy|proxies|cookies?|official|partner\w*|affiliat\w*|scrap\w*|crawl\w*|harvest\w*|embedded|pool\w*|monitoring|mining|resale|resell\w*|flip\w*|upstream|retr(y|ies|ied)|live|alerts?|track\w*|watch\w*|notif\w*|bots?|robots?|geocod\w*|cheapest|real-time|training|rag|grounding|dataset|benchmark\w*|comparisons?|restock\w*|hunt\w*|suggestions?|blocked|xhr|script|hidden|junk|unfair|lawsuits?|magento|vendor)\b/i,
    );
  });

  it("uses a 60 s floor on every endpoint", () => {
    expect(SPARKFUN_TIMEOUT).toBe(60_000);
  });

  it.each(firstOfEach)("sparkfun.%s raises the request timeout to its floor, never lowers it", async (method, args) => {
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);
    const call = (c: Scavio) => (c.sparkfun as unknown as Ns)[method]!(args);

    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 10_000 }));
    expect(delays()).toContain(SPARKFUN_TIMEOUT);

    spy.mockClear();
    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 300_000 }));
    expect(delays()).toContain(300_000);
    expect(delays()).not.toContain(SPARKFUN_TIMEOUT);
    expect(fetch).toHaveBeenCalledTimes(2);
  });
});
