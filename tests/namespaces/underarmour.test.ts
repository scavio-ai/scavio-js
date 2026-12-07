import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, UNDERARMOUR_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const P = (seg: string) => `/api/v1/underarmour/${seg}`;
const PATH = "/p/ua_rival_fleece_mens_hoodie/1379861.html";
const URL_US = `https://www.underarmour.com/en-us${PATH}`;
const DE_PATH = "/p/ua-icon-fleece/6013544.html";
const DE_URL = `https://www.underarmour.de/de-de${DE_PATH}`;
const STORE = "UABH-10300LPPS2";
const STORE_URL = "https://www.underarmour.com/en-us/stores/detail/UABH-10300LPPS2/";
const ENDPOINTS: Row[] = [
  ["search", { query: "hoodie" }, P("search")],
  ["search", { query: "hoodie", filters: { icons: "Keeps You Warm" } }, P("search")],
  [
    "search",
    { query: "running shorts", sort: "price_low_high", page: 2, filters: { gender: ["Womens"], subsilhouette: "Shorts" }, country: "us" },
    P("search"),
  ],
  ["search", { query: "hoodie", country: "de" }, P("search")],
  ["product", { path: PATH }, P("product")],
  ["product", { path: PATH, color: "001" }, P("product")],
  ["product", { path: DE_PATH, country: "de" }, P("product")],
  ["product", { url: DE_URL }, P("product")],
  ["reviews", { path: PATH }, P("reviews")],
  ["reviews", { url: URL_US, country: "us" }, P("reviews")],
  ["stores", { region: "US/TX" }, P("stores")],
  ["stores", { region: "US/MD", country: "us" }, P("stores")],
  ["store", { store_id: STORE }, P("store")],
  ["store", { url: STORE_URL, country: "us" }, P("store")],
];
const SLOW = new Set(["search"]);

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

describe("underarmour namespace", () => {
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

  it.each(ENDPOINTS)("underarmour.%s posts its body", async (method, args, path) => {
    await (client.underarmour as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(body()).toEqual(args);
  });

  it("underarmour.stores works with no options (the directory)", async () => {
    await client.underarmour.stores();
    expect(vi.mocked(fetch).mock.calls[0]![0]).toBe(`https://api.scavio.dev${P("stores")}`);
    expect(body()).toEqual({});
  });

  it("underarmour.store posts store_id under its wire name", async () => {
    await client.underarmour.store({ store_id: STORE });
    expect(body()).toEqual({ store_id: STORE });
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.underarmour))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["product", "reviews", "search", "store", "stores"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("timeout", () => {
    expect(UNDERARMOUR_TIMEOUT).toBe(180_000);
  });

  it("states 1 credit on every method and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/underarmour.ts", import.meta.url)), "utf8");
    expect(src.split("\n  async ").length - 1).toBe(5);
    const flat = src.replace(/\s*\n\s*\*\s*/g, " ");
    const stated = flat.match(/Costs 1 credit\./g) ?? [];
    expect(flat).not.toMatch(/Costs [02-9]/);
    expect(stated.length).toBe(5);
    expect(flat).toContain("Scavio fetches the public page on request");
    expect(flat).toContain("savings are never computed");
    expect(flat).toContain("Usually takes 12 to 75 s, up to about 135 s");
    expect(flat).toContain("trying again later usually works");
    expect(flat).toContain("The first 10 reviews");
    expect(flat).toContain("Reviewer names, nicknames, ids and locations are never returned");
    expect(flat).toContain("Category pages are not available");
    expect(flat).not.toMatch(
      /\b(browser|render\w*|proxy|proxies|cookies?|official|scrap\w*|crawl\w*|harvest\w*|index|embedded|pool|monitor\w*|mining|upstream|retr(y|ies|ied)|salesforce|scene7|418|timeout floor)\b/i,
    );
  });

  const firstOfEach = ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0]) === i);

  it.each(firstOfEach.filter((r) => SLOW.has(r[0])))(
    "underarmour.%s raises the request timeout, never lowers it",
    async (method, args) => {
      const spy = vi.spyOn(globalThis, "setTimeout");
      const delays = () => spy.mock.calls.map((c) => c[1]);
      const call = (c: Scavio) => (c.underarmour as unknown as Ns)[method]!(args);

      await call(client);
      expect(delays()).toContain(UNDERARMOUR_TIMEOUT);

      spy.mockClear();
      await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
      expect(delays()).toContain(400_000);
      expect(delays()).not.toContain(UNDERARMOUR_TIMEOUT);
    },
  );

  it.each(firstOfEach.filter((r) => !SLOW.has(r[0])))(
    "underarmour.%s keeps the client's own timeout",
    async (method, args) => {
      const spy = vi.spyOn(globalThis, "setTimeout");
      const delays = () => spy.mock.calls.map((c) => c[1]);

      await (client.underarmour as unknown as Ns)[method]!(args);
      expect(delays()).not.toContain(UNDERARMOUR_TIMEOUT);

      spy.mockClear();
      const own = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 60_000 });
      await (own.underarmour as unknown as Ns)[method]!(args);
      expect(delays()).toContain(60_000);
      expect(delays()).not.toContain(UNDERARMOUR_TIMEOUT);
    },
  );
});
