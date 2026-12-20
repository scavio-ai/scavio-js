import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Scavio } from "../../src/index.js";

const CALLS: [method: string, path: string, body: Record<string, unknown>][] = [
  ["board", "board", {"board": "https://www.pinterest.com/pinterest/spice-up-your-dinner-plans/"}],
  ["pin", "pin", {"pin": "https://www.pinterest.com/pin/104779128829676115/"}],
  ["profile", "profile", {"username": "pinterest"}],
  ["search", "search", {"query": "home decor ideas"}],
  ["urlStats", "url-stats", {"urls": ["https://www.nytimes.com", "https://www.allrecipes.com"]}],
  ["userBoards", "user/boards", {"username": "pinterest"}],
];

describe("pinterest namespace", () => {
  let client: Scavio;
  beforeEach(() => {
    client = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50 });
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: () => Promise.resolve({ data: {} }) } as Response));
  });
  afterEach(() => vi.unstubAllGlobals());

  it.each(CALLS)("pinterest.%s posts to %s", async (method, path, body) => {
    await (client.pinterest as unknown as Record<string, (o: object) => Promise<unknown>>)[method]!(body);
    const [url, init] = vi.mocked(fetch).mock.calls[0]!;
    expect(url).toBe(`https://api.scavio.dev/api/v1/pinterest/${path}`);
    expect(JSON.parse((init as RequestInit).body as string)).toEqual(body);
  });

  it("covers every method", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.pinterest)).filter((m) => m !== "constructor" && m !== "send");
    expect(methods.sort()).toEqual(CALLS.map((c) => c[0]).sort());
  });
});
