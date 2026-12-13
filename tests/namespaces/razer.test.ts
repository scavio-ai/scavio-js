import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, RAZER_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown> | undefined, path: string, body: Record<string, unknown>];

const LINK = "https://www.razer.com/gaming-mice/razer-viper-v3-pro";
const VARIANT = "https://www.razer.com/gaming-mice/razer-viper-v3-pro/RZ01-05120200-R3U1";
const GB = "https://www.razer.com/gb-en/gaming-laptops/razer-blade-16";
// the backend RZ_COUNTRIES
const COUNTRIES = ["us", "ca", "gb", "eu", "au", "sg", "ap", "hk"] as const;
const row = (method: string, args: Record<string, unknown> | undefined, body?: Record<string, unknown>): Row => [
  method,
  args,
  method,
  body ?? args ?? {},
];
const ENDPOINTS: Row[] = [
  row("product", { url: LINK }),
  row("product", { url: LINK, sku: "RZ01-05120200-R3U1" }),
  row("product", { url: VARIANT, country: "us" }),
  row("product", { url: GB }),
  row("product", { url: "gaming-mice/razer-viper-v3-pro", country: "au" }),
  row("product", { url: LINK, sku: "RZ01-05120100-R3U1", country: "ca" }),
  ...COUNTRIES.map((country) => row("product", { url: LINK, country })),
  // an unknown key is a wire field: sent as is (the transport is stubbed below)
  row("product", { url: LINK, color: "x" }),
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

describe("razer namespace", () => {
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

  it.each(ENDPOINTS)("razer.%s posts its body", async (method, args, path, body) => {
    await (client.razer as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/razer/${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(body);
  });

  it("has the one endpoint and no search or category", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.razer))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["product"]);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("razer is its own namespace and shadows no client member", () => {
    expect(client.razer.constructor.name).toBe("RazerNamespace");
    let proto: object | null = Object.getPrototypeOf(client);
    while (proto) {
      expect(Object.getOwnPropertyNames(proto)).not.toContain("razer");
      proto = Object.getPrototypeOf(proto);
    }
    expect(fetch).not.toHaveBeenCalled();
  });

  it("retries a 503 as usual", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(fail(503)).mockResolvedValueOnce(ok);
    await client.razer.product({ url: LINK });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("states the credits, the time and the store and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/razer.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(1);
    // RAZER_CREDIT_COST = 1 in the backend
    expect(flat.match(/Costs 1 credit\./g)?.length).toBe(1);
    expect(flat).toContain("Credits: 1 per call. Failed calls and refused inputs are not charged; a not-found is charged.");
    // the backend TIME const, verbatim: once in the method, plus the timeout const doc
    expect(flat.match(/Usually 2 to 10 s; allow 45 s\./g)?.length).toBe(1);
    expect(flat.match(/usually 2 to 10 s; allow 45 s\)/g)?.length).toBe(1);
    expect(flat).toContain("Scavio fetches the public page on request");
    // the route's STORE const, verbatim
    expect(flat).toContain(
      "Razer Store (www.razer.com, Razer's own online store: gaming mice, keyboards, headsets, laptops, chairs and accessories).",
    );
    expect(flat).toContain("Keyword search and category listings are not available: use a product link.");
    // the route's PRICES const, verbatim
    expect(flat).toContain(
      "Prices are as shown on razer.com; a sale price comes with the store's regular price as was_price. Savings are never computed.",
    );
    expect(flat).toContain('export type RazerCountry = "us" | "ca" | "gb" | "eu" | "au" | "sg" | "ap" | "hk";');
    expect(
      flat.match(
        /The storefront: us \(USD, the default\), ca \(CAD\), gb \(GBP\), eu \(EUR\), au \(AUD\), sg \(SGD\), ap \(Asia-Pacific, NZD\) or hk \(HKD\), all in English\./g,
      )?.length,
    ).toBe(2);
    expect(flat).toContain("A link from one of these storefronts (e.g. /gb-en/...) sets it by itself.");
    expect(flat).toContain("  url: string;");
    expect(flat).toContain("sku?: string;");
    expect(flat).toContain("country?: RazerCountry;");
    expect(flat).toContain("or its path (e.g. gaming-mice/razer-viper-v3-pro).");
    expect(flat).toContain("variants[].url gives each variant's own link.");
    expect(flat).toContain("as variants[].sku gives it");
    expect(flat).toContain("SKUs differ by storefront.");
    expect(flat).toContain("Prices shown to members are never returned as a price: vip_only flags them.");
    expect(flat).toContain("Stock units, review counts and review texts are not returned.");
    expect(flat).toContain("An unknown product, or a sku the page does not list, is a charged 404.");
    // no language, search, paging, sort, filters or store
    expect(flat).not.toMatch(/\b(language|query|page|per_page|sort|filters|brand|store_id|zip|slug|category|model_code)\?/);
    // descriptive copy: the store's own prices, labels and flags; no computed savings, no use cases, no fetching
    // method, no partnership, no reason for the missing search, no award or ranking line, no edition named after a
    // person, no launch or early-access pitch
    expect(flat).not.toMatch(
      /\b(ai|browser|render\w*|proxy|proxies|cookies?|official|partner\w*|affiliat\w*|scrap\w*|crawl\w*|harvest\w*|embedded|pool\w*|monitoring|mining|resale|resell\w*|flip\w*|upstream|retr(y|ies|ied)|live|alerts?|track\w*|watch|watching|notif\w*|bots?|robots?|geocod\w*|cheapest|real-time|training|rag|grounding|dataset|benchmark\w*|compar\w*|restock\w*|drops?|launch\w*|hunt\w*|blocked|xhr|script|hidden|junk|unfair|lawsuits?|vendor|automated|markup|conver\w*|exchange rate|savings? of|you save|true price|real price|awards?|top-rated|rated #?1|ranked|prosettings|faker|sentinels)\b/i,
    );
  });

  it("uses a 45 s floor", () => {
    expect(RAZER_TIMEOUT).toBe(45_000);
  });

  it("razer.product raises the request timeout to its floor, never lowers it", async () => {
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);

    await new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 10_000 }).razer.product({ url: LINK });
    expect(delays()).toContain(RAZER_TIMEOUT);

    spy.mockClear();
    await new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 300_000 }).razer.product({ url: LINK });
    expect(delays()).toContain(300_000);
    expect(delays()).not.toContain(RAZER_TIMEOUT);
    expect(fetch).toHaveBeenCalledTimes(2);
  });
});
