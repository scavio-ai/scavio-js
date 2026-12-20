import type { Scavio } from "../client.js";

// Weibo, 30 endpoints. Options and docs mirror the API's own request schemas.

export interface WeiboHotSearchOptions {
  [key: string]: unknown;
}

export interface WeiboHotSearchIndexOptions {
  [key: string]: unknown;
}

export interface WeiboPostOptions {
  /** Post id */
  id: string;
  /** Return full long-form text ("true"/"false") */
  is_get_long_text?: string;
  [key: string]: unknown;
}

export interface WeiboPostCommentsOptions {
  /** Post id */
  id: string;
  count?: number;
  /** Pagination cursor from a previous response */
  max_id?: string;
  [key: string]: unknown;
}

export interface WeiboPostLikesOptions {
  /** Post id */
  id: string;
  attitude_type?: string;
  [key: string]: unknown;
}

export interface WeiboPostRepostsOptions {
  /** Post id */
  id: string;
  max_id?: string;
  [key: string]: unknown;
}

export interface WeiboPostSubCommentsOptions {
  /** Post id */
  id: string;
  count?: number;
  /** Pagination cursor from a previous response */
  max_id?: string;
  [key: string]: unknown;
}

export interface WeiboRankingsEntertainmentOptions {
  [key: string]: unknown;
}

export interface WeiboRankingsHotTimelineOptions {
  /** e.g. "hour", "day" */
  ranking_type: string;
  since_id?: string;
  max_id?: string;
  count?: number;
  [key: string]: unknown;
}

export interface WeiboRankingsLifeOptions {
  [key: string]: unknown;
}

export interface WeiboRankingsSocialOptions {
  [key: string]: unknown;
}

export interface WeiboSearchAdvancedOptions {
  /** Search keyword */
  q: string;
  /** e.g. "hot", "realtime", "video" */
  search_type?: string;
  /** e.g. "pic", "video", "article" */
  include_type?: string;
  /** custom:2025-09-01-0:2025-09-08-23 */
  timescope?: string;
  page?: number;
  [key: string]: unknown;
}

export interface WeiboSearchAiOptions {
  /** Search query */
  query: string;
  [key: string]: unknown;
}

export interface WeiboSearchPicsOptions {
  /** Search keyword */
  query: string;
  page?: number;
  [key: string]: unknown;
}

export interface WeiboSearchRealtimeOptions {
  /** Search keyword */
  query: string;
  page?: number;
  [key: string]: unknown;
}

export interface WeiboSearchSimilarOptions {
  /** Search keyword */
  keyword: string;
  [key: string]: unknown;
}

export interface WeiboSearchTopicsOptions {
  /** Search keyword */
  query: string;
  page?: number;
  [key: string]: unknown;
}

export interface WeiboSearchUsersOptions {
  /** Search keyword */
  query?: string;
  page?: number;
  /** custom:11:1 */
  region?: string;
  /** e.g. "org_vip" */
  auth?: string;
  /** "man" or "woman" */
  gender?: string;
  /** e.g. "22y" */
  age?: string;
  nickname?: string;
  tag?: string;
  school?: string;
  work?: string;
  [key: string]: unknown;
}

export interface WeiboSearchVideosOptions {
  /** Search keyword */
  query: string;
  /** "hot" or "all" */
  mode?: string;
  page?: number;
  [key: string]: unknown;
}

export interface WeiboUserFansOptions {
  uid: string;
  page?: number;
  [key: string]: unknown;
}

export interface WeiboUserFollowingOptions {
  uid: string;
  page?: number;
  [key: string]: unknown;
}

export interface WeiboUserInfoOptions {
  /** Numeric user id */
  uid?: string;
  /** Custom profile handle */
  custom?: string;
  [key: string]: unknown;
}

export interface WeiboUserInfoDetailOptions {
  /** Numeric user id */
  uid: string;
  [key: string]: unknown;
}

export interface WeiboUserOriginalPostsOptions {
  uid: string;
  page?: number;
  since_id?: string;
  [key: string]: unknown;
}

