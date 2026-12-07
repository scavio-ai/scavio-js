import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const P = (seg: string) => `/api/v1/titleist/${seg}`;
const PID = "005PV1T";
const JP_PID = "005PV1T-J";
const CLUB_PID = "862C:CA-RH:CBW-4410";
const URL_US = "https://www.titleist.com/product/pro-v1/005PV1T.html";
const CAT = "/golf-balls/";
const CAT_URL = "https://www.titleist.com/golf-clubs/golf-drivers/";
const VARIANT = "T2029S-H12";
const OPTIONS = { color: "WHT", playNumber: "12" };
const ENDPOINTS: Row[] = [
  ["search", { query: "pro v1" }, P("search")],
  [
    "search",
    {
      query: "pro v1",
      sort: "price_asc",
      page: 2,
      filters: { color: ["White", "Yellow"] },
      min_price: 50,
      max_price: 59.99,
      country: "gb",
    },
    P("search"),
  ],
  ["category", { path: CAT }, P("category")],
  ["category", { path: CAT, sort: "price_asc", filters: { golfBallFeel: "Very Soft" } }, P("category")],
  ["category", { url: CAT_URL }, P("category")],
  ["product", { pid: PID }, P("product")],
  ["product", { pid: JP_PID, country: "jp" }, P("product")],
  ["product", { pid: CLUB_PID }, P("product")],
  ["product", { url: URL_US }, P("product")],
  ["variant", { variant_id: VARIANT }, P("variant")],
  ["variant", { master_id: PID, options: OPTIONS, country: "kr" }, P("variant")],
  ["suggestions", { query: "pro v" }, P("suggestions")],
  ["suggestions", { query: "pro v", country: "de" }, P("suggestions")],
  ["fitters", { location: "60601" }, P("fitters")],
  [
    "fitters",
    { zip: "M5V 3L9", radius: 25, types: ["fitting_center", "retail_partner"], sort: "distance", country: "ca" },
    P("fitters"),
  ],
];

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

describe("titleist namespace", () => {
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

  it.each(ENDPOINTS)("titleist.%s posts its body", async (method, args, path) => {
    await (client.titleist as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(body()).toEqual(args);
  });

  it("titleist.variant posts master_id and options under their wire names", async () => {
    await client.titleist.variant({ master_id: PID, options: OPTIONS });
    expect(body()).toEqual({ master_id: PID, options: { color: "WHT", playNumber: "12" } });
  });

  it("titleist.fitters posts a numeric zip as given", async () => {
    await client.titleist.fitters({ zip: 60601, radius: 100 });
    expect(body()).toEqual({ zip: 60601, radius: 100 });
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.titleist))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["category", "fitters", "product", "search", "suggestions", "variant"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("states 1 credit on every method and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/titleist.ts", import.meta.url)), "utf8");
    expect(src.split("\n  async ").length - 1).toBe(6);
    const flat = src.replace(/\s*\n\s*\*\s*/g, " ");
    const stated = flat.match(/Costs 1 credit\./g) ?? [];
    expect(flat).not.toMatch(/Costs [02-9]/);
    expect(stated.length).toBe(6);
    expect(flat).toContain("Scavio fetches the public page on request");
    expect(flat).toContain("savings are never computed");
    expect(flat).toContain("list_price is null unless the site shows a struck price");
    expect(flat).toContain("never added into a price");
    expect(flat).toContain("a play number can cost more than the standard one");
    expect(flat).toContain("no reviews, store stock or images are returned");
    expect(flat).toContain("Contacts are never returned: no phone, e-mail or contact name");
    expect(flat).toContain("the other Titleist stores have no fitter locator");
    expect(flat).toContain("A filter value the site did not apply is a charged 404");
    expect(flat).toContain("answered as an unbilled 502");
    expect(flat).toContain("Every method keeps the client's own timeout");
    expect(flat).not.toMatch(/Usually takes|\b\d+ to \d+ s\b|_TIMEOUT/);
    expect(flat).not.toMatch(
      /\b(browser|render\w*|proxy|proxies|cookies?|official|scrap\w*|crawl\w*|harvest\w*|index|embedded|pool\w*|monitor\w*|mining|upstream|retr(y|ies|ied)|shopify|salesforce|demandware|geocode|timeout floor)\b/i,
    );
  });

  const firstOfEach = ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0]) === i);

  it.each(firstOfEach)("titleist.%s keeps the client's own timeout", async (method, args) => {
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);

    await (client.titleist as unknown as Ns)[method]!(args);
    expect(delays()).not.toContain(180_000);

    spy.mockClear();
    const own = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 60_000 });
    await (own.titleist as unknown as Ns)[method]!(args);
    expect(delays()).toContain(60_000);
    expect(delays()).not.toContain(180_000);
  });
});
