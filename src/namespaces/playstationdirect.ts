import type { Scavio } from "../client.js";

// PlayStation Direct (direct.playstation.com, Sony's own US store, 2 endpoints). Every option and its doc mirrors the
// API's own request schema; Scavio fetches the public page on request. Store: United States (USD). Prices are in USD
// as shown by PlayStation Direct: the price it asks now and, during a promotion, the regular price beside it with the
// promotion's start and end dates. Savings are never computed. Stock status is the store's own (in stock, out of
// stock, coming soon) with its low-stock flag; the store shows no unit counts. badge is the store's own badge (DEAL,
// EXCLUSIVE, COMING_SOON); the store can show DEAL on an item without a promotional price. When the store holds
// visitors in its waiting room (its queue on busy release days), the answer is an uncharged 503: it is thrown at once
// and the call is not repeated. Every method raises the request timeout to PLAYSTATIONDIRECT_TIMEOUT and never lowers
// a longer client timeout. Credits: 1 per call. Failed calls and refused inputs are not charged; a not-found is
// charged.

/** Minimum request timeout (ms) for every method (2 to 15 s is usual; allow 60 s). */
export const PLAYSTATIONDIRECT_TIMEOUT = 60_000;

/** 503 means "try again later" (the store is holding visitors in its waiting room), not in a few seconds. */
const TRY_LATER: readonly number[] = [503];

/** us (the only store served; default). Prices are in USD. */
export type PlaystationdirectCountry = "us";

/** search: the store's five sorts (default newest, the store's own Most Recent order). */
export type PlaystationdirectSort = "newest" | "name_asc" | "name_desc" | "price_asc" | "price_desc";

/**
 * The store's own filters, one value or a list per facet: {facet id: value}. Values are facets[].options[].value of
 * an answer, e.g. { genre: ["Action", "Adventure"] }; category takes a category code (category_path[].code of a
 * product, e.g. SIECategory112) and badge the store's badge (DEAL, EXCLUSIVE, COMING_SOON). A value the store did
 * not apply comes back in unmatched_filters.
 */
export interface PlaystationdirectFilters {
  playable_device?: string | string[];
  featured_games?: string | string[];
  genre?: string | string[];
  age_rating?: string | string[];
  category?: string | string[];
  badge?: string | string[];
  [key: string]: string | number | Array<string | number> | undefined;
}

export interface PlaystationdirectSearchOptions {
  /** Words typed into the store's search box, e.g. dualsense. Leave it out to list the whole store. */
  query?: string;
  /** us (the only store served; default). */
  country?: PlaystationdirectCountry;
  /** newest (default), name_asc, name_desc, price_asc or price_desc. */
  sort?: PlaystationdirectSort;
  /** The store's own filters: playable_device, featured_games, genre, age_rating, category, badge. */
  filters?: PlaystationdirectFilters;
  /** The page of results (default 1, up to 50). */
  page?: number;
  /** Items per page, 1 to 100 (default 24). */
  page_size?: number;
  [key: string]: unknown;
}

/** Send one of id, ids or url. */
export interface PlaystationdirectProductOptions {
  /** The store's product code: items[].id of search, e.g. "1000039935". */
  id?: string | number;
  /** Up to 100 product codes in one request (a list, or one string with commas). */
  ids?: Array<string | number> | string;
  /** A product page link, e.g. https://direct.playstation.com/en-us/buy-accessories/dualsense-wireless-controller. */
  url?: string;
  /** us (the only store served; default). */
  country?: PlaystationdirectCountry;
  [key: string]: unknown;
}

export class PlaystationdirectNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/playstationdirect/${path}`, options, undefined, PLAYSTATIONDIRECT_TIMEOUT, TRY_LATER);
  }

  /**
   * What PlayStation Direct finds for the words typed, or the whole store when no words are sent: PS5 consoles,
   * controllers, headsets, accessories, games, Certified Refurbished hardware and merchandise. Up to 100 items a page
   * with the store's total, price and promotional price with the promotion's dates, stock status, pre-order,
   * sign-in-to-buy and PlayStation Plus flags and the store's badge; the store's filters with counts (playable device,
   * featured games, genre, age rating), category and badge filters (badge DEAL lists the items the store marks as
   * deals), and its five sorts. An uncharged 503 means try again later. Usually takes 2 to 15 s; allow 60 s. Costs 1
   * credit.
   */
  async search(options: PlaystationdirectSearchOptions = {}): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One or up to 100 PlayStation Direct products by code, or one by its page link: price and promotional price with
   * the promotion's dates, stock status and low-stock flag, purchasable, pre-order, release date, the per-order limit
   * (max_order_quantity, null when the store sets no number), sign-in-to-buy and PlayStation Plus flags, the store's
   * badge, category path and compatibility notices. Codes the store does not know are listed in not_found; when none
   * is known the answer is a charged 404. An uncharged 503 means try again later. Usually takes 2 to 15 s; allow 60 s.
   * Costs 1 credit (up to 100 codes in one call).
   */
  async product(options: PlaystationdirectProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }
}
