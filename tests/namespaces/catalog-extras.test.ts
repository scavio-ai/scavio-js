import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Scavio } from "../../src/index.js";

// Methods added to existing namespaces for endpoints that had none.
const CALLS: [ns: string, method: string, path: string, body: Record<string, unknown>][] = [
  ["linkedin", "adsSearch", "/api/v1/linkedin/ads/search", { keyword: "crm" }],
  ["linkedin", "adsDetail", "/api/v1/linkedin/ads/detail", { ad_id: "123" }],
  ["tiktok", "adsSearch", "/api/v1/tiktok/ads/search", { keyword: "skincare" }],
  ["tiktok", "adsDetail", "/api/v1/tiktok/ads/detail", { ad_id: "7585397287044694017" }],
  ["tiktok", "adsTop", "/api/v2/tiktok/ads/top", {}],
  ["homeDepot", "clearance", "/api/v1/homedepot/clearance", { store_id: "1103" }],
  ["google", "mapsGeoGrid", "/api/v2/google/maps/geo-grid", { query: "coffee shop", center: { lat: 40.7, lng: -74 } }],
  ["extract", "screenshot", "/api/v1/extract/screenshot", { url: "https://example.com", mode: "advanced" }],
];

describe("catalog extras", () => {
  let client: Scavio;
  beforeEach(() => {
    client = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50 });
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: () => Promise.resolve({ data: {} }) } as Response));
  });
  afterEach(() => vi.unstubAllGlobals());

  it.each(CALLS)("%s.%s posts to %s", async (ns, method, path, body) => {
    const target = (client as unknown as Record<string, Record<string, (o: object) => Promise<unknown>>>)[ns]!;
    await target[method]!(body);
    const [url, init] = vi.mocked(fetch).mock.calls[0]!;
    expect(url).toBe(`https://api.scavio.dev${path}`);
    expect(JSON.parse((init as RequestInit).body as string)).toEqual(body);
  });
});
