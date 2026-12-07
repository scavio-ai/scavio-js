import type { Scavio } from "../client.js";

// Disney Store (disneystore.com, the US store; 7 endpoints). US only, prices in USD: country takes "us" only. Every
// option and its doc mirrors the API's own request schema; Scavio fetches the public Disney Store pages on request.
// price is the price as shown by Disney Store and was_price the struck original price shown next to it; Scavio
// computes no saving from them. Credits: 1 per call. The server enforces the value rules and the one-of rules (listing
// path or url; product, availability and reviews pid or url). filters is an object of filter name to one value or an
// array of values, sent unchanged (a value can contain a comma and is never split). Every call raises the request
// timeout to DISNEYSTORE_TIMEOUT and never lowers a longer client timeout. Failed calls and refused inputs are not
// charged; a not-found is charged.

/** Minimum request timeout (ms) for every disneystore call (a page of 48 can take about 30 seconds). */
export const DISNEYSTORE_TIMEOUT = 180_000;

/** us (default): the US Disney Store, prices in USD. */
export type DisneystoreCountry = "us";

/** The site's four sorts. Omitted: the site's default order. */
export type DisneystoreSort = "most_popular" | "newest" | "price_asc" | "price_desc";

/** The filter names the API takes. */
export type DisneystoreFilterName =
  | "product_type"
  | "character"
  | "franchise"
  | "movie_show"
  | "gender"
  | "age"
  | "size"
  | "brand"
  | "toys_by_age"
  | "department";

/**
 * Filters as name to one value or an array of values (up to 6 filters, up to 10 values each). Values come from an
 * answer's facets[].options[].value, e.g. { character: "Stitch", product_type: ["Plush", "Pajamas"] }. Sent unchanged:
 * a value with a comma (e.g. "Cars, Trains & RC Toys") is one value, never split.
 */
export type DisneystoreFilters = Partial<Record<DisneystoreFilterName, string | string[]>>;

/** Sorts, paging and filters shared by search and listing. */
export interface DisneystoreGridOptions {
  /** most_popular, newest, price_asc or price_desc (the site's four sorts). Omitted: the site's default order. */
  sort?: DisneystoreSort;
  /** Page, from 1 (up to 200). */
  page?: number;
  /** Items per page, 1 to 48 (default 24, the site's own page). */
  page_size?: number;
  /**
   * Filters as name to one value or an array of values: product_type, character, franchise, movie_show, gender, age,
   * size, brand, toys_by_age, department. Sent unchanged (a value with a comma is one value).
   */
  filters?: DisneystoreFilters;
  /** true: items the site marks as on sale only. */
  on_sale?: boolean;
  /** Minimum price in USD. */
  min_price?: number;
  /** Maximum price in USD. */
  max_price?: number;
  /** us (default): the US Disney Store, prices in USD. */
  country?: DisneystoreCountry;
}

export interface DisneystoreSearchOptions extends DisneystoreGridOptions {
  /** Keywords, e.g. lightsaber. */
  query: string;
  [key: string]: unknown;
}

export interface DisneystoreListingOptions extends DisneystoreGridOptions {
  /**
   * A listing path: a category from categories, a brand, character, franchise or movie page from suggestions (e.g.
   * /brands/loungefly/, /characters/disney/stitch/), or /sale/, e.g. /toys-plush/plush/.
   */
  path?: string;
  /**
   * Or a listing link, e.g. https://www.disneystore.com/sale/ (its own filters, price band and sort are kept unless you
   * send your own).
   */
  url?: string;
  [key: string]: unknown;
}

export interface DisneystoreItemOptions {
  /**
   * A Disney Store product id: items[].pid of search, an options[].values[].variant_id of product, or the number ending
   * a product link, e.g. 415131166349. Case-sensitive: a master id ends in M (e.g. 5201058381487M).
   */
  pid?: string;
  /** Or a Disney Store product link (items[].url). */
  url?: string;
  /** us (default): the US Disney Store, prices in USD. */
  country?: DisneystoreCountry;
  [key: string]: unknown;
}

export interface DisneystoreAvailabilityOptions extends DisneystoreItemOptions {
  /**
   * For a master id: the size / color to price, as product options[].attribute to values[].value, e.g. { size: "S" }.
   */
  options?: Record<string, string>;
}

export interface DisneystoreSuggestionsOptions {
  /** What has been typed so far, e.g. stitch. */
  query: string;
  /** us (default): the US Disney Store, prices in USD. */
  country?: DisneystoreCountry;
  [key: string]: unknown;
}

export interface DisneystoreCategoriesOptions {
  /** us (default): the US Disney Store, prices in USD. */
  country?: DisneystoreCountry;
  [key: string]: unknown;
}

export class DisneystoreNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, timeout = DISNEYSTORE_TIMEOUT): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/disneystore/${path}`, options, undefined, timeout);
  }

  /**
   * Disney Store keyword search with the site's four sorts, up to 48 per page (24 by default), filters, on_sale and
   * min_price / max_price: the total, has_more, facets, the price range and items with the price and was price as
   * shown. The site sends some keywords to a character, brand or category page: redirected_to names it and the items
   * are that page's, with your sort, filters and page kept; product is set when the keyword goes straight to one
   * product. Costs 1 credit.
   */
  async search(options: DisneystoreSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * The items of one listing page (a category, brand, character, franchise or movie page, or /sale/) by path or link,
   * with the same filters, sorts and paging as search. A path the site sends elsewhere answers with redirected_to; a
   * path that is not a listing is a charged 404. Costs 1 credit.
   */
  async listing(options: DisneystoreListingOptions): Promise<Record<string, unknown>> {
    return this.post("listing", options);
  }

  /**
   * One product by pid (case-sensitive; a master id ends in M) or link: price and was price as shown, badges,
   * breadcrumbs, every size and color with its variant id and price, details, features, safety warnings, images, the
   * rating and the maximum quantity. A dead id is a charged 404. Costs 1 credit.
   */
  async product(options: DisneystoreItemOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * Price and stock flags of one product or variant as the product page itself loads them: price, was price, the date
   * the shown price ends (e.g. a sale's end date), available, sold out, low stock, pre-order and back-order flags, the
   * maximum quantity and the promotion text as shown. Stock is flags only: the site shows no unit counts. For a master
   * id send options (e.g. { size: "M" }) or a variant id. A dead id is an uncharged 502 (check it with product).
   * Costs 1 credit.
   */
  async availability(options: DisneystoreAvailabilityOptions): Promise<Record<string, unknown>> {
    return this.post("availability", options);
  }

  /**
   * The search box's suggestions: terms (a term of kind listing goes to listing with its path) and products.
   * Costs 1 credit.
   */
  async suggestions(options: DisneystoreSuggestionsOptions): Promise<Record<string, unknown>> {
    return this.post("suggestions", options);
  }

  /**
   * The newest reviews of one product, up to 8 (the first page the product page shows; older reviews are not
   * offered), with the totals, the average and the rating breakdown. No reviewer names, nicknames or locations;
   * customer photo links are kept. A dead id is a charged 404. Costs 1 credit.
   */
  async reviews(options: DisneystoreItemOptions): Promise<Record<string, unknown>> {
    return this.post("reviews", options);
  }

  /** The site menu: sections with their links, each with a path for listing. Costs 1 credit. */
  async categories(options: DisneystoreCategoriesOptions = {}): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }
}
