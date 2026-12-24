import type { Scavio } from "../client.js";

// Temu, 2 endpoints on the US store. Every method raises the request timeout to TEMU_TIMEOUT; a longer client
// timeout wins.
export const TEMU_TIMEOUT = 100_000;

export interface TemuSearchOptions {
  /** Search words, 1 to 200 characters. */
  query: string;
  /** Sort order. Defaults to relevance. */
  sort_by?: "relevance" | "popular" | "newest" | "price_asc" | "price_desc";
  [key: string]: unknown;
}

/** Send url or product_id. */
export interface TemuProductOptions {
  /** Temu product link, with goods_id or ending in -g-<id>.html. Short links are not read. */
  url?: string;
  /** Instead of url: product_id from a search. */
  product_id?: string;
  [key: string]: unknown;
}

export class TemuNamespace {
  constructor(private client: Scavio) {}

  private post(endpoint: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/temu/${endpoint}`, options, undefined, TEMU_TIMEOUT);
  }

  /**
   * Search Temu's US store: title, price in USD, original price, discount, rating, review count, units sold as shown
   * by Temu, shop id, image and link. Usually 10 to 20 products, 40 at most. There is no second page and no price
   * filter. 5 credits. Nothing found, refused inputs and failed calls are free. Usually 17 to 75 s; allow 100 s.
   */
  async search(options: TemuSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One product on Temu's US store by link or id: price in USD, discount, brand, categories, images, videos,
   * specifications, every variant with its own price and stock, rating, units sold as shown by Temu, and the shop
   * with its rating, followers and sales. price is the headline price Temu shows, and a variant can cost more. 8
   * credits. Nothing found, refused inputs and failed calls are free. Usually 5 to 25 s; allow 100 s.
   */
  async product(options: TemuProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }
}
