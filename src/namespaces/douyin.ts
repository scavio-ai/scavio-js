import type { Scavio } from "../client.js";

// Douyin, 27 endpoints. Options and docs mirror the API's own request schemas.

export interface DouyinHashtagOptions {
  /** Hashtag id */
  ch_id: string;
  [key: string]: unknown;
}

export interface DouyinHashtagVideosOptions {
  ch_id: string;
  cursor?: number;
  count?: number;
  /** 0=comprehensive, 1=most liked, 2=latest */
  sort_type?: number;
  [key: string]: unknown;
}

export interface DouyinHomeFeedOptions {
  count?: number;
  refresh_index?: number;
  [key: string]: unknown;
}

export interface DouyinLiveRoomOptions {
  /** Live room web_rid, the number in live.douyin.com/<web_rid> */
  web_rid?: string;
  /** Full live room URL */
  live_room_url?: string;
  /** Deprecated and ignored. Live chat (danmaku) is no longer available. */
  danmaku_type?: string;
  [key: string]: unknown;
}

export interface DouyinMusicOptions {
  /** Music id */
  music_id: string;
  [key: string]: unknown;
}

export interface DouyinMusicVideosOptions {
  music_id: string;
  cursor?: number;
  count?: number;
  [key: string]: unknown;
}

export interface DouyinRelatedOptions {
  aweme_id: string;
  count?: number;
  refresh_index?: number;
  [key: string]: unknown;
}

export interface DouyinResolveUserIdOptions {
  /** A Douyin URL */
  url: string;
  [key: string]: unknown;
}

export interface DouyinResolveVideoIdOptions {
  /** A Douyin URL */
  url: string;
  [key: string]: unknown;
}

export interface DouyinSearchOptions {
  /** Search keyword */
  keyword: string;
  /** Pagination offset from a previous response */
  offset?: number;
  /** Page number, from 1 */
  page?: number;
  /** Pagination cursor from a previous response */
  cursor?: number;
  /** Search id from a previous response, for pagination */
  search_id?: string;
  [key: string]: unknown;
}

export interface DouyinSearchHashtagsOptions {
  /** Search keyword */
  keyword: string;
  /** Pagination offset from a previous response */
  offset?: number;
  /** Page number, from 1 */
  page?: number;
  /** Pagination cursor from a previous response */
  cursor?: number;
  /** Search id from a previous response, for pagination */
  search_id?: string;
  [key: string]: unknown;
}

export interface DouyinSearchLiveOptions {
  /** Creator nickname or Douyin ID */
  keyword: string;
  /** Pagination cursor from a previous response (0 or omitted for the first page) */
  cursor?: number;
  [key: string]: unknown;
}

export interface DouyinSearchMusicOptions {
  /** Search keyword */
  keyword: string;
  /** Pagination offset from a previous response */
  offset?: number;
  /** Page number, from 1 */
  page?: number;
  /** Pagination cursor from a previous response */
  cursor?: number;
  /** Search id from a previous response, for pagination */
  search_id?: string;
  [key: string]: unknown;
}

export interface DouyinSearchUsersOptions {
  /** Search keyword */
  keyword: string;
  /** Pagination offset from a previous response */
  offset?: number;
  /** Page number, from 1 */
  page?: number;
  /** Pagination cursor from a previous response */
  cursor?: number;
  /** Search id from a previous response, for pagination */
  search_id?: string;
  [key: string]: unknown;
}

export interface DouyinSearchVideosOptions {
  /** Search keyword */
  keyword: string;
  /** Pagination offset from a previous response */
  offset?: number;
  /** Page number, from 1 */
  page?: number;
  /** Pagination cursor from a previous response */
  cursor?: number;
  /** Search id from a previous response, for pagination */
  search_id?: string;
  [key: string]: unknown;
}

export interface DouyinTrendingOptions {
  [key: string]: unknown;
}

export interface DouyinUserFollowersOptions {
  sec_user_id: string;
  /** Pagination timestamp from a previous response */
  max_time?: string;
  count?: number;
  [key: string]: unknown;
}

export interface DouyinUserFollowingOptions {
  sec_user_id: string;
  /** Pagination timestamp from a previous response */
  max_time?: string;
  count?: number;
  [key: string]: unknown;
}

export interface DouyinUserLikesOptions {
  sec_user_id: string;
  /** Pagination cursor from a previous response */
  max_cursor?: string;
  count?: number;
  [key: string]: unknown;
}

export interface DouyinUserLiveOptions {
  sec_uid: string;
  [key: string]: unknown;
}

export interface DouyinUserPostsOptions {
  sec_user_id: string;
  /** Pagination cursor from a previous response */
  max_cursor?: string;
  count?: number;
  [key: string]: unknown;
}

export interface DouyinUserProfileOptions {
  /** User sec_user_id */
  sec_user_id: string;
  [key: string]: unknown;
}

export interface DouyinVideoOptions {
  /** Video id */
  aweme_id: string;
  [key: string]: unknown;
}

export interface DouyinVideoByShareUrlOptions {
  /** A douyin.com or v.douyin.com share link */
  share_url: string;
  [key: string]: unknown;
}

export interface DouyinVideoCommentRepliesOptions {
  aweme_id: string;
  comment_id: string;
  cursor?: number;
  count?: number;
  [key: string]: unknown;
}

export interface DouyinVideoCommentsOptions {
  aweme_id: string;
  cursor?: number;
  count?: number;
  [key: string]: unknown;
}

export interface DouyinVideoStatisticsOptions {
  /** One or more video ids, comma separated */
  aweme_ids: string;
  [key: string]: unknown;
}

export class DouyinNamespace {
  constructor(private client: Scavio) {}

