import type { Scavio } from "../client.js";

// Build-A-Bear Workshop (buildabear.com, the US store; 7 endpoints). Prices in USD: country takes "us" only. Every
// option and its doc mirrors the API's own request schema; Scavio fetches the public page on request. price is the
// price as shown by Build-A-Bear and was_price a struck list price shown next to it; Scavio computes no saving from
// them. Credits: 1 per call. The server enforces the value rules and the one-of rules (listing path or url; product
// pid or url; stores zip or latitude + longitude; storeAvailability pid or url plus zip or latitude + longitude).
// filters is an object of the site's own refinement ids (facets[].attribute) to one value or an array of values, sent
// unchanged (a value can contain a comma and is never split). Reviews are not available. Every call raises the
// request timeout to BUILDABEAR_TIMEOUT and never lowers a longer client timeout. Failed calls and refused inputs are
// not charged; a not-found is charged.

/** Minimum request timeout (ms) for every buildabear call (a page of 48 can take 20 seconds or more). */
export const BUILDABEAR_TIMEOUT = 180_000;

/** us (default): the US Build-A-Bear store, prices in USD. */
export type BuildabearCountry = "us";

/** The site's six sorts. Omitted: the site's default order. */
export type BuildabearSort = "best_match" | "best_sellers" | "newest" | "alphabetical" | "price_desc" | "price_asc";

/** Miles: 15, 30 (default) or 50, the store picker's own options. */
export type BuildabearRadius = 15 | 30 | 50;

/**
 * The site's own refinements: facets[].attribute of an answer (e.g. color, filtersAnimal) to one options[].value or
 * an array of values (several values of one attribute match any of them; up to 8 attributes, up to 10 values each),
 * e.g. { color: "Pink", filtersAnimal: ["Teddy Bears", "Bunnies"] }. Sent unchanged: a value with a comma is one
 * value, never split.
 */
export type BuildabearFilters = Record<string, string | string[]>;

/** Sorts, paging, filters and price range shared by search and listing. */
export interface BuildabearGridOptions {
  /** best_match, best_sellers, newest, alphabetical, price_desc or price_asc (the site's six sorts). */
  sort?: BuildabearSort;
  /** Page, from 1 (up to 100). */
  page?: number;
  /** Items per page, 1 to 48 (default 12, the site's own page). */
  page_size?: number;
  /**
   * The site's own refinements: facets[].attribute to one options[].value or an array of values. Sent unchanged (a
   * value with a comma is one value).
   */
  filters?: BuildabearFilters;
  /** Minimum price in USD (a price band's min_price). */
  min_price?: number;
  /** Maximum price in USD (a price band's max_price). */
  max_price?: number;
  /** us (default): the US Build-A-Bear store, prices in USD. */
  country?: BuildabearCountry;
}

export interface BuildabearSearchOptions extends BuildabearGridOptions {
  /** Keywords, e.g. unicorn. */
  query: string;
  [key: string]: unknown;
}

export interface BuildabearListingOptions extends BuildabearGridOptions {
  /** A listing path from categories, e.g. /stuffed-animals, /sale, /new-arrivals or /stuffed-animals/shop-by-character/stitch. */
  path?: string;
  /**
   * Or a listing link, e.g. https://www.buildabear.com/sale (its own filters, price band and sort are kept unless you
   * send your own).
   */
  url?: string;
  [key: string]: unknown;
}

export interface BuildabearProductOptions {
  /**
   * A Build-A-Bear product id as a string (keep the leading zeros): items[].pid of search or listing, or the id ending
   * a product link, e.g. 028682. A gift set id joins several ids with underscores (e.g. 35078_35060).
   */
  pid?: string;
  /** Or a product link, e.g. https://www.buildabear.com/disney-stitch-plush/028682.html. */
  url?: string;
  /** us (default): the US Build-A-Bear store, prices in USD. */
  country?: BuildabearCountry;
  [key: string]: unknown;
}

