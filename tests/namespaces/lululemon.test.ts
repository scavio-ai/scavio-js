import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, LULULEMON_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const PRODUCT = "https://shop.lululemon.com/p/align-pant-2/i4goprzy85";
const LISTING = "https://shop.lululemon.com/c/women-leggings/n1udsq";
const ENDPOINTS: Row[] = [
  ["search", { query: "belt bag" }, "search"],
  ["search", { query: "belt bag", country: "ca", language: "fr", sort: "price_asc", page: 2 }, "search"],
  ["category", { id: "women-leggings/n1udsq" }, "category"],
  ["category", { id: "women-leggings/n1udsq", country: "au", sort: "top_rated", page: 3 }, "category"],
  ["category", { url: LISTING }, "category"],
  ["product", { id: "i4goprzy85" }, "product"],
  ["product", { id: "i4goprzy85", country: "ca", language: "en" }, "product"],
  ["product", { url: PRODUCT }, "product"],
  ["categories", {}, "categories"],
  ["categories", { country: "au" }, "categories"],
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

describe("lululemon namespace", () => {
  let client: Scavio;

  beforeEach(() => {
    client = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50 });
    vi.stubGlobal("fetch", vi.fn());
    vi.mocked(fetch).mockResolvedValue(ok);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it.each(ENDPOINTS)("lululemon.%s posts its body", async (method, args, path) => {
    await (client.lululemon as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/lululemon/${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(args);
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.lululemon))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["categories", "category", "product", "search"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("lululemon is its own namespace and shadows no client member", () => {
    expect(client.lululemon.constructor.name).toBe("LululemonNamespace");
    let proto: object | null = Object.getPrototypeOf(client);
    while (proto) {
      expect(Object.getOwnPropertyNames(proto)).not.toContain("lululemon");
      proto = Object.getPrototypeOf(proto);
    }
  });

  it("categories works with no options", async () => {
    await client.lululemon.categories();
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe("https://api.scavio.dev/api/v1/lululemon/categories");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual({});
  });

  it("retries a 503 as usual", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(fail(503)).mockResolvedValueOnce(ok);
    await client.lululemon.product({ id: "i4goprzy85" });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("states the credits, the time and the markets and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/lululemon.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(4);
    expect(flat.match(/Costs 1 credit\./g)?.length).toBe(4);
    // the backend TIME const, verbatim
    expect(flat.match(/Usually 2 to 12 s; allow 60 s\./g)?.length).toBe(4);
    expect(flat).toContain("Scavio fetches the public page on request");
    expect(flat).toContain("Markets: us (en), ca (en or fr), au (en), each in its own currency");
    expect(flat).toContain("there are no search filters");
    expect(flat).toContain("Prices are as shown by lululemon in the market's currency");
    expect(flat).toContain("such as a We Made Too Much markdown. Savings are never computed.");
    // LL_SEARCH_PAGE_SIZE 20, LL_PAGE_SIZE 40 and LL_MAX_PAGE 50 in the backend
    expect(flat).toContain("20 a page in the site's order or one of its sorts");
    expect(flat).toContain("40 items a page in the site's order or one of its sorts");
    expect(flat.match(/Page number, 1 to 50 \(default 1\)\./g)?.length).toBe(2);
    expect(flat).toContain("(available, only a few left; no unit counts)");
    expect(flat).toContain("never reviewer names");
    expect(flat).toContain("A members' early-access price is a flag only.");
    expect(flat).toContain("A product the store does not have is a charged 404.");
    expect(flat).toContain("A listing the store does not have is a charged 404.");
    expect(flat).not.toMatch(
      /\b(ai|browser|render\w*|proxy|proxies|cookies?|official|partner\w*|affiliat\w*|scrap\w*|crawl\w*|harvest\w*|embedded|pool\w*|monitoring|mining|resale|resell\w*|flip\w*|upstream|retr(y|ies|ied)|live|alerts?|track\w*|bots?|geocod\w*|cheapest|real-time|training|rag|grounding|dataset|database|restock\w*|back-in-stock|drops?|third-party|like new|graphql|bazaarvoice|next\.js|suggestions?)\b/i,
    );
  });

  it("search takes no filters in its typed options", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/lululemon.ts", import.meta.url)), "utf8");
    const search = src.slice(src.indexOf("export interface LululemonSearchOptions"), src.indexOf("/** Send id or url. */"));
    const keys = [...search.matchAll(/^ {2}(\w+)\??:/gm)].map((m) => m[1]);
    expect(keys).toEqual(["query", "country", "language", "sort", "page"]);
  });

  it.each(firstOfEach)("lululemon.%s raises the request timeout, never lowers it", async (method, args) => {
    expect(LULULEMON_TIMEOUT).toBe(60_000);
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);
    const call = (c: Scavio) => (c.lululemon as unknown as Ns)[method]!(args);

    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 10_000 }));
    expect(delays()).toContain(LULULEMON_TIMEOUT);

    spy.mockClear();
    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
    expect(delays()).toContain(400_000);
    expect(delays()).not.toContain(LULULEMON_TIMEOUT);
  });
});
