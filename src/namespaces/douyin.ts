import type { Scavio } from "../client.js";
import { SOCIAL_TIMEOUT } from "./social.js";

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
  /**
   * max_cursor from the previous response, sent with the same parameters (search: within 1 hour, other
   * lists: within 24 hours).
   */
  max_cursor?: string;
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
  /** Music id (e.g. "7436614219480435506"). */
  music_id: string;
  [key: string]: unknown;
}

export interface DouyinMusicVideosOptions {
  /** Music id. */
  music_id: string;
  /**
   * max_cursor from the previous response, sent with the same parameters (search: within 1 hour, other
   * lists: within 24 hours).
   */
  cursor?: string;
  [key: string]: unknown;
}

export interface DouyinRelatedOptions {
  /** Video id (e.g. "7436613508646702348"). */
  aweme_id: string;
  /** Most videos to return. */
  count?: number;
  [key: string]: unknown;
}

export interface DouyinResolveUserIdOptions {
  /** A Douyin profile link, full or v.douyin.com short link. */
  url: string;
  [key: string]: unknown;
}

export interface DouyinResolveVideoIdOptions {
  /**
   * A Douyin video link, full or v.douyin.com short link (e.g.
   * "https://www.douyin.com/video/7436613508646702348").
   */
  url: string;
  [key: string]: unknown;
}

export interface DouyinSearchOptions {
  /** Search keyword (e.g. "美食"). */
  keyword: string;
  /**
   * cursor from the previous response, sent with the same parameters (search: within 1 hour, other
   * lists: within 24 hours).
   */
  cursor?: string;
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
  /** Search keyword (e.g. "美食"). */
  keyword: string;
  /**
   * cursor from the previous response, sent with the same parameters (search: within 1 hour, other
   * lists: within 24 hours).
   */
  cursor?: string;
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
  /** Search keyword (e.g. "美食"). */
  keyword: string;
  /**
   * cursor from the previous response, sent with the same parameters (search: within 1 hour, other
   * lists: within 24 hours).
   */
  cursor?: string;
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
  /** User sec_user_id (e.g. "MS4wLjABAAAAPCnTQLqza4Xqu-uO7KZHcKuILkO7RRz2oapyOC04AQ0"). */
  sec_user_id: string;
  /**
   * max_cursor from the previous response, sent with the same parameters (search: within 1 hour, other
   * lists: within 24 hours).
   */
  max_cursor?: string;
  [key: string]: unknown;
}

export interface DouyinUserProfileOptions {
  /** User sec_user_id (e.g. "MS4wLjABAAAAPCnTQLqza4Xqu-uO7KZHcKuILkO7RRz2oapyOC04AQ0"). */
  sec_user_id: string;
  [key: string]: unknown;
}

export interface DouyinVideoOptions {
  /** Video id (e.g. "7436613508646702348"). */
  aweme_id: string;
  [key: string]: unknown;
}

export interface DouyinVideoByShareUrlOptions {
  /** A douyin.com or v.douyin.com share link (e.g. "https://v.douyin.com/v1zNJi__Teg/"). */
  share_url: string;
  [key: string]: unknown;
}

export interface DouyinVideoCommentRepliesOptions {
  /** Video id (e.g. "7436613508646702348"). */
  aweme_id: string;
  /** Comment id. */
  comment_id: string;
  /**
   * cursor from the previous response, sent with the same parameters (search: within 1 hour, other
   * lists: within 24 hours).
   */
  cursor?: string;
  [key: string]: unknown;
}

export interface DouyinVideoCommentsOptions {
  /** Video id (e.g. "7436613508646702348"). */
  aweme_id: string;
  /**
   * cursor from the previous response, sent with the same parameters (search: within 1 hour, other
   * lists: within 24 hours).
   */
  cursor?: string;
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

