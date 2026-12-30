import type { Scavio } from "../client.js";
import { SOCIAL_TIMEOUT } from "./social.js";

// Product Hunt, 4 endpoints. Options and docs mirror the API's own request schemas.

export interface ProductHuntLaunchOptions {
  /** Launch number, or a badge link that carries post_id (e.g. "106091"). */
  launch_id: string;
  [key: string]: unknown;
}

export interface ProductHuntProductOptions {
  /**
   * Product link, or its short name (notion) (e.g. "https://www.producthunt.com/products/notion").
   */
  url: string;
  [key: string]: unknown;
}

export interface ProductHuntProductReviewsOptions {
  /**
   * Product link, or its short name (notion) (e.g. "https://www.producthunt.com/products/notion").
   */
  url: string;
  [key: string]: unknown;
}

export interface ProductHuntTrendingOptions {
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export class ProductHuntNamespace {
  constructor(private client: Scavio) {}

  private send(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/producthunt/${path}`, options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * One Product Hunt launch by its number: name, tagline, current vote count, whether it was featured,
   * and its rank of the day when it placed. A site's Product Hunt badge carries the number as post_id. 1
   * credit; nothing found and failed calls are free.
   */
  async launch(options: ProductHuntLaunchOptions): Promise<Record<string, unknown>> {
    return this.send("launch", options);
  }

  /**
   * A Product Hunt product: name, tagline, description, website, topics, rating, review and follower
   * counts, and its latest launch. 2 credits (4 from January 31, 2027); nothing found and failed calls
   * are free.
   */
  async product(options: ProductHuntProductOptions): Promise<Record<string, unknown>> {
    return this.send("product", options);
  }

  /**
   * Up to 20 reviews of a product as shown on its page: star ratings out of 5, what the reviewer likes
   * and dislikes, tagged pros and cons, votes and author. Not every review of a much-reviewed product is
   * included. 1 credit (2 from January 31, 2027); nothing found and failed calls are free.
   */
  async productReviews(options: ProductHuntProductReviewsOptions): Promise<Record<string, unknown>> {
    return this.send("product/reviews", options);
  }

  /**
   * Products launching on Product Hunt today, 20 a page: name, tagline and link. Votes are not included,
   * and the order is not the ranking. 1 credit (2 from January 31, 2027); nothing found and failed calls
   * are free.
   */
  async trending(options: ProductHuntTrendingOptions = {}): Promise<Record<string, unknown>> {
    return this.send("trending", options);
  }
}
