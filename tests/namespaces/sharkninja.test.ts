import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, SHARKNINJA_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const P = (seg: string) => `/api/v1/sharkninja/${seg}`;
const PID = "AF181";
const URL_US = "https://www.sharkninja.com/ninja-air-fryer-pro-xl-6-in-1/AF181.html";
const DE_PID = "DZ300EU";
const REVIEW_PID = "BC151WH";
const CAT = "/kitchen/small-kitchen-appliances";
const CAT_URL = "https://www.sharkninja.com/vacuums-air-care/vacuum-cleaners";
const VARIANT = "AF181SD";
const ENDPOINTS: Row[] = [
  ["search", { query: "air fryer" }, P("search")],
  ["search", { query: "air fryer", filters: { classificationSubSubCategory: "Air Fryers" } }, P("search")],
  [
    "search",
    {
      query: "vacuum",
      sort: "top_sellers",
      page: 2,
      brand: "shark",
      filters: { color: ["Black", "White"] },
      min_price: 100,
      max_price: 300.5,
      country: "ca",
      language: "fr",
    },
    P("search"),
  ],
  ["category", { path: CAT }, P("category")],
  ["category", { path: CAT, sort: "price_desc", page: 2, brand: "ninja", country: "gb" }, P("category")],
  ["category", { url: CAT_URL }, P("category")],
  ["product", { pid: PID }, P("product")],
  ["product", { pid: DE_PID, country: "de", language: "de" }, P("product")],
  ["product", { url: URL_US }, P("product")],
  ["variant", { variant_id: VARIANT }, P("variant")],
  ["variant", { variant_id: VARIANT, country: "mx", language: "es" }, P("variant")],
  ["suggestions", { query: "blend" }, P("suggestions")],
  ["suggestions", { query: "odkurzacz", country: "pl", language: "pl" }, P("suggestions")],
  ["reviews", { pid: REVIEW_PID }, P("reviews")],
  ["reviews", { url: URL_US, country: "us", language: "en" }, P("reviews")],
];
const SLOW = new Set(["reviews"]);

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

describe("sharkninja namespace", () => {
  let client: Scavio;

  beforeEach(() => {
    client = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50 });
    vi.stubGlobal("fetch", vi.fn());
    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ data: {} }),
    } as Response);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  const body = () =>
    JSON.parse((vi.mocked(fetch).mock.calls[0]![1] as RequestInit).body as string);

  it.each(ENDPOINTS)("sharkninja.%s posts its body", async (method, args, path) => {
    await (client.sharkninja as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(body()).toEqual(args);
  });

  it("sharkninja.variant posts variant_id under its wire name", async () => {
    await client.sharkninja.variant({ variant_id: VARIANT, country: "de" });
    expect(body()).toEqual({ variant_id: VARIANT, country: "de" });
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.sharkninja))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["category", "product", "reviews", "search", "suggestions", "variant"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("timeout", () => {
    expect(SHARKNINJA_TIMEOUT).toBe(180_000);
  });

  it("states 1 credit on every method and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/sharkninja.ts", import.meta.url)), "utf8");
    expect(src.split("\n  async ").length - 1).toBe(6);
    const flat = src.replace(/\s*\n\s*\*\s*/g, " ");
    const stated = flat.match(/Costs 1 credit\./g) ?? [];
    expect(flat).not.toMatch(/Costs [02-9]/);
    expect(stated.length).toBe(6);
    expect(flat).toContain("Scavio fetches the public page on request");
    expect(flat).toContain("savings are never computed");
    expect(flat).toContain("SharkNinja shows no unit counts, UPCs or store stock");
    expect(flat).toContain("Stock is not returned here: call variant");
    expect(flat).toContain("Usually takes 20 to 60 s, up to about 180 s");
    expect(flat).toContain("answered as an unbilled 502");
    expect(flat).toContain("A filter value the site did not apply is a charged 404");
    expect(flat).toContain("Later pages of reviews are not available");
    expect(flat).toContain("Reviewer names, nicknames, ids and locations are never returned");
    expect(flat).toContain("An item sold to signed-in members only carries no price");
    expect(flat).not.toMatch(/Usually takes 2 to/);
    expect(flat).not.toMatch(
      /\b(browser|render\w*|proxy|proxies|cookies?|official|scrap\w*|crawl\w*|harvest\w*|index|embedded|pool\w*|monitor\w*|mining|upstream|retr(y|ies|ied)|shopify|salesforce|demandware|bazaarvoice|geocode|timeout floor)\b/i,
    );
  });

  const firstOfEach = ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0]) === i);

  it.each(firstOfEach.filter((r) => SLOW.has(r[0])))(
    "sharkninja.%s raises the request timeout, never lowers it",
    async (method, args) => {
      const spy = vi.spyOn(globalThis, "setTimeout");
      const delays = () => spy.mock.calls.map((c) => c[1]);
      const call = (c: Scavio) => (c.sharkninja as unknown as Ns)[method]!(args);

      await call(client);
      expect(delays()).toContain(SHARKNINJA_TIMEOUT);

      spy.mockClear();
      await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
      expect(delays()).toContain(400_000);
      expect(delays()).not.toContain(SHARKNINJA_TIMEOUT);
    },
  );

  it.each(firstOfEach.filter((r) => !SLOW.has(r[0])))(
    "sharkninja.%s keeps the client's own timeout",
    async (method, args) => {
      const spy = vi.spyOn(globalThis, "setTimeout");
      const delays = () => spy.mock.calls.map((c) => c[1]);

      await (client.sharkninja as unknown as Ns)[method]!(args);
      expect(delays()).not.toContain(SHARKNINJA_TIMEOUT);

      spy.mockClear();
      const own = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 60_000 });
      await (own.sharkninja as unknown as Ns)[method]!(args);
      expect(delays()).toContain(60_000);
      expect(delays()).not.toContain(SHARKNINJA_TIMEOUT);
    },
  );
});
