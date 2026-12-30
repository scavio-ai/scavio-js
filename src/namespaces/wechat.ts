import type { Scavio } from "../client.js";
import { SOCIAL_TIMEOUT } from "./social.js";

// WeChat Official Accounts, 8 endpoints. Options and docs mirror the API's own request schemas.

export interface WechatAccountOptions {
  /**
   * WeChat ID of the official account, its original ID (gh_...), or a link to one of its articles. Not a
   * personal WeChat ID (e.g. "rmrbwx").
   */
  account: string;
  [key: string]: unknown;
}

export interface WechatAccountArticlesOptions {
  /**
   * WeChat ID of the official account, its original ID (gh_...), its exact full name, or a link to one
   * of its articles. Not a personal WeChat ID (e.g. "rmrbwx").
   */
  account: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface WechatAccountArticlesTodayOptions {
  /**
   * WeChat ID of the official account, its original ID (gh_...), its exact full name, or a link to one
   * of its articles. Not a personal WeChat ID (e.g. "rmrbwx").
   */
  account: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface WechatArticleOptions {
  /**
   * Article link on mp.weixin.qq.com, as returned by search and account/articles. Temporary links that
   * carry a signature and timestamp may not open.
   */
  url: string;
  [key: string]: unknown;
}

export interface WechatArticleCommentsOptions {
  /**
   * Article link on mp.weixin.qq.com, as returned by search and account/articles. Temporary links that
   * carry a signature and timestamp may not open.
   */
  url: string;
  [key: string]: unknown;
}

export interface WechatArticleCommentsRepliesOptions {
  /**
   * Article link on mp.weixin.qq.com, as returned by search and account/articles. Temporary links that
   * carry a signature and timestamp may not open.
   */
  url: string;
  /**
   * id of a comment from article/comments of the same article, with reply_count above 0 (e.g.
   * "464459030404794990").
   */
  comment_id: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface WechatArticleMetricsOptions {
  /**
   * Article link on mp.weixin.qq.com, as returned by search and account/articles. Temporary links that
   * carry a signature and timestamp may not open.
   */
  url: string;
  [key: string]: unknown;
}

export interface WechatSearchOptions {
  /** Keyword. */
  keyword: string;
  /** WeChat's own search tabs: all, latest or hot articles. */
  category?: "all" | "latest" | "hot";
  [key: string]: unknown;
}

export class WechatNamespace {
  constructor(private client: Scavio) {}

  private send(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/wechat/${path}`, options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * An official account: name, original ID, description, avatar and whether it is a subscription or a
   * service account. WeChat publishes no follower counts. 6 credits (12 from January 31, 2027); nothing
   * found and failed calls are free.
   */
  async account(options: WechatAccountOptions): Promise<Record<string, unknown>> {
    return this.send("account", options);
  }

  /**
   * The latest articles of an official account, newest first, up to 30 a page. For some accounts WeChat
   * gives only the first page. position is the article's place in the push it was sent with: 1 is the
   * headline. 6 credits (12 from January 31, 2027); nothing found and failed calls are free.
   */
  async accountArticles(options: WechatAccountArticlesOptions): Promise<Record<string, unknown>> {
    return this.send("account/articles", options);
  }

  /**
   * Articles an official account published today, China time. Empty when it has not published today. 6
   * credits (12 from January 31, 2027); nothing found and failed calls are free.
   */
  async accountArticlesToday(options: WechatAccountArticlesTodayOptions): Promise<Record<string, unknown>> {
    return this.send("account/articles/today", options);
  }

  /**
   * One article in full: text, HTML, images, author, account, hashtags, date and the region it was
   * published from. 4 credits (8 from January 31, 2027); nothing found and failed calls are free.
   */
  async article(options: WechatArticleOptions): Promise<Record<string, unknown>> {
    return this.send("article", options);
  }

  /**
   * The comments shown under an article, up to 260 in one answer, with like and reply counts, date and
   * the commenter's country and province. An account chooses which comments it shows. 5 credits (10 from
   * January 31, 2027); nothing found and failed calls are free.
   */
  async articleComments(options: WechatArticleCommentsOptions): Promise<Record<string, unknown>> {
    return this.send("article/comments", options);
  }

  /**
   * Replies to one comment under an article, with like count, date and the author's country and
   * province. Reply ids count up from 1 inside each comment. 5 credits (10 from January 31, 2027);
   * nothing found and failed calls are free.
   */
  async articleCommentsReplies(options: WechatArticleCommentsRepliesOptions): Promise<Record<string, unknown>> {
    return this.send("article/comments/replies", options);
  }

  /**
   * Read, like, recommend (Wow), share, favorite and comment counts of an article. WeChat shows a read
   * count above 100,000 as 100001. 4 credits (8 from January 31, 2027); nothing found and failed calls
   * are free.
   */
  async articleMetrics(options: WechatArticleMetricsOptions): Promise<Record<string, unknown>> {
    return this.send("article/metrics", options);
  }

  /**
   * Articles by WeChat official accounts that match a keyword, up to 20, with title, summary, cover,
   * account name and date. 6 credits (12 from January 31, 2027); nothing found and failed calls are
   * free.
   */
  async search(options: WechatSearchOptions): Promise<Record<string, unknown>> {
    return this.send("search", options);
  }
}
