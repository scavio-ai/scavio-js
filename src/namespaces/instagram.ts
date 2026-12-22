import type { Scavio } from "../client.js";
import { SOCIAL_TIMEOUT } from "./social.js";

/**
 * Instagram endpoints. 14 methods call /api/v2/instagram and answer in one schema at a flat price: 1
 * credit for `profile`, `userReels` and `musicPosts`, 2 for the others, per call or page. Nothing found
 * is free.
 *
 * `userTagged`, `userSimilar`, `searchUsers`, `searchReels`, `searchMusic` and `searchLocations` have no
 * v2 and stay on v1: typically 1 credit for `userTagged` (2 the first time a username is looked up) and 2
 * for the rest, 8 for `searchUsers` when a `cursor` is sent, and up to 10 when a request needs extra
 * work. `credits_used` in the response is the exact charge. See https://scavio.dev/docs/instagram-api.
 */

export interface InstagramProfileOptions {
  /** Instagram username, with or without @, or a profile link (e.g. "natgeo"). */
  username?: string;
  /** Numeric Instagram user id, instead of username (e.g. "787132"). */
  user_id?: string;
  [key: string]: unknown;
}

export interface InstagramUserFeedOptions {
  /** Instagram username (without the @). */
  username?: string;
  /** Instagram numeric user id. */
  user_id?: string;
  /** Results per page (1-50). */
  count?: number;
  /** Pagination cursor from a prior response. */
  cursor?: string;
  [key: string]: unknown;
}

