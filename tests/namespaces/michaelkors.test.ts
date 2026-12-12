import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, MICHAELKORS_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const CATEGORY = "https://www.michaelkors.com/women/handbags/crossbody-bags/";
const PRODUCT = "https://www.michaelkors.com/voyager-large-color-block-signature-logo-tote-bag/35S5SV6T7B.html";
const ENDPOINTS: Row[] = [
  ["search", { query: "crossbody", sort: "price_asc" }, "search"],
  [
    "search",
    {
      query: "tote",
      country: "ca",
      language: "fr",
      filters: { color_family_label: ["Black", "Brown"], gender: "female" },
      price_min: 100,
      price_max: 299.5,
      page: 2,
      page_size: 48,
    },
    "search",
  ],
  ["search", { query: "handtasche", country: "de" }, "search"],
  ["category", { url: CATEGORY, filters: { color_family_label: "Black" } }, "category"],
  [
    "category",
    { id: "womens-crossbody-bags", country: "us", language: "es", sort: "new_arrivals", page: 3 },
    "category",
  ],
  ["product", { id: "35S5SV6T7B_1596" }, "product"],
  ["product", { id: "35S5SV6T7B", color: "2615", size: "7_dot_5", country: "gb" }, "product"],
  ["product", { url: PRODUCT }, "product"],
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

describe("michaelkors namespace", () => {
  let client: Scavio;

  beforeEach(() => {
    client = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50 });
    vi.stubGlobal("fetch", vi.fn());
    vi.mocked(fetch).mockResolvedValue(ok);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it.each(ENDPOINTS)("michaelkors.%s posts its body", async (method, args, path) => {
    await (client.michaelkors as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/michaelkors/${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(args);
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.michaelkors))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["category", "product", "search"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("is not the michaels namespace", async () => {
    expect(client.michaelkors).not.toBe(client.michaels as unknown);
    expect(client.michaelkors.constructor.name).toBe("MichaelkorsNamespace");
    await client.michaelkors.search({ query: "crossbody" });
    expect(vi.mocked(fetch).mock.calls[0]![0]).toBe("https://api.scavio.dev/api/v1/michaelkors/search");
  });

  it("retries a 503 as usual", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(fail(503)).mockResolvedValueOnce(ok);
    await client.michaelkors.search({ query: "crossbody" });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("states the credits, the time and the shops and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/michaelkors.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(3);
    expect(flat.match(/Costs 1 credit\./g)?.length).toBe(3);
    // the backend TIME const, verbatim
    expect(flat.match(/Usually 2 to 10 s \(the gb, de and fr shops up to 20 s\); allow 60 s\./g)?.length).toBe(3);
    expect(flat).toContain("Scavio fetches the public page on request");
    expect(flat).toContain("Shops: us (en, es), ca (en, fr), gb, de, fr; default us");
    expect(flat).toContain("category is served on the us and ca shops only");
    expect(flat).toContain("For gb, de and fr use search.");
    expect(flat).toContain("Prices are as shown by Michael Kors in the shop's currency");
    expect(flat).toContain("Scavio never computes a saving.");
    expect(flat).toContain("A category the shop does not have is a charged 404.");
    expect(flat).toContain("A product the shop does not have is a charged 404.");
    expect(flat).toContain("Results per page, 1 to 48 (default 12");
    expect(flat).not.toMatch(
      /\b(ai|browser|render\w*|proxy|proxies|cookies?|official|partner\w*|affiliat\w*|scrap\w*|crawl\w*|harvest\w*|embedded|pool\w*|monitoring|mining|resale|resell\w*|flip\w*|upstream|retr(y|ies|ied)|live|alerts?|track\w*|bots?|geocod\w*|cheapest|real-time|training|rag|grounding|dataset|database|restock\w*|drops?|third-party|reviewers?)\b/i,
    );
  });

  it.each(firstOfEach)("michaelkors.%s raises the request timeout, never lowers it", async (method, args) => {
    expect(MICHAELKORS_TIMEOUT).toBe(60_000);
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);
    const call = (c: Scavio) => (c.michaelkors as unknown as Ns)[method]!(args);

    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 10_000 }));
    expect(delays()).toContain(MICHAELKORS_TIMEOUT);

    spy.mockClear();
    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
    expect(delays()).toContain(400_000);
    expect(delays()).not.toContain(MICHAELKORS_TIMEOUT);
  });
});
