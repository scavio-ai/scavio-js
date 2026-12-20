import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Scavio } from "../../src/index.js";

const CALLS: [method: string, path: string, body: Record<string, unknown>][] = [
  ["clip", "clip", {"clip": "DeliciousDelightfulPicklesWOOP"}],
  ["profile", "profile", {"handle": "shroud"}],
  ["userSchedule", "user/schedule", {"handle": "shroud"}],
  ["userVideos", "user/videos", {"handle": "shroud"}],
];

describe("twitch namespace", () => {
  let client: Scavio;
  beforeEach(() => {
    client = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50 });
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: () => Promise.resolve({ data: {} }) } as Response));
  });
  afterEach(() => vi.unstubAllGlobals());

  it.each(CALLS)("twitch.%s posts to %s", async (method, path, body) => {
    await (client.twitch as unknown as Record<string, (o: object) => Promise<unknown>>)[method]!(body);
    const [url, init] = vi.mocked(fetch).mock.calls[0]!;
    expect(url).toBe(`https://api.scavio.dev/api/v1/twitch/${path}`);
    expect(JSON.parse((init as RequestInit).body as string)).toEqual(body);
  });

  it("covers every method", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.twitch)).filter((m) => m !== "constructor" && m !== "send");
    expect(methods.sort()).toEqual(CALLS.map((c) => c[0]).sort());
  });
});
