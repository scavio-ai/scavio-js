import type { Scavio } from "../client.js";

// Neiman Marcus (designer clothing, shoes, handbags and beauty), 3 endpoints on the US store, prices in USD. Every
// method raises the request timeout to NEIMANMARCUS_TIMEOUT; a longer client timeout wins.
export const NEIMANMARCUS_TIMEOUT = 100_000;

export interface NeimanmarcusSearchOptions {
  /** Search words, 1 to 100 characters. */
  query: string;
  /** Sort order. Defaults to relevance. */
  sort_by?: "relevance" | "best_sellers" | "newest" | "price_asc" | "price_desc";
  /** Page number (default 1, up to 200). */
  page?: number;
  [key: string]: unknown;
}

export interface NeimanmarcusCategoryOptions {
  /** A Neiman Marcus category link, or its path as subcategories[].path or breadcrumb[].path gives it. */
  category: string;
  /** Sort order. Defaults to relevance. */
  sort_by?: "relevance" | "best_sellers" | "newest" | "price_asc" | "price_desc";
  /** Page number (default 1, up to 200). */
  page?: number;
  [key: string]: unknown;
}

/** Send url or product_id. */
export interface NeimanmarcusProductOptions {
  /** A Neiman Marcus product link. Send url or product_id. */
  url?: string;
  /** Instead of url: product_id from search or category. */
  product_id?: string;
  [key: string]: unknown;
}

export class NeimanmarcusNamespace {
  constructor(private client: Scavio) {}

  private post(endpoint: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/neimanmarcus/${endpoint}`, options, undefined, NEIMANMARCUS_TIMEOUT);
  }

  /**
   * Search Neiman Marcus (designer clothing, shoes, handbags and beauty): a page of products with prices and the
   * total number of results. US store, prices in USD. price is what the store charges now, price_max the top when a
   * product spans a range, regular_price the struck price next to it, promo_price a further offer the store shows on
   * top, null when there is none. promo_price is the price during the promotion named in badges. The site shows no
   * ratings, and misspelled words are corrected. Usually 7 to 47 s; allow 100 s. 1 credit. Failed calls and refused
   * inputs are free; an empty list and a page the store no longer has are charged.
   */
  async search(options: NeimanmarcusSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One page of a Neiman Marcus category by its link or path, with its subcategories. US store, prices in USD. price
   * is what the store charges now, price_max the top when a product spans a range, regular_price the struck price
   * next to it, promo_price a further offer the store shows on top, null when there is none. promo_price is the price
   * during the promotion named in badges. The site shows no ratings. Usually 7 to 47 s; allow 100 s. 1 credit. Failed
   * calls and refused inputs are free; an empty list and a page the store no longer has are charged.
   */
  async category(options: NeimanmarcusCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * One Neiman Marcus product by its link or id: prices, availability, description, features, images, rating and
   * every variant the page lists. US store, prices in USD. price is what the store charges now, price_max the top
   * when a product spans a range, regular_price the struck price next to it, promo_price a further offer the store
   * shows on top, null when there is none. promo_price is the price during a running promotion. The site shows no
   * ratings. Usually 2 to 12 s; allow 100 s. 2 credits. Failed calls and refused inputs are free; an empty list and a
   * page the store no longer has are charged.
   */
  async product(options: NeimanmarcusProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }
}
