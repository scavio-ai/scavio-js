import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, SAMSUNG_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown> | undefined, path: string, body: Record<string, unknown>];

const BUY = "https://www.samsung.com/us/smartphones/galaxy-s26-ultra/buy/";
const MODEL = "https://www.samsung.com/us/tvs/qled-tv/65-inch-neo-qled-4k-qn90h-sku-qn65qn90hafxza/";
const row = (method: string, args: Record<string, unknown> | undefined, body?: Record<string, unknown>): Row => [
  method,
  args,
  method,
  body ?? args ?? {},
];
const ENDPOINTS: Row[] = [
  row("product", { url: BUY }),
  row("product", { url: BUY, model_code: "SM-S948UZKFXAA" }),
  row("product", { url: MODEL, country: "us" }),
  row("product", { url: "smartphones/galaxy-s26-ultra/buy" }),
  row("product", { url: BUY, model_code: "SM-S948UZVEXAA", country: "us" }),
  // an unknown key is a wire field: sent as is (the transport is stubbed below)
  row("product", { url: BUY, color: "x" }),
];

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

const ok = { ok: true, json: () => Promise.resolve({ data: {} }) } as Response;
const fail = (status: number) =>
  ({
    ok: false,
    status,
    headers: new Headers({ "Retry-After": "0" }),
    json: () => Promise.resolve({ error: "Data source temporarily unavailable." }),
  }) as Response;

describe("samsung namespace", () => {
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

  it.each(ENDPOINTS)("samsung.%s posts its body", async (method, args, path, body) => {
    await (client.samsung as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/samsung/${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(body);
  });

  it("has the one endpoint and no search or category", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.samsung))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["product"]);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("samsung is its own namespace and shadows no client member", () => {
    expect(client.samsung.constructor.name).toBe("SamsungNamespace");
    let proto: object | null = Object.getPrototypeOf(client);
    while (proto) {
      expect(Object.getOwnPropertyNames(proto)).not.toContain("samsung");
      proto = Object.getPrototypeOf(proto);
    }
    expect(fetch).not.toHaveBeenCalled();
  });

  it("retries a 503 as usual", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(fail(503)).mockResolvedValueOnce(ok);
    await client.samsung.product({ url: BUY });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("states the credits, the time and the store and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/samsung.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(1);
    // SAMSUNG_CREDIT_COST = 1 in the backend
    expect(flat.match(/Costs 1 credit\./g)?.length).toBe(1);
    expect(flat).toContain("Credits: 1 per call. Failed calls and refused inputs are not charged; a not-found is charged.");
    // the backend TIME const, verbatim: once in the method, plus the timeout const doc
    expect(flat.match(/Usually 2 to 10 s; allow 45 s\./g)?.length).toBe(1);
    expect(flat.match(/usually 2 to 10 s; allow 45 s\)/g)?.length).toBe(1);
    expect(flat).toContain("Scavio fetches the public page on request");
    // the route's STORE const, verbatim
    expect(flat).toContain(
      "Samsung US Store (www.samsung.com/us, Samsung's own US online store: phones, tablets, watches, TVs, monitors, appliances).",
    );
    expect(flat).toContain("Keyword search and category listings are not available: use a product link.");
    // the route's PRICES const, verbatim
    expect(flat).toContain("Prices are as shown on samsung.com/us, before tax and trade-in. Savings are never computed.");
    expect(flat).toContain('export type SamsungCountry = "us";');
    expect(flat.match(/us \(the default; no other market is offered\): prices are in USD\./g)?.length).toBe(2);
    expect(flat).toContain("  url: string;");
    expect(flat).toContain("model_code?: string;");
    expect(flat).toContain("or its path after /us/ (e.g. smartphones/galaxy-s26-ultra/buy).");
    expect(flat).toContain("variants[].url gives each model's own link.");
    expect(flat).toContain("as variants[].model_code gives it");
    expect(flat).toContain("Trade-in and financing appear as the store's own banner text, never as the device price.");
    expect(flat).toContain("Stock units and review texts are not returned.");
    expect(flat).toContain("A link Samsung now sends to a newer model answers that model with redirected true.");
    expect(flat).toContain("An unknown product, or a model_code the page does not list, is a charged 404.");
    // no language, search, paging, sort, filters or store
    expect(flat).not.toMatch(/\b(language|query|page|per_page|sort|filters|brand|store_id|zip|slug|category)\?/);
    // descriptive copy: the store's own prices, labels, flags and banner text; no computed savings, no use cases, no
    // fetching method, no partnership, no reason for the missing search, no award
    expect(flat).not.toMatch(
      /\b(ai|browser|render\w*|proxy|proxies|cookies?|official|partner\w*|affiliat\w*|scrap\w*|crawl\w*|harvest\w*|embedded|pool\w*|monitoring|mining|resale|resell\w*|flip\w*|upstream|retr(y|ies|ied)|live|alerts?|track\w*|watch|watching|notif\w*|bots?|robots?|geocod\w*|cheapest|real-time|training|rag|grounding|dataset|benchmark\w*|compar\w*|restock\w*|hunt\w*|blocked|xhr|script|hidden|junk|unfair|lawsuits?|vendor|automated|markup|cid|conver\w*|exchange rate|savings? of|you save|true price|real price|holding a space|awards?|top-rated|consumer reports?)\b/i,
    );
  });

  it("uses a 45 s floor", () => {
    expect(SAMSUNG_TIMEOUT).toBe(45_000);
  });

  it("samsung.product raises the request timeout to its floor, never lowers it", async () => {
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);

    await new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 10_000 }).samsung.product({ url: BUY });
    expect(delays()).toContain(SAMSUNG_TIMEOUT);

    spy.mockClear();
    await new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 300_000 }).samsung.product({ url: BUY });
    expect(delays()).toContain(300_000);
    expect(delays()).not.toContain(SAMSUNG_TIMEOUT);
    expect(fetch).toHaveBeenCalledTimes(2);
  });
});
