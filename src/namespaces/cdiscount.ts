import type { Scavio } from "../client.js";

// Cdiscount (cdiscount.com, the French store and marketplace; France, EUR): 5 endpoints. Every option and its doc
// mirrors the API's own request schema; Scavio fetches the public page on request. Strike prices come with the
// label Cdiscount shows; listings are in the site's own order (no other sort). A sole trader's shop returns just
// its legal form. The server enforces the value rules and the one-of rules. Every call raises the request timeout
// to CDISCOUNT_TIMEOUT (CDISCOUNT_SLOW_TIMEOUT on the slow endpoints) and never lowers a longer client timeout.
// Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every cdiscount call except the slow ones. */
export const CDISCOUNT_TIMEOUT = 120_000;
/** Minimum request timeout (ms) for offers. */
export const CDISCOUNT_SLOW_TIMEOUT = 180_000;

export interface CdiscountSearchOptions {
  /** Keywords (French works best: the store is French). */
  query: string;
  /** Page (1-200), about 50 per page. */
  page?: number;
  /**
   * Facet value ids from facets[].values[].id (e.g. Vendeur/[*;0] = sold by Cdiscount, A ne pas manquer/"promo"), at
   * most 10.
   */
  filters?: string[];
  [key: string]: unknown;
}

export interface CdiscountProductOptions {
  /** A Cdiscount product id (items[].product_id: the end of a product link, f-<department>-<product_id>.html). */
  product_id?: string;
  /** A cdiscount.com product link, instead of product_id. */
  url?: string;
  [key: string]: unknown;
}

export interface CdiscountOffersOptions {
  /** A Cdiscount product id (items[].product_id: the end of a product link, f-<department>-<product_id>.html). */
  product_id?: string;
  /** A cdiscount.com product link, instead of product_id. */
  url?: string;
  [key: string]: unknown;
}

export interface CdiscountCategoryOptions {
  /** A category id: the digits of a category link's l-<id>.html (e.g. 14404 = smartphones). */
  category_id?: string | number;
  /** A cdiscount.com category link (/.../l-<id>.html), instead of category_id. */
  url?: string;
  /** Page (1-200), about 50 per page. */
  page?: number;
  /**
   * Facet value ids from facets[].values[].id (e.g. Vendeur/[*;0] = sold by Cdiscount, A ne pas manquer/"promo"), at
   * most 10.
   */
  filters?: string[];
  [key: string]: unknown;
}

export interface CdiscountSellerOptions {
  /** A marketplace seller id (items[].seller.id; 0 is Cdiscount itself, which has no shop page). */
  seller_id?: string | number;
  /** A seller shop link (/mpv-<seller_id>-<name>.html), instead of seller_id. */
  url?: string;
  /** Page (1-200), about 50 per page. */
  page?: number;
  /**
   * Facet value ids from facets[].values[].id (e.g. Vendeur/[*;0] = sold by Cdiscount, A ne pas manquer/"promo"), at
   * most 10.
   */
  filters?: string[];
  [key: string]: unknown;
}

export class CdiscountNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, timeout = CDISCOUNT_TIMEOUT): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/cdiscount/${path}`, options, undefined, timeout);
  }

  /**
   * Search Cdiscount (cdiscount.com, the French store and marketplace; prices in EUR, content in French). Costs 2
   * credits.
   */
  async search(options: CdiscountSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /** One Cdiscount product by product_id or link. Costs 2 credits. */
  async product(options: CdiscountProductOptions = {}): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /** The offers of one Cdiscount product. Costs 5 credits. */
  async offers(options: CdiscountOffersOptions = {}): Promise<Record<string, unknown>> {
    return this.post("offers", options, CDISCOUNT_SLOW_TIMEOUT);
  }

  /** One Cdiscount category's products by category_id or link. Costs 2 credits. */
  async category(options: CdiscountCategoryOptions = {}): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /** One Cdiscount marketplace seller's shop by seller_id or link. Costs 2 credits. */
  async seller(options: CdiscountSellerOptions = {}): Promise<Record<string, unknown>> {
    return this.post("seller", options);
  }
}
