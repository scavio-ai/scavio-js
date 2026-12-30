import type { Scavio } from "../client.js";
import { SOCIAL_TIMEOUT } from "./social.js";

// Stack Overflow, 5 endpoints. Options and docs mirror the API's own request schemas.

export interface StackOverflowPostOptions {
  /**
   * Question link, or the question's number together with site (e.g.
   * "https://stackoverflow.com/questions/11227809").
   */
  url: string;
  /**
   * Stack Exchange site: stackoverflow (default), serverfault, superuser, askubuntu, math, .. (e.g.
   * "stackoverflow").
   */
  site?: string;
  [key: string]: unknown;
}

export interface StackOverflowPostAnswersOptions {
  /**
   * Question link, or the question's number together with site (e.g.
   * "https://stackoverflow.com/questions/11227809").
   */
  url: string;
  /**
   * Stack Exchange site: stackoverflow (default), serverfault, superuser, askubuntu, math, .. (e.g.
   * "stackoverflow").
   */
  site?: string;
  /** Default votes. */
  sort?: "votes" | "newest" | "active";
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface StackOverflowProfileOptions {
  /** User number, or a profile link (e.g. "22656"). */
  user_id: string;
  /**
   * Stack Exchange site: stackoverflow (default), serverfault, superuser, askubuntu, math, .. (e.g.
   * "stackoverflow").
   */
  site?: string;
  [key: string]: unknown;
}

export interface StackOverflowSearchOptions {
  /** Keyword. */
  keyword: string;
  /**
   * Stack Exchange site: stackoverflow (default), serverfault, superuser, askubuntu, math, .. (e.g.
   * "stackoverflow").
   */
  site?: string;
  /**
   * Only questions with this tag. Several, up to 5, separated by semicolons: python;asyncio (e.g.
   * "python").
   */
  tag?: string;
  /** Default relevance. */
  sort?: "relevance" | "votes" | "newest" | "active";
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface StackOverflowTrendingOptions {
  /**
   * Stack Exchange site: stackoverflow (default), serverfault, superuser, askubuntu, math, .. (e.g.
   * "stackoverflow").
   */
  site?: string;
  /**
   * Only questions with this tag. Several, up to 5, separated by semicolons: python;asyncio (e.g.
   * "python").
   */
  tag?: string;
  /** Default hot. week and month are the hot questions of that period. */
  sort?: "hot" | "week" | "month" | "votes" | "newest" | "active";
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export class StackOverflowNamespace {
  constructor(private client: Scavio) {}

  private send(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/stackoverflow/${path}`, options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * One question with its full text, score, views, tags and the id of the accepted answer. 1 credit;
   * nothing found and failed calls are free.
   */
  async post(options: StackOverflowPostOptions): Promise<Record<string, unknown>> {
    return this.send("post", options);
  }

  /**
   * The answers to a question with their full text, 20 a page, highest score first unless sort says
   * otherwise. 9 credits (19 from January 31, 2027); nothing found and failed calls are free.
   */
  async postAnswers(options: StackOverflowPostAnswersOptions): Promise<Record<string, unknown>> {
    return this.send("post/answers", options);
  }

  /**
   * A user: reputation, gold, silver and bronze badges, location, website and when the account was
   * created. 4 credits (9 from January 31, 2027); nothing found and failed calls are free.
   */
  async profile(options: StackOverflowProfileOptions): Promise<Record<string, unknown>> {
    return this.send("profile", options);
  }

  /**
   * Questions that match a keyword, 20 a page, with score, answer count, views and tags. Works on the
   * other Stack Exchange sites too. The full question text is in the post endpoint. 3 credits (6 from
   * January 31, 2027); nothing found and failed calls are free.
   */
  async search(options: StackOverflowSearchOptions): Promise<Record<string, unknown>> {
    return this.send("search", options);
  }

  /**
   * Questions that are hot now, or the top voted, newest, recently active, or hot this week or month, 20
   * a page. Can be limited to tags. 3 credits (6 from January 31, 2027); nothing found and failed calls
   * are free.
   */
  async trending(options: StackOverflowTrendingOptions = {}): Promise<Record<string, unknown>> {
    return this.send("trending", options);
  }
}
