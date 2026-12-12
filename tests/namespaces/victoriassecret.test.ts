import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, VICTORIASSECRET_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const PRODUCT = "https://www.victoriassecret.com/us/vs/bras-catalog/5000000002";
const LISTING = "https://www.victoriassecret.com/us/vs/bras/push-up";
const PUSH_UP = "c7a41272-69c9-4233-88f1-b76770be9149";
const SECTION = "e5f542bf-1d9c-432b-a261-dc392439cc2a";
const TOKEN = "QCj7uobKwm73vuD8q7_f_AxH_jDOQ7AjZjEIcqR7bCyL5vqzAyz2b9G8MsSjZBEP6mi3g41Pq2HI7gBC".repeat(4);
const ENDPOINTS: Row[] = [
  ["search", { query: "hoodie", brand: "pink", sort: "price_asc" }, "search"],
  ["search", { query: "push up bra", country: "ca", filters: { sizes: "34D", brand: ["Body by Victoria", "Adore Me"] } }, "search"],
  ["search", { query: "hoodie", brand: "pink", sort: "price_asc", page_token: TOKEN }, "search"],
  ["product", { id: "5000000002" }, "product"],
  ["product", { id: 5000000002, country: "de" }, "product"],
  ["product", { url: PRODUCT }, "product"],
  ["category", { id: PUSH_UP }, "category"],
  ["category", { id: PUSH_UP, sort: "top_rated", filters: { subbrand: "Body by Victoria" }, country: "de" }, "category"],
  ["category", { id: PUSH_UP, section_id: SECTION, offset: 100 }, "category"],
  ["category", { url: LISTING, brand: "vs" }, "category"],
  ["categories", { brand: "pink" }, "categories"],
  ["stores", { query: "10001" }, "stores"],
  ["stores", { latitude: 34.0522, longitude: -118.2437 }, "stores"],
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

describe("victoriassecret namespace", () => {
  let client: Scavio;

  beforeEach(() => {
    client = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50 });
    vi.stubGlobal("fetch", vi.fn());
    vi.mocked(fetch).mockResolvedValue(ok);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it.each(ENDPOINTS)("victoriassecret.%s posts its body", async (method, args, path) => {
    await (client.victoriassecret as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/victoriassecret/${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(args);
  });

  it("categories needs no options", async () => {
    await client.victoriassecret.categories();
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual({});
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.victoriassecret))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["categories", "category", "product", "search", "stores"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("retries a 503 as usual", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(fail(503)).mockResolvedValueOnce(ok);
    await client.victoriassecret.search({ query: "bra" });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("states the credits, the time and the markets and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/victoriassecret.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(5);
    expect(flat.match(/Costs 1 credit\./g)?.length).toBe(5);
    expect(flat.match(/Usually takes 2 to 10 s; allow 60 s\./g)?.length).toBe(5);
    expect(flat).toContain("Scavio fetches the public page on request");
    expect(flat).toContain("brand vs (Victoria's Secret, the default) or pink (PINK)");
    expect(flat).toContain("Markets: us (default), ca and de, each in its own currency");
    expect(flat).toContain("Prices are as shown by Victoria's Secret in the market's currency");
    expect(flat).toContain("Savings are never computed.");
    expect(flat).toContain("a price sort follows the site's US prices");
    expect(flat).toContain("Rating and reviews are not on the product");
    expect(flat).toContain("A product the site does not have is a charged 404.");
    expect(flat).toContain("A listing the site does not have is a charged 404.");
    expect(flat).toContain("nearest first (up to 15)");
    expect(flat).not.toMatch(
      /\b(browser|render\w*|proxy|proxies|cookies?|official|scrap\w*|crawl\w*|harvest\w*|embedded|pool\w*|monitor\w*|mining|resale|resell\w*|flip\w*|notif\w*|upstream|retr(y|ies|ied)|live|alerts?|track\w*|bots?|geocod\w*|cheapest|real-time|training|rag|grounding|dataset|database|models?|measurements?|restock\w*|drops?|https?)\b/i,
    );
  });

  it.each(firstOfEach)("victoriassecret.%s raises the request timeout, never lowers it", async (method, args) => {
    expect(VICTORIASSECRET_TIMEOUT).toBe(60_000);
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);
    const call = (c: Scavio) => (c.victoriassecret as unknown as Ns)[method]!(args);

    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 10_000 }));
    expect(delays()).toContain(VICTORIASSECRET_TIMEOUT);

    spy.mockClear();
    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
    expect(delays()).toContain(400_000);
    expect(delays()).not.toContain(VICTORIASSECRET_TIMEOUT);
  });
});
