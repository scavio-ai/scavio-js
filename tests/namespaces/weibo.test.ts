import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Scavio } from "../../src/index.js";

const CALLS: [method: string, path: string, body: Record<string, unknown>][] = [
  ["hotSearch", "hot-search", {}],
  ["hotSearchIndex", "hot-search/index", {}],
  ["post", "post", {"id": "5092682368025584"}],
  ["postComments", "post/comments", {"id": "5092682368025584"}],
  ["postLikes", "post/likes", {"id": "5092682368025584"}],
  ["postReposts", "post/reposts", {"id": "5092682368025584"}],
  ["postSubComments", "post/sub-comments", {"id": "5092682368025584"}],
  ["rankingsEntertainment", "rankings/entertainment", {}],
  ["rankingsHotTimeline", "rankings/hot-timeline", {"ranking_type": "hour"}],
  ["rankingsLife", "rankings/life", {}],
  ["rankingsSocial", "rankings/social", {}],
  ["searchAdvanced", "search/advanced", {"q": "yu7"}],
  ["searchAi", "search/ai", {"query": "#\u6cd5\u56fd#"}],
  ["searchPics", "search/pics", {"query": "yu7"}],
  ["searchRealtime", "search/realtime", {"query": "yu7"}],
  ["searchSimilar", "search/similar", {"keyword": "#\u5fae\u535a\u5947\u9047\u8bb0#"}],
  ["searchTopics", "search/topics", {"query": "yu7"}],
  ["searchUsers", "search/users", {}],
  ["searchVideos", "search/videos", {"query": "yu7"}],
  ["userFans", "user/fans", {"uid": "1722594714"}],
  ["userFollowing", "user/following", {"uid": "1722594714"}],
  ["userInfo", "user/info", {}],
  ["userInfoDetail", "user/info-detail", {"uid": "7277477906"}],
  ["userOriginalPosts", "user/original-posts", {"uid": "7277477906"}],
  ["userPosts", "user/posts", {"uid": "7277477906"}],
  ["userRecommendTimeline", "user/recommend-timeline", {}],
  ["userSearchPosts", "user/search-posts", {"uid": "7277477906"}],
  ["userVideoCollection", "user/video-collection", {"cid": "4883992307236954"}],
  ["userVideoCollections", "user/video-collections", {"uid": "7277477906"}],
  ["userVideos", "user/videos", {"uid": "7277477906"}],
];

describe("weibo namespace", () => {
  let client: Scavio;
  beforeEach(() => {
    client = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50 });
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: () => Promise.resolve({ data: {} }) } as Response));
  });
  afterEach(() => vi.unstubAllGlobals());

  it.each(CALLS)("weibo.%s posts to %s", async (method, path, body) => {
    await (client.weibo as unknown as Record<string, (o: object) => Promise<unknown>>)[method]!(body);
    const [url, init] = vi.mocked(fetch).mock.calls[0]!;
    expect(url).toBe(`https://api.scavio.dev/api/v1/weibo/${path}`);
    expect(JSON.parse((init as RequestInit).body as string)).toEqual(body);
  });

  it("covers every method", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.weibo)).filter((m) => m !== "constructor" && m !== "send");
    expect(methods.sort()).toEqual(CALLS.map((c) => c[0]).sort());
  });
});
