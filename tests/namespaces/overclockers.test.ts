import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, OVERCLOCKERS_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const LISTING = "https://www.overclockers.co.uk/deals/bundle-deals";
const PRODUCT =
  "https://www.overclockers.co.uk/msi-geforce-rtx-5070-ventus-2x-oc-12gb-gddr7-pci-express-graphics-card/GRA-MSI-04633.html";
const ENDPOINTS: Row[] = [
  ["search", { query: "rtx 5070", sort: "price_asc" }, "search"],
  [
    "search",
    {
      query: "rtx 5070",
      filters: { brand: ["ASUS", "Western Digital"], availabilityStatus: "in-stock" },
      price_min: 500,
      price_max: 999.99,
      promotion: "0077",
      page: 2,
    },
    "search",
  ],
  ["category", { path: "pc-components/graphics-cards" }, "category"],
  [
    "category",
    { path: "pc-components/graphics-cards", query: "rtx 5070", filters: { brand: "MSI" }, sort: "best_selling", page: 3 },
    "category",
  ],
  ["category", { url: LISTING }, "category"],
  ["product", { id: "GRA-MSI-04633" }, "product"],
  ["product", { url: PRODUCT }, "product"],
  ["suggestions", { query: "rtx" }, "suggestions"],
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

describe("overclockers namespace", () => {
  let client: Scavio;

  beforeEach(() => {
    client = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50 });
    vi.stubGlobal("fetch", vi.fn());
    vi.mocked(fetch).mockResolvedValue(ok);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it.each(ENDPOINTS)("overclockers.%s posts its body", async (method, args, path) => {
    await (client.overclockers as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/overclockers/${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(args);
  });

  it("categories needs no options", async () => {
    await client.overclockers.categories();
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual({});
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.overclockers))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["categories", "category", "product", "search", "suggestions"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("retries a 503 as usual", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(fail(503)).mockResolvedValueOnce(ok);
    await client.overclockers.search({ query: "rtx 5070" });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("states the credits, the time and the store and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/overclockers.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(5);
    expect(flat.match(/Costs 1 credit\./g)?.length).toBe(5);
    expect(flat.match(/Usually takes 2 to 8 s; allow 60 s\./g)?.length).toBe(5);
    expect(flat).toContain("Scavio fetches the public page on request");
    expect(flat).toContain(
      "Store: Overclockers UK, www.overclockers.co.uk (United Kingdom, GBP including VAT); there is no country option.",
    );
    expect(flat).toContain("Prices are as shown by Overclockers UK in GBP including VAT");
    expect(flat).toContain("Scavio never computes a saving.");
    expect(flat).toContain("the store shows no unit counts.");
    expect(flat).toContain("A product the store does not have is a charged 404.");
    expect(flat).toContain("Review texts are not returned.");
    expect(flat).not.toMatch(/\bcountry\?:/);
    expect(flat).not.toMatch(
      /\b(ai|browser|render\w*|proxy|proxies|cookies?|official|partner\w*|affiliat\w*|scrap\w*|crawl\w*|harvest\w*|embedded|pool\w*|monitoring|mining|resale|resell\w*|flip\w*|upstream|retr(y|ies|ied)|live|alerts?|track\w*|bots?|geocod\w*|cheapest|real-time|training|rag|grounding|dataset|database|restock\w*|drops?|configurator|third-party|reviewers?)\b/i,
    );
  });

  it.each(firstOfEach)("overclockers.%s raises the request timeout, never lowers it", async (method, args) => {
    expect(OVERCLOCKERS_TIMEOUT).toBe(60_000);
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);
    const call = (c: Scavio) => (c.overclockers as unknown as Ns)[method]!(args);

    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 10_000 }));
    expect(delays()).toContain(OVERCLOCKERS_TIMEOUT);

    spy.mockClear();
    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
    expect(delays()).toContain(400_000);
    expect(delays()).not.toContain(OVERCLOCKERS_TIMEOUT);
  });
});
