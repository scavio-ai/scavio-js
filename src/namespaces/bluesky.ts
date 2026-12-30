import type { Scavio } from "../client.js";
import { SOCIAL_TIMEOUT } from "./social.js";

// Bluesky, 6 endpoints. Options and docs mirror the API's own request schemas.

export interface BlueskyPostThreadOptions {
  /**
   * Post link, or the id (at://...) of a post from user/posts (e.g.
   * "https://bsky.app/profile/bsky.app/post/3n4xmoj7k2c26").
   */
  url: string;
  [key: string]: unknown;
}

export interface BlueskyProfileOptions {
  /** Full Bluesky handle, with or without @, or a profile link (e.g. "bsky.app"). */
  username: string;
  [key: string]: unknown;
}

export interface BlueskySearchUsersOptions {
  /** Keyword. */
  keyword: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface BlueskyUserFollowersOptions {
  /** Full Bluesky handle, with or without @, or a profile link (e.g. "bsky.app"). */
  username: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface BlueskyUserFollowingOptions {
  /** Full Bluesky handle, with or without @, or a profile link (e.g. "bsky.app"). */
  username: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface BlueskyUserPostsOptions {
  /** Full Bluesky handle, with or without @, or a profile link (e.g. "bsky.app"). */
  username: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export class BlueskyNamespace {
  constructor(private client: Scavio) {}

  private send(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/bluesky/${path}`, options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * A post and its replies. Each reply carries its depth and the post it answers. 1 credit (3 from
   * January 31, 2027); nothing found and failed calls are free.
   */
  async postThread(options: BlueskyPostThreadOptions): Promise<Record<string, unknown>> {
    return this.send("post/thread", options);
  }

  /**
   * A Bluesky account: name, bio, avatar, banner, follower, following and post counts, and when it
   * joined. 1 credit (2 from January 31, 2027); nothing found and failed calls are free.
   */
  async profile(options: BlueskyProfileOptions): Promise<Record<string, unknown>> {
    return this.send("profile", options);
  }

  /**
   * Accounts that match a keyword, 20 a page. 1 credit (2 from January 31, 2027); nothing found and
   * failed calls are free.
   */
  async searchUsers(options: BlueskySearchUsersOptions): Promise<Record<string, unknown>> {
    return this.send("search/users", options);
  }

  /**
   * Accounts that follow an account, 30 a page. 1 credit (2 from January 31, 2027); nothing found and
   * failed calls are free.
   */
  async userFollowers(options: BlueskyUserFollowersOptions): Promise<Record<string, unknown>> {
    return this.send("user/followers", options);
  }

  /**
   * Accounts an account follows, 30 a page. 1 credit (2 from January 31, 2027); nothing found and failed
   * calls are free.
   */
  async userFollowing(options: BlueskyUserFollowingOptions): Promise<Record<string, unknown>> {
    return this.send("user/following", options);
  }

  /**
   * An account's own posts, newest first, 20 a page, without its reposts, with like, repost, reply,
   * quote and bookmark counts. 1 credit (2 from January 31, 2027); nothing found and failed calls are
   * free.
   */
  async userPosts(options: BlueskyUserPostsOptions): Promise<Record<string, unknown>> {
    return this.send("user/posts", options);
  }
}
