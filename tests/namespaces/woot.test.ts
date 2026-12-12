import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, WOOT_TIMEOUT, WOOT_LISTING_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const OFFER = "https://electronics.woot.com/offers/thrustmaster-sol-r1-flight-joystick-10";
const SHIRT = "https://shirt.woot.com/offers/some-shirt-slug";
const EVENT = "https://sport.woot.com/plus/smartwool-socks-apparel";
const ENDPOINTS: Row[] = [
  ["offer", { slug: "6pk-dove-men-care-invisible-dry-spray-150ml-3" }, "offer"],
  ["offer", { url: OFFER }, "offer"],
  ["offer", { url: SHIRT }, "offer"],
  ["event", { slug: "best-of-woot-22" }, "event"],
  ["event", { url: EVENT }, "event"],
  ["clearance", {}, "clearance"],
  ["category", { category: "electronics" }, "category"],
  ["category", { category: "electronics", subcategory: "headphones", sort: "discount", page: 2 }, "category"],
  ["events", { category: "electronics" }, "events"],
];
const firstOfEach = ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0]) === i);
// The two backend time consts: TIME on offer / event / clearance, TIME_LISTING on category / events.
const FLOOR: Record<string, number> = {
  offer: WOOT_TIMEOUT,
  event: WOOT_TIMEOUT,
  clearance: WOOT_TIMEOUT,
  category: WOOT_LISTING_TIMEOUT,
  events: WOOT_LISTING_TIMEOUT,
};

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

const ok = { ok: true, json: () => Promise.resolve({ data: {} }) } as Response;
const fail = (status: number) =>
  ({
    ok: false,
    status,
    headers: new Headers({ "Retry-After": "0" }),
    json: () => Promise.resolve({ error: "Data source temporarily unavailable." }),
  }) as Response;

describe("woot namespace", () => {
  let client: Scavio;

  beforeEach(() => {
    client = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50 });
    vi.stubGlobal("fetch", vi.fn());
    vi.mocked(fetch).mockResolvedValue(ok);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it.each(ENDPOINTS)("woot.%s posts its body", async (method, args, path) => {
    await (client.woot as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/woot/${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(args);
  });

  it("has every endpoint and no keyword search", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.woot))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["category", "clearance", "event", "events", "offer"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("woot is its own namespace and shadows no client member", () => {
    expect(client.woot.constructor.name).toBe("WootNamespace");
    expect(client.woot).not.toBe(client.woolworths as unknown);
    let proto: object | null = Object.getPrototypeOf(client);
    while (proto) {
      expect(Object.getOwnPropertyNames(proto)).not.toContain("woot");
      proto = Object.getPrototypeOf(proto);
    }
  });

  it("clearance works with no options", async () => {
    await client.woot.clearance();
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe("https://api.scavio.dev/api/v1/woot/clearance");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual({});
  });

  it("retries a 503 as usual", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(fail(503)).mockResolvedValueOnce(ok);
    await client.woot.offer({ slug: "best-of-woot-22" });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("states the credits, both times and the market and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/woot.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(5);
    expect(flat.match(/Costs 1 credit\./g)?.length).toBe(5);
    // the backend TIME and TIME_LISTING consts, verbatim: 3 + 1 (WOOT_TIMEOUT doc) and 2 + 1 (WOOT_LISTING_TIMEOUT doc)
    expect(flat.match(/Usually 2 to 18 s; allow 60 s\./g)?.length).toBe(3);
    expect(flat.match(/usually 2 to 18 s; allow 60 s\)/g)?.length).toBe(1);
    expect(flat.match(/Usually 8 to 40 s; allow 150 s\./g)?.length).toBe(2);
    expect(flat.match(/usually 8 to 40 s; allow 150 s\)/g)?.length).toBe(1);
    expect(flat).toContain("Scavio fetches the public page on request");
    expect(flat).toContain("Woot sells in the US only: prices in USD");
    expect(flat).toContain("Keyword search does not exist on Woot: browse with category, events and event.");
    expect(flat).toContain(
      'Prices are as shown by Woot: the price asked now and the price Woot labels "Reference Price", which Woot says may not be the prevailing market price.',
    );
    expect(flat).toContain("Savings are never computed.");
    expect(flat).toContain("never above the purchase limit when checked, so they are not stock counts.");
    // WOOT_PAGE_SIZE 12 and WOOT_MAX_PAGE 500 in the backend
    expect(flat).toContain("listing (12 offers) in one of the site's five sorts");
    expect(flat).toContain("Page of 12 offers, 1 to 500 (default 1).");
    expect(flat).toContain("the first 24 clearance offers the page shows");
    expect(flat).toContain("Clearance takes no page: later items are not offered.");
    expect(flat).toContain("An offer Woot does not have is a charged 404.");
    expect(flat).toContain("An event Woot does not have is a charged 404.");
    expect(flat).toContain("A subcategory the category does not list is a charged 404 naming the ones it does.");
    expect(flat).toContain('"home" | "electronics" | "computers" | "tools" | "sport" | "grocery"');
    expect(flat).toContain('"bestselling" | "discount" | "newest" | "price_asc" | "price_desc"');
    expect(flat).not.toMatch(
      /\b(ai|browser|render\w*|proxy|proxies|cookies?|official|partner\w*|affiliat\w*|scrap\w*|crawl\w*|harvest\w*|embedded|pool\w*|monitoring|mining|resale|resell\w*|flip\w*|upstream|retr(y|ies|ied)|live|alerts?|track\w*|bots?|geocod\w*|cheapest|real-time|training|rag|grounding|dataset|database|restock\w*|drops?|third-party|suggestions?|super|amazon-owned|owned by|you save)\b/i,
    );
  });

  it("uses a 60 s floor on offer, event, clearance and a 150 s floor on category, events", () => {
    expect(WOOT_TIMEOUT).toBe(60_000);
    expect(WOOT_LISTING_TIMEOUT).toBe(150_000);
  });

  it.each(firstOfEach)("woot.%s raises the request timeout to its floor, never lowers it", async (method, args) => {
    const floor = FLOOR[method]!;
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);
    const call = (c: Scavio) => (c.woot as unknown as Ns)[method]!(args);

    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 10_000 }));
    expect(delays()).toContain(floor);

    // 100 s: kept on the 60 s endpoints, raised to 150 s on the listings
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
