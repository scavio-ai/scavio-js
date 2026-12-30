import type { Scavio } from "../client.js";
import { SOCIAL_TIMEOUT } from "./social.js";

// Truth Social, 5 endpoints. Options and docs mirror the API's own request schemas.

export interface TruthSocialPostOptions {
  /**
   * Post link, as returned in url by user/posts (e.g.
   * "https://truthsocial.com/@realDonaldTrump/117826655702262998").
   */
  url: string;
  [key: string]: unknown;
}

export interface TruthSocialProfileOptions {
  /** Truth Social username, with or without @, or a profile link (e.g. "realDonaldTrump"). */
  username: string;
  [key: string]: unknown;
}

export interface TruthSocialTrendingOptions {
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface TruthSocialUserPostsOptions {
  /** Truth Social username, with or without @, or a profile link (e.g. "realDonaldTrump"). */
  username: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface TruthSocialUserRepliesOptions {
  /** Truth Social username, with or without @, or a profile link (e.g. "realDonaldTrump"). */
  username: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export class TruthSocialNamespace {
  constructor(private client: Scavio) {}

  private send(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/truthsocial/${path}`, options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * One post by link: text, author, like, repost and reply counts, hashtags and media links. 1 credit (2
   * from January 31, 2027); nothing found and failed calls are free.
   */
  async post(options: TruthSocialPostOptions): Promise<Record<string, unknown>> {
    return this.send("post", options);
  }

  /**
   * A Truth Social account: name, bio, website, location, verification, follower, following and post
   * counts, and when it joined. 1 credit (2 from January 31, 2027); nothing found and failed calls are
   * free.
   */
  async profile(options: TruthSocialProfileOptions): Promise<Record<string, unknown>> {
    return this.send("profile", options);
  }

  /**
   * Posts trending on Truth Social now, 20 a page, with their authors and like, repost and reply counts.
   * 1 credit (2 from January 31, 2027); nothing found and failed calls are free.
   */
  async trending(options: TruthSocialTrendingOptions = {}): Promise<Record<string, unknown>> {
    return this.send("trending", options);
  }

  /**
   * An account's posts, newest first, 20 a page, with like, repost and reply counts, hashtags and media
   * links. 1 credit (2 from January 31, 2027); nothing found and failed calls are free.
   */
  async userPosts(options: TruthSocialUserPostsOptions): Promise<Record<string, unknown>> {
    return this.send("user/posts", options);
  }

  /**
   * Replies an account wrote, up to 20 a page, each with the id of the post it answers. These are not
   * the replies other people left on its posts. 1 credit (2 from January 31, 2027); nothing found and
   * failed calls are free.
   */
  async userReplies(options: TruthSocialUserRepliesOptions): Promise<Record<string, unknown>> {
    return this.send("user/replies", options);
  }
}
