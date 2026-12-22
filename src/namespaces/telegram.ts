import type { Scavio } from "../client.js";
import { SOCIAL_TIMEOUT } from "./social.js";

// Telegram, 8 endpoints. Options and docs mirror the API's own request schemas.

export interface TelegramChannelOptions {
  /**
   * Public username, with or without @, or a t.me link. Private invite links do not work (e.g.
   * "telegram").
   */
  username: string;
  [key: string]: unknown;
}

export interface TelegramChannelPostsOptions {
  /**
   * Public username, with or without @, or a t.me link. Private invite links do not work (e.g.
   * "telegram").
   */
  username: string;
  [key: string]: unknown;
}

export interface TelegramChannelSearchOptions {
  /**
   * Public username, with or without @, or a t.me link. Private invite links do not work (e.g.
   * "telegram").
   */
  username: string;
  /** Keyword. */
  keyword: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface TelegramGroupOptions {
  /**
   * Public username, with or without @, or a t.me link. Private invite links do not work (e.g.
   * "telegram").
   */
  username: string;
  [key: string]: unknown;
}

export interface TelegramPostOptions {
  /**
   * Link of a post in a public channel: https://t.me/<channel>/<post number> (e.g.
   * "https://t.me/telegram/400").
   */
  url: string;
  [key: string]: unknown;
}

export interface TelegramPostCommentsOptions {
  /**
   * Link of a post in a public channel: https://t.me/<channel>/<post number> (e.g.
   * "https://t.me/telegram/400").
   */
  url: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface TelegramSearchOptions {
  /** Keyword. */
  keyword: string;
  /** Only posts from this date on (e.g. "2026-12-01"). */
  since?: string;
  /** Only posts up to this date (e.g. "2026-12-01"). */
  until?: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface TelegramUserOptions {
  /**
   * Public username, with or without @, or a t.me link. Private invite links do not work (e.g.
   * "BotFather").
   */
  username: string;
  [key: string]: unknown;
}

export class TelegramNamespace {
  constructor(private client: Scavio) {}

  private send(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/telegram/${path}`, options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * A public Telegram channel: name, description, avatar, subscriber count, how many photos, videos and
   * links it has posted, and whether it is verified. 1 credit; nothing found and failed calls are free.
   */
  async channel(options: TelegramChannelOptions): Promise<Record<string, unknown>> {
    return this.send("channel", options);
  }

  /**
   * The 20 newest posts of a public Telegram channel, newest first, with text, view count, media and
   * link preview. There are no further pages: use channel/search to reach older posts. 1 credit; nothing
   * found and failed calls are free.
   */
  async channelPosts(options: TelegramChannelPostsOptions): Promise<Record<string, unknown>> {
    return this.send("channel/posts", options);
  }

  /**
   * Posts of one public Telegram channel that contain a keyword, across its whole history, newest first,
   * 20 a page. 1 credit; nothing found and failed calls are free.
   */
  async channelSearch(options: TelegramChannelSearchOptions): Promise<Record<string, unknown>> {
    return this.send("channel/search", options);
  }

  /**
   * A public Telegram group or channel: numeric id, type, title, description, member count, members
   * online, creation date, and the verified, scam and fake marks. It does not list members. 1 credit;
   * nothing found and failed calls are free.
   */
  async group(options: TelegramGroupOptions): Promise<Record<string, unknown>> {
    return this.send("group", options);
  }

  /**
   * One post of a public Telegram channel: text, view count, date, media, link preview, reactions,
   * author signature and where it was forwarded from. 1 credit; nothing found and failed calls are free.
   */
  async post(options: TelegramPostOptions): Promise<Record<string, unknown>> {
    return this.send("post", options);
  }

  /**
   * Comments under a post of a public Telegram channel, newest first, up to 50 a page, with reactions,
   * and the total number of comments. Empty when the channel has comments turned off. 1 credit; nothing
   * found and failed calls are free.
   */
  async postComments(options: TelegramPostCommentsOptions): Promise<Record<string, unknown>> {
    return this.send("post/comments", options);
  }

  /**
   * Posts of public Telegram channels that match a keyword, 20 a page, with view count and reactions.
   * Filter by post date: a dated search is slower and can take over a minute. 1 credit; nothing found
   * and failed calls are free.
   */
  async search(options: TelegramSearchOptions): Promise<Record<string, unknown>> {
    return this.send("search", options);
  }

  /**
   * The public profile of a Telegram bot or account: name, bio, avatar, links in the bio, and the
   * verified, scam and fake marks. Bots also carry their monthly user count. 1 credit; nothing found and
   * failed calls are free.
   */
  async user(options: TelegramUserOptions): Promise<Record<string, unknown>> {
    return this.send("user", options);
  }
}
