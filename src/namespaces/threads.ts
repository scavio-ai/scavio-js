import type { Scavio } from "../client.js";
import { SOCIAL_TIMEOUT } from "./social.js";

// Threads, on /api/v2/threads. profile, userPosts and userReplies take a username and cost 4 credits;
// post, postComments and searchUsers cost 2. Nothing found is free. A user_id is not accepted.
//
// There is no search of post texts, only of people (searchUsers).

export interface ThreadsProfileOptions {
  /** A Threads handle, with or without the @ (e.g. "natgeo"). */
  username: string;
  [key: string]: unknown;
}

export interface ThreadsUserPostsOptions {
  /** A Threads handle, with or without the @ (e.g. "natgeo"). */
  username: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface ThreadsUserRepliesOptions {
  /** A Threads handle, with or without the @ (e.g. "natgeo"). */
  username: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

/** A post reference: the post id, or its threads.net URL. */
export interface ThreadsPostOptions {
  /** Numeric post id, or the shortcode from the post link (e.g. "3959219802799869824"). */
  post_id?: string;
  /** Full threads.net post URL, as an alternative to post_id. */
  url?: string;
  [key: string]: unknown;
}

export interface ThreadsPostCommentsOptions {
  /** Numeric post id, or the shortcode from the post link (e.g. "3959219802799869824"). */
  post_id: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface ThreadsSearchUsersOptions {
  /** Name or handle; the first 50 characters are used (e.g. "national geographic"). */
  query: string;
  [key: string]: unknown;
}

export class ThreadsNamespace {
  constructor(private client: Scavio) {}

  /** Profile details for a Threads user. 4 credits. Nothing found is free. */
  async profile(
    options: ThreadsProfileOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/threads/profile", options, undefined, SOCIAL_TIMEOUT);
  }

  /** A user's Threads posts, 10 per page. 4 credits. Nothing found is free. */
  async userPosts(
    options: ThreadsUserPostsOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/threads/user/posts", options, undefined, SOCIAL_TIMEOUT);
  }

  /** A user's replies, each after the post it answers. 4 credits. Nothing found is free. */
  async userReplies(
    options: ThreadsUserRepliesOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/threads/user/replies", options, undefined, SOCIAL_TIMEOUT);
  }

  /** A single post by id or threads.net link. 2 credits. Nothing found is free. */
  async post(
    options: ThreadsPostOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/threads/post", options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * Replies to a post, including replies to replies, 10 per page. 2 credits. Nothing found is free.
   */
  async postComments(
    options: ThreadsPostCommentsOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/threads/post/comments", options, undefined, SOCIAL_TIMEOUT);
  }

  /** Search Threads profiles by name or handle. 2 credits. Nothing found is free. */
  async searchUsers(
    options: ThreadsSearchUsersOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/threads/search/users", options, undefined, SOCIAL_TIMEOUT);
  }
}
