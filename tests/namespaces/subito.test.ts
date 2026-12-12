import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, SUBITO_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>];

const AD = "https://www.subito.it/appartamenti/trilocale-a-milano-milano-665447464.htm";
const SHOP = "https://impresapiu.subito.it/shops/7429-radovix-immobiliare";
const ENDPOINTS: Row[] = [
  ["search", {}],
  ["search", { query: "golf", category: "auto", region: "lombardia", province: "milano", sort: "price_asc" }],
  ["search", { query: "iphone 13", category: "telefonia", shippable_only: true, min_price: 100, max_price: 400 }],
  ["search", { category: "camere-posti-letto", ad_type: "rent", page: 2, title_only: true }],
  ["ad", { id: "665447464" }],
  ["ad", { id: 665447464 }],
  ["ad", { url: AD }],
  ["categories", {}],
  ["shop", { shop_id: "7429" }],
  ["shop", { shop_id: 7429, category_id: "29", sort: "price_asc", page: 2 }],
  ["shop", { url: SHOP }],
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

describe("subito namespace", () => {
  let client: Scavio;

  beforeEach(() => {
    client = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50 });
    vi.stubGlobal("fetch", vi.fn());
    vi.mocked(fetch).mockResolvedValue(ok);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it.each(ENDPOINTS)("subito.%s posts its body", async (method, args) => {
    await (client.subito as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/subito/${method}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(args);
  });

  it("search and categories need no options", async () => {
    await client.subito.search();
    await client.subito.categories();
    for (const call of vi.mocked(fetch).mock.calls) {
      expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual({});
    }
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.subito))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["ad", "categories", "search", "shop"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("retries a 503 as usual", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(fail(503)).mockResolvedValueOnce(ok);
    await client.subito.search({ query: "golf" });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("states the credits, the time and the privacy rule and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/subito.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(4);
    expect(flat.match(/Costs 1 credit\./g)?.length).toBe(4);
    expect(flat.match(/Usually takes 2 to 8 s; allow 60 s\./g)?.length).toBe(4);
    expect(flat).toContain("Scavio fetches the public page on request");
    expect(flat).toContain("Italy only: prices in EUR, values in Italian as Subito gives them.");
    expect(flat).toContain("asking prices as shown by Subito");
    expect(flat).toContain("savings are never computed");
    expect(flat).toContain("is_business false only, never a name, phone, email or profile");
    expect(flat).toContain("business name and shop id only");
    expect(flat).toContain("[phone removed] / [email removed]");
    expect(flat).toContain("Contact names and contact details are never returned.");
    expect(flat).toContain("removed, sold or expired is a charged 404");
    expect(flat).not.toMatch(
      /\b(browser|render\w*|proxy|proxies|cookies?|official|scrap\w*|crawl\w*|harvest\w*|embedded|pool\w*|monitor\w*|mining|resale|resell\w*|flip\w*|notif\w*|upstream|retr(y|ies|ied)|live|alerts?|track\w*|bots?|geocod\w*|cheapest|real-time|training|rag|grounding|dataset|database)\b/i,
    );
  });

  it.each(firstOfEach)("subito.%s raises the request timeout, never lowers it", async (method, args) => {
    expect(SUBITO_TIMEOUT).toBe(60_000);
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);
    const call = (c: Scavio) => (c.subito as unknown as Ns)[method]!(args);

    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 10_000 }));
    expect(delays()).toContain(SUBITO_TIMEOUT);

    spy.mockClear();
    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
    expect(delays()).toContain(400_000);
    expect(delays()).not.toContain(SUBITO_TIMEOUT);
  });
});
