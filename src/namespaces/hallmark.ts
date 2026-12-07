import type { Scavio } from "../client.js";

// Hallmark (hallmark.com, the US store; 8 endpoints). Prices in USD: country takes "us" only. Every option and its doc
// mirrors the API's own request schema; Scavio fetches the public page on request. price is the price as shown by
// Hallmark and was_price a struck price shown next to it; Scavio computes no saving from them. Member prices are not
// offered. units_available_online is the site's own exact online unit count, returned as the site's figure (never
// derived or totalled). Credits: 1 per call. The server enforces the value rules and the one-of rules (listing path
// or url; product and reviews pid or url; stores zip or latitude + longitude; storeAvailability pid or url plus zip
// or latitude + longitude). filters is an object of the site's own refinement ids (facets[].attribute; an id can hold
// spaces and capitals) to one plain-text value or an array of values, sent unchanged (a value can contain a comma and
// is never split). Every call raises the request timeout to HALLMARK_TIMEOUT and never lowers a longer client
// timeout. Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every hallmark call (a page of 99 can take 10 seconds or more). */
export const HALLMARK_TIMEOUT = 180_000;

/** us (default): the US Hallmark store, prices in USD. */
export type HallmarkCountry = "us";

/** The site's eight sorts. Omitted: the site's default order. */
export type HallmarkSort =
  | "featured"
  | "best_sellers"
  | "newest"
  | "top_rated"
  | "price_asc"
  | "price_desc"
  | "our_picks"
  | "trending";

/** newest (default), rating_desc, rating_asc or most_helpful. */
export type HallmarkReviewSort = "newest" | "rating_desc" | "rating_asc" | "most_helpful";

/**
 * The site's own refinements: facets[].attribute of an answer (e.g. occasion, recipient, Customer Rating) to one
 * options[].value or an array of values (several values of one attribute match any of them; up to 8 attributes, up
 * to 10 values each), e.g. { occasion: "Birthday", recipient: ["For Her", "For Him"], "Customer Rating": "4,5" }.
 * Values are plain text, sent exactly as given: never changed, and a value with a comma is one value, never split.
 */
export type HallmarkFilters = Record<string, string | string[]>;

/** Sorts, paging, filters and price range shared by search and listing. */
export interface HallmarkGridOptions {
  /** featured, best_sellers, newest, top_rated, price_asc, price_desc, our_picks or trending (the site's eight sorts). */
  sort?: HallmarkSort;
  /** Page, from 1 (up to 100). */
  page?: number;
  /** Items per page, 1 to 99 (default 99, the site's own page). */
  page_size?: number;
  /**
   * The site's own refinements: facets[].attribute to one options[].value or an array of values. Plain text, sent
   * unchanged (a value with a comma is one value).
   */
  filters?: HallmarkFilters;
  /** Minimum price in USD (a price band's min_price). */
  min_price?: number;
  /** Maximum price in USD (a price band's max_price). */
  max_price?: number;
  /** us (default): the US Hallmark store, prices in USD. */
  country?: HallmarkCountry;
}

export interface HallmarkSearchOptions extends HallmarkGridOptions {
  /** Keywords, or an item number, e.g. keepsake ornament. */
  query: string;
  [key: string]: unknown;
}

export interface HallmarkListingOptions extends HallmarkGridOptions {
  /** A listing path from categories, e.g. /sale/, /christmas/ or /ornaments/keepsake-ornaments/. */
  path?: string;
  /** Or a listing link, e.g. a categories url (its own filters, price band and sort are kept unless you send your own). */
  url?: string;
  [key: string]: unknown;
}

/** One product: an item number or a product link. */
export interface HallmarkProductRef {
  /** A Hallmark item number: items[].pid of search or listing, or the code ending a product link (e.g. 5QXR8102). */
  pid?: string;
  /** Or a product link: a hallmark.com product page address ending in the item number (e.g. items[].url of search). */
  url?: string;
}

export interface HallmarkProductOptions extends HallmarkProductRef {
  /** us (default): the US Hallmark store, prices in USD. */
  country?: HallmarkCountry;
  [key: string]: unknown;
}

/** A US ZIP or a point; the site uses its own 120-mile radius (no radius option). */
export interface HallmarkPlaceOptions {
  /** A 5-digit US ZIP code (placed at its center point), e.g. 64108. */
  zip?: string;
  /** Or a point: latitude, with longitude. */
  latitude?: number;
  /** Or a point: longitude, with latitude. */
  longitude?: number;
  /** Page of 8 stores, from 1 (up to 10). */
  page?: number;
  /** us (default): the US Hallmark store, prices in USD. */
  country?: HallmarkCountry;
}

