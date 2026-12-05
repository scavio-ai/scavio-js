import type { Scavio } from "../client.js";

// StockX (stockx.com, the resale marketplace for sneakers, apparel, collectibles, trading cards and electronics; US
// market only, US dollars): 6 endpoints. Every option and its doc mirrors the API's own request schema; Scavio
// fetches the public page on request. Lowest ask, highest bid, last sale, ask counts per shipping speed, the price
// with StockX's processing fee and the annual, 90-day and 72-hour figures are returned as shown by StockX; no
// seller or buyer data. The server enforces the value rules and the one-of rules. Every call raises the request
// timeout to STOCKX_TIMEOUT and never lowers a longer client timeout. Failed calls and refused inputs are not
// charged; a not-found is charged.

/** Minimum request timeout (ms) for every stockx call. */
export const STOCKX_TIMEOUT = 180_000;

export interface StockXSearchOptions {
  /** Keywords or a style id, as typed in the StockX search box. */
  query: string;
  /** featured (default), most_active, lowest_ask or release_date (newest release date first, as StockX orders it). */
  sort?: "featured" | "most_active" | "lowest_ask" | "release_date";
  /** Page (1-25), 40 results per page; StockX lists up to 1,000 results per listing. */
  page?: number;
  /** A StockX category slug (filters.categories[].slug, e.g. sneakers, t-shirts, trading-cards). */
  category?: string;
  /** One or more StockX brand slugs (filters.brands[].slug, e.g. nike, adidas; array or comma-separated). */
  brand?: string | string[];
  /** One or more of men, women, unisex, kids. */
  gender?: string | string[];
  /** One or more of new, new_other, used (StockX's New & Verified, New - Other and Used). */
  condition?: string | string[];
  /** One or more StockX color values (filters.colors[].value, e.g. black, white, multi). */
  color?: string | string[];
  /** true: only items whose lowest ask StockX shows below retail. */
  below_retail?: boolean;
  /** true: StockX's Available Now filter. */
  available_now?: boolean;
  /** true: StockX's Xpress Ship filter. */
  xpress_ship?: boolean;
  /** Lowest ask from (US dollars). */
  price_min?: number;
  /** Lowest ask up to (US dollars). */
  price_max?: number;
  /** men, women, youth (kids' C / Y sizes), apparel_men, apparel_women or apparel_youth. */
  size_type?: "men" | "women" | "youth" | "apparel_men" | "apparel_women" | "apparel_youth";
  /** With size_type: only these sizes; results become one row per size (variant_id, size) with that size's numbers. */
  sizes?: string | Array<string | number>;
  [key: string]: unknown;
}

export interface StockXProductOptions {
  /** A StockX product url key (items[].url_key). */
  url_key?: string;
  /** A stockx.com product link, instead of url_key. */
  url?: string;
  [key: string]: unknown;
}

export interface StockXMarketOptions {
  /** A StockX product url key (items[].url_key). */
  url_key?: string;
  /** A stockx.com product link, instead of url_key. */
  url?: string;
  /**
   * The product's style id (product.style_id). Needs size_type. With url_key too, url_key says which product (2
   * credits instead of 4).
   */
  style_id?: string;
  /**
   * men, women, youth, apparel_men, apparel_women or apparel_youth. Required with style_id; with url_key alone it
   * comes from the product.
   */
  size_type?: "men" | "women" | "youth" | "apparel_men" | "apparel_women" | "apparel_youth";
  /**
   * Only these sizes (StockX labels such as US M 10, or bare numbers for men / women). Default: every size of the
   * product for the size type.
   */
  sizes?: string | Array<string | number>;
  [key: string]: unknown;
}