  private send(endpoint: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/douyin/${endpoint}`, options);
  }

  /** Details for a hashtag. Costs 1 credit. */
  async hashtag(options: DouyinHashtagOptions): Promise<Record<string, unknown>> {
    return this.send("hashtag", options);
  }

  /** Videos under a hashtag. Costs 1 credit. */
  async hashtagVideos(options: DouyinHashtagVideosOptions): Promise<Record<string, unknown>> {
    return this.send("hashtag/videos", options);
  }

  /** The recommended home feed. Costs 1 credit. */
  async homeFeed(options: DouyinHomeFeedOptions = {}): Promise<Record<string, unknown>> {
    return this.send("home-feed", options);
  }

  /** Live room detail by web_rid: title, status, viewer count, stream URLs and anchor. Costs 1 credit. */
  async liveRoom(options: DouyinLiveRoomOptions = {}): Promise<Record<string, unknown>> {
    return this.send("live/room", options);
  }

  /** Details for a sound. Costs 1 credit. */
  async music(options: DouyinMusicOptions): Promise<Record<string, unknown>> {
    return this.send("music", options);
  }

  /** Videos using a sound. Costs 1 credit. */
  async musicVideos(options: DouyinMusicVideosOptions): Promise<Record<string, unknown>> {
    return this.send("music/videos", options);
  }

  /** Videos recommended alongside a given video. Costs 1 credit. */
  async related(options: DouyinRelatedOptions): Promise<Record<string, unknown>> {
    return this.send("related", options);
  }

  /** Extract a user sec_user_id from a Douyin URL. Costs 1 credit. */
  async resolveUserId(options: DouyinResolveUserIdOptions): Promise<Record<string, unknown>> {
    return this.send("resolve/user-id", options);
  }

  /** Extract a video id from a Douyin URL. Costs 1 credit. */
  async resolveVideoId(options: DouyinResolveVideoIdOptions): Promise<Record<string, unknown>> {
    return this.send("resolve/video-id", options);
  }

  /** General keyword search. Costs 10 credits. */
  async search(options: DouyinSearchOptions): Promise<Record<string, unknown>> {
    return this.send("search", options);
  }

  /** Search hashtags by keyword. Costs 10 credits. */
  async searchHashtags(options: DouyinSearchHashtagsOptions): Promise<Record<string, unknown>> {
    return this.send("search/hashtags", options);
  }

  /**
   * Find live rooms by creator nickname or Douyin ID. Each result is an account with is_live, room_id and
   * stream title; offline accounts have room_id null. Costs 10 credits.
   */
  async searchLive(options: DouyinSearchLiveOptions): Promise<Record<string, unknown>> {
    return this.send("search/live", options);
  }

  /** Search sounds by keyword. Costs 10 credits. */
  async searchMusic(options: DouyinSearchMusicOptions): Promise<Record<string, unknown>> {
    return this.send("search/music", options);
  }

  /** Search users by keyword. Costs 10 credits. */
  async searchUsers(options: DouyinSearchUsersOptions): Promise<Record<string, unknown>> {
    return this.send("search/users", options);
  }

  /** Search videos by keyword. Costs 10 credits. */
  async searchVideos(options: DouyinSearchVideosOptions): Promise<Record<string, unknown>> {
    return this.send("search/videos", options);
  }

  /** The current hot search board. Costs 1 credit. */
  async trending(options: DouyinTrendingOptions = {}): Promise<Record<string, unknown>> {
    return this.send("trending", options);
  }

  /** A user's followers. Costs 1 credit. */
  async userFollowers(options: DouyinUserFollowersOptions): Promise<Record<string, unknown>> {
    return this.send("user/followers", options);
  }

  /** Accounts a user follows. Costs 1 credit. */
  async userFollowing(options: DouyinUserFollowingOptions): Promise<Record<string, unknown>> {
    return this.send("user/following", options);
  }

  /** A user's publicly liked videos. Costs 1 credit. */
  async userLikes(options: DouyinUserLikesOptions): Promise<Record<string, unknown>> {
    return this.send("user/likes", options);
  }

  /** A user's current live stream. Costs 1 credit. */
  async userLive(options: DouyinUserLiveOptions): Promise<Record<string, unknown>> {
    return this.send("user/live", options);
  }

  /** A user's published videos. Costs 1 credit. */
  async userPosts(options: DouyinUserPostsOptions): Promise<Record<string, unknown>> {
    return this.send("user/posts", options);
  }

  /** Profile details for a user. Costs 1 credit. */
  async userProfile(options: DouyinUserProfileOptions): Promise<Record<string, unknown>> {
    return this.send("user/profile", options);
  }

  /** Full detail for a single video by id. Costs 1 credit. */
  async video(options: DouyinVideoOptions): Promise<Record<string, unknown>> {
    return this.send("video", options);
  }

  /** Resolve a share link to its video detail. Costs 1 credit. */
  async videoByShareUrl(options: DouyinVideoByShareUrlOptions): Promise<Record<string, unknown>> {
    return this.send("video/by-share-url", options);
  }

  /** Replies under a comment. Costs 1 credit. */
  async videoCommentReplies(options: DouyinVideoCommentRepliesOptions): Promise<Record<string, unknown>> {
    return this.send("video/comment-replies", options);
  }

  /** Top-level comments on a video. Costs 1 credit. */
  async videoComments(options: DouyinVideoCommentsOptions): Promise<Record<string, unknown>> {
    return this.send("video/comments", options);
  }

  /** Play, like, share and download counts for one or more videos. Costs 1 credit. */
  async videoStatistics(options: DouyinVideoStatisticsOptions): Promise<Record<string, unknown>> {
    return this.send("video/statistics", options);
  }
}
