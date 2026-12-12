import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, SCAN_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const LISTING = "https://www.scan.co.uk/shop/gaming/gpu-nvidia-gaming/geforce-rtx-5070-graphics-cards";
const PRODUCT =
  "https://www.scan.co.uk/products/asus-prime-nvidia-geforce-rtx-5070-oc-12gb-gddr7-ray-tracing-graphics-card-dlss-4-6144-core-2587-mhz";
const ENDPOINTS: Row[] = [
  ["search", { query: "rtx 5070", sort: "price_asc", page_size: 20 }, "search"],
  [
    "search",
    { query: "rtx 5070", brand: ["ASUS", "MSI"], in_stock: true, price_min: 500, price_max: 999.99, page: 2 },
    "search",
  ],
  ["category", { path: "gaming/gpu-nvidia-gaming/geforce-rtx-5070-graphics-cards" }, "category"],
  [
    "category",
    { path: "todayonly", brand: "ASUS", in_stock: false, sort: "brand", page: 3, page_size: 100 },
    "category",
  ],
  ["category", { url: LISTING }, "category"],
  ["product", { id: "LN156892" }, "product"],
  ["product", { url: PRODUCT }, "product"],
  ["suggestions", { query: "rtx 5070" }, "suggestions"],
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

describe("scan namespace", () => {
  let client: Scavio;

  beforeEach(() => {
    client = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50 });
    vi.stubGlobal("fetch", vi.fn());
    vi.mocked(fetch).mockResolvedValue(ok);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it.each(ENDPOINTS)("scan.%s posts its body", async (method, args, path) => {
    await (client.scan as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/scan/${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(args);
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.scan))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["category", "product", "search", "suggestions"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("is its own namespace", () => {
    expect(client.scan.constructor.name).toBe("ScanNamespace");
  });

  it("retries a 503 as usual", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(fail(503)).mockResolvedValueOnce(ok);
    await client.scan.search({ query: "rtx 5070" });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("states the credits, the time and the store and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/scan.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(4);
    expect(flat.match(/Costs 1 credit\./g)?.length).toBe(4);
    // the backend TIME const, verbatim
    expect(flat.match(/Usually 2 to 8 s; allow 60 s\./g)?.length).toBe(4);
    expect(flat).toContain("Scavio fetches the public page on request");
    expect(flat).toContain(
      "Scan is www.scan.co.uk (UK store: PC components, graphics cards, laptops, pro audio; GBP including VAT); there is no country option.",
    );
    expect(flat).toContain(
      "sort (the store's own sort menu), brand, in-stock and price narrowing, page and page_size are applied by Scavio over that full list.",
    );
    expect(flat).toContain("Prices are as shown by Scan in GBP including VAT");
    expect(flat).toContain("Scavio never computes a saving.");
    expect(flat).toContain("Every price field is null when Scan shows no price for an item.");
    expect(flat).toContain("Scan shows no unit counts.");
    expect(flat).toContain("One brand or a list (up to 10)");
    expect(flat).toContain("Rows a page, up to 100 (default 50).");
    expect(flat).toContain("A product the store does not have is a charged 404.");
    expect(flat).toContain("Review texts are not returned.");
    expect(flat).not.toMatch(/\bcountry\?:/);
    expect(flat).not.toMatch(
      /\b(ai|browser|render\w*|proxy|proxies|cookies?|official|partner\w*|affiliat\w*|scrap\w*|crawl\w*|harvest\w*|embedded|pool\w*|monitoring|mining|resale|resell\w*|flip\w*|upstream|retr(y|ies|ied)|live|alerts?|track\w*|bots?|geocod\w*|cheapest|real-time|training|rag|grounding|dataset|database|restock\w*|drops?|third-party|reviewers?|popularity|ex-vat|scrapedo|scrape\.do)\b/i,
    );
  });

  it.each(firstOfEach)("scan.%s raises the request timeout, never lowers it", async (method, args) => {
    expect(SCAN_TIMEOUT).toBe(60_000);
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);
    const call = (c: Scavio) => (c.scan as unknown as Ns)[method]!(args);

    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 10_000 }));
    expect(delays()).toContain(SCAN_TIMEOUT);

    spy.mockClear();
    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
    expect(delays()).toContain(400_000);
    expect(delays()).not.toContain(SCAN_TIMEOUT);
  });
});