export interface StockXCategoryOptions {
  /**
   * A StockX category slug (filters.categories[].slug, e.g. sneakers, apparel, t-shirts) or a stockx.com/category
   * link.
   */
  category: string;
  /** featured (default), most_active, lowest_ask or release_date (newest release date first, as StockX orders it). */
  sort?: "featured" | "most_active" | "lowest_ask" | "release_date";
  /** Page (1-25), 40 results per page; StockX lists up to 1,000 results per listing. */
  page?: number;
  /** One or more StockX brand slugs (filters.brands[].slug, e.g. nike, adidas; array or comma-separated). */
  brand?: string | string[];
  /** One or more of men, women, unisex, kids. */
  gender?: string | string[];
  /** One or more of new, new_other, used (StockX's New & Verified, New - Other and Used). */
  condition?: string | string[];
  /** One or more StockX color values (filters.colors[].value, e.g. black, white, multi). */
  color?: string | string[];
  /** true: only items whose lowest ask StockX shows below retail. */
  below_retail?: boolean;
  /** true: StockX's Available Now filter. */
  available_now?: boolean;
  /** true: StockX's Xpress Ship filter. */
  xpress_ship?: boolean;
  /** Lowest ask from (US dollars). */
  price_min?: number;
  /** Lowest ask up to (US dollars). */
  price_max?: number;
  /** men, women, youth (kids' C / Y sizes), apparel_men, apparel_women or apparel_youth. */
  size_type?: "men" | "women" | "youth" | "apparel_men" | "apparel_women" | "apparel_youth";
  /** With size_type: only these sizes; results become one row per size (variant_id, size) with that size's numbers. */
  sizes?: string | Array<string | number>;
  [key: string]: unknown;
}

export interface StockXBrandOptions {
  /** A StockX brand slug (filters.brands[].slug, e.g. nike, new-balance) or a stockx.com/brands link. */
  brand: string;
  /** featured (default), most_active, lowest_ask or release_date (newest release date first, as StockX orders it). */
  sort?: "featured" | "most_active" | "lowest_ask" | "release_date";
  /** Page (1-25), 40 results per page; StockX lists up to 1,000 results per listing. */
  page?: number;
  /** A StockX category slug (filters.categories[].slug, e.g. sneakers, t-shirts, trading-cards). */
  category?: string;
  /** One or more of men, women, unisex, kids. */
  gender?: string | string[];
  /** One or more of new, new_other, used (StockX's New & Verified, New - Other and Used). */
  condition?: string | string[];
  /** One or more StockX color values (filters.colors[].value, e.g. black, white, multi). */
  color?: string | string[];
  /** true: only items whose lowest ask StockX shows below retail. */
  below_retail?: boolean;
  /** true: StockX's Available Now filter. */
  available_now?: boolean;
  /** true: StockX's Xpress Ship filter. */
  xpress_ship?: boolean;
  /** Lowest ask from (US dollars). */
  price_min?: number;
  /** Lowest ask up to (US dollars). */
  price_max?: number;
  /** men, women, youth (kids' C / Y sizes), apparel_men, apparel_women or apparel_youth. */
  size_type?: "men" | "women" | "youth" | "apparel_men" | "apparel_women" | "apparel_youth";
  /** With size_type: only these sizes; results become one row per size (variant_id, size) with that size's numbers. */
  sizes?: string | Array<string | number>;
  [key: string]: unknown;
}

export interface StockXFiltersOptions {
  /** A category slug: its filters and counts. Without it: the whole catalogue. */
  category?: string;
  [key: string]: unknown;
}

export class StockXNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, timeout = STOCKX_TIMEOUT): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/stockx/${path}`, options, undefined, timeout);
  }

  /**
   * Search StockX by keywords or a style id, with sort (featured, most_active, lowest_ask, release_date) and page.
   * Costs 2 credits.
   */
  async search(options: StockXSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /** One StockX product's catalogue by url key or stockx.com link. Costs 2 credits. */
  async product(options: StockXProductOptions = {}): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * Per-size market numbers of one StockX product for one size type (men, women, youth or apparel), as shown by
   * StockX. Costs 2 credits with style_id (with or without url_key); 4 with url_key or url alone (the product page is
   * read first); a size ladder that runs past StockX's first page of 40 rows adds 2.
   */
  async market(options: StockXMarketOptions = {}): Promise<Record<string, unknown>> {
    return this.post("market", options);
  }

  /** One StockX category's listing by slug. Costs 2 credits. */
  async category(options: StockXCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /** One brand's StockX listing by slug. Costs 2 credits. */
  async brand(options: StockXBrandOptions): Promise<Record<string, unknown>> {
    return this.post("brand", options);
  }

  /** The filters StockX offers, with its counts, for the whole catalogue or one category. Costs 2 credits. */
  async filters(options: StockXFiltersOptions = {}): Promise<Record<string, unknown>> {
    return this.post("filters", options);
  }
}