export interface InstagramUserReelsOptions {
  /** Instagram username, with or without @, or a profile link (e.g. "natgeo"). */
  username?: string;
  /** Numeric Instagram user id, instead of username (e.g. "787132"). */
  user_id?: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface InstagramUserPostsOptions {
  /** Instagram username, with or without @, or a profile link (e.g. "natgeo"). */
  username?: string;
  /** Numeric Instagram user id, instead of username (e.g. "787132"). */
  user_id?: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface InstagramStoriesOptions {
  /** Instagram username, with or without @, or a profile link (e.g. "natgeo"). */
  username?: string;
  /** Numeric Instagram user id, instead of username (e.g. "787132"). */
  user_id?: string;
  [key: string]: unknown;
}

export interface InstagramPostOptions {
  /** Post or reel link (e.g. "https://www.instagram.com/p/Dg9JAcch-b6/"). */
  url?: string;
  /** Numeric media id (the post's id), instead of url (e.g. "4052434852665353978"). */
  media_id?: string;
  /** Post shortcode, instead of url (e.g. "Dg9JAcch-b6"). */
  shortcode?: string;
  [key: string]: unknown;
}

export interface InstagramPostCommentsOptions {
  /** Post shortcode, instead of url (e.g. "Dg9JAcch-b6"). */
  shortcode?: string;
  /** Post or reel link (e.g. "https://www.instagram.com/p/Dg9JAcch-b6/"). */
  url?: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface InstagramCommentRepliesOptions {
  /** id of a comment from /post/comments (e.g. "18176439478419461"). */
  comment_id: string;
  /** Numeric media id (the post's id), instead of url (e.g. "4052434852665353978"). */
  media_id?: string;
  /** Post or reel link (e.g. "https://www.instagram.com/p/Dg9JAcch-b6/"). */
  url?: string;
  /** Post shortcode, instead of url (e.g. "Dg9JAcch-b6"). */
  shortcode?: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface InstagramSearchOptions {
  /** Search keyword (1-500 characters). */
  keyword: string;
  /** Pagination cursor from a prior response. */
  cursor?: string;
  [key: string]: unknown;
}

export interface InstagramSearchHashtagsOptions {
  /** Search keyword (1-500 characters). */
  keyword: string;
  [key: string]: unknown;
}

export interface InstagramFollowOptions {
  /** Instagram username, with or without @, or a profile link (e.g. "natgeo"). */
  username?: string;
  /** Numeric Instagram user id, instead of username (e.g. "787132"). */
  user_id?: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface InstagramUserRefOptions {
  /** Instagram username (without the @). */
  username?: string;
  /** Instagram numeric user id. */
  user_id?: string;
  [key: string]: unknown;
}

export interface InstagramHighlightStoriesOptions {
  /**
   * Highlight id from /user/highlights (with or without the highlight: prefix) (e.g.
   * "18194432452421322").
   */
  highlight_id: string;
  [key: string]: unknown;
}

export interface InstagramKeywordOptions {
  /** Search keyword (1-500 characters). */
  keyword: string;
  [key: string]: unknown;
}

export interface InstagramMusicPostsOptions {
  /** Audio id, as in the audio link instagram.com/reels/audio/<id>/ (e.g. "1747512212697470"). */
  music_id: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface InstagramPostLikersOptions {
  /** Post shortcode, instead of url (e.g. "Dg9JAcch-b6"). */
  shortcode?: string;
  /** Post or reel link (e.g. "https://www.instagram.com/p/Dg9JAcch-b6/"). */
  url?: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export class InstagramNamespace {
  constructor(private client: Scavio) {}

  /**
   * One Instagram account by username or user_id: name, bio, links, follower, following and post counts,
   * verified, private and business flags, and recent posts (by username). 1 credit. Nothing found and
   * failed calls are free.
   */
  async profile(
    options: InstagramProfileOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/instagram/profile", options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * An account's posts, newest first, about 30 per page: caption, counts, media URLs, carousel items,
   * music and location. Page with next_cursor. 2 credits per page. Nothing found and failed calls are
   * free.
   */
  async userPosts(
    options: InstagramUserPostsOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/instagram/user/posts", options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * An account's Reels, 12 per page: caption, plays, likes, comments, duration, video URL and music.
   * Page with next_cursor. 1 credit per page. Nothing found and failed calls are free.
   */
  async userReels(
    options: InstagramUserReelsOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/instagram/user/reels", options, undefined, SOCIAL_TIMEOUT);
  }

  /** Get posts a user is tagged in. 1 credit (2 the first time a username is looked up). */
  async userTagged(
    options: InstagramUserFeedOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v1/instagram/user/tagged", options);
  }

  /**
   * An account's stories that are live now (posted in the last 24 hours), with media URLs. 2 credits.
   * Nothing found and failed calls are free.
   */
  async userStories(
    options: InstagramStoriesOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/instagram/user/stories", options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * One Instagram post or reel by url, shortcode or media_id: caption, counts, media URLs, hashtags,
   * author and top comments. 2 credits. Nothing found and failed calls are free.
   */
  async post(
    options: InstagramPostOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/instagram/post", options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * Comments on a post or reel: text, likes, reply count, time and author. Page with next_cursor. 2
   * credits per page. Nothing found and failed calls are free.
   */
  async postComments(
    options: InstagramPostCommentsOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/instagram/post/comments", options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * Replies to one comment, by the post's media_id, url or shortcode and the comment_id. Page with
   * next_cursor. 2 credits per page. Nothing found and failed calls are free.
   */
  async commentReplies(
    options: InstagramCommentRepliesOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/instagram/post/comments/replies", options, undefined, SOCIAL_TIMEOUT);
  }

  /** Search users by keyword. 2 credits; 8 when a `cursor` is sent. */
  async searchUsers(
    options: InstagramSearchOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v1/instagram/search/users", options);
  }

  /**
   * Hashtags Instagram suggests for a keyword, up to about 15, with post counts. 2 credits. Nothing
   * found and failed calls are free.
   */
  async searchHashtags(
    options: InstagramSearchHashtagsOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/instagram/search/hashtags", options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * Accounts that follow an account, about 50 per page. Instagram shows only part of a large follower
   * list. Page with next_cursor. 2 credits per page. Nothing found and failed calls are free.
   */
  async userFollowers(
    options: InstagramFollowOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/instagram/user/followers", options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * Accounts an account follows, about 50 per page. Page with next_cursor. 2 credits per page. Nothing
   * found and failed calls are free.
   */
  async userFollowings(
    options: InstagramFollowOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/instagram/user/followings", options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * An account's story highlights: id, title, cover and link. 2 credits. Nothing found and failed calls
   * are free.
   */
  async userHighlights(
    options: InstagramUserRefOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/instagram/user/highlights", options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * Every story saved in one highlight, with media URLs, links and duration. 2 credits. Nothing found
   * and failed calls are free.
   */
  async highlightStories(
    options: InstagramHighlightStoriesOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/instagram/highlight/stories", options, undefined, SOCIAL_TIMEOUT);
  }

  /** Search Reels by keyword; page with `pagination_token`. 2 credits per page. */
  async searchReels(
    options: InstagramSearchOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v1/instagram/search/reels", options);
  }

  /** Search audio tracks by song or artist; returns the id `musicPosts` takes. 2 credits. */
  async searchMusic(
    options: InstagramKeywordOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v1/instagram/search/music", options);
  }

  /**
   * Reels that use one audio track, plus the track's title, artist and total reel count. Page with
   * next_cursor. 1 credit per page. Nothing found and failed calls are free.
   */
  async musicPosts(
    options: InstagramMusicPostsOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/instagram/music/posts", options, undefined, SOCIAL_TIMEOUT);
  }

  /** Search places by name (id, name, address, coordinates). 2 credits. */
  async searchLocations(
    options: InstagramKeywordOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v1/instagram/search/locations", options);
  }

  /** Get accounts similar to a user. Most creator accounts have them; some brand accounts return none. 2 credits. */
  async userSimilar(
    options: InstagramUserRefOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v1/instagram/user/similar", options);
  }

  /**
   * Accounts that liked a post (Instagram shows about 100) and its total like count. Page with
   * next_cursor. 2 credits per page. Nothing found and failed calls are free.
   */
  async postLikers(
    options: InstagramPostLikersOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/instagram/post/likers", options, undefined, SOCIAL_TIMEOUT);
  }
}
