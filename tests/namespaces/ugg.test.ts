import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, UGG_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const PRODUCT = "https://www.ugg.com/women-slippers/elea-slip-on/1171390.html";
const LISTING = "https://www.ugg.com/men-markdowns/";
const ENDPOINTS: Row[] = [
  ["search", { query: "slippers" }, "search"],
  ["search", { query: "classic mini", sort: "price_asc", page: 2, country: "us" }, "search"],
  ["category", { id: "women-slippers" }, "category"],
  ["category", { url: LISTING, sort: "top_rated", page: 2 }, "category"],
  ["product", { id: "1101110" }, "product"],
  ["product", { id: "1101110", color: "BLK" }, "product"],
  ["product", { url: PRODUCT }, "product"],
  // an unknown key is a wire field: sent as is (the transport is stubbed below)
  ["product", { id: "1101110", size: "9" }, "product"],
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

describe("ugg namespace", () => {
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

  it.each(ENDPOINTS)("ugg.%s posts its body", async (method, args, path) => {
    await (client.ugg as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/ugg/${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(args);
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.ugg))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["category", "product", "search"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("ugg is its own namespace and shadows no client member", () => {
    expect(client.ugg.constructor.name).toBe("UggNamespace");
    let proto: object | null = Object.getPrototypeOf(client);
    while (proto) {
      expect(Object.getOwnPropertyNames(proto)).not.toContain("ugg");
      proto = Object.getPrototypeOf(proto);
    }
    expect(fetch).not.toHaveBeenCalled();
  });

  it("retries a 503 as usual", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(fail(503)).mockResolvedValueOnce(ok);
    await client.ugg.product({ id: "1101110" });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("states the credits, the time and the market and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/ugg.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(3);
    expect(flat.match(/Costs 2 credits\./g)?.length).toBe(3);
    expect(flat).toContain("Credits: 2 per call.");
    // the backend TIME const, verbatim: once per method, plus the UGG_TIMEOUT doc
    expect(flat.match(/Usually 5 to 15 s; allow 60 s\./g)?.length).toBe(3);
    expect(flat.match(/usually 5 to 15 s; allow 60 s\)/g)?.length).toBe(1);
    expect(flat).toContain("Scavio fetches the public page on request");
    expect(flat).toContain("UGG's US shop (boots, slippers, sandals, clothing), prices in USD");
    expect(flat).toContain("country accepts us only (any other value is refused)");
    expect(flat).toContain(
      "Prices are as shown by UGG: the price it shows now and the higher price it shows struck through during a sale, with its own discount label. Savings are never computed.",
    );
    // UGG_PAGE_SIZE 36 and UGG_MAX_PAGE 50 in the backend; UGG_SORTS with recommended the default
    expect(flat).toContain("Page number, 36 items a page, 1 to 50 (default 1).");
    expect(flat).toContain('"recommended" | "price_asc" | "price_desc" | "top_rated"');
    expect(flat).toContain("export type UggCountry = \"us\";");
    expect(flat).toContain("36 items a page (one per color of a style)");
    expect(flat).toContain("redirect says where (a product redirect comes with no rows).");
    expect(flat).toContain("(in stock, selling fast, backorder with the estimated shipping text, out of stock)");
    expect(flat).toContain("No unit counts, ratings or reviews.");
    expect(flat).toContain("An old id the site answers with its replacement product says so in notes.");
    expect(flat).toContain("A listing the shop does not have is a charged 404.");
    expect(flat).toContain("A product the shop does not have is a charged 404.");
    expect(flat).not.toMatch(
      /\b(ai|browser|render\w*|proxy|proxies|cookies?|official|partner\w*|affiliat\w*|deckers|scrap\w*|crawl\w*|harvest\w*|embedded|pool\w*|monitoring|mining|resale|resell\w*|flip\w*|upstream|retr(y|ies|ied)|live|alerts?|track\w*|bots?|geocod\w*|cheapest|real-time|training|rag|grounding|dataset|database|restock\w*|drops?|third-party|suggestions?|super|you save)\b/i,
    );
  });

  it("uses a 60 s floor on every method", () => {
    expect(UGG_TIMEOUT).toBe(60_000);
  });

  it.each(firstOfEach)("ugg.%s raises the request timeout to 60 s, never lowers it", async (method, args) => {
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);
    const call = (c: Scavio) => (c.ugg as unknown as Ns)[method]!(args);

    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 10_000 }));
    expect(delays()).toContain(UGG_TIMEOUT);

    spy.mockClear();
    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 300_000 }));
    expect(delays()).toContain(300_000);
    expect(delays()).not.toContain(UGG_TIMEOUT);
    expect(fetch).toHaveBeenCalledTimes(2);
  });
});
