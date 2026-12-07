import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Scavio } from "../../src/index.js";

describe("GoogleNamespace (v2)", () => {
  let client: Scavio;

  beforeEach(() => {
    client = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 10 });
    vi.stubGlobal("fetch", vi.fn());
    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ organic_results: [] }),
    } as Response);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  function lastUrl(): string {
    const calls = vi.mocked(fetch).mock.calls;
    return calls[calls.length - 1]![0] as string;
  }

  it("search with resolve_goto sends it and raises the timeout to 300 s only for that call", async () => {
    const spy = vi.spyOn(globalThis, "setTimeout");
    const delays = () => spy.mock.calls.map((c) => c[1]);

    await client.google.search({ query: "python asyncio tutorial", resolve_goto: true });
    const body = JSON.parse(vi.mocked(fetch).mock.calls.at(-1)![1]!.body as string);
    expect(body.resolve_goto).toBe(true);
    expect(delays()).toContain(300_000);

    spy.mockClear();
    await client.google.search({ query: "python asyncio tutorial" });
    expect(delays()).not.toContain(300_000);

    spy.mockClear();
    await new Scavio({ apiKey: "sk_test", timeout: 400_000 }).google.search({ query: "x", resolve_goto: true });
    expect(delays()).toContain(400_000);
    expect(delays()).not.toContain(300_000);
  });

  it("search posts to /api/v2/google with a passthrough body", async () => {
    await client.google.search({ query: "cold brew", gl: "us" });
    expect(fetch).toHaveBeenLastCalledWith(
      "https://api.scavio.dev/api/v2/google",
      expect.objectContaining({
        method: "POST",
        body: JSON.stringify({ query: "cold brew", gl: "us" }),
      }),
    );
  });

  it("top-level client.search is an alias hitting v2", async () => {
    await client.search({ query: "cold brew" });
    expect(lastUrl()).toBe("https://api.scavio.dev/api/v2/google");
  });

  it("maps each endpoint to its correct nested path", async () => {
    const cases: [() => Promise<unknown>, string][] = [
      [() => client.google.aiMode({ query: "q" }), "/api/v2/google/ai-mode"],
      [() => client.google.mapsSearch({ query: "q" }), "/api/v2/google/maps/search"],
      [() => client.google.mapsPlace({ place_id: "ChIJ" }), "/api/v2/google/maps/place"],
      [() => client.google.mapsReviews({ data_id: "0x1:0x2" }), "/api/v2/google/maps/reviews"],
      [() => client.google.shopping({ query: "laptop" }), "/api/v2/google/shopping"],
      [
        () => client.google.shoppingProduct({ catalog_id: "700", query: "laptop" }),
        "/api/v2/google/shopping/product",
      ],
      [
        () => client.google.shoppingStores({ catalog_id: "700", next_page_token: "tok" }),
        "/api/v2/google/shopping/product/stores",
      ],
      [
        () => client.google.flights({ departure_id: "JFK", arrival_id: "LAX", outbound_date: "2026-12-15" }),
        "/api/v2/google/flights",
      ],
      [
        () => client.google.hotels({ query: "Bali", check_in_date: "2026-08-01", check_out_date: "2026-08-03" }),
        "/api/v2/google/hotels",
      ],
      [
        () => client.google.hotelsDetail({ detail_token: "t", check_in_date: "2026-08-01", check_out_date: "2026-08-03" }),
        "/api/v2/google/hotels/detail",
      ],
      [() => client.google.news({ query: "openai" }), "/api/v2/google/news"],
      [() => client.google.trends({ query: "bitcoin" }), "/api/v2/google/trends"],
      [() => client.google.trending({ geo: "US" }), "/api/v2/google/trending"],
    ];
    for (const [call, path] of cases) {
      await call();
      expect(lastUrl(), path).toBe(`https://api.scavio.dev${path}`);
    }
  });

  it("forwards typed params on search verbatim in the body", async () => {
    await client.google.search({
      query: "coffee",
      device: "mobile",
      start: 10,
      include_html: false,
      hl: "en",
      gl: "us",
      safe: "active",
      time_period: "last_week",
    });

    const call = vi.mocked(fetch).mock.calls[0]!;
    const body = JSON.parse((call[1] as RequestInit).body as string);
    expect(body).toEqual({
      query: "coffee",
      device: "mobile",
      start: 10,
      include_html: false,
      hl: "en",
      gl: "us",
      safe: "active",
      time_period: "last_week",
    });
  });

  it("forwards typed params on flights verbatim in the body", async () => {
    await client.google.flights({
      departure_id: "JFK",
      arrival_id: "LAX",
      outbound_date: "2026-12-15",
      type: 2,
      adults: 2,
      travel_class: 3,
      currency: "USD",
    });

    const call = vi.mocked(fetch).mock.calls[0]!;
    const body = JSON.parse((call[1] as RequestInit).body as string);
    expect(body).toEqual({
      departure_id: "JFK",
      arrival_id: "LAX",
      outbound_date: "2026-12-15",
      type: 2,
      adults: 2,
      travel_class: 3,
      currency: "USD",
    });
  });

  it("customSearch posts CSE wire names to /api/v1/google/customsearch", async () => {
    await client.google.customSearch({
      q: "cold brew",
      num: 5,
      start: 11,
      site_search: "example.com",
      site_search_filter: "e",
      date_restrict: "m6",
      exact_terms: "ratio",
      exclude_terms: "starbucks",
      or_terms: "pdf guide",
      file_type: "pdf",
      cx: "abc",
    });
    expect(fetch).toHaveBeenLastCalledWith(
      "https://api.scavio.dev/api/v1/google/customsearch",
      expect.objectContaining({
        method: "POST",
        body: JSON.stringify({
          q: "cold brew",
          num: 5,
          start: 11,
          siteSearch: "example.com",
          siteSearchFilter: "e",
          dateRestrict: "m6",
          exactTerms: "ratio",
          excludeTerms: "starbucks",
          orTerms: "pdf guide",
          fileType: "pdf",
          cx: "abc",
        }),
      }),
    );
  });

  it("customSearch with resolve_goto sends it and raises the timeout to 300 s", async () => {
    const spy = vi.spyOn(globalThis, "setTimeout");
    await client.google.customSearch({ q: "x", resolve_goto: true });
    expect(JSON.parse(vi.mocked(fetch).mock.calls.at(-1)![1]!.body as string).resolve_goto).toBe(true);
    expect(spy.mock.calls.map((c) => c[1])).toContain(300_000);
    spy.mockClear();
    await client.google.customSearch({ q: "x" });
    expect(spy.mock.calls.map((c) => c[1])).not.toContain(300_000);
  });

  it("customSearch surfaces the Google error envelope message", async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: false,
      status: 400,
      headers: new Headers(),
      json: () =>
        Promise.resolve({
          error: {
            code: 400,
            message: "Image search is not supported.",
            errors: [{ message: "Image search is not supported.", domain: "global", reason: "invalid" }],
            status: "INVALID_ARGUMENT",
            details: { param: "searchType" },
          },
        }),
    } as Response);
    await expect(client.google.customSearch({ q: "cats", searchType: "image" })).rejects.toThrow(
      /Image search is not supported/,
    );
  });
});
