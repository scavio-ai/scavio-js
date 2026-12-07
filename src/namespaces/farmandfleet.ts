import type { Scavio } from "../client.js";

// Blain's Farm & Fleet (farmandfleet.com, one US store; prices in USD; stores in WI, IL, IA and MI; 6 endpoints). Every
// option and its doc mirrors the API's own request schema; Scavio fetches the public page on request. Prices are as
// shown by Blain's Farm & Fleet (a price the site hides on the page is never returned: price_hidden is true,
// current_price null and map_safe_price the price the page does show); savings are never computed. Credits: 2 per call
// on every endpoint. The server enforces the value rules and the one-of rules (category slug or url; product
// blain_number or url; store-stock store with blain_number / url or query, and sort, page and filters with query only;
// stores max_stores only with zip). filters is an object of facet params (facets[].param, e.g. brand, offer_category,
// size, price_range) to one plain-text value or an array of values (facets[].options[].value, as returned), sent
// unchanged. Every method keeps the client's own timeout. Failed calls and refused inputs are not charged; a not-found
// is charged.

/** us (default): Blain's Farm & Fleet (farmandfleet.com, one US store), prices in USD. */
export type FarmandfleetCountry = "us";

/**
 * best_match (default: the page's own default order), best_sellers, highest_rated, name_asc, price_asc or price_desc
 * (the site's six sorts).
 */
export type FarmandfleetSort =
  | "best_match"
  | "best_sellers"
  | "highest_rated"
  | "name_asc"
  | "price_asc"
  | "price_desc";

/**
 * clearance, on_sale, rewards_offer, special_offer or free_shipping (the site's own Current Offers). The site's own
 * values (Clearance, On Sale, Rewards Offer, Special Offer, Free Shipping) are accepted too.
 */
export type FarmandfleetOffer =
  | "clearance"
  | "on_sale"
  | "rewards_offer"
  | "special_offer"
  | "free_shipping"
  | (string & {});

/**
 * The site's own filters: facets[].param of an answer -> one or more facets[].options[].value, as returned (plain
 * text, e.g. { brand: ["Royal Canin"], offer_category: "On Sale" }). Several values of one facet match any of them. Up
 * to 10 facets and 20 values each; a value with a comma followed directly by a character is read by the site as two
 * values: send them as two values.
 */
export type FarmandfleetFilters = Record<string, string | string[]>;

/** Sorts, paging and filters shared by search, category, deals and storeStock by query. */
export interface FarmandfleetGridOptions {
  /** best_match (default: the page's own default order), best_sellers, highest_rated, name_asc, price_asc or price_desc. */
  sort?: FarmandfleetSort;
  /** Page number, 60 items per page (default 1), up to 200. */
  page?: number;
  /** The site's own filters: facets[].param to one facets[].options[].value or an array of values, as returned. */
  filters?: FarmandfleetFilters;
  /** us (default): Blain's Farm & Fleet (farmandfleet.com, one US store), prices in USD. */
  country?: FarmandfleetCountry;
}

export interface FarmandfleetSearchOptions extends FarmandfleetGridOptions {
  /** Keywords, e.g. muck boots. */
  query: string;
  [key: string]: unknown;
}

export interface FarmandfleetCategoryOptions extends FarmandfleetGridOptions {
  /** A category page's slug as the site links it (/<slug>/): dog-food, chainsaws, work-boots and the like. */
  slug?: string;
  /**
   * Or a category link, e.g. https://www.farmandfleet.com/dog-food/ (its sort, page and filters are kept unless you
   * send your own).
   */
  url?: string;
  [key: string]: unknown;
}

export interface FarmandfleetDealsOptions extends FarmandfleetGridOptions {
  /**
   * clearance, on_sale, rewards_offer, special_offer or free_shipping (or the site's own values: Clearance, On Sale,
   * Rewards Offer, Special Offer, Free Shipping), or an array (items in any of them). Default: all five, as the site's
   * own Today's Deals link.
   */
  offer?: FarmandfleetOffer | FarmandfleetOffer[];
  [key: string]: unknown;
}

