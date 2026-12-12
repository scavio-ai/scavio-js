import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, REVOLVE_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const PRODUCT = "https://www.revolve.com/la-fuori-botanical-symphony-printed-bodycon-dress-in-printed/dp/LFUO-WD76/";
const LISTING = "https://www.revolve.com/sale/all-sale-items/br/54cc7b/";
const ENDPOINTS: Row[] = [
  ["search", { query: "maxi dress" }, "search"],
  ["search", { query: "maxi dress", sort: "price_asc", page: 2, country: "us" }, "search"],
  ["category", { url: LISTING }, "category"],
  ["category", { url: LISTING, sort: "newest_markdowns", page: 3 }, "category"],
  ["category", { path: "dresses/br/a8e981", sort: "designer" }, "category"],
  ["product", { id: "LFUO-WD76" }, "product"],
  ["product", { url: PRODUCT, country: "us" }, "product"],
  // an unknown key is a wire field: sent as is (the transport is stubbed below)
  ["product", { id: "LFUO-WD76", size: "S" }, "product"],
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

describe("revolve namespace", () => {
  let client: Scavio;

  // Every test runs with fetch stubbed: nothing reaches the network.
  beforeEach(() => {
    client = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50 });
    vi.stubGlobal("fetch", vi.fn());
    vi.mocked(fetch).mockResolvedValue(ok);
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it.each(ENDPOINTS)("revolve.%s posts its body", async (method, args, path) => {
    await (client.revolve as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/revolve/${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(args);
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.revolve))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["category", "product", "search"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("revolve is its own namespace and shadows no client member", () => {
    expect(client.revolve.constructor.name).toBe("RevolveNamespace");
    let proto: object | null = Object.getPrototypeOf(client);
    while (proto) {
      expect(Object.getOwnPropertyNames(proto)).not.toContain("revolve");
      proto = Object.getPrototypeOf(proto);
    }
    // the reverb namespace (a neighbour by name) is untouched
    expect(client.reverb.constructor.name).toBe("ReverbNamespace");
    expect(fetch).not.toHaveBeenCalled();
  });

  it("retries a 503 as usual", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(fail(503)).mockResolvedValueOnce(ok);
    await client.revolve.product({ id: "LFUO-WD76" });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("states the credits, the time and the market and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/revolve.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(3);
    expect(flat.match(/Costs 2 credits\./g)?.length).toBe(3);
    expect(flat).toContain("Credits: 2 per call.");
    // the backend TIME const, verbatim: once per method, plus the REVOLVE_TIMEOUT doc
    expect(flat.match(/Usually 5 to 25 s; allow 60 s\./g)?.length).toBe(3);
    expect(flat.match(/usually 5 to 25 s; allow 60 s\)/g)?.length).toBe(1);
    expect(flat).toContain("Scavio fetches the public page on request");
    expect(flat).toContain(
      "Revolve's own US shop (women's and men's clothing, dresses, shoes, bags, designer brands), prices in USD",
    );
    expect(flat).toContain("country accepts us only (any other value is refused)");
    expect(flat).toContain(
      "Prices are as shown by Revolve: the price it asks now and the earlier price it shows struck through during a sale. Savings are never computed.",
    );
    // RV_PAGE_SIZE 50 and RV_MAX_PAGE 200 in the backend; RV_SORTS with featured the default
    expect(flat).toContain("Page number, 50 items a page, 1 to 200 (default 1).");
    expect(flat).toContain(
      '"featured" | "newest" | "newest_markdowns" | "popular" | "price_asc" | "price_desc" | "designer"',
    );
    expect(flat).toContain('export type RevolveCountry = "us";');
    expect(flat).toContain("a designer page, a sale page or a top-level listing such as clothing, dresses or sale");
    expect(flat).toContain(
      "color, category, the pre-order flag and the sizes in stock come for the first 25 rows of the first page, when the page shows them (null elsewhere)",
    );
    expect(flat).toContain(
      "Some subcategory listings cannot be read: those answer an unbilled 502 (use search, a designer page or a sale page).",
    );
    expect(flat).toContain("No unit counts, ratings or reviews.");
    expect(flat).toContain("A listing Revolve does not have is a charged 404.");
    expect(flat).toContain("A style number Revolve does not have is a charged 404.");
    expect(flat).not.toMatch(
      /\b(ai|browser|render\w*|proxy|proxies|cookies?|official|partner\w*|affiliat\w*|scrap\w*|crawl\w*|harvest\w*|embedded|pool\w*|monitoring|mining|resale|resell\w*|flip\w*|upstream|retr(y|ies|ied)|live|alerts?|track\w*|bots?|geocod\w*|cheapest|real-time|training|rag|grounding|dataset|database|restock\w*|drops?|third-party|suggestions?|super|you save|breach\w*|lawsuits?|protection|blocked)\b/i,
    );
  });

  it("uses a 60 s floor on every method", () => {
    expect(REVOLVE_TIMEOUT).toBe(60_000);
  });

  it.each(firstOfEach)("revolve.%s raises the request timeout to 60 s, never lowers it", async (method, args) => {
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);
    const call = (c: Scavio) => (c.revolve as unknown as Ns)[method]!(args);

    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 10_000 }));
    expect(delays()).toContain(REVOLVE_TIMEOUT);

    spy.mockClear();
    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 300_000 }));
    expect(delays()).toContain(300_000);
    expect(delays()).not.toContain(REVOLVE_TIMEOUT);
    expect(fetch).toHaveBeenCalledTimes(2);
  });
});
