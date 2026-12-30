import type { Scavio } from "../client.js";
import { SOCIAL_TIMEOUT } from "./social.js";

// Lemmy, 4 endpoints. Options and docs mirror the API's own request schemas.

export interface LemmyCommunityCommentsOptions {
  /**
   * Community name, name@server for a community of another server, or a community link (e.g.
   * "technology").
   */
  community: string;
  /** Lemmy server to read from. Default lemmy.world (e.g. "lemmy.world"). */
  instance?: string;
  /** Order of the posts. Default most_comments. */
  sort?: "hot" | "active" | "new" | "top" | "most_comments" | "new_comments";
  /** Period for sort top. Default week. */
  time_range?: "hour" | "6_hours" | "12_hours" | "day" | "week" | "month" | "3_months" | "6_months" | "9_months" | "year" | "all";
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface LemmyCommunityPostsOptions {
  /**
   * Community name, name@server for a community of another server, or a community link (e.g.
   * "technology").
   */
  community: string;
  /** Lemmy server to read from. Default lemmy.world (e.g. "lemmy.world"). */
  instance?: string;
  /** Order of the posts. Default hot. */
  sort?: "hot" | "active" | "new" | "top" | "most_comments" | "new_comments";
  /** Period for sort top. Default week. */
  time_range?: "hour" | "6_hours" | "12_hours" | "day" | "week" | "month" | "3_months" | "6_months" | "9_months" | "year" | "all";
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface LemmyFeedOptions {
  /** Lemmy server to read from. Default lemmy.world (e.g. "lemmy.world"). */
  instance?: string;
  /** Order of the posts. Default active. */
  sort?: "hot" | "active" | "new" | "top" | "most_comments" | "new_comments";
  /** Period for sort top. Default week. */
  time_range?: "hour" | "6_hours" | "12_hours" | "day" | "week" | "month" | "3_months" | "6_months" | "9_months" | "year" | "all";
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface LemmySearchOptions {
  /** Keyword. */
  keyword: string;
  /** Lemmy server to read from. Default lemmy.world (e.g. "lemmy.world"). */
  instance?: string;
  /** Order of the posts. Default hot. */
  sort?: "hot" | "active" | "new" | "top" | "most_comments" | "new_comments";
  /** Period for sort top. Default week. */
  time_range?: "hour" | "6_hours" | "12_hours" | "day" | "week" | "month" | "3_months" | "6_months" | "9_months" | "year" | "all";
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export class LemmyNamespace {
  constructor(private client: Scavio) {}

  private send(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/lemmy/${path}`, options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * Comments on the posts of one community, 10 a page. Each comment carries its votes, its depth and the
   * post it belongs to. sort orders the posts the comments are taken from. 1 credit (2 from January 31,
   * 2027); nothing found and failed calls are free.
   */
  async communityComments(options: LemmyCommunityCommentsOptions): Promise<Record<string, unknown>> {
    return this.send("community/comments", options);
  }

  /**
   * Posts of one community, 20 a page, with score, votes and comment count. 1 credit (2 from January 31,
   * 2027); nothing found and failed calls are free.
   */
  async communityPosts(options: LemmyCommunityPostsOptions): Promise<Record<string, unknown>> {
    return this.send("community/posts", options);
  }

  /**
   * Posts from all communities a Lemmy server knows, 20 a page. 1 credit (2 from January 31, 2027);
   * nothing found and failed calls are free.
   */
  async feed(options: LemmyFeedOptions = {}): Promise<Record<string, unknown>> {
    return this.send("feed", options);
  }

  /**
   * Posts that match a keyword, as seen from one Lemmy server, 20 a page, with score, votes and comment
   * count. 1 credit (2 from January 31, 2027); nothing found and failed calls are free.
   */
  async search(options: LemmySearchOptions): Promise<Record<string, unknown>> {
    return this.send("search", options);
  }
}
