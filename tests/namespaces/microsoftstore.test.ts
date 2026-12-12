import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, MICROSOFTSTORE_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const PRODUCT = "https://www.microsoft.com/en-us/d/xbox-series-x/8wj714n3rbtl";
const FRCA = "https://www.microsoft.com/fr-ca/d/xbox-wireless-controller/8xn59crbsqgz";
const ENDPOINTS: Row[] = [
  ["search", { query: "xbox controller", sort: "price_asc" }, "search"],
  ["search", { query: "surface", country: "ca", language: "fr", filters: { category: "Microsoft Surface" } }, "search"],
  ["search", { query: "xbox", country: "jp", filters: { price: "100To" }, page: 2 }, "search"],
  ["product", { id: "8wj714n3rbtl" }, "product"],
  ["product", { id: "8xn59crbsqgz", country: "de" }, "product"],
  ["product", { url: PRODUCT }, "product"],
  ["product", { url: FRCA }, "product"],
  ["suggestions", { query: "surface key" }, "suggestions"],
  ["suggestions", { query: "xbox", country: "gb" }, "suggestions"],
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

describe("microsoftstore namespace", () => {
  let client: Scavio;

  beforeEach(() => {
    client = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50 });
    vi.stubGlobal("fetch", vi.fn());
    vi.mocked(fetch).mockResolvedValue(ok);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it.each(ENDPOINTS)("microsoftstore.%s posts its body", async (method, args, path) => {
    await (client.microsoftstore as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/microsoftstore/${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(args);
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.microsoftstore))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["product", "search", "suggestions"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("retries a 503 as usual", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(fail(503)).mockResolvedValueOnce(ok);
    await client.microsoftstore.search({ query: "xbox" });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("states the credits, the time and the storefronts and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/microsoftstore.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(3);
    expect(flat.match(/Costs 1 credit\./g)?.length).toBe(3);
    expect(flat.match(/Usually takes 2 to 10 s; allow 60 s\./g)?.length).toBe(3);
    expect(flat).toContain("Scavio fetches the public page on request");
    expect(flat).toContain("Storefronts: us, ca (en or fr), gb, au, nz, ie, de, fr, it, es, nl, jp; default us");
    expect(flat).toContain("Prices are as shown by the Microsoft Store in the storefront's currency");
    expect(flat).toContain("Scavio never computes a saving.");
    expect(flat).toContain("keep the first of each id");
    expect(flat).toContain("(or an app, game or subscription) is a charged 404.");
    expect(flat).toContain("No reviews are shown on the Microsoft Store product pages.");
    expect(flat).not.toMatch(
      /\b(browser|render\w*|proxy|proxies|cookies?|official|partner\w*|affiliat\w*|scrap\w*|crawl\w*|harvest\w*|embedded|pool\w*|monitor\w*|mining|resale|resell\w*|flip\w*|notif\w*|upstream|retr(y|ies|ied)|live|alerts?|track\w*|bots?|geocod\w*|cheapest|real-time|training|rag|grounding|dataset|database|restock\w*|drops?|trade-in)\b/i,
    );
  });

  it.each(firstOfEach)("microsoftstore.%s raises the request timeout, never lowers it", async (method, args) => {
    expect(MICROSOFTSTORE_TIMEOUT).toBe(60_000);
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);
    const call = (c: Scavio) => (c.microsoftstore as unknown as Ns)[method]!(args);

    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 10_000 }));
    expect(delays()).toContain(MICROSOFTSTORE_TIMEOUT);

    spy.mockClear();
    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
    expect(delays()).toContain(400_000);
    expect(delays()).not.toContain(MICROSOFTSTORE_TIMEOUT);
  });
});
