import type { Scavio } from "../client.js";
import { SOCIAL_TIMEOUT } from "./social.js";

// DeviantArt, 5 endpoints. Options and docs mirror the API's own request schemas.

export interface DeviantArtPopularOptions {
  /** Only works of this category. Default all. */
  category?: "digital_art" | "traditional_art" | "photography" | "fan_art" | "literature" | "film_animation" | "designs";
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface DeviantArtPostOptions {
  /** Link of a DeviantArt artwork (deviantart.com/<artist>/art/...). */
  url: string;
  [key: string]: unknown;
}

export interface DeviantArtProfileOptions {
  /** DeviantArt username, with or without @, or a profile link (e.g. "yuumei"). */
  username: string;
  [key: string]: unknown;
}

export interface DeviantArtSearchOptions {
  /** Keyword. */
  keyword: string;
  /** Only works of this category. Default all. */
  category?: "digital_art" | "traditional_art" | "photography" | "fan_art" | "literature" | "film_animation" | "designs";
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface DeviantArtUserPostsOptions {
  /** DeviantArt username, with or without @, or a profile link (e.g. "yuumei"). */
  username: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export class DeviantArtNamespace {
  constructor(private client: Scavio) {}

  private send(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/deviantart/${path}`, options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * Popular works on DeviantArt, up to 30 a page. With a category, the list also holds works from
   * earlier years. 1 credit (2 from January 31, 2027); nothing found and failed calls are free.
   */
  async popular(options: DeviantArtPopularOptions = {}): Promise<Record<string, unknown>> {
    return this.send("popular", options);
  }

  /**
   * One work: image links, size, tags, content rating, and view, favorite, comment and download counts.
   * 2 credits (4 from January 31, 2027); nothing found and failed calls are free.
   */
  async post(options: DeviantArtPostOptions): Promise<Record<string, unknown>> {
    return this.send("post", options);
  }

  /**
   * An artist or group: tagline, avatar, watcher, watching and work counts, page views, favorites and
   * when the account was created. 2 credits (4 from January 31, 2027); nothing found and failed calls
   * are free.
   */
  async profile(options: DeviantArtProfileOptions): Promise<Record<string, unknown>> {
    return this.send("profile", options);
  }

  /**
   * Works that match a keyword, 30 a page, with title, description, image links and the artist. 1 credit
   * (2 from January 31, 2027); nothing found and failed calls are free.
   */
  async search(options: DeviantArtSearchOptions): Promise<Record<string, unknown>> {
    return this.send("search", options);
  }

  /**
   * The newest works in an artist's gallery, 30 a page and up to 100. 1 credit (2 from January 31,
   * 2027); nothing found and failed calls are free.
   */
  async userPosts(options: DeviantArtUserPostsOptions): Promise<Record<string, unknown>> {
    return this.send("user/posts", options);
  }
}
