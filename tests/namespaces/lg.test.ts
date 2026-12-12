import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, LG_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const PRODUCT = "https://www.lg.com/us/monitors/lg-39gx950b-b-gaming-monitor";
const LISTING = "https://www.lg.com/us/refrigerators";
const ENDPOINTS: Row[] = [
  ["product", { path: "tvs/lg-oled48c6pua-oled-4k-tv" }, "product"],
  ["product", { url: PRODUCT }, "product"],
  ["category", { path: "monitors" }, "category"],
  ["category", { url: LISTING }, "category"],
  ["categories", {}, "categories"],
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

describe("lg namespace", () => {
  let client: Scavio;

  beforeEach(() => {
    client = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50 });
    vi.stubGlobal("fetch", vi.fn());
    vi.mocked(fetch).mockResolvedValue(ok);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it.each(ENDPOINTS)("lg.%s posts its body", async (method, args, path) => {
    await (client.lg as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/lg/${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(args);
  });

  it("has every endpoint and no keyword search", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.lg))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["categories", "category", "product"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("lg is its own namespace and shadows no client member", () => {
    expect(client.lg.constructor.name).toBe("LgNamespace");
    let proto: object | null = Object.getPrototypeOf(client);
    while (proto) {
      expect(Object.getOwnPropertyNames(proto)).not.toContain("lg");
      proto = Object.getPrototypeOf(proto);
    }
  });

  it("categories works with no options", async () => {
    await client.lg.categories();
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe("https://api.scavio.dev/api/v1/lg/categories");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual({});
  });

  it("retries a 503 as usual", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(fail(503)).mockResolvedValueOnce(ok);
    await client.lg.product({ path: "tvs/lg-oled48c6pua-oled-4k-tv" });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("states the credits, the time and the market and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/lg.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(3);
    expect(flat.match(/Costs 1 credit\./g)?.length).toBe(3);
    // the backend TIME const, verbatim
    expect(flat.match(/Usually 2 to 11 s; allow 60 s\./g)?.length).toBe(3);
    expect(flat).toContain("Scavio fetches the public page on request");
    expect(flat).toContain("Market: the US shop (www.lg.com/us), prices in USD");
    expect(flat).toContain("Keyword search is not offered: browse with categories and category.");
    expect(flat).toContain(
      "Prices are as shown by LG in USD: the price it asks now, its MSRP figure and the discount it shows.",
    );
    expect(flat).toContain("Savings are never computed.");
    expect(flat).toContain("LG's own stock code (shown without a ZIP code)");
    expect(flat).toContain("(extended protection, installation, haul-away, TV setup)");
    // LG_PAGE_SIZE 48 in the backend; no paging, sort or filter
    expect(flat).toContain("the listing's first 48 items in LG's own order");
    expect(flat).toContain("LG's listings take no page, sort or filter here.");
    expect(flat).toContain("A bare SKU is not a path.");
    expect(flat).toContain("A page LG does not have is a charged 404.");
    expect(flat).toContain("A path that is not a product listing is a charged 404.");
    expect(flat).not.toMatch(
      /\b(ai|browser|render\w*|proxy|proxies|cookies?|official|partner\w*|affiliat\w*|scrap\w*|crawl\w*|harvest\w*|embedded|pool\w*|monitoring|mining|resale|resell\w*|flip\w*|upstream|retr(y|ies|ied)|live|alerts?|track\w*|bots?|geocod\w*|cheapest|real-time|training|rag|grounding|dataset|database|restock\w*|drops?|third-party|suggestions?|asurion|angi)\b/i,
    );
  });

  it.each(firstOfEach)("lg.%s raises the request timeout, never lowers it", async (method, args) => {
    expect(LG_TIMEOUT).toBe(60_000);
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);
    const call = (c: Scavio) => (c.lg as unknown as Ns)[method]!(args);

    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 10_000 }));
    expect(delays()).toContain(LG_TIMEOUT);

    spy.mockClear();
    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
    expect(delays()).toContain(400_000);
    expect(delays()).not.toContain(LG_TIMEOUT);
  });
});
