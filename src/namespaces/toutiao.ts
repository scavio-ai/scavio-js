import type { Scavio } from "../client.js";
import { SOCIAL_TIMEOUT } from "./social.js";

// Toutiao, 7 endpoints. Options and docs mirror the API's own request schemas.

export interface ToutiaoArticleOptions {
  /** Article link, or its number (e.g. "https://www.toutiao.com/article/7722001522942362155/"). */
  url: string;
  [key: string]: unknown;
}

export interface ToutiaoPostCommentsOptions {
  /** Article or video link (e.g. "https://www.toutiao.com/video/7688643131876589618/"). */
  url: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface ToutiaoProfileOptions {
  /**
   * Profile link, account number, or the user_id of an author in another response (e.g.
   * "https://www.toutiao.com/c/user/4377795668/").
   */
  user_id: string;
  [key: string]: unknown;
}

export interface ToutiaoUserPostsOptions {
  /**
   * Profile link, account number, or the user_id of an author in another response (e.g.
   * "https://www.toutiao.com/c/user/4377795668/").
   */
  user_id: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface ToutiaoUserSearchOptions {
  /**
   * Profile link with a token (https://www.toutiao.com/c/user/token/...), or the user_id of a video's
   * author. An account number does not work here (e.g.
   * "MS4wLjABAAAAP09LrX61xFpIWrgGdBDqkp-5om9Lans_kuIZ_ipAGRE").
   */
  user_id: string;
  /** Keyword. */
  keyword: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface ToutiaoVideoOptions {
  /** Video link, or its number (e.g. "https://www.toutiao.com/video/7688643131876589618/"). */
  url: string;
  [key: string]: unknown;
}

export class ToutiaoNamespace {
  constructor(private client: Scavio) {}

  private send(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/toutiao/${path}`, options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * One Toutiao article with its full text, author, region, and read, like, comment, share and
   * impression counts. 1 credit; nothing found and failed calls are free.
   */
  async article(options: ToutiaoArticleOptions): Promise<Record<string, unknown>> {
    return this.send("article", options);
  }

  /**
   * Comments on a Toutiao article or video, 20 a page, with like and reply counts, author and location.
   * 1 credit; nothing found and failed calls are free.
   */
  async postComments(options: ToutiaoPostCommentsOptions): Promise<Record<string, unknown>> {
    return this.send("post/comments", options);
  }

  /**
   * A Toutiao account: name, bio, avatar, verification, location, and follower, following and like
   * counts. 1 credit; nothing found and failed calls are free.
   */
  async profile(options: ToutiaoProfileOptions): Promise<Record<string, unknown>> {
    return this.send("profile", options);
  }

  /**
   * The Toutiao hot list now, about 50 topics in one call: title, link, rank, heat score, label and
   * categories. A pinned topic comes first and has no rank or score. 5 credits (10 from January 31,
   * 2027); nothing found and failed calls are free.
   */
  async trending(): Promise<Record<string, unknown>> {
    return this.send("trending", {});
  }

  /**
   * An account's articles, videos and short posts, newest first, 20 a page, with read, play, like,
   * comment and share counts. 1 credit; nothing found and failed calls are free.
   */
  async userPosts(options: ToutiaoUserPostsOptions): Promise<Record<string, unknown>> {
    return this.send("user/posts", options);
  }

  /**
   * Posts of one account that match a keyword, 20 a page. Toutiao content is in Chinese, so Chinese
   * keywords find the most. 1 credit; nothing found and failed calls are free.
   */
  async userSearch(options: ToutiaoUserSearchOptions): Promise<Record<string, unknown>> {
    return this.send("user/search", options);
  }

  /**
   * One Toutiao video: title, duration, cover, a temporary video file link, author with follower count,
   * and play, like, comment, share, save and impression counts. 1 credit; nothing found and failed calls
   * are free.
   */
  async video(options: ToutiaoVideoOptions): Promise<Record<string, unknown>> {
    return this.send("video", options);
  }
}
