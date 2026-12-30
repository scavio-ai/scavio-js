import type { Scavio } from "../client.js";
import { SOCIAL_TIMEOUT } from "./social.js";

// Mastodon, 4 endpoints. Options and docs mirror the API's own request schemas.

export interface MastodonProfileOptions {
  /**
   * Account with its server (user@server), or a profile link. A name without a server is looked up on
   * mastodon.social (e.g. "Mastodon@mastodon.social").
   */
  username: string;
  [key: string]: unknown;
}

export interface MastodonTimelineOptions {
  /** Server domain. fosstodon.org when left out (e.g. "fosstodon.org"). */
  instance?: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface MastodonTrendingOptions {
  /** Server domain. mastodon.social when left out (e.g. "fosstodon.org"). */
  instance?: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface MastodonUserPostsOptions {
  /**
   * Account with its server (user@server), or a profile link. A name without a server is looked up on
   * mastodon.social (e.g. "Mastodon@mastodon.social").
   */
  username: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export class MastodonNamespace {
  constructor(private client: Scavio) {}

  private send(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/mastodon/${path}`, options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * Looks up a Mastodon account: display name, full handle, server and profile link. Follower counts and
   * the bio are not included. 1 credit (2 from January 31, 2027); nothing found and failed calls are
   * free.
   */
  async profile(options: MastodonProfileOptions): Promise<Record<string, unknown>> {
    return this.send("profile", options);
  }

  /**
   * The newest public posts a server sees, its own and those of other servers, 20 a page. Some servers,
   * mastodon.social among them, keep this timeline closed and return nothing. 1 credit (2 from January
   * 31, 2027); nothing found and failed calls are free.
   */
  async timeline(options: MastodonTimelineOptions = {}): Promise<Record<string, unknown>> {
    return this.send("timeline", options);
  }

  /**
   * Posts trending on a Mastodon server now, up to 20 a page, with like, reblog and reply counts. 1
   * credit (2 from January 31, 2027); nothing found and failed calls are free.
   */
  async trending(options: MastodonTrendingOptions = {}): Promise<Record<string, unknown>> {
    return this.send("trending", options);
  }

  /**
   * An account's newest posts, up to 20 a page, with like, reblog and reply counts. Replies and reblogs
   * can be missing, and the list can end early for accounts that post many of them. A reblog is marked
   * is_reblog and carries no text or counts. 1 credit (2 from January 31, 2027); nothing found and
   * failed calls are free.
   */
  async userPosts(options: MastodonUserPostsOptions): Promise<Record<string, unknown>> {
    return this.send("user/posts", options);
  }
}
