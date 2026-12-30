import type { Scavio } from "../client.js";
import { SOCIAL_TIMEOUT } from "./social.js";

// Kuaishou in China (kuaishou.com), not Kwai: kwai.com ids and links are not served.
//
// search, searchVideos, searchUsers, userPosts, userLive, video and trending call /api/v2/kuaishou and
// answer in one schema; nothing found is free there. profile, userResolve, videoComments, commentReplies,
// videosBatch, searchLive and tagFeed have no v2 and stay on v1.
//
// Credits are per endpoint: profile and the searches cost 10, video 2, videosBatch 40, the rest 1
// (userPosts 2 from January 31, 2027).
// videosBatch takes at most 20 photo ids.

export interface KuaishouProfileOptions {
  /** Kuaishou numeric user id, e.g. "5518803932". */
  user_id: string;
  [key: string]: unknown;
}

export interface KuaishouUserPostsOptions {
  /** The account's user id: the 3x... id or the numeric id (e.g. "3xhvdbqizd2mpqq"). */
  user_id: string;
  /**
   * next_cursor from the previous response, sent with the same parameters within 24 hours. Leave out for
   * the first page.
   */
  cursor?: string;
  [key: string]: unknown;
}

export interface KuaishouUserLiveOptions {
  /** The numeric user id, as search/users and trending return it (e.g. "40300058"). */
  user_id: string;
  [key: string]: unknown;
}

export interface KuaishouUserResolveOptions {
  /**
   * A kuaishou.com or v.kuaishou.com link, e.g.
   * "https://v.kuaishou.com/KcdKDwFp". Kwai international (kwai.com) links
   * are not supported.
   */
  share_link: string;
  [key: string]: unknown;
}

/** A video reference: the photo id, or a Kuaishou URL. One of the two. */
export interface KuaishouVideoOptions {
  /** The video id: 3x... or numeric (e.g. "3xtdqvdnqd3psuc"). */
  photo_id?: string;
  /**
   * A kuaishou.com video link, instead of photo_id (e.g.
   * "https://www.kuaishou.com/short-video/3xyfdezjct3snck").
   */
  url?: string;
  [key: string]: unknown;
}

export interface KuaishouVideoCommentsOptions {
  /** Photo (video) id. This endpoint takes the id only - no URL. */
  photo_id: string;
  /** Opaque cursor from a previous response's next_cursor. */
  cursor?: string;
  [key: string]: unknown;
}

export interface KuaishouCommentRepliesOptions {
  /** Photo (video) id the root comment sits on. */
  photo_id: string;
  /** Id of the root comment whose replies you want. */
  root_comment_id: string;
  /** Opaque cursor from a previous response's next_cursor. */
  cursor?: string;
  /** Replies per page, 1-50. */
  count?: number;
  [key: string]: unknown;
}

export interface KuaishouVideosBatchOptions {
  /** Photo (video) ids, 1-20 per call. More than 20 is rejected. */
  photo_ids: string[];
  [key: string]: unknown;
}

export interface KuaishouSearchOptions {
  /** Search keyword (1-200 characters). */
  keyword: string;
  /**
   * next_cursor from the previous response, sent with the same parameters within 24 hours. Leave out for
   * the first page.
   */
  cursor?: string;
  [key: string]: unknown;
}

export interface KuaishouSearchVideosOptions {
  /** Search keyword (1-200 characters). */
  keyword: string;
  /**
   * next_cursor from the previous response, sent with the same parameters within 24 hours. Leave out for
   * the first page.
   */
  cursor?: string;
  [key: string]: unknown;
}

export interface KuaishouSearchUsersOptions {
  /** Search keyword (1-200 characters). */
  keyword: string;
  /**
   * next_cursor from the previous response, sent with the same parameters within 24 hours. Leave out for
   * the first page.
   */
  cursor?: string;
  [key: string]: unknown;
}

export interface KuaishouSearchLiveOptions {
  /** Search keyword (1-200 characters). */
  keyword: string;
  /** Opaque cursor from a previous response's next_cursor. */
  cursor?: string;
  [key: string]: unknown;
}

export interface KuaishouTagFeedOptions {
  /** Hashtag text, without the leading # (1-200 characters). */
  tag: string;
  /** Opaque cursor from a previous response's next_cursor. */
  cursor?: string;
  [key: string]: unknown;
}

export interface KuaishouTrendingOptions {
  /** Which leaderboard to read (default hot). */
  board?: "hot" | "live" | "shopping" | "brand";
  [key: string]: unknown;
}

export class KuaishouNamespace {
  constructor(private client: Scavio) {}

