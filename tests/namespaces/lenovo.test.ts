import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, LENOVO_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string];

const PRODUCT =
  "https://www.lenovo.com/us/en/p/laptops/ideapad/ideapad-2-in-1-series/lenovo-ideapad-5-2-in-1-gen-10-14-inch-amd/83kt001tus";
const ENDPOINTS: Row[] = [
  ["search", { query: "thinkpad", sort: "price_asc", filters: { lengs_US_Memory_facet_704: "32 GB" } }, "search"],
  ["search", { query: "yoga", country: "ch", language: "fr", page: 2, page_size: 60 }, "search"],
  ["search", { query: "thinkpad", shop: "outlet", sort: "newest" }, "search"],
  ["product", { id: "83KT001TUS" }, "product"],
  ["product", { id: "83KT001TUS", country: "jp" }, "product"],
  ["product", { id: "21V7CTO1WW-PF6CLTR6", shop: "outlet" }, "product"],
  ["product", { url: PRODUCT }, "product"],
  ["suggestions", { query: "thinkpad x1" }, "suggestions"],
  ["suggestions", { query: "legion", country: "hk", language: "en" }, "suggestions"],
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

describe("lenovo namespace", () => {
  let client: Scavio;

  beforeEach(() => {
    client = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50 });
    vi.stubGlobal("fetch", vi.fn());
    vi.mocked(fetch).mockResolvedValue(ok);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it.each(ENDPOINTS)("lenovo.%s posts its body", async (method, args, path) => {
    await (client.lenovo as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/lenovo/${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(args);
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.lenovo))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["product", "search", "suggestions"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("retries a 503 as usual", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(fail(503)).mockResolvedValueOnce(ok);
    await client.lenovo.search({ query: "thinkpad" });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("states the credits, the time and the shops and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/lenovo.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(3);
    expect(flat.match(/Costs 1 credit\./g)?.length).toBe(3);
    expect(flat.match(/Usually takes 2 to 6 s; allow 60 s\./g)?.length).toBe(2);
    expect(flat.match(/Usually takes 5 to 12 s; allow 60 s\./g)?.length).toBe(1);
    expect(flat).toContain("Scavio fetches the public page on request");
    expect(flat).toContain(
      "Shops: us, ca (en, fr), gb, ie, de, at, ch (de, fr, en), fr, be (fr, nl), nl, it, es, pt, fi, dk, se, no, au, nz, in, sg, my, ph, th (th, en), hk (zh, en), tw, jp, kr, br, mx, ar, cl, co, pe; default us",
    );
    expect(flat).toContain("Prices are as shown by Lenovo in the shop's currency");
    expect(flat).toContain("Scavio never computes a saving; member and sign-in prices are never returned.");
    expect(flat).toContain("by id they are a charged 404");
    expect(flat).toContain("A product the shop does not have is a charged 404.");
    expect(flat).not.toMatch(
      /\b(browser|render\w*|proxy|proxies|cookies?|official|partner\w*|affiliat\w*|scrap\w*|crawl\w*|harvest\w*|embedded|pool\w*|monitor\w*|mining|resale|resell\w*|flip\w*|upstream|retr(y|ies|ied)|live|alerts?|track\w*|bots?|geocod\w*|cheapest|real-time|training|rag|grounding|dataset|database|restock\w*|drops?|china|education)\b/i,
    );
  });

  it.each(firstOfEach)("lenovo.%s raises the request timeout, never lowers it", async (method, args) => {
    expect(LENOVO_TIMEOUT).toBe(60_000);
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);
    const call = (c: Scavio) => (c.lenovo as unknown as Ns)[method]!(args);

    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 10_000 }));
    expect(delays()).toContain(LENOVO_TIMEOUT);

    spy.mockClear();
    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
    expect(delays()).toContain(400_000);
    expect(delays()).not.toContain(LENOVO_TIMEOUT);
  });
});
