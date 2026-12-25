import type { Scavio } from "../client.js";

// Lands' End (clothing, swimwear, outerwear and home), 3 endpoints on the US store, prices in USD. Every method
// raises the request timeout to LANDSEND_TIMEOUT; a longer client timeout wins.
export const LANDSEND_TIMEOUT = 100_000;

export interface LandsendSearchOptions {
  /** Search words, 1 to 100 characters. */
  query: string;
  /** Only relevance. Use category to sort. */
  sort_by?: "relevance";
  /** Only page 1: Lands' End gives no further page. */
  page?: number;
  [key: string]: unknown;
}

export interface LandsendCategoryOptions {
  /** A Lands' End category link, or its path as subcategories[].path or breadcrumb[].path gives it. */
  category: string;
  /** Sort order. Defaults to relevance. */
  sort_by?: "relevance" | "newest" | "price_asc" | "price_desc" | "biggest_discount" | "top_rated";
  /** Page number (default 1, up to 100). */
  page?: number;
  [key: string]: unknown;
}

/** Send url or product_id. */
export interface LandsendProductOptions {
  /** A Lands' End product link. Send url or product_id. */
  url?: string;
  /** Instead of url: product_id from search or category. */
  product_id?: string;
  [key: string]: unknown;
}

export class LandsendNamespace {
  constructor(private client: Scavio) {}

  private post(endpoint: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/landsend/${endpoint}`, options, undefined, LANDSEND_TIMEOUT);
  }

  /**
   * Search Lands' End (clothing, swimwear, outerwear and home): a page of products with prices and the total number
   * of results. US store, prices in USD. price is what the store charges now, price_max the top when a product spans
   * a range, regular_price the struck price next to it, promo_price a further offer the store shows on top, null when
   * there is none. Returns the first 96 matches by relevance: Lands' End gives no further page and no other order
   * here, so use category to page and sort. Ratings and promo_price come from category and product only. Words that
   * match nothing are answered with other products. Usually 13 to 30 s; allow 100 s. 1 credit. Failed calls and
   * refused inputs are free; an empty list and a page the store no longer has are charged.
   */
  async search(options: LandsendSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One page of a Lands' End category by its link or path, with its subcategories. US store, prices in USD. price is
   * what the store charges now, price_max the top when a product spans a range, regular_price the struck price next
   * to it, promo_price a further offer the store shows on top, null when there is none. promo_price is the price with
   * the store's current promo code. Usually 10 to 60 s; allow 100 s. 1 credit. Failed calls and refused inputs are
   * free; an empty list and a page the store no longer has are charged.
   */
  async category(options: LandsendCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * One Lands' End product by its link or id: prices, availability, description, features, images, rating and every
   * variant the page lists. US store, prices in USD. price is what the store charges now, price_max the top when a
   * product spans a range, regular_price the struck price next to it, promo_price a further offer the store shows on
   * top, null when there is none. promo_price is the price with the store's current promo code. A product with
   * nothing left to buy has no price and no variants. Usually 10 to 60 s; allow 100 s. 1 credit. Failed calls and
   * refused inputs are free; an empty list and a page the store no longer has are charged.
   */
  async product(options: LandsendProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }
}
