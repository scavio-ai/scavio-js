import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, DYSON_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const PRODUCT = "https://www.dyson.com/vacuum-cleaners/cordless/v15/detect-yellow";
const OUTLET = "https://www.dyson.com/outlet/refurbished-vacuum-cleaners/cordless/v15s-detect-submarine";
const ENDPOINTS: Row[] = [
  ["search", { query: "cordless vacuum", sort: "discount", filters: { type: "machines" } }, "search"],
  ["search", { filters: { type: "machines", category: "Cordless vacuums" }, page_size: 48 }, "search"],
  ["search", { query: "airwrap", country: "ch", language: "fr", filters: { color: ["Copper", "Blue"] }, page: 2 }, "search"],
  ["product", { id: "626417-01" }, "product"],
  ["product", { id: "626417-01", country: "gb" }, "product"],
  ["product", { id: "626417-01", country: "be", language: "nl" }, "product"],
  ["product", { url: PRODUCT }, "product"],
  ["product", { url: OUTLET }, "product"],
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

describe("dyson namespace", () => {
  let client: Scavio;

  beforeEach(() => {
    client = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50 });
    vi.stubGlobal("fetch", vi.fn());
    vi.mocked(fetch).mockResolvedValue(ok);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it.each(ENDPOINTS)("dyson.%s posts its body", async (method, args, path) => {
    await (client.dyson as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/dyson/${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(args);
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.dyson))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["product", "search"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("retries a 503 as usual", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(fail(503)).mockResolvedValueOnce(ok);
    await client.dyson.search({ query: "vacuum" });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("states the credits, the time and the shops and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/dyson.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(2);
    expect(flat.match(/Costs 1 credit\./g)?.length).toBe(2);
    expect(flat.match(/Usually takes 2 to 8 s; allow 60 s\./g)?.length).toBe(2);
    expect(flat).toContain("Scavio fetches the public page on request");
    expect(flat).toContain(
      "Shops: us, gb, ca (en, fr), ie, de, fr, it, es, nl, be (fr, nl), ch (de, fr, it), at, dk, se, no, fi, pt; default us",
    );
    expect(flat).toContain("Prices are as shown by Dyson in the shop's currency");
    expect(flat).toContain("Scavio never computes a saving.");
    expect(flat).toContain("With filters and no words it lists a whole category.");
    expect(flat).toContain("A product the shop does not have is a charged 404.");
    expect(flat).not.toMatch(
      /\b(browser|render\w*|proxy|proxies|cookies?|official|partner\w*|affiliat\w*|scrap\w*|crawl\w*|harvest\w*|embedded|pool\w*|monitor\w*|mining|resale|resell\w*|flip\w*|upstream|retr(y|ies|ied)|live|alerts?|track\w*|bots?|geocod\w*|cheapest|real-time|training|rag|grounding|dataset|database|restock\w*|drops?|japan|suggestions?)\b/i,
    );
  });

  it.each(firstOfEach)("dyson.%s raises the request timeout, never lowers it", async (method, args) => {
    expect(DYSON_TIMEOUT).toBe(60_000);
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);
    const call = (c: Scavio) => (c.dyson as unknown as Ns)[method]!(args);

    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 10_000 }));
    expect(delays()).toContain(DYSON_TIMEOUT);

    spy.mockClear();
    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
    expect(delays()).toContain(400_000);
    expect(delays()).not.toContain(DYSON_TIMEOUT);
  });
});
