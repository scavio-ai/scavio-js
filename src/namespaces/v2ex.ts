import type { Scavio } from "../client.js";
import { SOCIAL_TIMEOUT } from "./social.js";

// V2EX, 4 endpoints. Options and docs mirror the API's own request schemas.

export interface V2exNodePostsOptions {
  /** Node slug as in v2ex.com/go/python, e.g. python, jobs, create, apple. */
  node: string;
  [key: string]: unknown;
}

export interface V2exPostOptions {
  /** Topic link, or its number (e.g. "https://www.v2ex.com/t/1266501"). */
  url: string;
  [key: string]: unknown;
}

export interface V2exProfileOptions {
  /** V2EX username or profile link (e.g. "Livid"). */
  username: string;
  [key: string]: unknown;
}

export class V2exNamespace {
  constructor(private client: Scavio) {}

  private send(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/v2ex/${path}`, options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * The newest topics in one V2EX node (its name for a board), about 10 in one answer, with the full
   * text, author and reply count. 6 credits (12 from January 31, 2027); nothing found and failed calls
   * are free.
   */
  async nodePosts(options: V2exNodePostsOptions): Promise<Record<string, unknown>> {
    return this.send("node/posts", options);
  }

  /**
   * One V2EX topic: title, full text, node, author, reply count, and when it was posted and last edited.
   * 1 credit; nothing found and failed calls are free.
   */
  async post(options: V2exPostOptions): Promise<Record<string, unknown>> {
    return this.send("post", options);
  }

  /**
   * A V2EX member: member number, avatar and join date. The bio, website, GitHub, Twitter and location
   * are filled only when the member gave them. 4 credits (9 from January 31, 2027); nothing found and
   * failed calls are free.
   */
  async profile(options: V2exProfileOptions): Promise<Record<string, unknown>> {
    return this.send("profile", options);
  }

  /**
   * Today's hot topics on V2EX, about 10 in one answer, with the full text, node, author and reply
   * count. 5 credits (11 from January 31, 2027); nothing found and failed calls are free.
   */
  async trending(): Promise<Record<string, unknown>> {
    return this.send("trending", {});
  }
}
