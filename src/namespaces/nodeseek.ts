import type { Scavio } from "../client.js";
import { SOCIAL_TIMEOUT } from "./social.js";

// NodeSeek, 5 endpoints. Options and docs mirror the API's own request schemas.

export interface NodeSeekCategoryPostsOptions {
  /** Category slug as in nodeseek.com/categories/trade, e.g. trade, daily, info. */
  category: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface NodeSeekLatestOptions {
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface NodeSeekPostOptions {
  /** Post link, or its number (e.g. "https://www.nodeseek.com/post-1148004-1"). */
  url: string;
  [key: string]: unknown;
}

export interface NodeSeekPostCommentsOptions {
  /** Post link, or its number (e.g. "https://www.nodeseek.com/post-1148004-1"). */
  url: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface NodeSeekProfileOptions {
  /** User number (author.user_id of a post or comment), or a user page link (e.g. "1"). */
  user_id: string;
  [key: string]: unknown;
}

export class NodeSeekNamespace {
  constructor(private client: Scavio) {}

  private send(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/nodeseek/${path}`, options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * Posts in one NodeSeek category in the site's order, about 100 a page, pinned posts first. NodeSeek
   * lists only title, author and category here: excerpt and created_at are usually null, and the post
   * endpoint has the full text and date. Pages can overlap by a few posts, so remove duplicates by id. 1
   * credit; nothing found and failed calls are free.
   */
  async categoryPosts(options: NodeSeekCategoryPostsOptions): Promise<Record<string, unknown>> {
    return this.send("category/posts", options);
  }

  /**
   * The newest posts across NodeSeek, a Chinese forum about servers and hosting, 20 a page and up to 100
   * in total, with title, excerpt, category, author and date. 1 credit; nothing found and failed calls
   * are free.
   */
  async latest(options: NodeSeekLatestOptions = {}): Promise<Record<string, unknown>> {
    return this.send("latest", options);
  }

  /**
   * One NodeSeek post: title, full text, category, author, date, and view and like counts. comment_count
   * is filled only when all replies fit on one page. 1 credit; nothing found and failed calls are free.
   */
  async post(options: NodeSeekPostOptions): Promise<Record<string, unknown>> {
    return this.send("post", options);
  }

  /**
   * Replies to a NodeSeek post in floor order, up to 10 a page, with the text, like count and author.
   * The opening post is not among them. 1 credit; nothing found and failed calls are free.
   */
  async postComments(options: NodeSeekPostCommentsOptions): Promise<Record<string, unknown>> {
    return this.send("post/comments", options);
  }

  /**
   * A NodeSeek user by number: name, bio, level, coin and stardust balances, post, comment, follower and
   * following counts, roles and join date. 4 credits (9 from January 31, 2027); nothing found and failed
   * calls are free.
   */
  async profile(options: NodeSeekProfileOptions): Promise<Record<string, unknown>> {
    return this.send("profile", options);
  }
}
