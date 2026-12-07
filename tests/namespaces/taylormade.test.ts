import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, TAYLORMADE_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>];

const PID = "DW-TC438";
const URL_US = "https://www.taylormadegolf.com/Qi4D-LS-Driver/DW-TC438.html";
const CAT_URL = "https://www.taylormadegolf.co.uk/drivers/";
const GRID = {
  sort: "price_asc",
  page: 2,
  filters: { refinementColor: ["Black", "White"], tm_comfil_size: '34"' },
  min_price: 200,
  max_price: 399.99,
  country: "gb",
};
const ENDPOINTS: Row[] = [
  ["search", { query: "spider" }],
  ["search", { query: "spider", ...GRID }],
  ["category", { path: "/irons/" }],
  ["category", { path: "/irons/", ...GRID }],
  ["category", { url: CAT_URL }],
  ["product", { pid: PID }],
  ["product", { pid: "DW-TC893", country: "gb" }],
  ["product", { url: URL_US }],
  ["reviews", { pid: PID, country: "us" }],
  ["reviews", { url: URL_US }],
  ["suggestions", { query: "putter" }],
];

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

describe("taylormade namespace", () => {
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

  it.each(ENDPOINTS)("taylormade.%s posts its body", async (method, args) => {
    await (client.taylormade as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/taylormade/${method}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(args);
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.taylormade))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["category", "product", "reviews", "search", "suggestions"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("states 1 credit and the time on every method and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/taylormade.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(5);
    expect(flat.match(/Costs 1 credit\./g)?.length).toBe(5);
    expect(flat).not.toMatch(/Costs [02-9]/);
    expect(flat.match(/Usually takes 5 to 70 s, up to about 180 s;/g)?.length).toBe(5);
    expect(flat.match(/answered as an unbilled 502/g)?.length).toBe(5);
    expect(flat).toContain("Scavio fetches the public page on request");
    expect(flat).toContain("savings are never computed");
    expect(flat).toContain("a price for signed-in members is never returned");
    expect(flat).toContain("never added into a price; custom_options can be empty");
    expect(flat).toContain("stock per variant and store stock are not offered");
    expect(flat).toContain("Later pages of reviews are not available");
    expect(flat).toContain("Reviewer names, nicknames, ids and locations are never returned");
    expect(flat).toContain("a shorter query is an uncharged 400");
    expect(flat).not.toMatch(
      /\b(browser|render\w*|proxy|proxies|cookies?|official|scrap\w*|crawl\w*|harvest\w*|index|embedded|pool\w*|monitor\w*|mining|upstream|retr(y|ies|ied)|shopify|salesforce|demandware|bazaarvoice|geocode|timeout floor|https)\b/i,
    );
  });

  const firstOfEach = ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0]) === i);

  it.each(firstOfEach)("taylormade.%s raises the request timeout, never lowers it", async (method, args) => {
    expect(TAYLORMADE_TIMEOUT).toBe(180_000);
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);
    const call = (c: Scavio) => (c.taylormade as unknown as Ns)[method]!(args);

    await call(client);
    expect(delays()).toContain(TAYLORMADE_TIMEOUT);

    spy.mockClear();
    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
    expect(delays()).toContain(400_000);
    expect(delays()).not.toContain(TAYLORMADE_TIMEOUT);
  });
});
