import type { Scavio } from "../client.js";
import { SOCIAL_TIMEOUT } from "./social.js";

// Xiaohongshu, 18 endpoints. Options and docs mirror the API's own request schemas.

export interface XiaohongshuHashtagOptions {
  /** Topic id from the topics of a post, or a topic link (e.g. "5a438d9d800086066172097e"). */
  topic_id: string;
  [key: string]: unknown;
}

export interface XiaohongshuHashtagPostsOptions {
  /** Topic id from the topics of a post, or a topic link (e.g. "5a438d9d800086066172097e"). */
  topic_id: string;
  /** Sort. */
  sort?: "newest" | "popular";
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface XiaohongshuPostOptions {
  /**
   * Note link, share link (xhslink.com) or note id. Send a link from our responses unchanged, with its
   * xsec_token (e.g. "https://www.xiaohongshu.com/explore/6b0a6ee3000000002501d310").
   */
  url: string;
  [key: string]: unknown;
}

export interface XiaohongshuPostCommentsOptions {
  /**
   * Note link, share link (xhslink.com) or note id. Send a link from our responses unchanged, with its
   * xsec_token (e.g. "https://www.xiaohongshu.com/explore/6b0a6ee3000000002501d310").
   */
  url: string;
  /** Sort. */
  sort?: "default" | "newest" | "most_liked";
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface XiaohongshuPostCommentsRepliesOptions {
  /**
   * Note link, share link (xhslink.com) or note id. Send a link from our responses unchanged, with its
   * xsec_token (e.g. "https://www.xiaohongshu.com/explore/6b0a6ee3000000002501d310").
   */
  url: string;
  /** id of a comment from post/comments of the same note (e.g. "6b0a6ef4000000002d01218d"). */
  comment_id: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface XiaohongshuPostVideoOptions {
  /**
   * Note link, share link (xhslink.com) or note id. Send a link from our responses unchanged, with its
   * xsec_token (e.g. "https://www.xiaohongshu.com/explore/6b09c7b1000000002a029cb7").
   */
  url: string;
  [key: string]: unknown;
}

export interface XiaohongshuProductOptions {
  /** Product id from search/products, or a product link (e.g. "67f24b49ee8f09000139bcd8"). */
  product_id: string;
  [key: string]: unknown;
}

export interface XiaohongshuProductReviewsOptions {
  /** Product id from search/products, or a product link (e.g. "67f24b49ee8f09000139bcd8"). */
  product_id: string;
  /** Accepted, but has no effect on the results. */
  sort?: "default" | "newest";
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface XiaohongshuProfileOptions {
  /** User id or profile link (e.g. "5c908b6d00000000100287d3"). */
  user_id: string;
  [key: string]: unknown;
}

export interface XiaohongshuSearchOptions {
  /** Keyword. */
  keyword: string;
  /** Sort. */
  sort?: "relevance" | "newest" | "most_liked" | "most_commented" | "most_collected";
  /** Image notes, video notes or both. */
  type?: "all" | "image" | "video";
  /** When the note was published. */
  published?: "any_time" | "last_24_hours" | "last_7_days" | "last_30_days" | "last_6_months" | "last_1_year";
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface XiaohongshuSearchProductsOptions {
  /** Keyword. */
  keyword: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface XiaohongshuSearchSuggestionsOptions {
  /** Keyword. */
  keyword: string;
  [key: string]: unknown;
}

export interface XiaohongshuSearchUsersOptions {
  /** Keyword. */
  keyword: string;
  /** Unverified accounts, verified people or verified businesses. All when left out. */
  account_type?: "general" | "verified_individual" | "business";
  /** Follower range. */
  follower_range?: "under_100" | "100_to_1k" | "1k_to_10k" | "10k_to_100k" | "over_100k";
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface XiaohongshuTrendingOptions {
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface XiaohongshuUserFollowersOptions {
  /** User id or profile link (e.g. "5c908b6d00000000100287d3"). */
  user_id: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface XiaohongshuUserFollowingOptions {
  /** User id or profile link (e.g. "63fc9210000000001002a65d"). */
  user_id: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface XiaohongshuUserPostsOptions {
  /** User id or profile link (e.g. "5c908b6d00000000100287d3"). */
  user_id: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export class XiaohongshuNamespace {
  constructor(private client: Scavio) {}

  private send(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/xiaohongshu/${path}`, options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * A hashtag topic: name, description, view count and how many notes discuss it. 4 credits (8 from
   * January 31, 2027); nothing found and failed calls are free.
   */
  async hashtag(options: XiaohongshuHashtagOptions): Promise<Record<string, unknown>> {
    return this.send("hashtag", options);
  }

  /**
   * Notes under a hashtag topic, up to 20 a page, with title, images, date and like count. Other counts
   * and the text are often missing here: post has them. 4 credits (8 from January 31, 2027); nothing
   * found and failed calls are free.
   */
  async hashtagPosts(options: XiaohongshuHashtagPostsOptions): Promise<Record<string, unknown>> {
    return this.send("hashtag/posts", options);
  }

  /**
   * One note in full: text, images, topics, like, collect, comment and share counts, and author. For the
   * video file use post/video. 4 credits (8 from January 31, 2027); nothing found and failed calls are
   * free.
   */
  async post(options: XiaohongshuPostOptions): Promise<Record<string, unknown>> {
    return this.send("post", options);
  }

  /**
   * Top-level comments on a note, up to 15 a page, with like and reply counts, region, images and the
   * first replies. The default order changes between calls, so pages can repeat or miss a comment:
   * newest is stable. 4 credits (8 from January 31, 2027); nothing found and failed calls are free.
   */
  async postComments(options: XiaohongshuPostCommentsOptions): Promise<Record<string, unknown>> {
    return this.send("post/comments", options);
  }

  /**
   * Replies to one comment on a note, up to 10 a page. Xiaohongshu hides the user ids here, so authors
   * carry their red_id and name. 4 credits (8 from January 31, 2027); nothing found and failed calls are
   * free.
   */
  async postCommentsReplies(options: XiaohongshuPostCommentsRepliesOptions): Promise<Record<string, unknown>> {
    return this.send("post/comments/replies", options);
  }

  /**
   * A link to the video file of a video note, with its length. 4 credits (8 from January 31, 2027);
   * nothing found and failed calls are free.
   */
  async postVideo(options: XiaohongshuPostVideoOptions): Promise<Record<string, unknown>> {
    return this.send("post/video", options);
  }

  /**
   * One product in the Xiaohongshu shop: price, stock, units sold, category, images, attributes, and the
   * shop with its rating and sales. 4 credits (8 from January 31, 2027); nothing found and failed calls
   * are free.
   */
  async product(options: XiaohongshuProductOptions): Promise<Record<string, unknown>> {
    return this.send("product", options);
  }

  /**
   * Buyer reviews of a product, 20 a page, with product, service and delivery ratings, text, images,
   * tags and the variant bought. created_at is exact to the day. 4 credits (8 from January 31, 2027);
   * nothing found and failed calls are free.
   */
  async productReviews(options: XiaohongshuProductReviewsOptions): Promise<Record<string, unknown>> {
    return this.send("product/reviews", options);
  }

  /**
   * An account: name, bio, avatar, region, follower, following and post counts, and the likes and
   * collects its notes received. 4 credits (8 from January 31, 2027); nothing found and failed calls are
   * free.
   */
  async profile(options: XiaohongshuProfileOptions): Promise<Record<string, unknown>> {
    return this.send("profile", options);
  }

  /**
   * Xiaohongshu (RedNote) notes that match a keyword, up to 20 a page, with like, collect, comment and
   * share counts, images and author. The text can be cut short: post has it in full. 4 credits (8 from
   * January 31, 2027); nothing found and failed calls are free.
   */
  async search(options: XiaohongshuSearchOptions): Promise<Record<string, unknown>> {
    return this.send("search", options);
  }

  /**
   * Products in the Xiaohongshu shop that match a keyword, up to 20 a page, with price, stock, units
   * sold and shop. 4 credits (8 from January 31, 2027); nothing found and failed calls are free.
   */
  async searchProducts(options: XiaohongshuSearchProductsOptions): Promise<Record<string, unknown>> {
    return this.send("search/products", options);
  }

  /**
   * What the Xiaohongshu search box suggests for a text, usually 12 to 15 rows. A row of type user is a
   * suggested account and carries it in user. 4 credits (8 from January 31, 2027); nothing found and
   * failed calls are free.
   */
  async searchSuggestions(options: XiaohongshuSearchSuggestionsOptions): Promise<Record<string, unknown>> {
    return this.send("search/suggestions", options);
  }

  /**
   * Accounts that match a keyword, up to 20 a page, with their verification. 4 credits (8 from January
   * 31, 2027); nothing found and failed calls are free.
   */
  async searchUsers(options: XiaohongshuSearchUsersOptions): Promise<Record<string, unknown>> {
    return this.send("search/users", options);
  }

  /**
   * Notes Xiaohongshu recommends on its explore page right now, about 20 a page, with title, cover and
   * author name. Use post for the counts and the text. 4 credits (8 from January 31, 2027); nothing
   * found and failed calls are free.
   */
  async trending(options: XiaohongshuTrendingOptions = {}): Promise<Record<string, unknown>> {
    return this.send("trending", options);
  }

  /**
   * The Xiaohongshu hot search list: usually 20 terms in rank order, with the heat figure the site
   * shows. The list can stay the same for a day. 4 credits (8 from January 31, 2027); nothing found and
   * failed calls are free.
   */
  async trendingSearches(): Promise<Record<string, unknown>> {
    return this.send("trending/searches", {});
  }

  /**
   * Accounts that follow an account, up to 20 a page. Many accounts hide this list, and the answer is
   * then empty. 4 credits (8 from January 31, 2027); nothing found and failed calls are free.
   */
  async userFollowers(options: XiaohongshuUserFollowersOptions): Promise<Record<string, unknown>> {
    return this.send("user/followers", options);
  }

  /**
   * Accounts an account follows, up to 20 a page, with bio and verification. Many accounts hide this
   * list, and the answer is then empty. 4 credits (8 from January 31, 2027); nothing found and failed
   * calls are free.
   */
  async userFollowing(options: XiaohongshuUserFollowingOptions): Promise<Record<string, unknown>> {
    return this.send("user/following", options);
  }

  /**
   * An account's notes, pinned ones first, 20 or more a page, with title, cover, date and like count.
   * Xiaohongshu leaves the other counts and the text out of this list: post has them. 4 credits (8 from
   * January 31, 2027); nothing found and failed calls are free.
   */
  async userPosts(options: XiaohongshuUserPostsOptions): Promise<Record<string, unknown>> {
    return this.send("user/posts", options);
  }
}
