import type { Scavio } from "../client.js";
import { SOCIAL_TIMEOUT } from "./social.js";

// Behance, 1 endpoint. Options and docs mirror the API's own request schemas.

export interface BehanceSearchUsersOptions {
  /** Keyword. */
  keyword: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export class BehanceNamespace {
  constructor(private client: Scavio) {}

  private send(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/behance/${path}`, options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * Designers, studios and other creatives that match a keyword (a name or a field of work), 20 a page
   * and up to 100, with location, company, social links, and follower, appreciation and view counts.
   * Finds people, not projects. 1 credit (2 from January 31, 2027); nothing found and failed calls are
   * free.
   */
  async searchUsers(options: BehanceSearchUsersOptions): Promise<Record<string, unknown>> {
    return this.send("search/users", options);
  }
}
