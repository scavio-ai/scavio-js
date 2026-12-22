import type { Scavio } from "../client.js";
import { SOCIAL_TIMEOUT } from "./social.js";

// LowEndTalk, 3 endpoints. Options and docs mirror the API's own request schemas.

export interface LowEndTalkCategoryPostsOptions {
  /**
   * Category slug as in lowendtalk.com/categories/offers, e.g. offers, general, help, providers,
   * requests.
   */
  category: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface LowEndTalkLatestOptions {
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface LowEndTalkPostCommentsOptions {
  /** Discussion link, or its number (e.g. "https://lowendtalk.com/discussion/223558"). */
  url: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export class LowEndTalkNamespace {
  constructor(private client: Scavio) {}

  private send(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/lowendtalk/${path}`, options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * Recent discussions in one LowEndTalk category, 20 a page and up to 100 in total, with the first 300
   * or so characters of the opening post. 1 credit; nothing found and failed calls are free.
   */
  async categoryPosts(options: LowEndTalkCategoryPostsOptions): Promise<Record<string, unknown>> {
    return this.send("category/posts", options);
  }

  /**
   * Recent discussions across LowEndTalk in the site's order, 20 a page and up to 100 in total, with
   * title, category, author, date and the first 300 or so characters of the opening post. 1 credit;
   * nothing found and failed calls are free.
   */
  async latest(options: LowEndTalkLatestOptions = {}): Promise<Record<string, unknown>> {
    return this.send("latest", options);
  }

  /**
   * Replies in a LowEndTalk discussion, oldest first, up to 30 a page, with the full text. The opening
   * post is not among them. 1 credit; nothing found and failed calls are free.
   */
  async postComments(options: LowEndTalkPostCommentsOptions): Promise<Record<string, unknown>> {
    return this.send("post/comments", options);
  }
}
