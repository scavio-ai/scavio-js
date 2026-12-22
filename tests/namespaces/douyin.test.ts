import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Scavio } from "../../src/index.js";

const CALLS: [method: string, path: string, body: Record<string, unknown>][] = [
  ["hashtag", "hashtag", {"ch_id": "1568943621383170"}],
  ["hashtagVideos", "hashtag/videos", {"ch_id": "1568943621383170"}],
  ["homeFeed", "home-feed", {}],
  ["liveRoom", "live/room", {}],
  ["music", "music", {"music_id": "7436614219480435506"}],
  ["musicVideos", "music/videos", {"music_id": "7436614219480435506"}],
  ["related", "related", {"aweme_id": "7436613508646702348"}],
  ["resolveUserId", "resolve/user-id", {"url": "https://www.douyin.com/video/7436613508646702348"}],
  ["resolveVideoId", "resolve/video-id", {"url": "https://www.douyin.com/video/7436613508646702348"}],
  ["search", "search", {"keyword": "\u7f8e\u98df"}],
  ["searchHashtags", "search/hashtags", {"keyword": "\u7f8e\u98df"}],
  ["searchLive", "search/live", {"keyword": "\u4e1c\u65b9\u7504\u9009"}],
  ["searchMusic", "search/music", {"keyword": "\u7f8e\u98df"}],
  ["searchUsers", "search/users", {"keyword": "\u7f8e\u98df"}],
  ["searchVideos", "search/videos", {"keyword": "\u7f8e\u98df"}],
  ["trending", "trending", {}],
  ["userFollowers", "user/followers", {"sec_user_id": "MS4wLjABAAAAPCnTQLqza4Xqu-uO7KZHcKuILkO7RRz2oapyOC04AQ0"}],
  ["userFollowing", "user/following", {"sec_user_id": "MS4wLjABAAAAPCnTQLqza4Xqu-uO7KZHcKuILkO7RRz2oapyOC04AQ0"}],
  ["userLikes", "user/likes", {"sec_user_id": "MS4wLjABAAAAPCnTQLqza4Xqu-uO7KZHcKuILkO7RRz2oapyOC04AQ0"}],
  ["userLive", "user/live", {"sec_uid": "MS4wLjABAAAAPCnTQLqza4Xqu-uO7KZHcKuILkO7RRz2oapyOC04AQ0"}],
  ["userPosts", "user/posts", {"sec_user_id": "MS4wLjABAAAAPCnTQLqza4Xqu-uO7KZHcKuILkO7RRz2oapyOC04AQ0"}],
  ["userProfile", "user/profile", {"sec_user_id": "MS4wLjABAAAAPCnTQLqza4Xqu-uO7KZHcKuILkO7RRz2oapyOC04AQ0"}],
  ["video", "video", {"aweme_id": "7436613508646702348"}],
  ["videoByShareUrl", "video/by-share-url", {"share_url": "https://v.douyin.com/v1zNJi__Teg/"}],
  ["videoCommentReplies", "video/comment-replies", {"aweme_id": "7436613508646702348", "comment_id": "7436619707668759306"}],
  ["videoComments", "video/comments", {"aweme_id": "7436613508646702348"}],
  ["videoStatistics", "video/statistics", {"aweme_ids": "7436613508646702348"}],
];

// The paths with a v2; the others stay on v1.
const V2 = new Set(["home-feed", "music", "music/videos", "related", "resolve/user-id", "resolve/video-id", "search", "search/music", "search/videos", "trending", "user/posts", "user/profile", "video", "video/by-share-url", "video/comment-replies", "video/comments"]);

describe("douyin namespace", () => {
  let client: Scavio;
  beforeEach(() => {
    client = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50 });
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: () => Promise.resolve({ data: {} }) } as Response));
  });
  afterEach(() => vi.unstubAllGlobals());

  it.each(CALLS)("douyin.%s posts to %s", async (method, path, body) => {
    await (client.douyin as unknown as Record<string, (o: object) => Promise<unknown>>)[method]!(body);
    const [url, init] = vi.mocked(fetch).mock.calls[0]!;
    expect(url).toBe(`https://api.scavio.dev/api/${V2.has(path) ? "v2" : "v1"}/douyin/${path}`);
    expect(JSON.parse((init as RequestInit).body as string)).toEqual(body);
  });

  it("covers every method", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.douyin)).filter((m) => m !== "constructor" && !m.startsWith("send"));
    expect(methods.sort()).toEqual(CALLS.map((c) => c[0]).sort());
  });
});