export interface HallmarkStoresOptions extends HallmarkPlaceOptions {
  [key: string]: unknown;
}

export interface HallmarkStoreAvailabilityOptions extends HallmarkPlaceOptions, HallmarkProductRef {
  [key: string]: unknown;
}

export interface HallmarkReviewsOptions extends HallmarkProductRef {
  /** newest (default), rating_desc, rating_asc or most_helpful. */
  sort?: HallmarkReviewSort;
  /** Page of 4 reviews, from 1 (up to 250). */
  page?: number;
  /** us (default): the US Hallmark store, prices in USD. */
  country?: HallmarkCountry;
  [key: string]: unknown;
}

export interface HallmarkSuggestionsOptions {
  /** What has been typed so far, e.g. snoopy. */
  query: string;
  /** us (default): the US Hallmark store, prices in USD. */
  country?: HallmarkCountry;
  [key: string]: unknown;
}

export interface HallmarkCategoriesOptions {
  /** us (default): the US Hallmark store, prices in USD. */
  country?: HallmarkCountry;
  [key: string]: unknown;
}

export class HallmarkNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, timeout = HALLMARK_TIMEOUT): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/hallmark/${path}`, options, undefined, timeout);
  }

  /**
   * Hallmark keyword search with the site's eight sorts, up to 99 per page (99 by default), filters in the site's own
   * shape and min_price / max_price: the total, has_more, facets with the site's counts, price bands and items with
   * the price and was price as shown and units_available_online (the site's own figure). The site sends some keywords
   * to a listing page: redirected_to names it and the items are that page's, with your sort, filters and page
   * applied; an item number goes straight to its product (product). Costs 1 credit.
   */
  async search(options: HallmarkSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * The items of one listing page (a category, collection or theme page, /sale/, a pre-order listing such as new
   * Keepsake Ornaments) by path or link, with the same filters, sorts and paging as search. A path that is not a
   * listing is a charged 404. Costs 1 credit.
   */
  async listing(options: HallmarkListingOptions): Promise<Record<string, unknown>> {
    return this.post("listing", options);
  }

  /**
   * One product by item number or link: price, was price and the site's own discount_percent as shown,
   * units_available_online and low_stock_message (the site's own figures, e.g. Only 2 left), availability flags,
   * pre-order, delivery options with their estimates, specs, rating and review count. Member prices are not offered.
   * A dead item number is a charged 404. Costs 1 credit.
   */
  async product(options: HallmarkProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * Hallmark stores (most are independently owned Gold Crown stores) near a US ZIP or a point, 8 per page, nearest
   * first, within the site's own radius (radius_miles, 120 miles; there is no radius option): address, distance, the
   * store's published business phone, the site's weekly hours as given and the store_pickup / ship_to_store flags.
   * Costs 1 credit.
   */
  async stores(options: HallmarkStoresOptions): Promise<Record<string, unknown>> {
    return this.post("stores", options);
  }

  /**
   * One product's status at the stores near a US ZIP or a point, 8 stores per page, as the site's store picker shows
   * it (product {status, label, in_stock}: In stock, Out of stock, Ships to store with its dates, Call for
   * availability, the site's own low-stock words): no unit counts per store. An item number the store picker does not
   * know gets no answer from it (an uncharged error). Costs 1 credit.
   */
  async storeAvailability(options: HallmarkStoreAvailabilityOptions): Promise<Record<string, unknown>> {
    return this.post("store-availability", options);
  }

  /**
   * One product's reviews as its review list shows them, 4 per page (the site's own page size), newest first or
   * sorted by rating or helpfulness: rating, title, text, date, bought_for, helpful votes, photo count. Reviewer names
   * are never returned. A dead item number is a charged 404. Costs 1 credit.
   */
  async reviews(options: HallmarkReviewsOptions): Promise<Record<string, unknown>> {
    return this.post("reviews", options);
  }

  /** The search box's suggestions: phrases, products, categories, brands and popular searches. Costs 1 credit. */
  async suggestions(options: HallmarkSuggestionsOptions): Promise<Record<string, unknown>> {
    return this.post("suggestions", options);
  }

  /** The site menu: sections, their headed groups and links, each with a path or url for listing. Costs 1 credit. */
  async categories(options: HallmarkCategoriesOptions = {}): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }
}
