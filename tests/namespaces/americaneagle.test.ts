import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, AMERICANEAGLE_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const PRODUCT = "https://www.ae.com/us/en/p/men/jeans/slim-fit-jeans/ae-slim-jean/0117_6981_483";
const LISTING = "https://www.ae.com/us/en/c/aerie/clothing/cat870009";
const ENDPOINTS: Row[] = [
  ["product", { id: "0117_6981_483" }, "product"],
  ["product", { id: "0117_6981_483", country: "ca", language: "fr" }, "product"],
  ["product", { url: PRODUCT }, "product"],
  ["category", { id: "cat870009", sort: "price_asc" }, "category"],
  [
    "category",
    { id: "cat870009", country: "mx", language: "en", filters: { Color: ["black", "white"], brand: "Aerie" } },
    "category",
  ],
  ["category", { url: LISTING }, "category"],
  ["categories", {}, "categories"],
  ["categories", { brand: "aerie" }, "categories"],
  ["categories", { brand: "ae", country: "mx", language: "es" }, "categories"],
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

describe("americaneagle namespace", () => {
  let client: Scavio;

  beforeEach(() => {
    client = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50 });
    vi.stubGlobal("fetch", vi.fn());
    vi.mocked(fetch).mockResolvedValue(ok);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it.each(ENDPOINTS)("americaneagle.%s posts its body", async (method, args, path) => {
    await (client.americaneagle as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/americaneagle/${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(args);
  });

  it("has every endpoint and no keyword search", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.americaneagle))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["categories", "category", "product"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("categories works with no options", async () => {
    await client.americaneagle.categories();
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe("https://api.scavio.dev/api/v1/americaneagle/categories");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual({});
  });

  it("retries a 503 as usual", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(fail(503)).mockResolvedValueOnce(ok);
    await client.americaneagle.product({ id: "0117_6981_483" });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("states the credits, the time and the markets and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/americaneagle.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(3);
    expect(flat.match(/Costs 1 credit\./g)?.length).toBe(3);
    // the backend TIME const, verbatim
    expect(flat.match(/Usually 2 to 12 s; allow 60 s\./g)?.length).toBe(3);
    expect(flat).toContain("Scavio fetches the public page on request");
    expect(flat).toContain("Markets: us (en), ca (en or fr), mx (es or en), each in its own currency");
    expect(flat).toContain("Mexico has its own catalog: an id from another market can be a charged 404 there.");
    expect(flat).toContain("Keyword search is not offered: browse with categories and category.");
    expect(flat).toContain("Prices are as shown by American Eagle in the market's currency");
    expect(flat).toContain("Savings are never computed.");
    expect(flat).toContain("(available, only a few left online, sold out; no unit counts)");
    expect(flat).toContain("the listing's first 30 items in the site's order with the site's total");
    expect(flat).toContain("There is no page parameter");
    expect(flat).toContain("up to 10 facets and 20 values each");
    expect(flat).toContain("A product the store does not have is a charged 404.");
    expect(flat).toContain("A listing the store does not have is a charged 404.");
    expect(flat).not.toMatch(
      /\b(ai|browser|render\w*|proxy|proxies|cookies?|official|partner\w*|affiliat\w*|scrap\w*|crawl\w*|harvest\w*|embedded|pool\w*|monitoring|mining|resale|resell\w*|flip\w*|upstream|retr(y|ies|ied)|live|alerts?|track\w*|bots?|geocod\w*|cheapest|real-time|training|rag|grounding|dataset|database|restock\w*|drops?|third-party|shoebox|fastboot|international|suggestions?)\b/i,
    );
  });

  it.each(firstOfEach)("americaneagle.%s raises the request timeout, never lowers it", async (method, args) => {
    expect(AMERICANEAGLE_TIMEOUT).toBe(60_000);
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);
    const call = (c: Scavio) => (c.americaneagle as unknown as Ns)[method]!(args);

    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 10_000 }));
    expect(delays()).toContain(AMERICANEAGLE_TIMEOUT);

    spy.mockClear();
    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
    expect(delays()).toContain(400_000);
    expect(delays()).not.toContain(AMERICANEAGLE_TIMEOUT);
  });
});