/** An item by Blain number or link. */
export interface FarmandfleetProductOptions {
  /** The item's Blain number (items[].blain_number of search; every size or color has its own), e.g. 725537. */
  blain_number?: string;
  /**
   * Or a product link, e.g.
   * https://www.farmandfleet.com/products/725537-the-original-muck-boot-company-mens-mid-chore-waterproof-insulated-rubber-boots.html.
   */
  url?: string;
  /** us (default): Blain's Farm & Fleet (farmandfleet.com, one US store), prices in USD. */
  country?: FarmandfleetCountry;
  [key: string]: unknown;
}

/** store always, with blain_number or url (one item) or query (a search's items; sort, page and filters with query only). */
export interface FarmandfleetStoreStockOptions extends FarmandfleetGridOptions {
  /** A store number (stores[].store_number of stores, e.g. 22 for Madison, WI). */
  store: string;
  /** The item's Blain number (items[].blain_number of search; every size or color has its own), e.g. 725537. */
  blain_number?: string;
  /** Or a product link (https://www.farmandfleet.com/products/...). */
  url?: string;
  /** Or keywords: a search's items with their units and aisle at the store (sort, page and filters as in search). */
  query?: string;
  [key: string]: unknown;
}

export interface FarmandfleetStoresOptions {
  /** Only stores in this state: WI, IL, IA or MI. */
  state?: string;
  /** A US ZIP code: stores nearest first, with their straight-line distance. */
  zip?: string;
  /** With zip: how many of the nearest stores, 1 to 50 (default 10). */
  max_stores?: number;
  /** us (default): Blain's Farm & Fleet (farmandfleet.com, one US store), prices in USD. */
  country?: FarmandfleetCountry;
  [key: string]: unknown;
}

export class FarmandfleetNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/farmandfleet/${path}`, options);
  }

  /**
   * Blain's Farm & Fleet keyword search, 60 items per page, with the site's six sorts and its filters (brand, current
   * offers, size, price range, color, rating, category and more) with counts in facets, and per item the Blain number,
   * maker's item number, UPC, price as shown with the site's own price_label, promotion text and dates as shown, and
   * Blain's own exact online_units. A keyword the site sends to a category page answers that page's items with the
   * requested sort, page and filters (redirected_to). Units at a store: storeStock. Costs 2 credits.
   */
  async search(options: FarmandfleetSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * The items of one category page (/<slug>/) by slug or link, with the same 60 per page, sorts, filters and online
   * units as search. A slug without a page is a charged 404. Costs 2 credits.
   */
  async category(options: FarmandfleetCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * The site's Today's Deals page by its own Current Offers (clearance, on sale, rewards offer, special offer, free
   * shipping; default all five), with the same 60 per page, sorts, filters and online units as search. Rewards Offer
   * prices and offers are for members of the site's rewards program. Costs 2 credits.
   */
  async deals(options: FarmandfleetDealsOptions = {}): Promise<Record<string, unknown>> {
    return this.post("deals", options);
  }

  /**
   * One item as its page shows it, by Blain number or link: GTIN, maker's item number, specifications, key attributes,
   * promotions, price as shown, Blain's own exact online_units and online_status, incoming stock as the site lists it,
   * variants (each size or color is its own Blain number), rating and review_count, up to the 10 newest reviews the page
   * carries (no paging; reviewer names are never returned) and popularity, Blain's own figures exactly as the page
   * shows them ('10+ purchased this week', '5+ in carts now'), never derived. An unknown Blain number is a charged 404.
   * Costs 2 credits.
   */
  async product(options: FarmandfleetProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * Blain's own exact units of an item (or of a search's items) at one store, with the aisle, as the page shows them
   * for that store: store_units, store_pickup_units, aisle, the not-carried flag, the nearest store with stock and
   * incoming stock (units on the way with their delay in days, as given; no date is computed), plus the store record
   * with its published phones and hours. Units are never derived or totalled. An unknown store number or Blain number
   * is a charged 404. Costs 2 credits.
   */
  async storeStock(options: FarmandfleetStoreStockOptions): Promise<Record<string, unknown>> {
    return this.post("store-stock", options);
  }

  /**
   * Every Blain's Farm & Fleet store as the site lists it, by state, or nearest first from a ZIP (straight-line
   * distance computed by Scavio): store number, name, address, map point, published phone and the weekly hours. Send
   * store_number to storeStock. Costs 2 credits.
   */
  async stores(options: FarmandfleetStoresOptions = {}): Promise<Record<string, unknown>> {
    return this.post("stores", options);
  }
}
