import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, JELLYCAT_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const LISTING = "https://jellycat.com/animals/bears";
const PRODUCT = "https://us.jellycat.com/bashful-silver-bunny/";
const ENDPOINTS: Row[] = [
  ["search", { query: "bunny" }, "search"],
  ["search", { query: "hase", country: "de", sort: "price_desc", page: 2 }, "search"],
  ["category", { path: "animals/bears", sort: "price_asc" }, "category"],
  ["category", { url: LISTING, page: 3 }, "category"],
  ["categories", {}, "categories"],
  ["categories", { country: "kr" }, "categories"],
  ["product", { id: "303" }, "product"],
  ["product", { id: 303, country: "gb" }, "product"],
  ["product", { url: PRODUCT }, "product"],
  ["variant", { id: "303", options: { "140": "324" } }, "variant"],
  ["variant", { id: 303, options: { "140": 324 }, country: "eu" }, "variant"],
  ["reviews", { id: "1288", page: 2 }, "reviews"],
  ["reviews", { url: PRODUCT, country: "us" }, "reviews"],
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

describe("jellycat namespace", () => {
  let client: Scavio;

  beforeEach(() => {
    client = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50 });
    vi.stubGlobal("fetch", vi.fn());
    vi.mocked(fetch).mockResolvedValue(ok);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it.each(ENDPOINTS)("jellycat.%s posts its body", async (method, args, path) => {
    await (client.jellycat as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/jellycat/${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(args);
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.jellycat))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["categories", "category", "product", "reviews", "search", "variant"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("categories works with no options", async () => {
    await client.jellycat.categories();
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe("https://api.scavio.dev/api/v1/jellycat/categories");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual({});
  });

  it("is not the jcpenney namespace", () => {
    expect(client.jellycat).not.toBe(client.jcpenney as unknown);
    expect(client.jellycat.constructor.name).toBe("JellycatNamespace");
  });

  it("retries a 503 as usual", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(fail(503)).mockResolvedValueOnce(ok);
    await client.jellycat.search({ query: "bunny" });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("states the credits, the time and the stores and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/jellycat.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(6);
    expect(flat.match(/Costs 1 credit\./g)?.length).toBe(6);
    // the backend TIME const, verbatim
    expect(flat.match(/Usually 2 to 8 s; allow 60 s\./g)?.length).toBe(6);
    expect(flat).toContain("Scavio fetches the public page on request");
    expect(flat).toContain(
      "us (US and Canada, USD), gb (GBP), eu (EUR, English), de, fr (EUR) and kr (KRW), each in its own language; product ids differ between the stores.",
    );
    expect(flat).toContain("Prices are as shown by Jellycat in the store's currency");
    expect(flat).toContain("Scavio never computes a saving.");
    expect(flat).toContain("16 cards a page with the store's result count");
    expect(flat).toContain("24 cards a page");
    expect(flat).toContain("A path the store does not have is a charged 404.");
    expect(flat).toContain("A product the store does not have is a charged 404.");
    expect(flat).toContain("A size choice the store does not offer for the product is a charged 404.");
    expect(flat).toContain("Reviewer names are not returned.");
    expect(flat).toContain("The page of results (default 1, up to 100).");
    expect(flat).toContain("The page of reviews, 5 a page (default 1, up to 500).");
    expect(flat).toContain("(up to 5 pairs)");
    expect(flat).not.toMatch(
      /\b(ai|browser|render\w*|proxy|proxies|cookies?|official|partner\w*|affiliat\w*|scrap\w*|crawl\w*|harvest\w*|embedded|pool\w*|monitoring|mining|resale|resell\w*|flip\w*|upstream|retr(y|ies|ied)|live|alerts?|track\w*|bots?|geocod\w*|cheapest|real-time|training|rag|grounding|dataset|database|restock\w*|drops?|third-party|collectors?|collectibles?|hunt\w*|follow\w*|bigcommerce)\b/i,
    );
  });

  it.each(firstOfEach)("jellycat.%s raises the request timeout, never lowers it", async (method, args) => {
    expect(JELLYCAT_TIMEOUT).toBe(60_000);
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);
    const call = (c: Scavio) => (c.jellycat as unknown as Ns)[method]!(args);

    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 10_000 }));
    expect(delays()).toContain(JELLYCAT_TIMEOUT);

    spy.mockClear();
    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
    expect(delays()).toContain(400_000);
    expect(delays()).not.toContain(JELLYCAT_TIMEOUT);
  });
});
