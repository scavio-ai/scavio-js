import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, ONRUNNING_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const P = (seg: string) => `/api/v1/onrunning/${seg}`;
const PATH = "/products/cloudmonster-3-hyper-ls-u-3ug1001/unisex/white-cherrywood-shoes-3UG10016459";
const DE_PATH = "/products/cloud-6-m-3mf1007/mens/navy-black-shoes-3MF10070516";
const DE_URL = `https://www.on.com/de-de${DE_PATH}`;
const CAT_URL = "https://www.on.com/en-us/shop/trail-running?sortBy=price_asc";
const ENDPOINTS: Row[] = [
  ["search", { query: "cloudsurfer" }, P("search")],
  ["search", { query: "cloudmonster", country: "us" }, P("search")],
  ["category", { path: "shoes", sort: "price_desc", filters: { terrain: "all_terrain" } }, P("category")],
  ["category", { path: "trail-running", page: 2, filters: { colorCodes: ["black"] }, country: "us" }, P("category")],
  ["category", { url: CAT_URL }, P("category")],
  ["product", { path: PATH }, P("product")],
  ["product", { path: DE_PATH, country: "de" }, P("product")],
  ["product", { url: DE_URL }, P("product")],
  ["product", { path: PATH, country: "ca", language: "fr" }, P("product")],
  ["stores", { region: "North America" }, P("stores")],
  ["stores", { city: "New York", query: "soho", country: "us" }, P("stores")],
];
const SLOW = new Set(["search", "category"]);

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

describe("onrunning namespace", () => {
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

  it.each(ENDPOINTS)("onrunning.%s posts its body", async (method, args, path) => {
    await (client.onrunning as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(body()).toEqual(args);
  });

  it("onrunning.category works with no options (the whole shop)", async () => {
    await client.onrunning.category();
    expect(vi.mocked(fetch).mock.calls[0]![0]).toBe(`https://api.scavio.dev${P("category")}`);
    expect(body()).toEqual({});
  });

  it("onrunning.stores works with no options (every store)", async () => {
    await client.onrunning.stores();
    expect(vi.mocked(fetch).mock.calls[0]![0]).toBe(`https://api.scavio.dev${P("stores")}`);
    expect(body()).toEqual({});
  });

  it("onrunning.product posts path and market under their wire names", async () => {
    await client.onrunning.product({ path: DE_PATH, country: "de", language: "de" });
    expect(body()).toEqual({ path: DE_PATH, country: "de", language: "de" });
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.onrunning))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["category", "product", "search", "stores"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("timeout", () => {
    expect(ONRUNNING_TIMEOUT).toBe(180_000);
  });

  it("states 1 credit on every method and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/onrunning.ts", import.meta.url)), "utf8");
    expect(src.split("\n  async ").length - 1).toBe(4);
    const flat = src.replace(/\s*\n\s*\*\s*/g, " ");
    const stated = flat.match(/Costs 1 credit\./g) ?? [];
    expect(flat).not.toMatch(/Costs [02-9]/);
    expect(stated.length).toBe(4);
    expect(flat).toContain("Scavio fetches the public page on request");
    expect(flat).toContain("savings are never computed");
    expect(flat).toContain("Usually takes 15 to 80 s");
    expect(flat).toContain("No phone numbers are listed");
    expect(flat).not.toMatch(
      /\b(browser|render\w*|proxy|proxies|cookies?|official|scrap\w*|crawl\w*|harvest\w*|index|embedded|pool|monitor\w*|mining|upstream|retr(y|ies|ied)|algolia|contentful|timeout floor)\b/i,
    );
  });

  const firstOfEach = ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0]) === i);

  it.each(firstOfEach.filter((r) => SLOW.has(r[0])))(
    "onrunning.%s raises the request timeout, never lowers it",
    async (method, args) => {
      const spy = vi.spyOn(globalThis, "setTimeout");
      const delays = () => spy.mock.calls.map((c) => c[1]);
      const call = (c: Scavio) => (c.onrunning as unknown as Ns)[method]!(args);

      await call(client);
      expect(delays()).toContain(ONRUNNING_TIMEOUT);

      spy.mockClear();
      await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
      expect(delays()).toContain(400_000);
      expect(delays()).not.toContain(ONRUNNING_TIMEOUT);
    },
  );

  it.each(firstOfEach.filter((r) => !SLOW.has(r[0])))(
    "onrunning.%s keeps the client's own timeout",
    async (method, args) => {
      const spy = vi.spyOn(globalThis, "setTimeout");
      const delays = () => spy.mock.calls.map((c) => c[1]);

      await (client.onrunning as unknown as Ns)[method]!(args);
      expect(delays()).not.toContain(ONRUNNING_TIMEOUT);

      spy.mockClear();
      const own = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 60_000 });
      await (own.onrunning as unknown as Ns)[method]!(args);
      expect(delays()).toContain(60_000);
      expect(delays()).not.toContain(ONRUNNING_TIMEOUT);
    },
  );
});
