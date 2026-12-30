import type { Scavio } from "../client.js";
import { SOCIAL_TIMEOUT } from "./social.js";

// SSPAI, 1 endpoint. Options and docs mirror the API's own request schemas.

export interface SspaiRecommendedOptions {
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export class SspaiNamespace {
  constructor(private client: Scavio) {}

  private send(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/sspai/${path}`, options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * Articles recommended on the front page of SSPAI, a Chinese site about apps, devices and
   * productivity, about 10 a page: title, excerpt, author, cover, like and comment counts, and whether
   * the article is free to read. 6 credits (12 from January 31, 2027); nothing found and failed calls
   * are free.
   */
  async recommended(options: SspaiRecommendedOptions = {}): Promise<Record<string, unknown>> {
    return this.send("recommended", options);
  }
}
