import type { Scavio } from "../client.js";

// Office Depot and OfficeMax (officedepot.com, the US office supply retailer; officemax.com is the same site; 6
// endpoints). US only, prices in USD. Every option and its doc mirrors the API's own request schema; Scavio fetches
// the public page on request. Prices are Office Depot's online prices as its site shows them to a visitor who is not
// signed in (business account contract prices are not covered); regular_price and the savings figures are the site's
// own, as shown. online_quantity is the quantity shown available online, not a store's stock; store stock, store
// prices and store search are not offered. Credits: 1 per call. The server enforces the value rules and the one-of
// rules (category category or url; product and reviews sku or url). Every call raises the request timeout to
// OFFICEDEPOT_TIMEOUT and never lowers a longer client timeout. Failed calls and refused inputs are not charged; a
// not-found is charged.

/** Minimum request timeout (ms) for every officedepot call (search, category, product, reviews and suggestions answer in about 10-60 s). */
export const OFFICEDEPOT_TIMEOUT = 180_000;

/** Listing order: Office Depot's sort menu. */
export type OfficedepotSort = "relevance" | "newest" | "rating" | "price_asc" | "price_desc";

/** Sort, refinements and paging shared by search and category. */
export interface OfficedepotListOptions {
  /** Page (1-100), 24 items per page. */
  page?: number;
  /** relevance (default), newest, rating (customer rating), price_asc or price_desc: Office Depot's sort menu. */
  sort?: OfficedepotSort;
  /** Up to 3 refinements exactly as an earlier answer gives them in facets[].values[].filter (brand, color, availability, Featured Items such as On Sale, Clearance, Pickup & Save), e.g. Brand--Pilot. */
  filters?: string[];
}

export interface OfficedepotSearchOptions extends OfficedepotListOptions {
  /** Keywords, an item number or a manufacturer number, e.g. stapler. */
  query: string;
  [key: string]: unknown;
}

export interface OfficedepotCategoryOptions extends OfficedepotListOptions {
  /** An Office Depot category: an id (e.g. 530715 or "N-530715") or a path as category links write it after /b/ (e.g. "paper/N-530715", "pens/Brand--Pilot/N-4520", "electronics/Featured_Items--On_Sale/N-9021"). Ids come from categories, category_refinements, breadcrumbs or suggestions. */
  category?: string | number;
  /** An officedepot.com category link (https://www.officedepot.com/b/...) instead of category. */
  url?: string;
  [key: string]: unknown;
}

export interface OfficedepotItemOptions {
  /** An Office Depot item number (items[].sku: digits, the number in a product link), e.g. 196517. */
  sku?: string | number;
  /** An officedepot.com product link (items[].url) instead of sku. */
  url?: string;
  [key: string]: unknown;
}

export interface OfficedepotSuggestionsOptions {
  /** The text typed into the search box, e.g. toner. */
  query: string;
  [key: string]: unknown;
}

export interface OfficedepotStoreOptions {
  /** An Office Depot or OfficeMax store number (digits), e.g. 3248. */
  store_id: string | number;
  [key: string]: unknown;
}

export class OfficedepotNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, timeout = OFFICEDEPOT_TIMEOUT): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/officedepot/${path}`, options, undefined, timeout);
  }

  /**
   * Office Depot's search: keywords, an item number or a manufacturer number, sorted (relevance, newest, rating,
   * price), refined (brand, color, availability, Featured Items such as On Sale, Clearance or Pickup & Save, any
   * facet) and paged (24 a page, pages 1-100), with the total, facets, category refinements and items with price,
   * regular price as shown, rating and the quantity shown available online. Costs 1 credit.
   */
  async search(options: OfficedepotSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One category listing by id, path or link, sorted, refined and paged like search; brand pages and deals are
   * refinements of a category. Returns the category, its items and facets and the category's own tree. An unknown
   * category is a charged 404. Costs 1 credit.
   */
  async category(options: OfficedepotCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * One item by item number or link: price, regular price and the site's own savings figures as shown, bulk price
   * tiers, subscription price, the quantity shown available online, the delivery message, the same-day, pickup,
   * delivery-only, walk-in, clearance and overstock flags, specifications, images, breadcrumbs, alternate items,
   * variants and review counts. An unknown item is a charged 404. Costs 1 credit.
   */
  async product(options: OfficedepotItemOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * The reviews of one item as its page shows them: the rating summary and distribution, up to the 4 newest written
   * reviews and the photo reviews the page loads. No further pages; no reviewer names, ids or locations. An unknown
   * item is a charged 404. Costs 1 credit.
   */
  async reviews(options: OfficedepotItemOptions): Promise<Record<string, unknown>> {
    return this.post("reviews", options);
  }

  /**
   * What Office Depot's search box suggests for a text: suggestions and categories (send a category id to category).
   * Costs 1 credit.
   */
  async suggestions(options: OfficedepotSuggestionsOptions): Promise<Record<string, unknown>> {
    return this.post("suggestions", options);
  }

  /**
   * One Office Depot or OfficeMax store by store number: address, the store's public phone, coordinates, time zone,
   * weekly hours and services. No store stock or store prices; no store search by ZIP. An unknown store is a charged
   * 404. Costs 1 credit.
   */
  async store(options: OfficedepotStoreOptions): Promise<Record<string, unknown>> {
    return this.post("store", options);
  }
}
