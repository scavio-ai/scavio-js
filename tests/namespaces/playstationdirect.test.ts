import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, ScavioAPIError, PLAYSTATIONDIRECT_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>];

const PAGE = "https://direct.playstation.com/en-us/buy-accessories/dualsense-wireless-controller";
const ENDPOINTS: Row[] = [
  ["search", { query: "controller", sort: "price_asc", filters: { badge: "DEAL" } }],
  ["search", {}],
  ["search", { filters: { genre: ["Action", "Adventure"], category: "SIECategory112" }, page: 2 }],
  ["search", { query: "dualsense", country: "us", sort: "newest", page_size: 100 }],
  ["product", { id: "1000039935" }],
  ["product", { id: 1000039935, country: "us" }],
  ["product", { ids: ["1000039935", "1000035016"] }],
  ["product", { ids: "1000039935,1000035016" }],
  ["product", { url: PAGE }],
];
const firstOfEach = ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0]) === i);

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

const ok = { ok: true, json: () => Promise.resolve({ data: {} }) } as Response;
const fail = (status: number, retryAfter: string) =>
  ({
    ok: false,
    status,
    headers: new Headers({ "Retry-After": retryAfter }),
    json: () => Promise.resolve({ error: "The store is holding visitors in its waiting room, try again later." }),
  }) as Response;

describe("playstationdirect namespace", () => {
  let client: Scavio;

  beforeEach(() => {
    client = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50 });
    vi.stubGlobal("fetch", vi.fn());
    vi.mocked(fetch).mockResolvedValue(ok);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it.each(ENDPOINTS)("playstationdirect.%s posts its body", async (method, args) => {
    await (client.playstationdirect as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/playstationdirect/${method}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(args);
  });

  it("search needs no options", async () => {
    await client.playstationdirect.search();
    expect(JSON.parse((vi.mocked(fetch).mock.calls[0]![1] as RequestInit).body as string)).toEqual({});
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.playstationdirect))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["product", "search"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it.each(firstOfEach)("playstationdirect.%s throws a 503 at once", async (method, args) => {
    vi.mocked(fetch).mockResolvedValueOnce(fail(503, "300"));
    const err = await (client.playstationdirect as unknown as Ns)[method]!(args).catch((e: unknown) => e);
    expect(err).toBeInstanceOf(ScavioAPIError);
    expect((err as ScavioAPIError).statusCode).toBe(503);
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it("stops at a 503 that follows a retried 502", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(fail(502, "0")).mockResolvedValueOnce(fail(503, "300"));
    await expect(client.playstationdirect.product({ ids: ["1000039935"] })).rejects.toMatchObject({ statusCode: 503 });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("states the credits, the time and the store and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/playstationdirect.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(2);
    expect(flat.match(/Costs 1 credit/g)?.length).toBe(2);
    expect(flat).toContain("Costs 1 credit (up to 100 codes in one call).");
    expect(flat.match(/Usually takes 2 to 15 s; allow 60 s\./g)?.length).toBe(2);
    expect(flat.match(/An uncharged 503 means try again later\./g)?.length).toBe(2);
    expect(flat).toContain("Scavio fetches the public page on request");
    expect(flat).toContain("Store: United States (USD).");
    expect(flat).toContain("as shown by PlayStation Direct");
    expect(flat).toContain("Savings are never computed.");
    expect(flat).toContain("the store can show DEAL on an item without a promotional price.");
    expect(flat).toContain("the store shows no unit counts.");
    expect(flat).toContain("when none is known the answer is a charged 404.");
    expect(flat).not.toMatch(
      /\b(browser|render\w*|proxy|proxies|cookies?|official|partner\w*|affiliat\w*|scrap\w*|crawl\w*|harvest\w*|embedded|pool\w*|monitor\w*|mining|resale|resell\w*|flip\w*|carts?|checkout|notif\w*|upstream|retr(y|ies|ied)|live|alerts?|track\w*|bots?|snip\w*|bypass\w*|skip\w*|cheapest|real-time|training|rag|grounding|dataset|database|restock\w*|drops?|reviews?|suggestions?)\b/i,
    );
  });

  it.each(firstOfEach)("playstationdirect.%s raises the request timeout, never lowers it", async (method, args) => {
    expect(PLAYSTATIONDIRECT_TIMEOUT).toBe(60_000);
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);
    const call = (c: Scavio) => (c.playstationdirect as unknown as Ns)[method]!(args);

    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 10_000 }));
    expect(delays()).toContain(PLAYSTATIONDIRECT_TIMEOUT);

    spy.mockClear();
    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
    expect(delays()).toContain(400_000);
    expect(delays()).not.toContain(PLAYSTATIONDIRECT_TIMEOUT);
  });
});