  private sendV2(endpoint: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v2/douyin/${endpoint}`, options, undefined, SOCIAL_TIMEOUT);
  }

  /** Details for a hashtag. Costs 1 credit. */
  async hashtag(options: DouyinHashtagOptions): Promise<Record<string, unknown>> {
    return this.send("hashtag", options);
  }

  /** Videos under a hashtag. Costs 1 credit. */
  async hashtagVideos(options: DouyinHashtagVideosOptions): Promise<Record<string, unknown>> {
    return this.send("hashtag/videos", options);
  }

  /** The recommended home feed. 1 credit; nothing found is free. */
  async homeFeed(options: DouyinHomeFeedOptions = {}): Promise<Record<string, unknown>> {
    return this.sendV2("home-feed", options);
  }

  /** Live room detail by web_rid: title, status, viewer count, stream URLs and anchor. Costs 1 credit. */
  async liveRoom(options: DouyinLiveRoomOptions = {}): Promise<Record<string, unknown>> {
    return this.send("live/room", options);
  }

  /** Details for a sound. 1 credit; nothing found is free. */
  async music(options: DouyinMusicOptions): Promise<Record<string, unknown>> {
    return this.sendV2("music", options);
  }

  /** Videos using a sound. 1 credit; nothing found is free. */
  async musicVideos(options: DouyinMusicVideosOptions): Promise<Record<string, unknown>> {
    return this.sendV2("music/videos", options);
  }

  /** Videos recommended alongside a given video. 1 credit; nothing found is free. */
  async related(options: DouyinRelatedOptions): Promise<Record<string, unknown>> {
    return this.sendV2("related", options);
  }

  /** Extract a user sec_user_id from a Douyin URL. 1 credit; nothing found is free. */
  async resolveUserId(options: DouyinResolveUserIdOptions): Promise<Record<string, unknown>> {
    return this.sendV2("resolve/user-id", options);
  }

  /** Extract a video id from a Douyin URL. 1 credit; nothing found is free. */
  async resolveVideoId(options: DouyinResolveVideoIdOptions): Promise<Record<string, unknown>> {
    return this.sendV2("resolve/video-id", options);
  }

  /** Keyword search over videos. 10 credits; nothing found is free. */
  async search(options: DouyinSearchOptions): Promise<Record<string, unknown>> {
    return this.sendV2("search", options);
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

  /** Search sounds by keyword. 10 credits; nothing found is free. */
  async searchMusic(options: DouyinSearchMusicOptions): Promise<Record<string, unknown>> {
    return this.sendV2("search/music", options);
  }

  /** Search users by keyword. Costs 10 credits. */
  async searchUsers(options: DouyinSearchUsersOptions): Promise<Record<string, unknown>> {
    return this.send("search/users", options);
  }

  /** Search videos by keyword. 10 credits; nothing found is free. */
  async searchVideos(options: DouyinSearchVideosOptions): Promise<Record<string, unknown>> {
    return this.sendV2("search/videos", options);
  }

  /** The current hot search board. 1 credit; nothing found is free. */
  async trending(options: DouyinTrendingOptions = {}): Promise<Record<string, unknown>> {
    return this.sendV2("trending", options);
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

  /** A user's published videos, about 20 a page. 1 credit; nothing found is free. */
  async userPosts(options: DouyinUserPostsOptions): Promise<Record<string, unknown>> {
    return this.sendV2("user/posts", options);
  }

  /** Profile details for a user. 1 credit; nothing found is free. */
  async userProfile(options: DouyinUserProfileOptions): Promise<Record<string, unknown>> {
    return this.sendV2("user/profile", options);
  }

  /** Full detail for a single video by id. 1 credit; nothing found is free. */
  async video(options: DouyinVideoOptions): Promise<Record<string, unknown>> {
    return this.sendV2("video", options);
  }

  /** Resolve a share link to its video detail. 1 credit; nothing found is free. */
  async videoByShareUrl(options: DouyinVideoByShareUrlOptions): Promise<Record<string, unknown>> {
    return this.sendV2("video/by-share-url", options);
  }

  /** Replies under a comment, up to 20 a page. 1 credit; nothing found is free. */
  async videoCommentReplies(options: DouyinVideoCommentRepliesOptions): Promise<Record<string, unknown>> {
    return this.sendV2("video/comment-replies", options);
  }

  /** Top-level comments on a video, up to 20 a page. 1 credit; nothing found is free. */
  async videoComments(options: DouyinVideoCommentsOptions): Promise<Record<string, unknown>> {
    return this.sendV2("video/comments", options);
  }

  /** Play, like, share and download counts for one or more videos. Costs 1 credit. */
  async videoStatistics(options: DouyinVideoStatisticsOptions): Promise<Record<string, unknown>> {
    return this.send("video/statistics", options);
  }
}
