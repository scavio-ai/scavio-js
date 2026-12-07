import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, HARLEYDAVIDSON_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>];

const ID = "98045-19VM";
const URL_US = "https://www.harley-davidson.com/us/en/shop/mens-swingarm-3-in-1-leather-jacket/p/98045-19VM";
const CAT = "mens-motorcycle-gloves";
const CAT_URL = "https://www.harley-davidson.com/de/de/shop/c/mens-motorcycle-gloves";
const LIST = {
  sort: "top_rated",
  page: 2,
  filters: { sizeArray: ["M", "L"], priceRange: "$50 - $100" },
  country: "ca",
  language: "fr",
};
const ENDPOINTS: Row[] = [
  ["search", { query: "leather jacket" }],
  ["search", { query: "gants", ...LIST }],
  ["category", { category: CAT }],
  ["category", { category: CAT, ...LIST }],
  ["category", { url: CAT_URL }],
  ["product", { product_id: ID }],
  ["product", { product_id: 29400459 }],
  ["product", { product_id: "97766-26VM", country: "de" }],
  ["product", { url: URL_US }],
];

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

describe("harleydavidson namespace", () => {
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

  it.each(ENDPOINTS)("harleydavidson.%s posts its body", async (method, args) => {
    await (client.harleydavidson as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/harleydavidson/${method}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(args);
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.harleydavidson))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["category", "product", "search"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("states 1 credit and the time on every method and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/harleydavidson.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(3);
    expect(flat.match(/Costs 1 credit\./g)?.length).toBe(3);
    expect(flat).not.toMatch(/Costs [02-9]/);
    expect(flat.match(/Usually takes 1 to 6 s, up to about 120 s;/g)?.length).toBe(3);
    expect(flat.match(/answered as an unbilled 502/g)?.length).toBe(3);
    expect(flat).toContain("Scavio fetches the public page on request");
    expect(flat).toContain("savings are never computed");
    expect(flat).toContain("Motorcycles are not part of the list");
    expect(flat).toContain("gives an empty list, which is charged");
    expect(flat).toContain("online_units is null for a variant offered for dealer pickup only");
    expect(flat).toContain("a variant can show units while add_to_cart is false");
    expect(flat).toContain("Dealer stock, review text and which motorcycles a part fits are not included");
    expect(flat).not.toMatch(
      /\b(browser|render\w*|proxy|proxies|cookies?|official|scrap\w*|crawl\w*|harvest\w*|index|embedded|pool\w*|monitor\w*|mining|upstream|retr(y|ies|ied)|solr|bazaarvoice|dealer exclusive|geocode|timeout floor|https)\b/i,
    );
  });

  const firstOfEach = ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0]) === i);

  it.each(firstOfEach)("harleydavidson.%s raises the request timeout, never lowers it", async (method, args) => {
    expect(HARLEYDAVIDSON_TIMEOUT).toBe(120_000);
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);
    const call = (c: Scavio) => (c.harleydavidson as unknown as Ns)[method]!(args);

    await call(client);
    expect(delays()).toContain(HARLEYDAVIDSON_TIMEOUT);

    spy.mockClear();
    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
    expect(delays()).toContain(400_000);
    expect(delays()).not.toContain(HARLEYDAVIDSON_TIMEOUT);
  });
});
