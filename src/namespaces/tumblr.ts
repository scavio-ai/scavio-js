import type { Scavio } from "../client.js";
import { SOCIAL_TIMEOUT } from "./social.js";

// Tumblr, 3 endpoints. Options and docs mirror the API's own request schemas.

export interface TumblrProfileOptions {
  /** Blog name, or a blog link such as https://nasa.tumblr.com (e.g. "nasa"). */
  username: string;
  [key: string]: unknown;
}

export interface TumblrTagOptions {
  /** Tag, with or without # (e.g. "nasa"). */
  tag: string;
  /**
   * Keep only posts of this type. Each page of 20 is filtered, so it holds fewer posts, sometimes none:
   * follow next_cursor. All types when left out.
   */
  post_type?: "text" | "photo" | "video" | "quote" | "link" | "audio";
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface TumblrUserPostsOptions {
  /** Blog name, or a blog link such as https://nasa.tumblr.com (e.g. "nasa"). */
  username: string;
  /**
   * Keep only posts of this type. Each page of 20 is filtered, so it holds fewer posts, sometimes none:
   * follow next_cursor. All types when left out.
   */
  post_type?: "text" | "photo" | "video" | "quote" | "link" | "audio";
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export class TumblrNamespace {
  constructor(private client: Scavio) {}

  private send(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/tumblr/${path}`, options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * A Tumblr blog: name, description, link and the time of its latest post. Tumblr does not publish
   * follower counts. 1 credit (2 from January 31, 2027); nothing found and failed calls are free.
   */
  async profile(options: TumblrProfileOptions): Promise<Record<string, unknown>> {
    return this.send("profile", options);
  }

  /**
   * Public posts that carry a tag, newest first, up to 20 a page, with full text, tags, type and note
   * count. Notes are likes, reblogs and replies together. 9 credits (19 from January 31, 2027); nothing
   * found and failed calls are free.
   */
  async tag(options: TumblrTagOptions): Promise<Record<string, unknown>> {
    return this.send("tag", options);
  }

  /**
   * A blog's posts, newest first, up to 20 a page, with full text, tags, type and note count. Notes are
   * likes, reblogs and replies together. 9 credits (19 from January 31, 2027); nothing found and failed
   * calls are free.
   */
  async userPosts(options: TumblrUserPostsOptions): Promise<Record<string, unknown>> {
    return this.send("user/posts", options);
  }
}
