import type { Scavio } from "../client.js";

// Ralph Lauren (clothing, shoes, accessories and home), 3 endpoints on the US store, prices in USD. Every method
// raises the request timeout to RALPHLAUREN_TIMEOUT; a longer client timeout wins.
export const RALPHLAUREN_TIMEOUT = 100_000;

export interface RalphlaurenSearchOptions {
  /** Search words, 1 to 100 characters. */
  query: string;
  /** Sort order. Defaults to relevance. */
  sort_by?: "relevance" | "best_sellers" | "newest" | "price_asc" | "price_desc" | "top_rated";
  /** Page number (default 1, up to 100). */
  page?: number;
  [key: string]: unknown;
}

export interface RalphlaurenCategoryOptions {
  /** A Ralph Lauren category link, or its path as subcategories[].path or breadcrumb[].path gives it. */
  category: string;
  /** Sort order. Defaults to relevance. */
  sort_by?: "relevance" | "best_sellers" | "newest" | "price_asc" | "price_desc" | "top_rated";
  /** Page number (default 1, up to 100). */
  page?: number;
  [key: string]: unknown;
}

/** Send url or product_id. */
export interface RalphlaurenProductOptions {
  /** A Ralph Lauren product link. Send url or product_id. */
  url?: string;
  /** Instead of url: product_id from search or category. */
  product_id?: string;
  [key: string]: unknown;
}

export class RalphlaurenNamespace {
  constructor(private client: Scavio) {}

  private post(endpoint: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/ralphlauren/${endpoint}`, options, undefined, RALPHLAUREN_TIMEOUT);
  }

  /**
   * Search Ralph Lauren (clothing, shoes, accessories and home): a page of products with prices and the total number
   * of results. US store, prices in USD. price is what the store charges now, price_max the top when a product spans
   * a range, regular_price the struck price next to it, promo_price a further offer the store shows on top, null when
   * there is none. Usually 7 to 31 s; allow 100 s. 2 credits. Failed calls and refused inputs are free; an empty list
   * and a page the store no longer has are charged.
   */
  async search(options: RalphlaurenSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One page of a Ralph Lauren category by its link or path, with its subcategories. US store, prices in USD. price
   * is what the store charges now, price_max the top when a product spans a range, regular_price the struck price
   * next to it, promo_price a further offer the store shows on top, null when there is none. relevance is the store's
   * top sellers here. Usually 8 to 31 s; allow 100 s. 2 credits. Failed calls and refused inputs are free; an empty
   * list and a page the store no longer has are charged.
   */
  async category(options: RalphlaurenCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * One Ralph Lauren product by its link or id: prices, availability, description, features, images, rating and every
   * variant the page lists. US store, prices in USD. price is what the store charges now, price_max the top when a
   * product spans a range, regular_price the struck price next to it, promo_price a further offer the store shows on
   * top, null when there is none. variants are the sizes of the color the page opens on; colors lists all of them. A
   * collection's price is the range over its pieces, and a piece made to order has no price or variants. Usually 8 to
   * 40 s; allow 100 s. 2 credits. Failed calls and refused inputs are free; an empty list and a page the store no
   * longer has are charged.
   */
  async product(options: RalphlaurenProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }
}
