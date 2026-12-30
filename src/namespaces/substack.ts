import type { Scavio } from "../client.js";
import { SOCIAL_TIMEOUT } from "./social.js";

// Substack, 7 endpoints. Options and docs mirror the API's own request schemas.

export interface SubstackPostOptions {
  /**
   * Post link, as returned in url by publication/posts (e.g.
   * "https://www.generativevalue.com/p/an-overview-of-the-semiconductor").
   */
  url: string;
  [key: string]: unknown;
}

export interface SubstackPostCommentsOptions {
  /**
   * Post link, as returned in url by publication/posts (e.g.
   * "https://www.generativevalue.com/p/an-overview-of-the-semiconductor").
   */
  url: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface SubstackPublicationOptions {
  /**
   * The publication's link, on substack.com or its own domain, or the name before .substack.com (e.g.
   * "https://lenny.substack.com").
   */
  url: string;
  [key: string]: unknown;
}

export interface SubstackPublicationPostsOptions {
  /**
   * The publication's link, on substack.com or its own domain, or the name before .substack.com (e.g.
   * "https://lenny.substack.com").
   */
  url: string;
  /** Only posts published on or after this date (YYYY-MM-DD) (e.g. "2026-10-01"). */
  since?: string;
  /** Only posts published on or before this date (YYYY-MM-DD) (e.g. "2026-12-01"). */
  until?: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface SubstackSearchOptions {
  /** Keyword. */
  keyword: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface SubstackSearchPostsOptions {
  /** Keyword. */
  keyword: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface SubstackUserNotesOptions {
  /** Substack username, with or without @, or a profile link (e.g. "lenny"). */
  username: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export class SubstackNamespace {
  constructor(private client: Scavio) {}

  private send(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/substack/${path}`, options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * One Substack post by link: title, subtitle, preview text, audience, tags, like, comment and restack
   * counts, word count, author and publication. The full body is not included. 1 credit (2 from January
   * 31, 2027); nothing found and failed calls are free.
   */
  async post(options: SubstackPostOptions): Promise<Record<string, unknown>> {
    return this.send("post", options);
  }

  /**
   * Comments and replies on a post, 20 a page. A reply carries the id of the comment it answers. Empty
   * when a publication keeps its comments to subscribers. 1 credit (2 from January 31, 2027); nothing
   * found and failed calls are free.
   */
  async postComments(options: SubstackPostCommentsOptions): Promise<Record<string, unknown>> {
    return this.send("post/comments", options);
  }

  /**
   * One Substack publication by link: name, description, language, own domain, author, images and
   * whether it sells paid subscriptions. The subscriber count is often not shown. 1 credit (2 from
   * January 31, 2027); nothing found and failed calls are free.
   */
  async publication(options: SubstackPublicationOptions): Promise<Record<string, unknown>> {
    return this.send("publication", options);
  }

  /**
   * Posts of a publication, newest first, 10 a page, with preview text, audience, like, comment and
   * restack counts and word count. Limit them to a date range with since and until. 1 credit (2 from
   * January 31, 2027); nothing found and failed calls are free.
   */
  async publicationPosts(options: SubstackPublicationPostsOptions): Promise<Record<string, unknown>> {
    return this.send("publication/posts", options);
  }

  /**
   * Substack publications and writers that match a keyword, 10 a page, with description, author and
   * subscriber count where Substack shows it. Large subscriber counts are rounded by Substack. 1 credit
   * (2 from January 31, 2027); nothing found and failed calls are free.
   */
  async search(options: SubstackSearchOptions): Promise<Record<string, unknown>> {
    return this.send("search", options);
  }

  /**
   * Posts across all of Substack that match a keyword, up to 12 a page, with an excerpt, like, comment
   * and restack counts, word count and the publication's subscriber count. 2 credits; nothing found and
   * failed calls are free.
   */
  async searchPosts(options: SubstackSearchPostsOptions): Promise<Record<string, unknown>> {
    return this.send("search/posts", options);
  }

  /**
   * A writer's Notes feed, newest first, 25 a page: their short notes and the posts they restacked. 1
   * credit (2 from January 31, 2027); nothing found and failed calls are free.
   */
  async userNotes(options: SubstackUserNotesOptions): Promise<Record<string, unknown>> {
    return this.send("user/notes", options);
  }
}
