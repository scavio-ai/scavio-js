import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, ScavioAPIError, SUPREME_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>];

const ENDPOINTS: Row[] = [
  ["catalog", {}],
  ["catalog", { market: "jp", category: "jackets", keyword: "puffer", limit: 10 }],
  ["product", { handle: "zwliej0szfmljotq" }],
  ["product", { handle: "_woxrpfxobuojlkl", market: "jp" }],
  ["product", { url: "https://us.supreme.com/products/zwliej0szfmljotq" }],
  ["stores", {}],
  ["stores", { city: "Seoul" }],
];
const firstOfEach = ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0]) === i);

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

const ok = { ok: true, json: () => Promise.resolve({ data: {} }) } as Response;
const fail = (status: number, retryAfter: string) =>
  ({
    ok: false,
    status,
    headers: new Headers({ "Retry-After": retryAfter }),
    json: () => Promise.resolve({ error: "Please try again later." }),
  }) as Response;

describe("supreme namespace", () => {
  let client: Scavio;

  beforeEach(() => {
    client = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50 });
    vi.stubGlobal("fetch", vi.fn());
    vi.mocked(fetch).mockResolvedValue(ok);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it.each(ENDPOINTS)("supreme.%s posts its body", async (method, args) => {
    await (client.supreme as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/supreme/${method}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(args);
  });

  it.each(["catalog", "stores"])("supreme.%s needs no options", async (method) => {
    await (client.supreme as unknown as Ns)[method]!();
    expect(JSON.parse((vi.mocked(fetch).mock.calls[0]![1] as RequestInit).body as string)).toEqual({});
  });

  it("has every endpoint and no search", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.supreme))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["catalog", "product", "stores"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
  });

  it.each(firstOfEach)("supreme.%s throws a 503 at once", async (method, args) => {
    vi.mocked(fetch).mockResolvedValueOnce(fail(503, "900"));
    const err = await (client.supreme as unknown as Ns)[method]!(args).catch((e: unknown) => e);
    expect(err).toBeInstanceOf(ScavioAPIError);
    expect((err as ScavioAPIError).statusCode).toBe(503);
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it("stops at a 503 that follows a retried 502", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(fail(502, "0")).mockResolvedValueOnce(fail(503, "900"));
    await expect(client.supreme.catalog()).rejects.toMatchObject({ statusCode: 503 });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("leaves the 503 retry of other namespaces as it was", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(fail(503, "0"));
    await client.louisvuitton.stores();
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("states 1 credit and the time on every method and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/supreme.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(3);
    expect(flat.match(/Costs 1 credit\./g)?.length).toBe(3);
    expect(flat).not.toMatch(/Costs [02-9]/);
    expect(flat.match(/Usually takes 1 to 6 s, sometimes about 25 s, up to about 120 s\./g)?.length).toBe(3);
    expect(flat.match(/An uncharged 503 means try again later\./g)?.length).toBe(3);
    expect(flat).toContain("Scavio fetches the public page on request");
    expect(flat).toContain("The site has no search");
    expect(flat).toContain("A filter, not a site search");
    expect(flat).toContain("Prices are as shown by Supreme");
    expect(flat).toContain("gives no unit counts");
    expect(flat).toContain("Product stock in a shop is not available");
    expect(flat).not.toMatch(
      /\b(browser|render\w*|proxy|proxies|cookies?|official|scrap\w*|crawl\w*|harvest\w*|embedded|pool\w*|monitor\w*|mining|resale|resell\w*|authentic\w*|upstream|retr(y|ies|ied)|shopify|live|drops?|alerts?|track\w*|restock\w*|snip\w*|bots?|previews?|geocode|timeout floor|https)\b/i,
    );
  });

  it.each(firstOfEach)("supreme.%s raises the request timeout, never lowers it", async (method, args) => {
    expect(SUPREME_TIMEOUT).toBe(120_000);
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);
    const call = (c: Scavio) => (c.supreme as unknown as Ns)[method]!(args);

    await call(client);
    expect(delays()).toContain(SUPREME_TIMEOUT);

    spy.mockClear();
    await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
    expect(delays()).toContain(400_000);
    expect(delays()).not.toContain(SUPREME_TIMEOUT);
  });
});
