import type { Scavio } from "../client.js";
import { SOCIAL_TIMEOUT } from "./social.js";

// Lobsters, 7 endpoints. Options and docs mirror the API's own request schemas.

export interface LobstersLatestOptions {
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface LobstersPostOptions {
  /** Story link, or its short id (e.g. "https://lobste.rs/s/ptiq4n"). */
  url: string;
  [key: string]: unknown;
}

export interface LobstersPostCommentsOptions {
  /** Story link, or its short id (e.g. "https://lobste.rs/s/ptiq4n"). */
  url: string;
  [key: string]: unknown;
}

export interface LobstersProfileOptions {
  /** Lobsters username or profile link (e.g. "jcs"). */
  username: string;
  [key: string]: unknown;
}

export interface LobstersTagPostsOptions {
  /** Tag name from the tags endpoint (e.g. "rust"). */
  tag: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface LobstersTrendingOptions {
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export class LobstersNamespace {
  constructor(private client: Scavio) {}

  private send(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/lobsters/${path}`, options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * The newest stories on Lobsters, 25 a page, with the submitted link, tags, score and comment count. 1
   * credit; nothing found and failed calls are free.
   */
  async latest(options: LobstersLatestOptions = {}): Promise<Record<string, unknown>> {
    return this.send("latest", options);
  }

  /**
   * One Lobsters story: title, text, submitted link, tags, score (upvotes minus downvotes), comment
   * count, author and date. 1 credit; nothing found and failed calls are free.
   */
  async post(options: LobstersPostOptions): Promise<Record<string, unknown>> {
    return this.send("post", options);
  }

  /**
   * Every comment on a Lobsters story in one answer, in page order. parent_id names the comment a reply
   * answers, and depth is its nesting level, 0 for a direct comment on the story. 1 credit; nothing
   * found and failed calls are free.
   */
  async postComments(options: LobstersPostCommentsOptions): Promise<Record<string, unknown>> {
    return this.send("post/comments", options);
  }

  /**
   * A Lobsters user: name, avatar and profile link. The bio, join date and story count are filled only
   * when the profile shows them. 1 credit; nothing found and failed calls are free.
   */
  async profile(options: LobstersProfileOptions): Promise<Record<string, unknown>> {
    return this.send("profile", options);
  }

  /**
   * Stories under one Lobsters tag, 25 a page. The tags endpoint lists every tag. 1 credit; nothing
   * found and failed calls are free.
   */
  async tagPosts(options: LobstersTagPostsOptions): Promise<Record<string, unknown>> {
    return this.send("tag/posts", options);
  }

  /**
   * Every tag on Lobsters in one answer: name, description, category, and whether it is active, for
   * media, or limited to privileged users. 2 credits (5 from January 31, 2027); nothing found and failed
   * calls are free.
   */
  async tags(): Promise<Record<string, unknown>> {
    return this.send("tags", {});
  }

  /**
   * The hottest stories on Lobsters in the site's order, 25 a page, with the submitted link, tags, score
   * and comment count. text is filled only on stories that have a text of their own. 1 credit; nothing
   * found and failed calls are free.
   */
  async trending(options: LobstersTrendingOptions = {}): Promise<Record<string, unknown>> {
    return this.send("trending", options);
  }
}
