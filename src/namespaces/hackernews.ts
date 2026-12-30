import type { Scavio } from "../client.js";
import { SOCIAL_TIMEOUT } from "./social.js";

// Hacker News, 6 endpoints. Options and docs mirror the API's own request schemas.

export interface HackerNewsAskOptions {
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface HackerNewsPostCommentsOptions {
  /** Link of the story, or its number (e.g. "https://news.ycombinator.com/item?id=8863"). */
  url: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface HackerNewsProfileOptions {
  /** Username, or a profile link (e.g. "pg"). */
  username: string;
  [key: string]: unknown;
}

export interface HackerNewsSearchOptions {
  /** Keyword. */
  keyword: string;
  /** Default relevance. */
  sort?: "relevance" | "latest";
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface HackerNewsShowOptions {
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export class HackerNewsNamespace {
  constructor(private client: Scavio) {}

  private send(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/hackernews/${path}`, options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * Ask HN posts, newest first, 20 a page, with the text of the question. 3 credits (6 from January 31,
   * 2027); nothing found and failed calls are free.
   */
  async ask(options: HackerNewsAskOptions = {}): Promise<Record<string, unknown>> {
    return this.send("ask", options);
  }

  /**
   * The stories on the Hacker News front page now, up to 30, most points first. 4 credits (8 from
   * January 31, 2027); nothing found and failed calls are free.
   */
  async frontPage(): Promise<Record<string, unknown>> {
    return this.send("front-page", {});
  }

  /**
   * The comments of a story in thread order, 100 a page. Each comment carries its depth and the item it
   * answers. A story without comments answers an empty list. 10 credits (21 from January 31, 2027);
   * nothing found and failed calls are free.
   */
  async postComments(options: HackerNewsPostCommentsOptions): Promise<Record<string, unknown>> {
    return this.send("post/comments", options);
  }

  /**
   * A Hacker News user: karma and the text of the profile. Usernames are case-sensitive. 1 credit;
   * nothing found and failed calls are free.
   */
  async profile(options: HackerNewsProfileOptions): Promise<Record<string, unknown>> {
    return this.send("profile", options);
  }

  /**
   * Stories that match a keyword, 20 a page, by relevance or newest first, with points and comment
   * count. Up to 50 pages. 3 credits (6 from January 31, 2027); nothing found and failed calls are free.
   */
  async search(options: HackerNewsSearchOptions): Promise<Record<string, unknown>> {
    return this.send("search", options);
  }

  /**
   * Show HN posts, newest first, 20 a page, with the link that was submitted. 3 credits (6 from January
   * 31, 2027); nothing found and failed calls are free.
   */
  async show(options: HackerNewsShowOptions = {}): Promise<Record<string, unknown>> {
    return this.send("show", options);
  }
}
