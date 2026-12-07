import type { Scavio } from "../client.js";

// ASICS' online stores in the UK and EU (4 endpoints). The US storefront is not available. Every option and its doc
// mirrors the API's own request schema; Scavio fetches the public page on request. Markets on every endpoint: gb (GBP,
// English), de (EUR, German), fr (EUR, French), it (EUR, Italian), es (EUR, Spanish) and nl (EUR, Dutch); each is that
// storefront's own products, prices and text. Prices are as shown by ASICS in the storefront's currency; list_price is
// the higher price the site shows next to a lower one, null when it shows none. Ratings and reviews are not available.
// Every method raises the request timeout to ASICS_TIMEOUT and never lowers a longer client timeout. Credits: 2 per
// call on every endpoint and market. Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every method (2 to 20 s is usual, up to about 120 s). */
export const ASICS_TIMEOUT = 120_000;

/** The storefront: gb (default, GBP), de, fr, it, es or nl (EUR). The US storefront is not available. */
export type AsicsCountry = "gb" | "de" | "fr" | "it" | "es" | "nl";

/** Default most_popular, the site's own order. */
export type AsicsSort = "most_popular" | "newest" | "price_asc" | "price_desc";

interface AsicsListOptions {
  /** Default most_popular, the site's own order. */
  sort?: AsicsSort;
  /** Page number (24 items per page; default 1, up to 100). */
  page?: number;
}

export interface AsicsSearchOptions extends AsicsListOptions {
  /** Keywords, in the storefront's language, e.g. gel-kayano. */
  query: string;
  /** The storefront (default gb). */
  country?: AsicsCountry;
  [key: string]: unknown;
}

export interface AsicsCategoryOptions extends AsicsListOptions {
  /** A category link: url of categories, or categories[].url of product. Category links are per storefront. */
  url: string;
  /** Not needed: the link's storefront picks the country. When sent, it must be the same. */
  country?: AsicsCountry;
  [key: string]: unknown;
}

export interface AsicsCategoriesOptions {
  /** The storefront (default gb). */
  country?: AsicsCountry;
  [key: string]: unknown;
}

/** Send product_id or url, not both. */
export interface AsicsProductOptions {
  /** Style and color: items[].product_id of search or category, e.g. 1011C167-001. */
  product_id?: string;
  /** A product link. Its storefront picks the country. */
  url?: string;
  /** The storefront (default gb). */
  country?: AsicsCountry;
  [key: string]: unknown;
}

export class AsicsNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/asics/${path}`, options, undefined, ASICS_TIMEOUT);
  }

  /**
   * Keyword search in one country's store: 24 items per page with price, colors, the site's in-stock flag and its total,
   * by popularity, newest or price. Each color is its own item. facets shows the site's filter values with counts;
   * filtering by them is not available. Outlet products are not in the list. An item ASICS sells to members only is
   * flagged and has no price. For some keywords ASICS shows a category instead of search results: the answer is then
   * that category's list, with category_url set. Usually takes 2 to 20 s, up to about 120 s; a call that fails at the
   * source is answered as an unbilled 502. Costs 2 credits.
   */
  async search(options: AsicsSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One category by its link, 24 items per page, with the same items, sorts and facets as search. A link without a
   * product list is a charged 404. Usually takes 2 to 20 s, up to about 120 s; a call that fails at the source is
   * answered as an unbilled 502. Costs 2 credits.
   */
  async category(options: AsicsCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * The product categories in the menu of one country's store, each with its link for category. The outlet is left out,
   * and a few entries have no products. Usually takes 2 to 20 s, up to about 120 s; a call that fails at the source is
   * answered as an unbilled 502. Costs 2 credits.
   */
  async categories(options: AsicsCategoriesOptions = {}): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }

  /**
   * One product (one color of a style) by product_id or link: price, every size with its EAN and in-stock flag, the
   * other colors, specs, features and images. online_units is the site's online stock of the color over all its sizes,
   * null when the page gives no clear figure; there is no unit count per size and no store stock. The EU storefronts
   * share one stock. A product ASICS sells to members or in its app only is flagged and has no price. A product the
   * storefront does not have is a charged 404. Usually takes 2 to 20 s, up to about 120 s; a call that fails at the
   * source is answered as an unbilled 502. Costs 2 credits.
   */
  async product(options: AsicsProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }
}
