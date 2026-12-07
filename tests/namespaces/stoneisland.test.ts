import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, STONEISLAND_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>];

const ID = "L2S155100031S0N20V0M94";
const URL_US =
  "https://www.stoneisland.com/en-us/collection/knitwear/loose-fit-crewneck-sweater-with-ribbed-trims-5100031-speckled-wool-nylon-L2S155100031S0N20V0M94.html";
const CAT = "main-coats-jackets";
const CAT_URL = "https://www.stoneisland.com/en-us/collection/knitwear";
const LIST = {
  sort: "price_desc",
  page: 2,
  filters: { style: "Coach Jackets", size: ["L", "XL"] },
  country: "gb",
};
const ENDPOINTS: Row[] = [
  ["search", { query: "jacket" }],
  ["search", { query: "jacket", ...LIST }],
  ["category", { category: CAT }],
  ["category", { category: CAT, ...LIST }],
  ["category", { url: CAT_URL }],
  ["categories", {}],
  ["categories", { country: "kr" }],
  ["product", { product_id: ID }],
  ["product", { product_id: ID, country: "jp" }],
  ["product", { url: URL_US }],
  ["storeAvailability", { product_id: ID, size: "M", country: "us", latitude: 40.7484, longitude: -73.9857 }],
  ["storeAvailability", { product_id: `${ID}M` }],
  ["storeAvailability", { url: URL_US, size: 32 }],
  ["stores", {}],
  ["stores", { country: "de", city: "Munich" }],
];
const PATHS: Record<string, string> = { storeAvailability: "store-availability" };

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

describe("stoneisland namespace", () => {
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

  it.each(ENDPOINTS)("stoneisland.%s posts its body", async (method, args) => {
    await (client.stoneisland as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/stoneisland/${PATHS[method] ?? method}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(args);
  });

  it.each(["categories", "stores"])("stoneisland.%s needs no options", async (method) => {
    await (client.stoneisland as unknown as Ns)[method]!();
    expect(JSON.parse((vi.mocked(fetch).mock.calls[0]![1] as RequestInit).body as string)).toEqual({});
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.stoneisland))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["categories", "category", "product", "search", "storeAvailability", "stores"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("states 1 credit and the time on every method and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/stoneisland.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(6);
    expect(flat.match(/Costs 1 credit\./g)?.length).toBe(6);
    expect(flat).not.toMatch(/Costs [02-9]/);
    expect(flat.match(/Usually takes 1 to 6 s, up to about 120 s;/g)?.length).toBe(6);
    expect(flat.match(/answered as an unbilled 502/g)?.length).toBe(6);
    expect(flat).toContain("Scavio fetches the public page on request");
    expect(flat).toContain("an earlier or struck-through price is not included");
    expect(flat).toContain("Sold-out items stay in the list");
    expect(flat).toContain("gives an empty list, which is charged");
    expect(flat).toContain("such as outlets, are not covered");
    expect(flat).toContain("call the store before a trip");
    expect(flat).not.toMatch(
      /\b(browser|render\w*|proxy|proxies|cookies?|official|scrap\w*|crawl\w*|harvest\w*|index|embedded|pool\w*|monitor\w*|mining|resale|upstream|retr(y|ies|ied)|salesforce|demandware|live|shelf stock|every store|geocode|timeout floor|https)\b/i,
    );
  });

  const firstOfEach = ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0]) === i);

  it.each(firstOfEach)("stoneisland.%s raises the request timeout, never lowers it", async (method, args) => {
    expect(STONEISLAND_TIMEOUT).toBe(120_000);
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);
    const call = (c: Scavio) => (c.stoneisland as unknown as Ns)[method]!(args);

    await call(client);
    expect(delays()).toContain(STONEISLAND_TIMEOUT);

    spy.mockClear();
    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
    expect(delays()).toContain(400_000);
    expect(delays()).not.toContain(STONEISLAND_TIMEOUT);
  });
});
