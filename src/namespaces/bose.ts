import type { Scavio } from "../client.js";

// Bose (the bose.com store: headphones, speakers and soundbars, not speaker control), 3 endpoints on the US store,
// prices in USD. Every method raises the request timeout to BOSE_TIMEOUT; a longer client timeout wins.
export const BOSE_TIMEOUT = 100_000;

export interface BoseSearchOptions {
  /** Search words, 1 to 100 characters. */
  query: string;
  /** Sort order. Defaults to relevance. */
  sort_by?: "relevance" | "name_asc" | "name_desc";
  /** Page number (default 1, up to 50). */
  page?: number;
  [key: string]: unknown;
}

export interface BoseCategoryOptions {
  /** A Bose category link, or its path as subcategories[].path or breadcrumb[].path gives it. */
  category: string;
  /** Sort order. Defaults to relevance. */
  sort_by?: "relevance" | "name_asc" | "name_desc";
  /** Page number (default 1, up to 50). */
  page?: number;
  [key: string]: unknown;
}

/** Send url or product_id. */
export interface BoseProductOptions {
  /** A Bose product link. Send url or product_id. */
  url?: string;
  /** Instead of url: product_id from search or category. */
  product_id?: string;
  [key: string]: unknown;
}

export class BoseNamespace {
  constructor(private client: Scavio) {}

  private post(endpoint: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/bose/${endpoint}`, options, undefined, BOSE_TIMEOUT);
  }

  /**
   * Search Bose (headphones, speakers and soundbars): a page of products with prices and the total number of results.
   * US store, prices in USD. price is what the store charges now, price_max the top when a product spans a range,
   * regular_price the struck price next to it, promo_price a further offer the store shows on top, null when there is
   * none. A page can hold more products than the next, and a later page can repeat an accessory. total is given on
   * page 1 only. Usually 3 to 27 s; allow 100 s. 2 credits. Failed calls and refused inputs are free; an empty list
   * and a page the store no longer has are charged.
   */
  async search(options: BoseSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One page of a Bose category by its link or path, with its subcategories. US store, prices in USD. price is what
   * the store charges now, price_max the top when a product spans a range, regular_price the struck price next to it,
   * promo_price a further offer the store shows on top, null when there is none. Usually 3 to 27 s; allow 100 s. 2
   * credits. Failed calls and refused inputs are free; an empty list and a page the store no longer has are charged.
   */
  async category(options: BoseCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * One Bose product by its link or id: prices, availability, description, features, images, rating and every variant
   * the page lists. US store, prices in USD. price is what the store charges now, price_max the top when a product
   * spans a range, regular_price the struck price next to it, promo_price a further offer the store shows on top,
   * null when there is none. Only the color the page opens on carries a price. Usually 3 to 27 s; allow 100 s. 2
   * credits. Failed calls and refused inputs are free; an empty list and a page the store no longer has are charged.
   */
  async product(options: BoseProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }
}
