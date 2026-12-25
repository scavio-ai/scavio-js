import type { Scavio } from "../client.js";

// Skechers (shoes, clothing and accessories), 3 endpoints on the US store, prices in USD. Every method raises the
// request timeout to SKECHERS_TIMEOUT; a longer client timeout wins.
export const SKECHERS_TIMEOUT = 100_000;

export interface SkechersSearchOptions {
  /** Search words, 1 to 100 characters. */
  query: string;
  /** Sort order. Defaults to relevance. */
  sort_by?: "relevance" | "best_sellers" | "newest" | "biggest_discount" | "price_asc" | "price_desc";
  /** Page number (default 1, up to 100). */
  page?: number;
  [key: string]: unknown;
}

export interface SkechersCategoryOptions {
  /** A Skechers category link, or its path as subcategories[].path or breadcrumb[].path gives it. */
  category: string;
  /** Sort order. Defaults to relevance. */
  sort_by?: "relevance" | "best_sellers" | "newest" | "biggest_discount" | "price_asc" | "price_desc";
  /** Page number (default 1, up to 100). */
  page?: number;
  [key: string]: unknown;
}

/** Send url or product_id. */
export interface SkechersProductOptions {
  /** A Skechers product link. Send url or product_id. */
  url?: string;
  /** Instead of url: product_id from search or category. */
  product_id?: string;
  [key: string]: unknown;
}

export class SkechersNamespace {
  constructor(private client: Scavio) {}

  private post(endpoint: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/skechers/${endpoint}`, options, undefined, SKECHERS_TIMEOUT);
  }

  /**
   * Search Skechers (shoes, clothing and accessories): a page of products with prices and the total number of
   * results. US store, prices in USD. price is what the store charges now, price_max the top when a product spans a
   * range, regular_price the struck price next to it, promo_price a further offer the store shows on top, null when
   * there is none. Words that match nothing are answered with other products. Usually 3 to 14 s; allow 100 s. 1
   * credit. Failed calls and refused inputs are free; an empty list and a page the store no longer has are charged.
   */
  async search(options: SkechersSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One page of a Skechers category by its link or path, with its subcategories. US store, prices in USD. price is
   * what the store charges now, price_max the top when a product spans a range, regular_price the struck price next
   * to it, promo_price a further offer the store shows on top, null when there is none. Usually 3 to 14 s; allow 100
   * s. 1 credit. Failed calls and refused inputs are free; an empty list and a page the store no longer has are
   * charged.
   */
  async category(options: SkechersCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * One Skechers product by its link or id: prices, availability, description, features, images, rating and every
   * variant the page lists. US store, prices in USD. price is what the store charges now, price_max the top when a
   * product spans a range, regular_price the struck price next to it, promo_price a further offer the store shows on
   * top, null when there is none. product_id is the style and its color (140876_NAT); variants are the sizes of that
   * color. Usually 3 to 14 s; allow 100 s. 1 credit. Failed calls and refused inputs are free; an empty list and a
   * page the store no longer has are charged.
   */
  async product(options: SkechersProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }
}
