import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, ADORAMA_SEARCH_TIMEOUT, ADORAMA_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>];

const PAGE = "https://www.adorama.com/sony-alpha-a7-iv-mirrorless-camera-body-34mp-full-frame-4k/p/isoa7m4";
const ENDPOINTS: Row[] = [
  ["search", { query: "sony a7 iv", sort: "price_asc", filters: { "Lens Mount": "Sony E" } }],
  [
    "search",
    {
      query: "sony a7 iv",
      category: "Photography/Cameras",
      condition: "used",
      country: "us",
      filters: { Brand: ["Sony", "Sigma"] },
      price_min: 1000,
      price_max: 2000,
      page: 2,
    },
  ],
  ["category", { path: "Audio/Microphones", sort: "rating" }],
  ["category", { url: "https://www.adorama.com/l/Audio/Microphones", condition: "used", page: 3 }],
  ["product", { sku: "ISOA7M4" }],
  ["product", { sku: "ISOA7M4", country: "us" }],
  ["product", { url: PAGE }],
];
const firstOfEach = ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0]) === i);
const FLOOR: Record<string, number> = { search: 180_000, category: 120_000, product: 120_000 };

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

const ok = { ok: true, json: () => Promise.resolve({ data: {} }) } as Response;

describe("adorama namespace", () => {
  let client: Scavio;

  beforeEach(() => {
    client = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50 });
    vi.stubGlobal("fetch", vi.fn());
    vi.mocked(fetch).mockResolvedValue(ok);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it.each(ENDPOINTS)("adorama.%s posts its body", async (method, args) => {
    await (client.adorama as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/adorama/${method}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(args);
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.adorama))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["category", "product", "search"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("states the credits, the times and the store and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/adorama.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(3);
    expect(flat.match(/Costs 1 credit\./g)?.length).toBe(3);
    expect(flat.match(/Usually takes 3 to 20 s, at times about a minute; allow 180 s\./g)?.length).toBe(1);
    expect(flat.match(/Usually takes 2 to 10 s, at times about 25 s; allow 120 s\./g)?.length).toBe(2);
    expect(flat).toContain("Scavio fetches the public page on request");
    expect(flat).toContain("Store: United States (USD).");
    expect(flat).toContain("as shown by Adorama");
    expect(flat).toContain("Savings are never computed.");
    expect(flat).toContain("Adorama shows no unit counts.");
    expect(flat).toContain("When Adorama refuses a request, the answer is an uncharged 502: try again in a little while.");
    expect(flat).toContain("A filter value Adorama did not apply comes back in unmatched_filters.");
    expect(flat).toContain("Words that are exactly an Adorama SKU open that product");
    expect(flat).toContain("A path Adorama does not know is a charged 404.");
    expect(flat).toContain("A SKU Adorama does not know is a charged 404.");
    expect(flat).toContain("(title, text, date; never a reviewer's name)");
    expect(flat).not.toMatch(
      /\b(browser|render\w*|proxy|proxies|cookies?|official|partner\w*|affiliat\w*|scrap\w*|crawl\w*|harvest\w*|embedded|pool\w*|monitor\w*|mining|resale|resell\w*|flip\w*|carts?|checkout|notif\w*|upstream|retr(y|ies|ied)|live|alerts?|track\w*|bots?|snip\w*|bypass\w*|skip\w*|cheapest|real-time|training|rag|grounding|dataset|database|restock\w*|drops?|suggestions?|visitor check)\b/i,
    );
  });

  it.each(firstOfEach)("adorama.%s raises the request timeout, never lowers it", async (method, args) => {
    expect(ADORAMA_SEARCH_TIMEOUT).toBe(180_000);
    expect(ADORAMA_TIMEOUT).toBe(120_000);
    const floor = FLOOR[method]!;
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);
    const call = (c: Scavio) => (c.adorama as unknown as Ns)[method]!(args);

    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 10_000 }));
    expect(delays()).toContain(floor);

    spy.mockClear();
    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
    expect(delays()).toContain(400_000);
    expect(delays()).not.toContain(floor);
  });
});
