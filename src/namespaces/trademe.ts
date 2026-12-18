import type { Scavio } from "../client.js";

// Trade Me (New Zealand's online marketplace, 2 endpoints). Every option and its doc mirrors the API's own request
// schema; Scavio fetches the public page on request. Trade Me (trademe.co.nz, New Zealand's online marketplace): New
// Zealand, prices in NZD, Marketplace listings (Motors, Property and Jobs are not included). One market, so there is no
// country, currency or language option. search takes query, category or both; min_price and max_price are whole NZD
// and need a category (Trade Me offers its price filter on a category search only), and min_price must not be above
// max_price; page is 1 to 500 at 56 results a page; nine category trees Trade Me shows on a different search page are
// refused with a 400 that says what to send instead. listing takes id or url, not both. Prices are as shown on Trade
// Me, in NZD; savings are never computed: was_price and percentage_off are set where Trade Me shows them, else null. No
// bidder is ever returned: bid counts and amounts are returned as shown. Private sellers' names are never returned: a
// private seller is a Trade Me member id, seller type, region and feedback figures only; an in-trade seller adds its
// business name and its Trade Me Store link where it has one. Phone numbers, email addresses and bank account numbers
// written into listings are replaced with [phone removed] / [email removed] / [bank account removed]. Every method
// raises the request timeout to TRADEME_TIMEOUT; a longer client timeout is never lowered.
// Credits: 1 per call. Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every trademe method (usually 6 to 10 s, up to 20 s; allow 90 s). */
export const TRADEME_TIMEOUT = 90_000;

/**
 * relevance (default, Trade Me's Best match) and Trade Me's 10 other sort orders: featured (Featured first),
 * price_asc, price_desc, buy_now_asc, buy_now_desc, most_bids, newest (Latest listings), closing_soon, title (by title)
 * and largest_discount.
 */
export type TrademeSort =
  | "relevance"
  | "featured"
  | "price_asc"
  | "price_desc"
  | "buy_now_asc"
  | "buy_now_desc"
  | "most_bids"
  | "newest"
  | "closing_soon"
  | "title"
  | "largest_discount";

/** new or used (default both). */
export type TrademeCondition = "new" | "used";

/** free (free shipping) or pickup (pick-up available); default all. */
export type TrademeShipping = "free" | "pickup";

/** clearance or on_sale: Trade Me's Clearance filter (default all). */
export type TrademeClearance = "clearance" | "on_sale";

/** The 22 seller regions of Trade Me's region filter. The region's name as Trade Me shows it is accepted too. */
export type TrademeRegion =
  | "new_zealand"
  | "north_island"
  | "northland"
  | "auckland"
  | "waikato"
  | "bay_of_plenty"
  | "gisborne"
  | "hawkes_bay"
  | "taranaki"
  | "whanganui"
  | "manawatu"
  | "wairarapa"
  | "wellington"
  | "south_island"
  | "nelson_bays"
  | "marlborough"
  | "west_coast"
  | "canterbury"
  | "timaru_oamaru"
  | "otago"
  | "southland"
  | "international";

/** Send query, category or both. */
export interface TrademeSearchOptions {
  /** Words typed into Trade Me's search box, e.g. lego technic. Send query, category or both. */
  query?: string;
  /**
   * A Marketplace category path as categories[].path, breadcrumbs[].path or a listing's category.path give it (e.g.
   * home-living/kitchen, toys-models/lego-building-toys), or a category link from trademe.co.nz. Without query: the
   * category's own page, with its sub-categories and their counts. Trade Me shows the art, baby-gear, books, crafts,
   * health-beauty, movies-tv/bulk-lots and travel-events-activities trees without words, and the movies-tv/vhs and
   * pottery-glass trees with or without words, on a different search page: those are refused with a 400 (add words for
   * the first seven). Send query, category or both.
   */
  category?: string;
  /** One of the 11 sort orders the page offers (TrademeSort; default relevance, Trade Me's Best match). */
  sort?: TrademeSort;
  /** One of new, used (default both). */
  condition?: TrademeCondition;
  /** true: only listings with a Buy Now price (Trade Me's Buy Now filter). */
  buy_now?: boolean;
  /** One of free, pickup: free shipping, or pick-up available (default all). */
  shipping?: TrademeShipping;
  /** One of clearance, on_sale: Trade Me's Clearance filter (default all). */
  clearance?: TrademeClearance;
  /**
   * The seller's region, one of the 22 values of Trade Me's region filter (TrademeRegion; default all). The region's
   * name as Trade Me shows it (e.g. Hawke's Bay) is accepted too.
   */
  region?: TrademeRegion;
  /** Lowest price in whole NZD. Needs a category: Trade Me offers its price filter on a category search only. */
  min_price?: number;
  /** Highest price in whole NZD; not below min_price. Needs a category. */
  max_price?: number;
  /** Page number, 56 results per page, 1 to 500. Default 1. */
  page?: number;
  [key: string]: unknown;
}

/** Send id or url, not both. */
export interface TrademeListingOptions {
  /** items[].id of search: the listing number in a Trade Me link, e.g. "6278616424". Send id or url, not both. */
  id?: string | number;
  /**
   * A Marketplace listing link (items[].url of search), e.g.
   * https://www.trademe.co.nz/a/marketplace/home-living/kitchen/small-appliances/kettles-jugs/listing/6278616424. Send
   * id or url, not both.
   */
  url?: string;
  [key: string]: unknown;
}

export class TrademeNamespace {
  constructor(private client: Scavio) {}

  private post(endpoint: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/trademe/${endpoint}`, options, undefined, TRADEME_TIMEOUT);
  }

  /**
   * Marketplace listings on Trade Me for the words typed and the category chosen, with its filters (condition, Buy
   * Now, free shipping or pick-up, clearance, seller region, price range in a category) and its 11 sort orders (best
   * match, featured first, lowest or highest price, lowest or highest Buy Now, most bids, latest listings, closing
   * soon, title, largest discount): 56 results per page with the result count the page shows, the sub-categories with
   * their counts, the did-you-mean suggestion and the filter counts (regions, conditions, shipping). Each row with its
   * listing type (auction, buy_now or classified), the price text the page shows, Buy Now, start and asking price, was
   * price and percentage off as shown, reserve state, bid count and highest bid, start and closing time, the suggested
   * shipping price, pick-up, the Afterpay, clearance and sponsored flags and the seller's Trade Me member id and region
   * only. A search without a category covers all of Trade Me: rows from Motors, Property and Jobs are left out
   * (left_out counts them on this page) and total includes them. A page past the last answers an empty list with a
   * note. Usually 6 to 10 s, up to 20 s; allow 90 s. Costs 1 credit.
   */
  async search(options: TrademeSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One Trade Me Marketplace listing by its id or link: title, the description as the seller wrote it, attributes,
   * brand and GTIN where given, price as shown, Buy Now and start price, reserve state, bid count, highest bid and next
   * bid, closing time, quantity, page views and watchers, shipping options with prices, payment options, photos, the
   * category path and the seller. seller.type is private or business (an in-trade seller or dealer); the business name
   * is set for in-trade sellers only and the store link where the seller has a Trade Me Store. Questions and answers
   * are not returned. A listing Trade Me does not have is a charged 404. Usually 6 to 10 s, up to 20 s; allow 90 s.
   * Costs 1 credit.
   */
  async listing(options: TrademeListingOptions): Promise<Record<string, unknown>> {
    return this.post("listing", options);
  }
}
