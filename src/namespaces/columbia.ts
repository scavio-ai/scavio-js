import type { Scavio } from "../client.js";

// Columbia (Columbia Sportswear: outerwear, clothing and shoes), 3 endpoints on the US store, prices in USD. Every
// method raises the request timeout to COLUMBIA_TIMEOUT; a longer client timeout wins.
export const COLUMBIA_TIMEOUT = 100_000;

export interface ColumbiaSearchOptions {
  /** Search words, 1 to 100 characters. */
  query: string;
  /** Sort order. Defaults to relevance. */
  sort_by?: "relevance" | "newest" | "price_asc" | "price_desc" | "top_rated";
  /** Only page 1: Columbia gives no further page. */
  page?: number;
  [key: string]: unknown;
}

export interface ColumbiaCategoryOptions {
  /** A Columbia category link, or its path as subcategories[].path or breadcrumb[].path gives it. */
  category: string;
  /** Sort order. Defaults to relevance. */
  sort_by?: "relevance" | "newest" | "price_asc" | "price_desc" | "top_rated";
  /** Only page 1: Columbia gives no further page. */
  page?: number;
  [key: string]: unknown;
}

/** Send url or product_id. */
export interface ColumbiaProductOptions {
  /** A Columbia product link. Send url or product_id. */
  url?: string;
  /** Instead of url: product_id from search or category. */
  product_id?: string;
  [key: string]: unknown;
}

export class ColumbiaNamespace {
  constructor(private client: Scavio) {}

  private post(endpoint: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/columbia/${endpoint}`, options, undefined, COLUMBIA_TIMEOUT);
  }

  /**
   * Search Columbia (outerwear, clothing and shoes): a page of products with prices and the total number of results.
   * US store, prices in USD. price is what the store charges now, price_max the top when a product spans a range,
   * regular_price the struck price next to it, promo_price a further offer the store shows on top, null when there is
   * none. Returns the first 47 products of the chosen order: use sort_by or a category to reach others. Usually 3 to
   * 24 s; allow 100 s. 2 credits. Failed calls and refused inputs are free; an empty list and a page the store no
   * longer has are charged.
   */
  async search(options: ColumbiaSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One page of a Columbia category by its link or path, with its subcategories. US store, prices in USD. price is
   * what the store charges now, price_max the top when a product spans a range, regular_price the struck price next
   * to it, promo_price a further offer the store shows on top, null when there is none. Returns the first 47 products
   * of the chosen order: use sort_by or a subcategory to reach others. Usually 3 to 24 s; allow 100 s. 2 credits.
   * Failed calls and refused inputs are free; an empty list and a page the store no longer has are charged.
   */
  async category(options: ColumbiaCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * One Columbia product by its link or id: prices, availability, description, features, images, rating and every
   * variant the page lists. US store, prices in USD. price is what the store charges now, price_max the top when a
   * product spans a range, regular_price the struck price next to it, promo_price a further offer the store shows on
   * top, null when there is none. Usually 3 to 24 s; allow 100 s. 2 credits. Failed calls and refused inputs are
   * free; an empty list and a page the store no longer has are charged.
   */
  async product(options: ColumbiaProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }
}