  /**
   * Profile details for a Kuaishou user, addressed by numeric `user_id`.
   *
   * Costs 10 credits - the dearest single-object call on the platform. If you
   * only have a share link, resolve it with `userResolve()` (1 credit) first.
   */
  async profile(
    options: KuaishouProfileOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v1/kuaishou/profile", options);
  }

  /**
   * An account's videos, newest first, 20 per page. Each video has its id, link, description, time,
   * duration, view and like counts, cover, play link and author; comment and share counts come from the
   * video endpoint only. The author carries follower and video counts. 1 credit (2 from January 31,
   * 2027) per page. Nothing found, refused inputs and failed calls are free.
   */
  async userPosts(
    options: KuaishouUserPostsOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/kuaishou/user/posts", options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * Whether a Kuaishou account is live right now, with its live stream id, whether it is a shopping
   * stream, and the account's name, bio and avatar. 1 credit. Nothing found, refused inputs and failed
   * calls are free.
   */
  async userLive(
    options: KuaishouUserLiveOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/kuaishou/user/live", options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * Turns a Kuaishou share link into a `user_id` you can feed to the other
   * user endpoints. kuaishou.com and v.kuaishou.com links only - kwai.com is
   * not supported.
   *
   * Costs 1 credit.
   */
  async userResolve(
    options: KuaishouUserResolveOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v1/kuaishou/user/resolve", options);
  }

  /**
   * One Kuaishou video by id or link: description, time, duration, view, like, comment and share counts,
   * cover, play link and author. play_url is a signed file link that expires. 2 credits. Nothing found,
   * refused inputs and failed calls are free.
   */
  async video(
    options: KuaishouVideoOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/kuaishou/video", options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * Comments on a video. Advance with the previous response's `next_cursor`.
   *
   * Costs 1 credit per page.
   */
  async videoComments(
    options: KuaishouVideoCommentsOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v1/kuaishou/video/comments", options);
  }

  /**
   * Replies under a root comment. Advance with the previous response's
   * `next_cursor`; `count` (1-50) sizes the page.
   *
   * Costs 1 credit per page.
   */
  async commentReplies(
    options: KuaishouCommentRepliesOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v1/kuaishou/video/sub-comments", options);
  }

  /**
   * Several videos in one call, up to 20 photo ids (a hard cap - a longer
   * `photo_ids` array is rejected).
   *
   * Costs 40 credits per call, flat, whether you send 1 id or 20 - so batch
   * to the cap. For a single video `video()` costs 2.
   */
  async videosBatch(
    options: KuaishouVideosBatchOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v1/kuaishou/videos/batch", options);
  }

  /**
   * Search Kuaishou by keyword: up to 20 videos per page. Each video has its id, link, description,
   * time, duration, view and like counts, cover, play link and author; comment and share counts come
   * from the video endpoint only. 10 credits per page. Nothing found, refused inputs and failed calls
   * are free.
   */
  async search(
    options: KuaishouSearchOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/kuaishou/search", options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * Search Kuaishou videos by keyword, up to 20 per page. Each video has its id, link, description,
   * time, duration, view and like counts, cover, play link and author; comment and share counts come
   * from the video endpoint only. 10 credits per page. Nothing found, refused inputs and failed calls
   * are free.
   */
  async searchVideos(
    options: KuaishouSearchVideosOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/kuaishou/search/videos", options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * Search Kuaishou accounts by keyword: numeric user id, Kuaishou id, name, bio, gender, verified flag
   * and follower count. Up to 30 per page. 10 credits per page. Nothing found, refused inputs and failed
   * calls are free.
   */
  async searchUsers(
    options: KuaishouSearchUsersOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/kuaishou/search/users", options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * Live-stream search results. Advance with the previous response's
   * `next_cursor`.
   *
   * Costs 10 credits per page.
   */
  async searchLive(
    options: KuaishouSearchLiveOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v1/kuaishou/search/live", options);
  }

  /**
   * Posts under a hashtag. Advance with the previous response's `next_cursor`.
   *
   * Costs 1 credit per page - the cheap way to pull volume, versus 10 for
   * `search()`.
   */
  async tagFeed(
    options: KuaishouTagFeedOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v1/kuaishou/tag/feed", options);
  }

  /**
   * A whole Kuaishou leaderboard, about 50 rows: hot (topics with heat and label), live (streamers with
   * stream title), shopping (selling streamers) or brand (brand accounts). 1 credit. Nothing found,
   * refused inputs and failed calls are free.
   */
  async trending(
    options: KuaishouTrendingOptions = {},
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/kuaishou/trending", options, undefined, SOCIAL_TIMEOUT);
  }
}