/** A US ZIP or a point, with the store picker's radius. */
export interface BuildabearPlaceOptions {
  /** A 5-digit US ZIP code (placed at its center point), e.g. 63103. */
  zip?: string;
  /** Or a point: latitude (e.g. 43.6532 for Toronto), with longitude. */
  latitude?: number;
  /** Or a point: longitude (e.g. -79.3832), with latitude. */
  longitude?: number;
  /** Miles: 15, 30 (default) or 50, the store picker's own options. */
  radius?: BuildabearRadius;
  /** us (default): the US Build-A-Bear store, prices in USD. */
  country?: BuildabearCountry;
}

export interface BuildabearStoresOptions extends BuildabearPlaceOptions {
  [key: string]: unknown;
}

export interface BuildabearStoreAvailabilityOptions extends BuildabearPlaceOptions {
  /** A Build-A-Bear product id as a string (keep the leading zeros), e.g. 028682; a gift set id for the set. */
  pid?: string;
  /** Or a product link, e.g. https://www.buildabear.com/disney-stitch-plush/028682.html. */
  url?: string;
  [key: string]: unknown;
}

export interface BuildabearSuggestionsOptions {
  /** What has been typed so far, e.g. stitch. */
  query: string;
  /** us (default): the US Build-A-Bear store, prices in USD. */
  country?: BuildabearCountry;
  [key: string]: unknown;
}

export interface BuildabearCategoriesOptions {
  /** us (default): the US Build-A-Bear store, prices in USD. */
  country?: BuildabearCountry;
  [key: string]: unknown;
}

export class BuildabearNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, timeout = BUILDABEAR_TIMEOUT): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/buildabear/${path}`, options, undefined, timeout);
  }

  /**
   * Build-A-Bear keyword search with the site's six sorts, up to 48 per page (12 by default), filters in the site's
   * own shape and min_price / max_price: the total, has_more, facets (the site shows no counts), price bands and items
   * with the price and was price as shown. The site sends some keywords (a character or collection) to its listing
   * page: redirected_to names it and the items are that page's, with your sort, filters and page applied; product is
   * set when the keyword goes straight to one product. Costs 1 credit.
   */
  async search(options: BuildabearSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * The items of one listing page (a category, character or collection page, /new-arrivals or /sale) by path or link,
   * with the same filters, sorts and paging as search. A path that is not a listing is a charged 404. Costs 1 credit.
   */
  async listing(options: BuildabearListingOptions): Promise<Record<string, unknown>> {
    return this.post("listing", options);
  }

  /**
   * One product by pid (keep the leading zeros; a gift set id joins ids with underscores) or link: price and was price
   * as shown, availability, the in-store pickup flags, UPC, promotions, the parts of a gift set (bundle_items), the
   * average rating, breadcrumbs, FAQs and images. No unit counts are shown by the site. A dead id is a charged 404.
   * Costs 1 credit.
   */
  async product(options: BuildabearProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * Build-A-Bear Workshop locations near a US ZIP or a point (15, 30 or 50 miles): address, the workshop's published
   * business phone, hours as the dated list of days the site shows (as given; it can lag) and the build_party flag.
   * The US store's finder also lists Canadian workshops (country says which). Costs 1 credit.
   */
  async stores(options: BuildabearStoresOptions): Promise<Record<string, unknown>> {
    return this.post("stores", options);
  }

  /**
   * Which workshops near a US ZIP or a point have one product, as the site's store picker shows it: yes or no per
   * workshop only, no unit counts (in_stock_at with each workshop's details, not_in_stock_at). Costs 1 credit.
   */
  async storeAvailability(options: BuildabearStoreAvailabilityOptions): Promise<Record<string, unknown>> {
    return this.post("store-availability", options);
  }

  /** The search box's suggestions: a did-you-mean spelling when the site offers one, and products. Costs 1 credit. */
  async suggestions(options: BuildabearSuggestionsOptions): Promise<Record<string, unknown>> {
    return this.post("suggestions", options);
  }

  /** The site menu: sections with their categories, each with a path for listing. Costs 1 credit. */
  async categories(options: BuildabearCategoriesOptions = {}): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }
}
