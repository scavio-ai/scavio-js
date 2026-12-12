import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, MSI_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const LISTING = "https://us-store.msi.com/Sale/LAST-CHANCE-CLEARANCE/Laptop-Deals";
const PRODUCT = "https://us-store.msi.com/MAG-271QPX-QD-OLED";
const ENDPOINTS: Row[] = [
  ["search", { query: "rtx 5070", sort: "price_desc" }, "search"],
  ["search", { query: "MAG 271QPX", page: 2, page_size: 100 }, "search"],
  ["category", { path: "Laptops/Gaming-Series/Stealth-GS-Series" }, "category"],
  [
    "category",
    { path: "Laptops/Gaming-Series/Stealth-GS-Series", filters: ["158", 21], sort: "price_asc", page: 2, page_size: 60 },
    "category",
  ],
  ["category", { url: LISTING }, "category"],
  ["product", { id: "2134" }, "product"],
  ["product", { id: 2134 }, "product"],
  ["product", { id: "SKU_2134" }, "product"],
  ["product", { url: PRODUCT }, "product"],
  ["reviews", { id: "2134" }, "reviews"],
  ["reviews", { id: 2134, page: 2 }, "reviews"],
  ["suggestions", { query: "stealth" }, "suggestions"],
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

describe("msi namespace", () => {
  let client: Scavio;

  beforeEach(() => {
    client = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50 });
    vi.stubGlobal("fetch", vi.fn());
    vi.mocked(fetch).mockResolvedValue(ok);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it.each(ENDPOINTS)("msi.%s posts its body", async (method, args, path) => {
    await (client.msi as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/msi/${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(args);
  });

  it("categories needs no options", async () => {
    await client.msi.categories();
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual({});
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.msi))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["categories", "category", "product", "reviews", "search", "suggestions"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("retries a 503 as usual", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(fail(503)).mockResolvedValueOnce(ok);
    await client.msi.search({ query: "rtx 5070" });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("states the credits, the time and the store and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/msi.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(6);
    expect(flat.match(/Costs 1 credit\./g)?.length).toBe(6);
    expect(flat.match(/Usually takes 1 to 5 s \(up to about 15 s for 100 rows a page\); allow 60 s\./g)?.length).toBe(6);
    expect(flat).toContain("Scavio fetches the public page on request");
    expect(flat).toContain("Store: the MSI store, us-store.msi.com (United States, USD); there is no country option.");
    expect(flat).toContain("Prices are as shown by the MSI store in USD");
    expect(flat).toContain("Scavio never computes a saving.");
    expect(flat).toContain("available is true when the store shows its buy button");
    expect(flat).toContain("A product the store does not have is a charged 404.");
    expect(flat).toContain("Reviewer names are not returned.");
    expect(flat).not.toMatch(/\bcountry\?:/);
    expect(flat).not.toMatch(
      /\b(ai|browser|render\w*|proxy|proxies|cookies?|official|partner\w*|affiliat\w*|scrap\w*|crawl\w*|harvest\w*|embedded|pool\w*|monitoring|mining|resale|resell\w*|flip\w*|upstream|retr(y|ies|ied)|live|alerts?|track\w*|bots?|geocod\w*|cheapest|real-time|training|rag|grounding|dataset|database|restock\w*|drops?|rebates?|configurator)\b/i,
    );
  });

  it.each(firstOfEach)("msi.%s raises the request timeout, never lowers it", async (method, args) => {
    expect(MSI_TIMEOUT).toBe(60_000);
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);
    const call = (c: Scavio) => (c.msi as unknown as Ns)[method]!(args);

    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 10_000 }));
    expect(delays()).toContain(MSI_TIMEOUT);

    spy.mockClear();
    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
    expect(delays()).toContain(400_000);
    expect(delays()).not.toContain(MSI_TIMEOUT);
  });
});
