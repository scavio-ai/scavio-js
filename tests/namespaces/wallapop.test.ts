import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, WALLAPOP_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const SLUG = "iphone-13-verde-como-nuevo---funda-de-regalo-1333868098";
const ITEM = `https://es.wallapop.com/item/${SLUG}`;
const NEXT = "eyJhbGciOiJIUzI1NiJ9.eyJwYXJhbXMiOnt9fQ.uUJO7N5ArH8MjqZq0dm3w9JJ7uXEfdj9AKQlCPyqdV4";
const ENDPOINTS: Row[] = [
  ["search", { query: "iphone 13", city: "Sevilla", distance_km: 30, sort: "newest" }, "search"],
  [
    "search",
    {
      category_id: "17000",
      country: "it",
      latitude: 45.4642,
      longitude: 9.19,
      distance_km: 50,
      min_price: 100,
      max_price: 500.5,
      condition: ["new", "as_good_as_new"],
      shippable_only: true,
      posted_within: "last_7_days",
      sort: "price_asc",
    },
    "search",
  ],
  ["search", { query: "bicicleta", category_id: 17000, subcategory_id: 10108, condition: "good" }, "search"],
  ["search", { next_page: NEXT, country: "pt" }, "search"],
  ["item", { slug: SLUG }, "item"],
  ["item", { id: "pzpkv3wd25j3", country: "it" }, "item"],
  ["item", { url: ITEM }, "item"],
  ["categories", { country: "pt" }, "categories"],
  ["sellerItems", { user_id: "xzo88yg4ll69" }, "seller_items"],
  ["sellerItems", { user_id: "xzo88yg4ll69", country: "es", next_page: "SSMxMzE5MDQ3NDg3X0RfVSM0MDU1MjMwMzNfUCMy" }, "seller_items"],
  ["sellerReviews", { user_id: "qzm437l2eyzv" }, "seller_reviews"],
  ["sellerReviews", { user_id: "qzm437l2eyzv", country: "it", page: 2 }, "seller_reviews"],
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

describe("wallapop namespace", () => {
  let client: Scavio;

  beforeEach(() => {
    client = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50 });
    vi.stubGlobal("fetch", vi.fn());
    vi.mocked(fetch).mockResolvedValue(ok);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it.each(ENDPOINTS)("wallapop.%s posts its body", async (method, args, path) => {
    await (client.wallapop as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/wallapop/${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(args);
  });

  it("categories needs no options", async () => {
    await client.wallapop.categories();
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual({});
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.wallapop))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["categories", "item", "search", "sellerItems", "sellerReviews"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("retries a 503 as usual", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(fail(503)).mockResolvedValueOnce(ok);
    await client.wallapop.search({ query: "bicicleta" });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("states the credits, the time and the privacy rule and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/wallapop.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(5);
    expect(flat.match(/Costs 1 credit\./g)?.length).toBe(5);
    expect(flat.match(/Usually takes 1 to 8 s; allow 60 s\./g)?.length).toBe(5);
    expect(flat).toContain("Scavio fetches the public page on request");
    expect(flat).toContain(
      "Spain, Italy and Portugal (country es, it, pt): prices in EUR, text in the language of each Wallapop site.",
    );
    expect(flat).toContain("asking prices as shown by Wallapop");
    expect(flat).toContain("savings are never computed");
    expect(flat).toContain("user id with the site's own top-profile and professional flags");
    expect(flat).toContain("name, picture, profile link, join date and location are never returned");
    expect(flat).toContain("nor the map point of a listing or seller");
    expect(flat).toContain("[phone removed] / [email removed]");
    expect(flat).toContain("centred on the market's main city (Madrid, Roma, Lisboa)");
    expect(flat).toContain("Wallapop gives no total count");
    expect(flat).toContain("Reviewers are never returned.");
    expect(flat).toContain("A listing that was removed is a charged 404.");
    expect(flat.match(/An unknown user id is a charged 404\./g)?.length).toBe(2);
    expect(flat).not.toMatch(
      /\b(browser|render\w*|proxy|proxies|cookies?|official|scrap\w*|crawl\w*|harvest\w*|embedded|pool\w*|monitor\w*|mining|resale|resell\w*|flip\w*|notif\w*|upstream|retr(y|ies|ied)|live|alerts?|track\w*|bots?|geocod\w*|cheapest|real-time|training|rag|grounding|dataset|database|avatars?|coordinates|largest)\b/i,
    );
  });

  it.each(firstOfEach)("wallapop.%s raises the request timeout, never lowers it", async (method, args) => {
    expect(WALLAPOP_TIMEOUT).toBe(60_000);
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);
    const call = (c: Scavio) => (c.wallapop as unknown as Ns)[method]!(args);

    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 10_000 }));
    expect(delays()).toContain(WALLAPOP_TIMEOUT);

    spy.mockClear();
    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
    expect(delays()).toContain(400_000);
    expect(delays()).not.toContain(WALLAPOP_TIMEOUT);
  });
});
