import type { Scavio } from "../client.js";
import { SOCIAL_TIMEOUT } from "./social.js";

// Juejin, 1 endpoint. Options and docs mirror the API's own request schemas.

export interface JuejinRecommendedOptions {
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export class JuejinNamespace {
  constructor(private client: Scavio) {}

  private send(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/juejin/${path}`, options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * Articles from the recommended feed of Juejin, a Chinese developer community, up to 18 a page: title,
   * excerpt, author, tags, cover, and view, like, comment and bookmark counts. Later pages repeat some
   * articles, so remove duplicates by id; the feed usually ends after three or four pages. 10 credits;
   * nothing found and failed calls are free.
   */
  async recommended(options: JuejinRecommendedOptions = {}): Promise<Record<string, unknown>> {
    return this.send("recommended", options);
  }
}
