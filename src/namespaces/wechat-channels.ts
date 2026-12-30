import type { Scavio } from "../client.js";
import { SOCIAL_TIMEOUT } from "./social.js";

// WeChat Channels, 3 endpoints. Options and docs mirror the API's own request schemas.

export interface WechatChannelsProfileOptions {
  /**
   * Channel id shown on the account's page (sph...), or the account id (v2_...@finder) from a video's
   * author.username (e.g. "sphi9BjV8GK0Zsl").
   */
  username: string;
  [key: string]: unknown;
}

export interface WechatChannelsVideoOptions {
  /** Numeric video id (e.g. "15082111255489153148"). */
  video: string;
  [key: string]: unknown;
}

export interface WechatChannelsVideoCommentsOptions {
  /** Numeric video id (e.g. "15082111255489153148"). */
  video: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export class WechatChannelsNamespace {
  constructor(private client: Scavio) {}

  private send(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/wechat-channels/${path}`, options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * A WeChat Channels account: name, bio, avatar, region, verification, video and collection counts,
   * live hours and linked WeChat accounts. The follower count is filled only for accounts that show it.
   * 6 credits (12 from January 31, 2027); nothing found and failed calls are free.
   */
  async profile(options: WechatChannelsProfileOptions): Promise<Record<string, unknown>> {
    return this.send("profile", options);
  }

  /**
   * One WeChat Channels video: title, description, cover, length, size, author, and like, favorite,
   * share and comment counts. WeChat rounds like and favorite counts above 10,000 to the hundreds, and
   * shows every count from 100,000 up as 100002. 5 credits (10 from January 31, 2027); nothing found and
   * failed calls are free.
   */
  async video(options: WechatChannelsVideoOptions): Promise<Record<string, unknown>> {
    return this.send("video", options);
  }

  /**
   * Top-level comments on a WeChat Channels video, up to 25 a page, with like count, date and the
   * commenter's region. The author's username is filled only for commenters who have a Channels account.
   * 6 credits (12 from January 31, 2027); nothing found and failed calls are free.
   */
  async videoComments(options: WechatChannelsVideoCommentsOptions): Promise<Record<string, unknown>> {
    return this.send("video/comments", options);
  }
}