export interface WeiboUserPostsOptions {
  uid: string;
  page?: number;
  /** Detail level, 0-3 */
  feature?: number;
  /** Pagination cursor from a previous response */
  since_id?: string;
  [key: string]: unknown;
}

export interface WeiboUserRecommendTimelineOptions {
  refresh?: number;
  group_id?: string;
  containerid?: string;
  extparam?: string;
  max_id?: string;
  count?: number;
  [key: string]: unknown;
}

export interface WeiboUserSearchPostsOptions {
  uid: string;
  /** Keyword to match within the user's posts */
  q?: string;
  page?: number;
  /** Unix start time */
  starttime?: number;
  /** Unix end time */
  endtime?: number;
  hasori?: number;
  hasret?: number;
  hastext?: number;
  haspic?: number;
  hasvideo?: number;
  hasmusic?: number;
  [key: string]: unknown;
}

export interface WeiboUserVideoCollectionOptions {
  /** Collection id */
  cid: string;
  cursor?: string;
  tab_code?: number;
  [key: string]: unknown;
}

export interface WeiboUserVideoCollectionsOptions {
  /** Numeric user id */
  uid: string;
  [key: string]: unknown;
}

export interface WeiboUserVideosOptions {
  uid: string;
  /** Pagination cursor from a previous response */
  cursor?: string;
  [key: string]: unknown;
}

export class WeiboNamespace {
  constructor(private client: Scavio) {}

