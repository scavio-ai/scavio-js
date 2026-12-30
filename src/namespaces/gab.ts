import type { Scavio } from "../client.js";
import { SOCIAL_TIMEOUT } from "./social.js";

// Gab, 4 endpoints. Options and docs mirror the API's own request schemas.

export interface GabPostOptions {
  /** Link of a Gab post (e.g. "https://gab.com/gab/posts/117649313363174874"). */
  url: string;
  [key: string]: unknown;
}

export interface GabPostCommentsOptions {
  /** Link of a Gab post (e.g. "https://gab.com/gab/posts/117649313363174874"). */
  url: string;
  [key: string]: unknown;
}

export interface GabProfileOptions {
  /** Gab username, with or without @, or a profile link (e.g. "gab"). */
  username: string;
  [key: string]: unknown;
}

export interface GabUserPostsOptions {
  /** Gab username, with or without @, or a profile link (e.g. "gab"). */
  username: string;
  [key: string]: unknown;
}

export class GabNamespace {
  constructor(private client: Scavio) {}

  private send(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/gab/${path}`, options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * One Gab post: text, media, author, and like, repost and reply counts. 1 credit (2 from January 31,
   * 2027); nothing found and failed calls are free.
   */
  async post(options: GabPostOptions): Promise<Record<string, unknown>> {
    return this.send("post", options);
  }

  /**
   * Replies to a Gab post, up to 20, with their like, repost and reply counts. 1 credit (2 from January
   * 31, 2027); nothing found and failed calls are free.
   */
  async postComments(options: GabPostCommentsOptions): Promise<Record<string, unknown>> {
    return this.send("post/comments", options);
  }

  /**
   * A Gab account: name, bio, avatar, follower, following and post counts, and when it joined. For some
   * accounts Gab shows only the name, bio and avatar; the other fields are then null. 1 credit (2 from
   * January 31, 2027); nothing found and failed calls are free.
   */
  async profile(options: GabProfileOptions): Promise<Record<string, unknown>> {
    return this.send("profile", options);
  }

  /**
   * An account's latest posts, usually 8, with like, repost and reply counts. Older posts are not
   * available. 1 credit (2 from January 31, 2027); nothing found and failed calls are free.
   */
  async userPosts(options: GabUserPostsOptions): Promise<Record<string, unknown>> {
    return this.send("user/posts", options);
  }
}
