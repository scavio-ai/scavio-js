import type { Scavio } from "../client.js";

// The Hershey's Store (shop.hersheys.com, US; 5 endpoints). Every option and its doc mirrors the API's own request
// schema; Scavio fetches the public page on request. Prices are in USD as shown by The Hershey's Store: the price it
// asks now and the struck price next to it (list_price, null when none is shown); savings are never computed, and an
// offer such as 5 for $25 (promotions) is not part of price. The server enforces the value rules and the one-of rules
// (category path or url; product and reviews pid or url). Every method raises the request timeout to HERSHEYS_TIMEOUT,
// reviews to HERSHEYS_REVIEWS_TIMEOUT, and never lowers a longer client timeout. Credits: 1 per call on every endpoint.
// Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every method but reviews (1 to 10 s is usual, up to about 120 s). */
export const HERSHEYS_TIMEOUT = 120_000;

/** Minimum request timeout (ms) for reviews (15 to 30 s is usual, up to about 180 s). */
export const HERSHEYS_REVIEWS_TIMEOUT = 180_000;

/** The store's sorts (default: its own order, customer_favorites). */
export type HersheysSort = "customer_favorites" | "best_selling" | "newest" | "price_asc" | "price_desc";

/**
 * The store's own filters: facets[].id of an answer -> one of its facets[].options[].value, or a list of them, up to 10
 * (e.g. { "by-chocolate-type": "Dark Chocolate" }). Up to 6 filters. A price band goes in min_price / max_price.
 */
export type HersheysFilters = Record<string, string | number | Array<string | number>>;

interface HersheysGridOptions {
  /** The store's sorts (default: its own order, customer_favorites). */
  sort?: HersheysSort;
  /** Page number, 36 items per page (default 1, up to 60). */
  page?: number;
  /** The store's own filters: facets[].id to one facets[].options[].value or a list of them; up to 6. */
  filters?: HersheysFilters;
  /** Lowest price in USD. */
  min_price?: number;
  /** Highest price in USD. */
  max_price?: number;
}

export interface HersheysSearchOptions extends HersheysGridOptions {
  /** Words typed into the store's search box, e.g. kisses. */
  query: string;
  [key: string]: unknown;
}

/** Send path or url, not both. */
export interface HersheysCategoryOptions extends HersheysGridOptions {
  /** categories[].path or breadcrumbs[].path of an answer, e.g. /our-brands/kisses, /holiday or /sales-offers/sale-items. */
  path?: string;
  /** A category link of the store, such as opened_url of a search. */
  url?: string;
  [key: string]: unknown;
}

export interface HersheysProductOptions {
  /**
   * items[].pid of search or category: the product's 12-digit UPC (e.g. "034000021031"), or a 13-digit store number for
   * clothing. Always text: a UPC can start with 0.
   */
  pid?: string;
  /** Or a product link of the store (items[].url). */
  url?: string;
  [key: string]: unknown;
}

export type HersheysReviewsOptions = HersheysProductOptions;

export interface HersheysSuggestionsOptions {
  /** The letters typed so far, e.g. kis. */
  query: string;
  [key: string]: unknown;
}

export class HersheysNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, timeout = HERSHEYS_TIMEOUT): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/hersheys/${path}`, options, undefined, timeout);
  }

  /**
   * What the store finds for the words typed: 36 items per page with the store's total, its filters and its five sorts.
   * For some words (e.g. sale) the store opens a category page instead; the items are then that category's and
   * opened_url names it. A filter value the store does not know is a charged empty list; a filter it ignores is a
   * charged 404. Past the last page the list is empty and total is null. Usually takes 1 to 10 s, up to about 120 s.
   * Costs 1 credit.
   */
  async search(options: HersheysSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One category by its path or link: a brand, a candy type, a season, gifts or the sale items, 36 per page with the
   * store's total, filters and sorts, as in search. Some paths are seasonal. A page without products is a charged 404.
   * Usually takes 1 to 10 s, up to about 120 s. Costs 1 credit.
   */
  async category(options: HersheysCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * One product by its UPC or link: price, struck price, stock line, offers and, for clothing, each size. The store
   * gives no unit counts, and its pages have no nutrition facts or ingredient list. in_stock_date is returned only when
   * it is in the future. A product the store does not have is a charged 404. Usually takes 1 to 10 s, up to about 120 s.
   * Costs 1 credit.
   */
  async product(options: HersheysProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * Ratings, reviews and questions of one product by its UPC or link: the totals, the first 8 reviews (most relevant
   * first) and the first 10 questions with their answers. Later ones are not available. total_reviews counts ratings
   * without text too, so a product can have a rating and no listed review. questions is null when they did not load.
   * Names, ids and locations of the people who wrote them are never returned; e-mail addresses and phone numbers in the
   * texts are replaced. A product the store does not have is a charged 404. Usually takes 15 to 30 s, up to about 180 s.
   * Costs 1 credit.
   */
  async reviews(options: HersheysReviewsOptions): Promise<Record<string, unknown>> {
    return this.post("reviews", options, HERSHEYS_REVIEWS_TIMEOUT);
  }

  /**
   * What the store's search box shows for the letters typed so far: did_you_mean, popular_searches, brands and products.
   * popular_searches are the store's own and do not depend on the letters. Suggested products carry no price. Usually
   * takes 1 to 10 s, up to about 120 s. Costs 1 credit.
   */
  async suggestions(options: HersheysSuggestionsOptions): Promise<Record<string, unknown>> {
    return this.post("suggestions", options);
  }
}
