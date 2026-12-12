import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, BHPHOTO_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>];

const PAGE = "https://www.bhphotovideo.com/c/product/1667800-REG/sony_ilce_7m4_b_alpha_a7_iv_mirrorless.html";
const ENDPOINTS: Row[] = [
  ["search", { query: "sony a7 iv", sort: "price_asc" }],
  ["search", { query: "sd card", filters: { fct_a_filter_by: "03_INSTOCK" }, page: 2 }],
  ["search", { query: "sd card", country: "us", sort: "top_rated", filters: { fct_brand_name: "sandisk" } }],
  ["product", { id: "1667800" }],
  ["product", { id: 1667800, country: "us" }],
  ["product", { url: PAGE }],
];
const firstOfEach = ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0]) === i);

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

const ok = { ok: true, json: () => Promise.resolve({ data: {} }) } as Response;

describe("bhphoto namespace", () => {
  let client: Scavio;

  beforeEach(() => {
    client = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50 });
    vi.stubGlobal("fetch", vi.fn());
    vi.mocked(fetch).mockResolvedValue(ok);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it.each(ENDPOINTS)("bhphoto.%s posts its body", async (method, args) => {
    await (client.bhphoto as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/bhphoto/${method}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(args);
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.bhphoto))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["product", "search"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("states the credits, the time and the store and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/bhphoto.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(2);
    expect(flat.match(/Costs 2 credits\./g)?.length).toBe(2);
    expect(flat.match(/Usually takes 4 to 12 s; allow 90 s\./g)?.length).toBe(2);
    expect(flat).toContain("Scavio fetches the public page on request");
    expect(flat).toContain("Store: United States (USD).");
    expect(flat).toContain("as shown by B&H Photo");
    expect(flat).toContain("Savings are never computed; a price the site does not show is null.");
    expect(flat).toContain("The site shows no unit counts.");
    expect(flat).toContain("When the site refuses a request, the answer is an uncharged 502: try again later.");
    expect(flat).toContain("A second {facet id: value} pair is refused");
    expect(flat).toContain("(the place can differ between requests)");
    expect(flat).toContain("A number the site does not know is a charged 404.");
    expect(flat).not.toMatch(
      /\b(browser|render\w*|proxy|proxies|cookies?|official|partner\w*|affiliat\w*|scrap\w*|crawl\w*|harvest\w*|embedded|pool\w*|monitor\w*|mining|resale|resell\w*|flip\w*|carts?|checkout|notif\w*|upstream|retr(y|ies|ied)|live|alerts?|track\w*|bots?|snip\w*|bypass\w*|skip\w*|cheapest|real-time|training|rag|grounding|dataset|database|restock\w*|drops?|reviews|suggestions?)\b/i,
    );
  });

  it.each(firstOfEach)("bhphoto.%s raises the request timeout, never lowers it", async (method, args) => {
    expect(BHPHOTO_TIMEOUT).toBe(90_000);
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);
    const call = (c: Scavio) => (c.bhphoto as unknown as Ns)[method]!(args);

    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 10_000 }));
    expect(delays()).toContain(BHPHOTO_TIMEOUT);

    spy.mockClear();
    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
    expect(delays()).toContain(400_000);
    expect(delays()).not.toContain(BHPHOTO_TIMEOUT);
  });
});
