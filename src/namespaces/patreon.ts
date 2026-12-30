import type { Scavio } from "../client.js";
import { SOCIAL_TIMEOUT } from "./social.js";

// Patreon, 3 endpoints. Options and docs mirror the API's own request schemas.

export interface PatreonCreatorsOptions {
  /** Creator category. top-1000 is the overall ranking (e.g. "podcasts"). */
  category: "top-1000" | "3d-printing" | "animals" | "animation" | "comics" | "cosplay" | "crafts-diy" | "dance-theater" | "drawing-painting" | "finance" | "games" | "magazine" | "music" | "other" | "photography" | "podcasts" | "video" | "writing" | "adult-3d-printing" | "adult-animation" | "adult-comics" | "adult-cosplay" | "adult-crafts-diy" | "adult-dance-theater" | "adult-drawing-painting" | "adult-games" | "adult-magazine" | "adult-music" | "adult-other" | "adult-photography" | "adult-podcasts" | "adult-video" | "adult-writing";
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface PatreonProfileOptions {
  /**
   * The creator's name in the page link, with or without @, or the page link itself (e.g. "kurzgesagt").
   */
  username: string;
  [key: string]: unknown;
}

export interface PatreonUserPostsOptions {
  /**
   * The creator's name in the page link, with or without @, or the page link itself (e.g. "kurzgesagt").
   */
  username: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export class PatreonNamespace {
  constructor(private client: Scavio) {}

  private send(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/patreon/${path}`, options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * The creators with the most patrons in a category, or across Patreon with top-1000, 20 a page: rank,
   * patron count, tagline and launch date. 1 credit (2 from January 31, 2027); nothing found and failed
   * calls are free.
   */
  async creators(options: PatreonCreatorsOptions): Promise<Record<string, unknown>> {
    return this.send("creators", options);
  }

  /**
   * A creator's page: what they make, about text, post count, currency, images and launch date. Patron
   * counts, tiers and social links are often not available and then come back empty. 1 credit (2 from
   * January 31, 2027); nothing found and failed calls are free.
   */
  async profile(options: PatreonProfileOptions): Promise<Record<string, unknown>> {
    return this.send("profile", options);
  }

  /**
   * A creator's posts, newest first, 20 a page: title, type, like and comment counts, date and link. The
   * list ends at the newest 50 posts. The body of a post is not included, open or paid. 1 credit (2 from
   * January 31, 2027); nothing found and failed calls are free.
   */
  async userPosts(options: PatreonUserPostsOptions): Promise<Record<string, unknown>> {
    return this.send("user/posts", options);
  }
}
