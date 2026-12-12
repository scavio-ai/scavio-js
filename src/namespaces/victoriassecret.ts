import type { Scavio } from "../client.js";

// Victoria's Secret and PINK (victoriassecret.com, 5 endpoints). Every option and its doc mirrors the API's own request
// schema; Scavio fetches the public page on request. PINK is the same site: brand vs (Victoria's Secret, the default)
// or pink (PINK) on search, category and categories. Markets: us (default), ca and de, each in its own currency (USD,
// CAD, EUR), on search, product and category; categories is the US main menu and stores is US only. Prices are as
// shown by Victoria's Secret in the market's currency: the price it asks now and the original price it shows next to
// a sale price. Savings are never computed. Every method raises the request timeout to VICTORIASSECRET_TIMEOUT and
// never lowers a longer client timeout. Credits: 1 per call. Failed calls and refused inputs are not charged; a
// not-found is charged.

/** Minimum request timeout (ms) for every method (2 to 10 s is usual; allow 60 s). */
export const VICTORIASSECRET_TIMEOUT = 60_000;

/** vs (Victoria's Secret, the default) or pink (PINK). */
export type VictoriassecretBrand = "vs" | "pink";

/** The store's market: us (default, USD), ca (CAD) or de (EUR). */
export type VictoriassecretCountry = "us" | "ca" | "de";

/** search: the site's five sorts (default: its own relevance). */
export type VictoriassecretSearchSort = "relevance" | "price_desc" | "price_asc" | "rating" | "newest";

/** category: the site's seven sorts (default recommended). */
export type VictoriassecretCategorySort =
  | "recommended"
  | "top_rated"
  | "best_sellers"
  | "price_desc"
  | "price_asc"
  | "newest"
  | "sale";

/**
 * The site's own filters: {facet id: value or [values]} from facets[].id and facets[].options[].value of an answer,
 * e.g. { sizes: "34D" }. Several values of one facet match any of them.
 */
export type VictoriassecretFilters = Record<string, string | string[]>;

export interface VictoriassecretSearchOptions {
  /** Words typed into the site's search box, e.g. push up bra. */
  query: string;
  /** vs (Victoria's Secret, the default) or pink (PINK). */
  brand?: VictoriassecretBrand;
  /** us (default), ca or de. Prices come in that market's currency. */
  country?: VictoriassecretCountry;
  /** relevance, price_desc, price_asc, rating or newest (default: the site's own relevance). */
  sort?: VictoriassecretSearchSort;
  /** The site's own filters: facets[].id to one facets[].options[].value or an array of them, as returned. */
  filters?: VictoriassecretFilters;
  /** next_page_token of the previous answer, for the next page (same query, brand, country, sort and filters). */
  page_token?: string;
  [key: string]: unknown;
}

/** Send id or url. */
export interface VictoriassecretProductOptions {
  /** items[].id of search or category, the number in a product link, e.g. "5000000002". */
  id?: string | number;
  /** A product link of victoriassecret.com (items[].url of search or category); its market is read from it. */
  url?: string;
  /** us (default), ca or de. */
  country?: VictoriassecretCountry;
  [key: string]: unknown;
}

/** Send id or url, not both. */
export interface VictoriassecretCategoryOptions {
  /** A listing id as categories gives it (categories[].id), e.g. "c7a41272-69c9-4233-88f1-b76770be9149". */
  id?: string;
  /** A listing link of victoriassecret.com (categories[].url); its market and brand are read from it. */
  url?: string;
  /** vs (Victoria's Secret, the default) or pink (PINK). */
  brand?: VictoriassecretBrand;
  /** us (default), ca or de. */
  country?: VictoriassecretCountry;
  /** recommended, top_rated, best_sellers, price_desc, price_asc, newest or sale (default recommended). */
  sort?: VictoriassecretCategorySort;
  /** The site's own filters: facets[].id to one facets[].options[].value or an array of them, as returned. */
  filters?: VictoriassecretFilters;
  /** sections[].id of an earlier answer: more items of that section, with offset. */
  section_id?: string;
  /** With section_id: the position to start at (next_offset of that section), 0 to 5000. */
  offset?: number;
  [key: string]: unknown;
}

export interface VictoriassecretCategoriesOptions {
  /** vs (Victoria's Secret, the default) or pink (PINK). */
  brand?: VictoriassecretBrand;
  [key: string]: unknown;
}

/** Send query, or latitude and longitude. */
export interface VictoriassecretStoresOptions {
  /** A US ZIP code or a place such as "Chicago, IL". */
  query?: string;
  /** With longitude, instead of query, e.g. 34.0522. */
  latitude?: number;
  /** With latitude, instead of query, e.g. -118.2437. */
  longitude?: number;
  [key: string]: unknown;
}

export class VictoriassecretNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/victoriassecret/${path}`, options, undefined, VICTORIASSECRET_TIMEOUT);
  }

  /**
   * What Victoria's Secret finds for the words typed, for Victoria's Secret or PINK: up to 100 items a page with the
   * site's total, rating and review count, its filters with counts (category, size, style, price, sub-brand,
   * collection, lining, color, rating) and its five sorts. A filter value the site did not apply comes back in
   * unmatched_filters. In ca and de a price sort follows the site's US prices (the answer says so). Usually takes 2
   * to 10 s; allow 60 s. Costs 1 credit.
   */
  async search(options: VictoriassecretSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One product of Victoria's Secret or PINK by its id or link: every style, color and size with the price asked now,
   * the original price during a sale, the site's status and availability per size, the size's online stock figure as
   * the site's data carries it, the site's own callouts, band and cup sizes, description, fabric and images. Rating
   * and reviews are not on the product (rating and review_count come with search and category). A product the site
   * does not have is a charged 404. Usually takes 2 to 10 s; allow 60 s. Costs 1 credit.
   */
  async product(options: VictoriassecretProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * One listing of Victoria's Secret or PINK by its id or link, such as push-up bras, new arrivals or sale: its
   * sections with their totals and up to 100 items each, the site's filters and its seven sorts; more of one section
   * with section_id and offset. A listing the site does not have is a charged 404. Usually takes 2 to 10 s; allow
   * 60 s. Costs 1 credit.
   */
  async category(options: VictoriassecretCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * The main menu of Victoria's Secret or PINK on the US store: its sections and every listing link with the id to
   * send to category (the ids work in ca and de too, where the site carries that listing). Usually takes 2 to 10 s;
   * allow 60 s. Costs 1 credit.
   */
  async categories(options: VictoriassecretCategoriesOptions = {}): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }

  /**
   * The Victoria's Secret and PINK stores near a US ZIP code, a place or a point, nearest first (up to 15): name,
   * banner, address, published phone, distance in miles, map point, weekly hours, what the store carries and its
   * services. Usually takes 2 to 10 s; allow 60 s. Costs 1 credit.
   */
  async stores(options: VictoriassecretStoresOptions): Promise<Record<string, unknown>> {
    return this.post("stores", options);
  }
}
