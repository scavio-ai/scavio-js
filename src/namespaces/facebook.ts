import type { Scavio } from "../client.js";

// Facebook, 11 endpoints. Options and docs mirror the API's own request schemas.

export interface FacebookEventOptions {
  /** A Facebook URL for the requested surface (a page, profile, post, reel, group, or event). */
  url: string;
  [key: string]: unknown;
}

export interface FacebookGroupOptions {
  /** A Facebook URL for the requested surface (a page, profile, post, reel, group, or event). */
  url: string;
  [key: string]: unknown;
}

export interface FacebookGroupPostsOptions {
  /** A Facebook URL for the requested surface (a page, profile, post, reel, group, or event). */
  url: string;
  [key: string]: unknown;
}

export interface FacebookHashtagOptions {
  /** A hashtag name, with or without the leading #. */
  tag: string;
  [key: string]: unknown;
}

export interface FacebookPostOptions {
  /** A Facebook URL for the requested surface (a page, profile, post, reel, group, or event). */
  url: string;
  [key: string]: unknown;
}

export interface FacebookPostCommentsOptions {
  /** A Facebook URL for the requested surface (a page, profile, post, reel, group, or event). */
  url: string;
  [key: string]: unknown;
}

export interface FacebookProfileOptions {
  /** A Facebook URL for the requested surface (a page, profile, post, reel, group, or event). */
  url: string;
  [key: string]: unknown;
}

export interface FacebookProfilePhotosOptions {
  /** A Facebook URL for the requested surface (a page, profile, post, reel, group, or event). */
  url: string;
  [key: string]: unknown;
}

export interface FacebookProfilePostsOptions {
  /** A Facebook URL for the requested surface (a page, profile, post, reel, group, or event). */
  url: string;
  [key: string]: unknown;
}

export interface FacebookProfileReelsOptions {
  /** A Facebook URL for the requested surface (a page, profile, post, reel, group, or event). */
  url: string;
  [key: string]: unknown;
}

export interface FacebookReelOptions {
  /** A Facebook URL for the requested surface (a page, profile, post, reel, group, or event). */
  url: string;
  [key: string]: unknown;
}

export class FacebookNamespace {
  constructor(private client: Scavio) {}

  private send(endpoint: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/facebook/${endpoint}`, options);
  }

  /**
   * A public event: name, description, start and end time, location, host, going, interested and
   * responded counts where Facebook shows them, and cover photo. Accepts an event URL or event id.
   * Costs 1 credit.
   */
  async event(options: FacebookEventOptions): Promise<Record<string, unknown>> {
    return this.send("event", options);
  }

  /**
   * A public group's profile: id, name, visibility, member count, description and privacy. Private groups are
   * reported as unavailable. Accepts a group URL or group id. Costs 1 credit.
   */
  async group(options: FacebookGroupOptions): Promise<Record<string, unknown>> {
    return this.send("group", options);
  }

  /**
   * The first post or posts a public group shows: author, text, timestamp, reactions, comment and share
   * counts, media and permalink. Often one post, not the full feed. Accepts a group URL or group id.
   * Costs 1 credit.
   */
  async groupPosts(options: FacebookGroupPostsOptions): Promise<Record<string, unknown>> {
    return this.send("group/posts", options);
  }

  /**
   * The top public posts for a hashtag: author, text, timestamp, reactions, media and permalink. Costs 1
   * credit.
   */
  async hashtag(options: FacebookHashtagOptions): Promise<Record<string, unknown>> {
    return this.send("hashtag", options);
  }

  /**
   * Full detail for one post: author, text, timestamp, reaction total and breakdown by type, comment
   * and share counts, top visible comments, media (image or downloadable video), and permalink. Accepts
   * a post, reel or video URL. Costs 1 credit.
   */
  async post(options: FacebookPostOptions): Promise<Record<string, unknown>> {
    return this.send("post", options);
  }

  /**
   * The top visible comments on a post: comment id, author, text, reaction count and time. Returns the
   * first comments Facebook shows (about 10 on a post, 2 on a video) with the total, not the full
   * thread or nested replies. Costs 1 credit.
   */
  async postComments(options: FacebookPostCommentsOptions): Promise<Record<string, unknown>> {
    return this.send("post/comments", options);
  }

  /**
   * A page or public profile: name, category, verified flag, likes, followers, talking-about and were-here
   * counts, bio, and (where the page published them) website, phone, email, address, hours, price range,
   * services, aggregate rating, screenname, creation date, profile picture and cover photo. Accepts a page URL
   * or page id. Costs 1 credit.
   */
  async profile(options: FacebookProfileOptions): Promise<Record<string, unknown>> {
    return this.send("profile", options);
  }

  /** A page's photo grid: photo id, image URL and accessibility caption. Costs 1 credit. */
  async profilePhotos(options: FacebookProfilePhotosOptions): Promise<Record<string, unknown>> {
    return this.send("profile/photos", options);
  }

  /**
   * The post Facebook shows first on a page (the pinned one, else the newest): text, timestamp,
   * reaction total and breakdown by type, comment and share counts, attached media and permalink.
   * Usually one post, sometimes a few; there are no further pages. For recent videos use
   * profileReels.
   * Costs 1 credit.
   */
  async profilePosts(options: FacebookProfilePostsOptions): Promise<Record<string, unknown>> {
    return this.send("profile/posts", options);
  }

  /**
   * A page's reels: id, url, downloadable video URLs, thumbnail, duration, play count and owner id.
   * Returns about 10 reels in one call, without dates. Some pages show none to visitors: that is an
   * unbilled 404. Costs 1 credit.
   */
  async profileReels(options: FacebookProfileReelsOptions): Promise<Record<string, unknown>> {
    return this.send("profile/reels", options);
  }

  /**
   * One reel, video or watch item: id, title, description, downloadable HD and SD video URLs, thumbnail,
   * duration, view and play counts, reactions, comments, shares, owner and permalink. The video URLs are
   * directly downloadable and are signed with a short expiry. Costs 1 credit.
   */
  async reel(options: FacebookReelOptions): Promise<Record<string, unknown>> {
    return this.send("reel", options);
  }
}
