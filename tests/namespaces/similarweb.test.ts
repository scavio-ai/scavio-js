import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, SIMILARWEB_TIMEOUT } from "../../src/index.js";

type Row = [method: string, args: Record<string, unknown>, path: string, body: Record<string, unknown>];

const LINK = "https://www.rei.com/c/camping-and-hiking";
const row = (method: string, args: Record<string, unknown>, body?: Record<string, unknown>): Row => [
  method,
  args,
  method,
  body ?? args,
];
const ENDPOINTS: Row[] = [
  row("website", { domain: "walmart.com" }),
  row("website", { domain: LINK }),
  row("website", { domain: "careers.walmart.com" }),
  // an unknown key is a wire field: sent as is (the transport is stubbed below)
  row("website", { domain: "walmart.com", sections: ["traffic"] }),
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

describe("similarweb namespace", () => {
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

  it.each(ENDPOINTS)("similarweb.%s posts its body", async (method, args, path, body) => {
    await (client.similarweb as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev/api/v1/similarweb/${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(body);
  });

  it("has every endpoint and nothing else", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.similarweb))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["website"]);
    const covered = new Set(ENDPOINTS.map((r) => r[0]));
    for (const m of methods) expect(covered.has(m)).toBe(true);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("similarweb is its own namespace and shadows no client member", () => {
    expect(client.similarweb.constructor.name).toBe("SimilarwebNamespace");
    let proto: object | null = Object.getPrototypeOf(client);
    while (proto) {
      expect(Object.getOwnPropertyNames(proto)).not.toContain("similarweb");
      proto = Object.getPrototypeOf(proto);
    }
    expect(fetch).not.toHaveBeenCalled();
  });

  it("retries a 503 as usual", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(fail(503)).mockResolvedValueOnce(ok);
    await client.similarweb.website({ domain: "walmart.com" });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("states the credits, the time and the data rules and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/similarweb.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/|\|)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(1);
    // SIMILARWEB_CREDIT_COST = 2 in the backend, a not-found included
    expect(flat.match(/Costs 2 credits\./g)?.length).toBe(1);
    expect(flat).toContain("Credits: 2 per call. Failed calls and refused inputs are not charged; a not-found is charged.");
    // the backend TIME const, verbatim: once on the method, plus the const doc
    expect(flat.match(/Usually 2 to 8 s; allow 90 s\./g)?.length).toBe(1);
    expect(flat.match(/usually 2 to 8 s; allow 90 s\)/g)?.length).toBe(1);
    expect(flat).not.toMatch(/up to \d+ s/);
    expect(flat).toContain("Scavio fetches the public page on request");
    // the route's ESTIMATES const, verbatim
    expect(flat).toContain(
      "Every figure is Similarweb's own estimate for the latest month it shows, as its public page for the domain gives it, not a measured count of the site's traffic.",
    );
    // the free page shows the leading channel's share only
    expect(flat).toContain("the free page shows the share of the leading channel only, so every other share is null.");
    expect(flat).toContain(
      "Rows Similarweb hides on its free page (some referring, outgoing and publisher sites) are left out; the totals are as the page gives them.",
    );
    expect(flat).toContain("Recent display ads list size and active days; their images are not returned.");
    expect(flat).toContain("Sections Similarweb shows no data for are null and named in no_data.");
    expect(flat).toContain(
      "A domain Similarweb shows no estimate for (unknown to it, or with too little traffic) is a charged 404.",
    );
    expect(flat).toContain("revenue_currency is as given (null where the page names none)");
    expect(flat).toContain('a domain (e.g. "walmart.com", "careers.walmart.com")');
    expect(flat).toContain('"https://www.rei.com/c/camping-and-hiking"');
    // the one required input
    expect(src).toMatch(/^\s*domain: string;/m);
    // any public domain: no country, language, page or date option
    expect(src).not.toMatch(/^\s*(country|language|page|month|start_date|end_date|url)\??:/m);
    // descriptive copy: Similarweb's own estimates, never a measured count; no other analytics or SEO vendor, no
    // fetching method, no ownership, partnership or official claim, nothing about terms, robots or court cases
    expect(flat).not.toMatch(
      /\b(real traffic|actual (visits|traffic)|true traffic|measured (visits|traffic)|exact\w*|accura\w*|precise\w*|guarantee\w*|official|affiliat\w*|partner\w*|owned|owners?|subsidiar\w*|terms|robots?|bots?|lawsuits?|courts?|class actions?|scrap\w*|crawl\w*|harvest\w*|extract\w*|browser|render\w*|proxy|proxies|protection|captcha|cloudflare|scrape\.do|cookies?|session|upstream|vendors?|cdn|pool\w*|semrush|ahrefs|moz|spyfu|serpstat|ubersuggest|sistrix|comscore|alexa|quantcast|sensor ?tower|data\.ai|builtwith|wappalyzer|google analytics|adobe analytics|hotjar|bazaarvoice|resale|resell\w*|training|datasets?|rag|grounding|real-time|live|cheap\w*|monitor\w*|track\w*|alerts?|retr(y|ies|ied)|super)\b/i,
    );
  });

  it("uses a 90 s floor", () => {
    expect(SIMILARWEB_TIMEOUT).toBe(90_000);
  });

  it.each(firstOfEach)(
    "similarweb.%s raises the request timeout to its floor, never lowers it",
    async (method, args) => {
      const spy = vi.spyOn(globalThis, "setTimeout");
      const delays = () => spy.mock.calls.map((c) => c[1]);
      const call = (c: Scavio) => (c.similarweb as unknown as Ns)[method]!(args);

      await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 10_000 }));
      expect(delays()).toContain(SIMILARWEB_TIMEOUT);

      spy.mockClear();
      await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 300_000 }));
      expect(delays()).toContain(300_000);
      expect(delays()).not.toContain(SIMILARWEB_TIMEOUT);
      expect(fetch).toHaveBeenCalledTimes(2);
    },
  );
});
