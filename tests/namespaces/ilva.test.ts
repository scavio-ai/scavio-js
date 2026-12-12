import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Scavio, ILVA_TIMEOUT } from "../../src/index.js";

const URL_DK = "https://ilva.dk/products/eiklund-vitrineskab-1?variant=54377531539795";
const URL_SE = "https://ilva.se/products/eiklund-vitrinskap-1";
const BODIES: Array<Record<string, unknown>> = [
  { url: URL_DK },
  { url: URL_SE, country: "se" },
  { article_number: "1080583-5642948877" },
  { article_number: 1080587, country: "se" },
];

describe("ilva namespace", () => {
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

  it.each(BODIES)("ilva.product posts its body (%o)", async (args) => {
    await client.ilva.product(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe("https://api.scavio.dev/api/v1/ilva/product");
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(JSON.parse((call[1] as RequestInit).body as string)).toEqual(args);
  });

  it("has every endpoint", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.ilva))
      .filter((m) => m !== "constructor" && m !== "post")
      .sort();
    expect(methods).toEqual(["product"]);
  });

  it("states 1 credit and the time and keeps the copy descriptive", () => {
    const src = readFileSync(fileURLToPath(new URL("../../src/namespaces/ilva.ts", import.meta.url)), "utf8");
    const flat = src.replace(/\s*\n\s*(\*|\/\/)\s*/g, " ");
    expect(src.split("\n  async ").length - 1).toBe(1);
    expect(flat.match(/Costs 1 credit\./g)?.length).toBe(1);
    expect(flat).not.toMatch(/Costs [02-9]/);
    expect(flat).toContain("Usually takes 2 to 10 s, an article-number lookup up to about 18 s.");
    expect(flat).toContain("Failed calls and refused inputs are not charged; a not-found is charged.");
    expect(flat).toContain("Scavio fetches the public page on request");
    expect(flat).toContain(
      "packaging {number_of_packages, packages [{label, box_number, boxes_per_unit, dimensions {width, height, length, diameter}, weight, quantity}]}",
    );
    expect(flat).not.toMatch(
      /\b(browser|render\w*|proxy|proxies|cookies?|official|scrap\w*|crawl\w*|harvest\w*|embedded|pool\w*|monitor\w*|track\w*|mining|resale|upstream|retr(y|ies|ied)|geocode|live|cheap\w*|shopify)\b/i,
    );
  });

  it("raises the request timeout, never lowers it", async () => {
    expect(ILVA_TIMEOUT).toBe(180_000);
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);

    await client.ilva.product({ article_number: "1080583" });
    expect(delays()).toContain(ILVA_TIMEOUT);

    spy.mockClear();
    await new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }).ilva.product({ url: URL_DK });
    expect(delays()).toContain(400_000);
    expect(delays()).not.toContain(ILVA_TIMEOUT);
  });
});
