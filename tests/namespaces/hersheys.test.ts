import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, HERSHEYS_REVIEWS_TIMEOUT, HERSHEYS_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>];

const UPC = "034000021031";
const URL_PRODUCT = "https://shop.hersheys.com/our-brands/golden-almond/034000021031.html";
const GRID = {
  sort: "price_asc",
  page: 2,
  filters: { "by-chocolate-type": ["Milk Chocolate", "Dark Chocolate"], isNew: "New" },
  min_price: 5,
  max_price: 24.99,
};
const ENDPOINTS: Row[] = [
  ["search", { query: "kisses" }],
  ["search", { query: "kisses", ...GRID }],
  ["category", { path: "/our-brands/kisses" }],
  ["category", { path: "/holiday", ...GRID }],
  ["category", { url: "https://shop.hersheys.com/our-brands/kisses/" }],
  ["product", { pid: UPC }],
  ["product", { url: URL_PRODUCT }],
  ["reviews", { pid: UPC }],
  ["reviews", { url: URL_PRODUCT }],
  ["suggestions", { query: "kis" }],
];
const firstOfEach = ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0]) === i);

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

describe("hersheys namespace", () => {
  let client: Scavio;

  beforeEach(() => {
    client = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50 });
    vi.stubGlobal("fetch", vi.fn());
    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ data: {} }),
    } as Response);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it.each(ENDPOINTS)("hersheys.%s posts its body", async (method, args) => {
    await (client.hersheys as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/hersheys/${method}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(args);
  });

  it("sends pid as text, with its leading 0", async () => {
    await client.hersheys.product({ pid: UPC });
    expect((vi.mocked(fetch).mock.calls[0]![1] as RequestInit).body).toBe('{"pid":"034000021031"}');
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.hersheys))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["category", "product", "reviews", "search", "suggestions"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it("states 1 credit and the time on every method and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/hersheys.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(5);
    expect(flat.match(/Costs 1 credit\./g)?.length).toBe(5);
    expect(flat).not.toMatch(/Costs [02-9]/);
    expect(flat.match(/Usually takes 1 to 10 s, up to about 120 s\./g)?.length).toBe(4);
    expect(flat.match(/Usually takes 15 to 30 s, up to about 180 s\./g)?.length).toBe(1);
    expect(flat).toContain("Scavio fetches the public page on request");
    expect(flat).toContain("as shown by The Hershey's Store");
    expect(flat).toContain("savings are never computed");
    expect(flat).toContain("Always text: a UPC can start with 0.");
    expect(flat).toContain("gives no unit counts");
    expect(flat).toContain("no nutrition facts or ingredient list");
    expect(flat).toContain("Names, ids and locations of the people who wrote them are never returned");
    expect(flat).toContain("Suggested products carry no price");
    expect(flat).not.toMatch(
      /\b(browser|render\w*|proxy|proxies|cookies?|official|scrap\w*|crawl\w*|harvest\w*|embedded|pool\w*|monitor\w*|track\w*|mining|upstream|retr(y|ies|ied)|salesforce|demandware|bazaarvoice|geocode|live|cheap\w*|https)\b/i,
    );
  });

  it.each(firstOfEach)("hersheys.%s raises the request timeout, never lowers it", async (method, args) => {
    expect([HERSHEYS_TIMEOUT, HERSHEYS_REVIEWS_TIMEOUT]).toEqual([120_000, 180_000]);
    const floor = method === "reviews" ? HERSHEYS_REVIEWS_TIMEOUT : HERSHEYS_TIMEOUT;
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);
    const call = (c: Scavio) => (c.hersheys as unknown as Ns)[method]!(args);

    await call(client);
    expect(delays()).toContain(floor);

    spy.mockClear();
    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
    expect(delays()).toContain(400_000);
    expect(delays()).not.toContain(floor);
  });
});
