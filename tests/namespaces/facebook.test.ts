import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Scavio } from "../../src/index.js";

const CALLS: [method: string, path: string, body: Record<string, unknown>][] = [
  ["event", "event", {"url": "https://www.facebook.com/nike"}],
  ["group", "group", {"url": "https://www.facebook.com/nike"}],
  ["groupPosts", "group/posts", {"url": "https://www.facebook.com/nike"}],
  ["hashtag", "hashtag", {"tag": "photography"}],
  ["post", "post", {"url": "https://www.facebook.com/nike"}],
  ["postComments", "post/comments", {"url": "https://www.facebook.com/nike"}],
  ["profile", "profile", {"url": "https://www.facebook.com/nike"}],
  ["profilePhotos", "profile/photos", {"url": "https://www.facebook.com/nike"}],
  ["profilePosts", "profile/posts", {"url": "https://www.facebook.com/nike"}],
  ["profileReels", "profile/reels", {"url": "https://www.facebook.com/nike"}],
  ["reel", "reel", {"url": "https://www.facebook.com/nike"}],
];

describe("facebook namespace", () => {
  let client: Scavio;
  beforeEach(() => {
    client = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50 });
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: () => Promise.resolve({ data: {} }) } as Response));
  });
  afterEach(() => vi.unstubAllGlobals());

  it.each(CALLS)("facebook.%s posts to %s", async (method, path, body) => {
    await (client.facebook as unknown as Record<string, (o: object) => Promise<unknown>>)[method]!(body);
    const [url, init] = vi.mocked(fetch).mock.calls[0]!;
    expect(url).toBe(`https://api.scavio.dev/api/v1/facebook/${path}`);
    expect(JSON.parse((init as RequestInit).body as string)).toEqual(body);
  });

  it("covers every method", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.facebook)).filter((m) => m !== "constructor" && m !== "send");
    expect(methods.sort()).toEqual(CALLS.map((c) => c[0]).sort());
  });
});
