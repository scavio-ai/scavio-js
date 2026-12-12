import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, ScavioAPIError, POKEMONCENTER_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>];

const GRID = {
  sort: "price_asc",
  page: 2,
  filters: { character: "Mr. Mime", in_stock: true },
  min_price: 10,
  max_price: 50,
};
const ENDPOINTS: Row[] = [
  ["search", { query: "pikachu" }],
  ["search", { query: "pikachu", ...GRID }],
  ["search", { query: "eevee", country: "gb", filters: { in_stock: true } }],
  ["category", { slug: "trading-card-game" }],
  ["category", { slug: "plush", ...GRID, country: "de", language: "en" }],
  ["category", { url: "https://www.pokemoncenter.com/en-gb/category/plush" }],
  ["categories", {}],
  ["categories", { country: "au" }],
  ["product", { id: "72-10815-101" }],
  ["product", { id: "72-10815-101", country: "de" }],
  ["product", { url: "https://www.pokemoncenter.com/product/72-10815-101" }],
];
const firstOfEach = ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0]) === i);

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

const ok = { ok: true, json: () => Promise.resolve({ data: {} }) } as Response;
const fail = (status: number, retryAfter: string) =>
  ({
    ok: false,
    status,
    headers: new Headers({ "Retry-After": retryAfter }),
    json: () => Promise.resolve({ error: "The store is holding visitors in a queue, try again later." }),
  }) as Response;

describe("pokemoncenter namespace", () => {
  let client: Scavio;

  beforeEach(() => {
    client = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50 });
    vi.stubGlobal("fetch", vi.fn());
    vi.mocked(fetch).mockResolvedValue(ok);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it.each(ENDPOINTS)("pokemoncenter.%s posts its body", async (method, args) => {
    await (client.pokemoncenter as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/pokemoncenter/${method}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(args);
  });

  it("categories needs no options", async () => {
    await client.pokemoncenter.categories();
    expect(JSON.parse((vi.mocked(fetch).mock.calls[0]![1] as RequestInit).body as string)).toEqual({});
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.pokemoncenter))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["categories", "category", "product", "search"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it.each(firstOfEach)("pokemoncenter.%s throws a 503 at once", async (method, args) => {
    vi.mocked(fetch).mockResolvedValueOnce(fail(503, "300"));
    const err = await (client.pokemoncenter as unknown as Ns)[method]!(args).catch((e: unknown) => e);
    expect(err).toBeInstanceOf(ScavioAPIError);
    expect((err as ScavioAPIError).statusCode).toBe(503);
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it("stops at a 503 that follows a retried 502", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(fail(502, "0")).mockResolvedValueOnce(fail(503, "300"));
    await expect(client.pokemoncenter.search({ query: "pikachu" })).rejects.toMatchObject({ statusCode: 503 });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("states the credits and the time on every method and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/pokemoncenter.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(4);
    expect(flat.match(/Costs 1 credit\./g)?.length).toBe(3);
    expect(flat).toContain("Costs 2 credits on the us store");
    expect(flat).toContain("1 on ca, gb, au, nz and de.");
    expect(flat.match(/Usually takes 5 to 20 s, up to about 120 s\./g)?.length).toBe(4);
    expect(flat.match(/An uncharged 503 means try again later\./g)?.length).toBe(4);
    expect(flat).toContain("Scavio fetches the public page on request");
    expect(flat).toContain("as shown by Pokémon Center");
    expect(flat).toContain("Savings are never computed");
    expect(flat).toContain("the site marks this item as invitation-only / protected checkout");
    expect(flat).toContain("no unit counts and its pages carry no reviews");
    expect(flat).not.toMatch(
      /\b(browser|render\w*|proxy|proxies|cookies?|official|scrap\w*|crawl\w*|harvest\w*|embedded|pool\w*|monitor\w*|mining|resale|resell\w*|flip\w*|carts?|notif\w*|upstream|retr(y|ies|ied)|live|drops?|alerts?|track\w*|restock\w*|snip\w*|bots?|geocode|timeout floor|https)\b/i,
    );
  });

  it.each(firstOfEach)("pokemoncenter.%s raises the request timeout, never lowers it", async (method, args) => {
    expect(POKEMONCENTER_TIMEOUT).toBe(120_000);
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);
    const call = (c: Scavio) => (c.pokemoncenter as unknown as Ns)[method]!(args);

    await call(client);
    expect(delays()).toContain(POKEMONCENTER_TIMEOUT);

    spy.mockClear();
    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
    expect(delays()).toContain(400_000);
    expect(delays()).not.toContain(POKEMONCENTER_TIMEOUT);
  });
});
