import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Scavio, ScavioError, toolCatalog, buildToolRequest } from "../src/index.js";

function stubFetch(data: unknown = { data: { ok: true } }) {
  const fn = vi.fn().mockResolvedValue({ ok: true, status: 200, json: () => Promise.resolve(data) } as Response);
  vi.stubGlobal("fetch", fn);
  return fn;
}

describe("tool catalog", () => {
  it("holds every endpoint, each with a named method", async () => {
    expect(await toolCatalog.count()).toBeGreaterThan(2000);
    const all = await toolCatalog.list();
    expect(new Set(all.map((t) => t.name)).size).toBe(all.length);
    for (const t of all) expect((await toolCatalog.describe(t.name)).sdk_method).toMatch(/^client\./);
    expect((await toolCatalog.describe("douyin_user_posts")).sdk_method).toBe("client.douyin.userPosts");
    expect((await toolCatalog.describe("extract_screenshot")).sdk_method).toBe("client.extract.screenshot");
  });

  it.each([
    ["walmart product reviews", "walmart_reviews"],
    ["homes for sale in austin zillow", "zillow_search"],
    ["etsy ceramic mug", "etsy_search"],
    ["salaries at amazon", "glassdoor_salaries"],
    ["costco warehouse gas prices", "costco_gas"],
    ["github repo issues", "github_repo_issues"],
    ["screenshot of a website", "extract_screenshot"],
    ["home depot clearance", "homedepot_clearance"],
    ["twitter search posts", "x_search"],
  ])("search %s finds %s", async (query, expected) => {
    const names = (await toolCatalog.search(query, { limit: 3 })).map((h) => h.name);
    expect(names).toContain(expected);
  });

  it("scopes, aliases and errors", async () => {
    const hits = await toolCatalog.search("product reviews", { platforms: ["walmart"] });
    expect(hits.length).toBeGreaterThan(0);
    expect(hits.every((h) => h.platform === "walmart")).toBe(true);
    expect(hits[0]!.inputs).toBeTypeOf("string");
    expect((await toolCatalog.search("tweets", { platforms: "Twitter" })).every((h) => h.platform === "x")).toBe(true);
    await expect(toolCatalog.search("  ")).rejects.toThrow(ScavioError);
    await expect(toolCatalog.search("x", { platforms: ["not-a-site"] })).rejects.toThrow(/Unknown platform/);
    await expect(toolCatalog.describe("etsy_serch")).rejects.toThrow(/Closest: etsy_search/);
  });

  it("lists and describes", async () => {
    const etsy = (await toolCatalog.list("etsy")).map((t) => t.name);
    expect(etsy).toEqual(expect.arrayContaining(["etsy_search", "etsy_product"]));
    const full = await toolCatalog.describe("etsy_search");
    expect(full.path).toBe("/api/v1/etsy/search");
    expect(full.input_schema.properties).toHaveProperty("query");
    expect(full).not.toHaveProperty("locations");
  });

  it("writes definitions in each format", async () => {
    const [openai] = await toolCatalog.definitions({ names: ["etsy_search"] });
    expect(openai).toMatchObject({ type: "function", function: { name: "etsy_search" } });
    expect((openai!.function as { description: string }).description).toMatch(/Costs 2 credits\.$/);
    const anthropic = await toolCatalog.definitions({ platforms: ["etsy"], format: "anthropic" });
    expect(anthropic.map((d) => d.name)).toEqual(expect.arrayContaining(["etsy_search", "etsy_shop"]));
    expect(anthropic[0]).toHaveProperty("input_schema");
    await expect(toolCatalog.definitions()).rejects.toThrow(ScavioError);
  });
});

describe("tool requests", () => {
  it("puts inputs in the body, path or query", async () => {
    expect(await buildToolRequest("etsy_search", { query: "mug", page: 2, sort: undefined })).toEqual({
      method: "POST",
      path: "/api/v1/etsy/search",
      body: { query: "mug", page: 2 },
    });
    expect(await buildToolRequest("batch_status_get", { id: "b/1", limit: 5, include_response: true })).toEqual({
      method: "GET",
      path: "/api/v1/batch/b%2F1",
      query: { limit: "5", include_response: "true" },
    });
    expect(await buildToolRequest("extract_crawl_status_cancel", { id: "crawl_1" })).toEqual({
      method: "DELETE",
      path: "/api/v1/extract/crawl/crawl_1",
    });
  });

  it("checks required inputs before any request", async () => {
    await expect(buildToolRequest("etsy_search", {})).rejects.toThrow(/needs query.*Nothing was charged/);
  });
});

describe("client.tools", () => {
  let client: Scavio;
  beforeEach(() => {
    client = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50 });
  });
  afterEach(() => vi.unstubAllGlobals());

  it("calls a tool by name", async () => {
    const fetch = stubFetch();
    await client.tools.call("douyin_user_posts", { sec_user_id: "MS4w" });
    const [url, init] = fetch.mock.calls[0]!;
    expect(url).toBe("https://api.scavio.dev/api/v2/douyin/user/posts");
    expect(JSON.parse((init as RequestInit).body as string)).toEqual({ sec_user_id: "MS4w" });
  });

  it("sends a GET with its query", async () => {
    const fetch = stubFetch();
    await client.tools.call("batch_status_get", { id: "b1", limit: 5 });
    expect(fetch.mock.calls[0]![0]).toBe("https://api.scavio.dev/api/v1/batch/b1?limit=5");
    expect((fetch.mock.calls[0]![1] as RequestInit).method).toBe("GET");
  });

  it("gives an agent three tools", async () => {
    const defs = await client.tools.agentTools("openai");
    expect(defs.map((d) => (d.function as { name: string }).name)).toEqual(["search_tools", "get_tool_details", "call_tool"]);
    const [first] = await client.tools.agentTools();
    expect(first!.description).toMatch(/from \d{3} platforms/);
  });

  it("runs the agent tools", async () => {
    const fetch = stubFetch({ data: { items: [] } });
    const found = (await client.tools.runAgentTool("search_tools", { query: "etsy mug" })) as { tools: { name: string }[] };
    expect(found.tools[0]!.name).toBe("etsy_search");
    expect((await client.tools.runAgentTool("get_tool_details", { name: "etsy_search" })).credits).toBe(2);
    expect(await client.tools.runAgentTool("get_tool_details", { name: "nope" })).toHaveProperty("error");
    expect(String((await client.tools.runAgentTool("call_tool", { name: "etsy_search" })).error)).toMatch(/^etsy_search needs query/);
    expect(await client.tools.runAgentTool("call_tool", { name: "etsy_search", arguments: { query: "mug" } })).toEqual({ data: { items: [] } });
    expect(fetch).toHaveBeenCalledTimes(1);
    expect(await client.tools.runAgentTool("other", {})).toHaveProperty("error");
  });

  it("returns the schema with a refused input", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, status: 400, json: () => Promise.resolve({ error: "bad sort" }) } as Response));
    const out = await client.tools.runAgentTool("call_tool", { name: "etsy_search", arguments: { query: "mug", sort: "zzz" } });
    expect(out.status).toBe(400);
    expect(out).toHaveProperty("input_schema");
  });
});