  private send(endpoint: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/weibo/${endpoint}`, options);
  }

  /** The current hot search board. Costs 1 credit. */
  async hotSearch(options: WeiboHotSearchOptions = {}): Promise<Record<string, unknown>> {
    return this.send("hot-search", options);
  }

  /** The top hot search entries. Costs 1 credit. */
  async hotSearchIndex(options: WeiboHotSearchIndexOptions = {}): Promise<Record<string, unknown>> {
    return this.send("hot-search/index", options);
  }

  /** Full detail for a single post by id. Costs 1 credit. */
  async post(options: WeiboPostOptions): Promise<Record<string, unknown>> {
    return this.send("post", options);
  }

  /** Top-level comments on a post. Costs 1 credit. */
  async postComments(options: WeiboPostCommentsOptions): Promise<Record<string, unknown>> {
    return this.send("post/comments", options);
  }

  /** Accounts that liked a post. Costs 1 credit. */
  async postLikes(options: WeiboPostLikesOptions): Promise<Record<string, unknown>> {
    return this.send("post/likes", options);
  }

  /** Reposts of a post. Costs 1 credit. */
  async postReposts(options: WeiboPostRepostsOptions): Promise<Record<string, unknown>> {
    return this.send("post/reposts", options);
  }

  /** Replies under a post's comments. Costs 1 credit. */
  async postSubComments(options: WeiboPostSubCommentsOptions): Promise<Record<string, unknown>> {
    return this.send("post/sub-comments", options);
  }

  /** The entertainment ranking board. Costs 1 credit. */
  async rankingsEntertainment(options: WeiboRankingsEntertainmentOptions = {}): Promise<Record<string, unknown>> {
    return this.send("rankings/entertainment", options);
  }

  /** Trending posts over a time window. Costs 1 credit. */
  async rankingsHotTimeline(options: WeiboRankingsHotTimelineOptions): Promise<Record<string, unknown>> {
    return this.send("rankings/hot-timeline", options);
  }

  /** The lifestyle ranking board. Costs 1 credit. */
  async rankingsLife(options: WeiboRankingsLifeOptions = {}): Promise<Record<string, unknown>> {
    return this.send("rankings/life", options);
  }

  /** The social ranking board. Costs 1 credit. */
  async rankingsSocial(options: WeiboRankingsSocialOptions = {}): Promise<Record<string, unknown>> {
    return this.send("rankings/social", options);
  }

  /** Keyword search with type and time filters. Costs 1 credit. */
  async searchAdvanced(options: WeiboSearchAdvancedOptions): Promise<Record<string, unknown>> {
    return this.send("search/advanced", options);
  }

  /** AI-assisted answer for a query. Costs 1 credit. */
  async searchAi(options: WeiboSearchAiOptions): Promise<Record<string, unknown>> {
    return this.send("search/ai", options);
  }

  /** Image posts matching a keyword. Costs 1 credit. */
  async searchPics(options: WeiboSearchPicsOptions): Promise<Record<string, unknown>> {
    return this.send("search/pics", options);
  }

  /** Newest posts matching a keyword. Costs 1 credit. */
  async searchRealtime(options: WeiboSearchRealtimeOptions): Promise<Record<string, unknown>> {
    return this.send("search/realtime", options);
  }

  /** Related search terms and accounts for a keyword. Costs 1 credit. */
  async searchSimilar(options: WeiboSearchSimilarOptions): Promise<Record<string, unknown>> {
    return this.send("search/similar", options);
  }

  /** Topics matching a keyword. Costs 1 credit. */
  async searchTopics(options: WeiboSearchTopicsOptions): Promise<Record<string, unknown>> {
    return this.send("search/topics", options);
  }

  /** Users matching a keyword and filters. Costs 1 credit. */
  async searchUsers(options: WeiboSearchUsersOptions = {}): Promise<Record<string, unknown>> {
    return this.send("search/users", options);
  }

  /** Videos matching a keyword. Costs 1 credit. */
  async searchVideos(options: WeiboSearchVideosOptions): Promise<Record<string, unknown>> {
    return this.send("search/videos", options);
  }

  /** A user's followers. Costs 1 credit. */
  async userFans(options: WeiboUserFansOptions): Promise<Record<string, unknown>> {
    return this.send("user/fans", options);
  }

  /** Accounts a user follows. Costs 1 credit. */
  async userFollowing(options: WeiboUserFollowingOptions): Promise<Record<string, unknown>> {
    return this.send("user/following", options);
  }

  /** Profile details for a user by id or handle. Costs 1 credit. */
  async userInfo(options: WeiboUserInfoOptions = {}): Promise<Record<string, unknown>> {
    return this.send("user/info", options);
  }

  /** Extended profile details for a user. Costs 1 credit. */
  async userInfoDetail(options: WeiboUserInfoDetailOptions): Promise<Record<string, unknown>> {
    return this.send("user/info-detail", options);
  }

  /** A user's original (non-repost) posts. Costs 1 credit. */
  async userOriginalPosts(options: WeiboUserOriginalPostsOptions): Promise<Record<string, unknown>> {
    return this.send("user/original-posts", options);
  }

  /** A user's posts, with an optional detail level. Costs 1 credit. */
  async userPosts(options: WeiboUserPostsOptions): Promise<Record<string, unknown>> {
    return this.send("user/posts", options);
  }

  /** The recommended home timeline. Costs 1 credit. */
  async userRecommendTimeline(options: WeiboUserRecommendTimelineOptions = {}): Promise<Record<string, unknown>> {
    return this.send("user/recommend-timeline", options);
  }

  /** Search within one user's posts. Costs 1 credit. */
  async userSearchPosts(options: WeiboUserSearchPostsOptions): Promise<Record<string, unknown>> {
    return this.send("user/search-posts", options);
  }

  /** Videos inside a collection folder. Costs 1 credit. */
  async userVideoCollection(options: WeiboUserVideoCollectionOptions): Promise<Record<string, unknown>> {
    return this.send("user/video-collection", options);
  }

  /** A user's video collection folders. Costs 1 credit. */
  async userVideoCollections(options: WeiboUserVideoCollectionsOptions): Promise<Record<string, unknown>> {
    return this.send("user/video-collections", options);
  }

  /** A user's published videos. Costs 1 credit. */
  async userVideos(options: WeiboUserVideosOptions): Promise<Record<string, unknown>> {
    return this.send("user/videos", options);
  }
}
