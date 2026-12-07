import type { Scavio } from "../client.js";

// Currys (currys.co.uk, GBP, and currys.ie, EUR): 7 endpoints. Every option and its doc mirrors the API's own
// request schema; Scavio fetches the public page on request. Was prices and save texts are returned verbatim as
// shown by Currys. No delivery options or store stock. The server enforces the value rules and the one-of rules.
// Every call raises the request timeout to CURRYS_TIMEOUT and never lowers a longer client timeout. Failed calls
// and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every currys call. */
export const CURRYS_TIMEOUT = 180_000;

export interface CurrysSearchOptions {
  /** Keywords, as typed in the Currys search box. */
  query: string;
  /** gb (default; currys.co.uk, GBP) or ie (currys.ie, EUR). */
  country?: "gb" | "ie";
  /** best_match, price_asc, price_desc, rating (customer rating) or newest. Without it: the site's own order. */
  sort?: "best_match" | "price_asc" | "price_desc" | "rating" | "newest";
  /** Page (1-200). */
  page?: number;
  /** Products per page: 20 (default), 30 or 50. */
  page_size?: 20 | 30 | 50;
  /** A brand as the brand facet writes it (facets[] key by-brand, values[].value, e.g. SAMSUNG). */
  brand?: string;
  /** A product type as the type facet writes it (facets[] key type, values[].value). */
  type?: string;
  /** Customer rating of at least this many stars (1-5). */
  min_rating?: number;
  /** Lowest price in the market's currency (GBP / EUR). */
  price_min?: number | string;
  /** Highest price in the market's currency (GBP / EUR). */
  price_max?: number | string;
  /**
   * Other facet values: {param, value} from facets[].param and facets[].values[].value (e.g. {param: "searchFilter14",
   * value: "8 kg"}), one value per facet, at most 6.
   */
  filters?: Array<{ param: string; value: string }>;
  [key: string]: unknown;
}

export interface CurrysCategoryOptions {
  /**
   * A listing path (categories groups[].categories[].path, search facets browse-by-category values[].value) or a
   * currys.co.uk / currys.ie listing link. Brand pages (/tv-and-audio/televisions/tvs/sony) and deal pages (/epic-
   * deals/tvs-epic-deals) work too.
   */
  category: string;
  /** gb (default; currys.co.uk, GBP) or ie (currys.ie, EUR). */
  country?: "gb" | "ie";
  /** best_match, price_asc, price_desc, rating (customer rating) or newest. Without it: the site's own order. */
  sort?: "best_match" | "price_asc" | "price_desc" | "rating" | "newest";
  /** Page (1-200). */
  page?: number;
  /** Products per page: 20 (default), 30 or 50. */
  page_size?: 20 | 30 | 50;
  /** A brand as the brand facet writes it (facets[] key by-brand, values[].value, e.g. SAMSUNG). */
  brand?: string;
  /** A product type as the type facet writes it (facets[] key type, values[].value). */
  type?: string;
  /** Customer rating of at least this many stars (1-5). */
  min_rating?: number;
  /** Lowest price in the market's currency (GBP / EUR). */
  price_min?: number | string;
  /** Highest price in the market's currency (GBP / EUR). */
  price_max?: number | string;
  /**
   * Other facet values: {param, value} from facets[].param and facets[].values[].value (e.g. {param: "searchFilter14",
   * value: "8 kg"}), one value per facet, at most 6.
   */
  filters?: Array<{ param: string; value: string }>;
  [key: string]: unknown;
}

export interface CurrysProductOptions {
  /** An 8-digit Currys product id (items[].id). id or url is required. */
  id?: string | number;
  /** A currys.co.uk or currys.ie product link, instead of id (the link decides the market). */
  url?: string;
  /** gb (default; currys.co.uk, GBP) or ie (currys.ie, EUR). */
  country?: "gb" | "ie";
  [key: string]: unknown;
}

export interface CurrysReviewsOptions {
  /** An 8-digit Currys product id. id or url is required. */
  id?: string | number;
  /** A currys.co.uk or currys.ie product link, instead of id. */
  url?: string;
  /** gb (default; currys.co.uk, GBP) or ie (currys.ie, EUR). */
  country?: "gb" | "ie";
  /** newest (default), highest_rating or lowest_rating. */
  sort?: "newest" | "highest_rating" | "lowest_rating";
  /** Page (1-500). */
  page?: number;
  /** Reviews per page: 20 (default) or 50. */
  page_size?: 20 | 50;
  [key: string]: unknown;
}

export interface CurrysStoresOptions {
  /** Latitude in decimal degrees. */
  lat: number | string;
  /** Longitude in decimal degrees. */
  lng: number | string;
  /** gb (default; currys.co.uk, GBP) or ie (currys.ie, EUR). */
  country?: "gb" | "ie";
  [key: string]: unknown;
}

export interface CurrysSuggestionsOptions {
  /** What a visitor has typed in the search box. */
  query: string;
  /** gb (default; currys.co.uk, GBP) or ie (currys.ie, EUR). */
  country?: "gb" | "ie";
  [key: string]: unknown;
}

export interface CurrysCategoriesOptions {
  /** gb (default; currys.co.uk, GBP) or ie (currys.ie, EUR). */
  country?: "gb" | "ie";
  [key: string]: unknown;
}

export class CurrysNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, timeout = CURRYS_TIMEOUT): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/currys/${path}`, options, undefined, timeout);
  }

  /**
   * Search products on Currys (currys.co.uk, Great Britain, GBP) or Currys Ireland (currys.ie, EUR), chosen with
   * country. Costs 2 credits.
   */
  async search(options: CurrysSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * A product listing on Currys (currys.co.uk, Great Britain, GBP) or Currys Ireland (currys.ie, EUR), chosen with
   * country. Costs 1 credit.
   */
  async category(options: CurrysCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * One product on Currys (currys.co.uk, Great Britain, GBP) or Currys Ireland (currys.ie, EUR), chosen with country.
   * Costs 1 credit.
   */
  async product(options: CurrysProductOptions = {}): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * A product's public customer reviews on Currys (currys.co.uk, Great Britain, GBP) or Currys Ireland (currys.ie,
   * EUR), chosen with country. Costs 1 credit.
   */
  async reviews(options: CurrysReviewsOptions = {}): Promise<Record<string, unknown>> {
    return this.post("reviews", options);
  }

  /** Currys stores near a point. Costs 1 credit. */
  async stores(options: CurrysStoresOptions): Promise<Record<string, unknown>> {
    return this.post("stores", options);
  }

  /**
   * The search box's suggestions on Currys (currys.co.uk, Great Britain, GBP) or Currys Ireland (currys.ie, EUR),
   * chosen with country. Costs 1 credit.
   */
  async suggestions(options: CurrysSuggestionsOptions): Promise<Record<string, unknown>> {
    return this.post("suggestions", options);
  }

  /**
   * The category menu of Currys (currys.co.uk, Great Britain, GBP) or Currys Ireland (currys.ie, EUR), chosen with
   * country. Costs 1 credit.
   */
  async categories(options: CurrysCategoriesOptions = {}): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }
}
