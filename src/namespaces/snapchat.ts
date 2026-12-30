import type { Scavio } from "../client.js";
import { SOCIAL_TIMEOUT } from "./social.js";

// Snapchat, 4 endpoints. Options and docs mirror the API's own request schemas.

export interface SnapchatPostOptions {
  /** Link of a Spotlight video. */
  url: string;
  [key: string]: unknown;
}

export interface SnapchatProfileOptions {
  /** Snapchat username of a public profile, with or without @, or a profile link (e.g. "nba"). */
  username: string;
  [key: string]: unknown;
}

export interface SnapchatUserPostsOptions {
  /** Snapchat username of a public profile, with or without @, or a profile link (e.g. "nba"). */
  username: string;
  [key: string]: unknown;
}

export interface SnapchatUserStoriesOptions {
  /** Snapchat username of a public profile, with or without @, or a profile link (e.g. "nba"). */
  username: string;
  [key: string]: unknown;
}

export class SnapchatNamespace {
  constructor(private client: Scavio) {}

  private send(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/snapchat/${path}`, options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * One Spotlight video by link: text, hashtags, view and share counts, duration, date, author and media
   * links. 1 credit (2 from January 31, 2027); nothing found and failed calls are free.
   */
  async post(options: SnapchatPostOptions): Promise<Record<string, unknown>> {
    return this.send("post", options);
  }

  /**
   * A public Snapchat profile: name, bio, subscriber count, verification, category, website, images,
   * related accounts, and how many lenses, highlights and Spotlight videos it shows. 1 credit (2 from
   * January 31, 2027); nothing found and failed calls are free.
   */
  async profile(options: SnapchatProfileOptions): Promise<Record<string, unknown>> {
    return this.send("profile", options);
  }

  /**
   * The latest Spotlight videos on a profile in one answer, newest first, with description, date, media
   * links and view counts where Snapchat shows them. 1 credit (2 from January 31, 2027); nothing found
   * and failed calls are free.
   */
  async userPosts(options: SnapchatUserPostsOptions): Promise<Record<string, unknown>> {
    return this.send("user/posts", options);
  }

  /**
   * The snaps in a profile's current public story, with media and thumbnail links. Empty when the
   * profile has no public story to show. 1 credit (2 from January 31, 2027); nothing found and failed
   * calls are free.
   */
  async userStories(options: SnapchatUserStoriesOptions): Promise<Record<string, unknown>> {
    return this.send("user/stories", options);
  }
}
