import type { Scavio } from "../client.js";
import { SOCIAL_TIMEOUT } from "./social.js";

// Dribbble, 3 endpoints. Options and docs mirror the API's own request schemas.

export interface DribbbleProfileOptions {
  /** Dribbble username, with or without @, or a profile link (e.g. "halolab"). */
  username: string;
  [key: string]: unknown;
}

export interface DribbbleSearchOptions {
  /** Keyword. */
  keyword: string;
  /** Accepted, but has no effect on the results. */
  sort?: "popular" | "newest" | "most_viewed";
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface DribbbleSearchUsersOptions {
  /** Specialty of the designer. */
  category?: "animation" | "branding" | "illustration" | "mobile" | "print" | "product-design" | "typography" | "web-design";
  /** City, region or country of the designer (e.g. "London"). */
  location?: string;
  /** Lowest rating, 1 to 4 stars. */
  min_rating?: number;
  /** Lowest project budget in US dollars. */
  min_budget?: number;
  /** Only accounts with Dribbble Pro. */
  pro_only?: boolean;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export class DribbbleNamespace {
  constructor(private client: Scavio) {}

  private send(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/dribbble/${path}`, options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * A designer or studio: name, bio, avatar, location, follower count and rating, where the profile
   * shows them. Takes up to a minute. 3 credits (6 from January 31, 2027); nothing found and failed
   * calls are free.
   */
  async profile(options: DribbbleProfileOptions): Promise<Record<string, unknown>> {
    return this.send("profile", options);
  }

  /**
   * Shots (design works) that match a keyword, 24 a page and up to 72, with image, tags, views, likes
   * and the designer. 1 credit (2 from January 31, 2027); nothing found and failed calls are free.
   */
  async search(options: DribbbleSearchOptions): Promise<Record<string, unknown>> {
    return this.send("search", options);
  }

  /**
   * Designers and studios for hire, up to 30 a page, by specialty, location, rating and budget, with
   * rating, review count, starting price and response time. 1 credit (2 from January 31, 2027); nothing
   * found and failed calls are free.
   */
  async searchUsers(options: DribbbleSearchUsersOptions = {}): Promise<Record<string, unknown>> {
    return this.send("search/users", options);
  }
}
