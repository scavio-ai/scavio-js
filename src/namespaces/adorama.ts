import type { Scavio } from "../client.js";

// Adorama (adorama.com, US, 3 endpoints). Every option and its doc mirrors the API's own request schema; Scavio fetches
// the public page on request. Store: United States (USD). Prices are in USD as shown by Adorama: the price it shows
// now and, when it shows one, the higher list price beside it, its sale end date and its mail-in rebate total. Savings
// are never computed. Stock is Adorama's own status and wording (In Stock, Backordered with its ships-in text, Pre
// Order Now with its date) with its flags for pickup at its New York City store; Adorama shows no unit counts. When
// Adorama refuses a request, the answer is an uncharged 502: try again in a little while. search raises the request
// timeout to ADORAMA_SEARCH_TIMEOUT, category and product to ADORAMA_TIMEOUT; a longer client timeout is never
// lowered. Credits: 1 per call. Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for search (3 to 20 s is usual, at times about a minute; allow 180 s). */
export const ADORAMA_SEARCH_TIMEOUT = 180_000;

/** Minimum request timeout (ms) for category and product (2 to 10 s is usual, at times about 25 s; allow 120 s). */
export const ADORAMA_TIMEOUT = 120_000;

/** us (the only store served; default). Prices are in USD. */
export type AdoramaCountry = "us";

/** search and category: Adorama's six sorts (default relevance, Adorama's own Relevancy order). */
export type AdoramaSort = "relevance" | "price_asc" | "price_desc" | "savings" | "newest" | "rating";

/**
 * Adorama's own filters, one value or a list per facet: {facet: value}. Facets and values are facets[].id and
 * facets[].options[].value of an answer (they differ by category: Brand, Price Range, Ratings & Reviews, Filter By, In
 * Store Pick Up, Discount, Lens Mount and more), e.g. { Brand: "Sony", "Lens Mount": "Sony E" } or
 * { Brand: ["Sony", "Sigma"] }. Up to 10 values a facet and 20 in all; values are matched without regard to case. A
 * value Adorama did not apply comes back in unmatched_filters.
 */
export type AdoramaFilters = Record<string, string | number | Array<string | number>>;

interface AdoramaListingOptions {
  /** us (the only store served; default). */
  country?: AdoramaCountry;
  /** relevance (default), price_asc, price_desc, savings, newest or rating. */
  sort?: AdoramaSort;
  /** Adorama's own filters, one value or a list per facet. */
  filters?: AdoramaFilters;
  /** Lowest price in whole USD (Adorama's own price range). */
  price_min?: number;
  /** Highest price in whole USD. */
  price_max?: number;
  /** The page of results, 24 items a page (default 1, up to 100). */
  page?: number;
}

export interface AdoramaSearchOptions extends AdoramaListingOptions {
  /** Words typed into Adorama's search box, e.g. sony a7 iv. */
  query: string;
  /** Search inside one category: a categories[].path of an answer (e.g. Photography/Cameras), or an Adorama /l/ link. */
  category?: string;
  /** all (default), new or used (Adorama's used and open-box items). */
  condition?: "all" | "new" | "used";
  [key: string]: unknown;
}

/** Send path or url. */
export interface AdoramaCategoryOptions extends AdoramaListingOptions {
  /** A category path as Adorama writes it: categories[].path or category_path[].path of an answer, e.g. "Photography/Cameras/Mirrorless-Cameras". */
  path?: string;
  /** An Adorama category link, e.g. https://www.adorama.com/l/Audio/Microphones. */
  url?: string;
  /** new (default, Adorama's own category view) or used. */
  condition?: "new" | "used";
  [key: string]: unknown;
}

/** Send sku or url. */
export interface AdoramaProductOptions {
  /** The item's Adorama SKU: items[].sku of search, or a variants[].sku (a used unit's SKU opens its group), e.g. "ISOA7M4". */
  sku?: string;
  /** An Adorama product page link, e.g. https://www.adorama.com/sony-alpha-a7-iv-mirrorless-camera-body-34mp-full-frame-4k/p/isoa7m4. */
  url?: string;
  /** us (the only store served; default). */
  country?: AdoramaCountry;
  [key: string]: unknown;
}

export class AdoramaNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, timeout: number): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/adorama/${path}`, options, undefined, timeout);
  }

  /**
   * What Adorama (adorama.com, the New York photo, video, audio and electronics store) finds for the words typed: 24
   * items a page with Adorama's total and its new / used split, price and list price, used items with their grade
   * range and unit count, stock status, pre-order and refurbished flags, rating and review count, rebate total and
   * badge. Narrow by condition (new or used), by category and by Adorama's own filters with counts (brand, price
   * range, rating, discount, NYC store pickup and the category's own specs such as lens mount or resolution); six
   * sorts. Words that are exactly an Adorama SKU open that product: the answer then holds that one item. A filter
   * value Adorama did not apply comes back in unmatched_filters. Usually takes 3 to 20 s, at times about a minute;
   * allow 180 s. Costs 1 credit.
   */
  async search(options: AdoramaSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options, ADORAMA_SEARCH_TIMEOUT);
  }

  /**
   * One Adorama category by its path or link (for example Photography/Cameras/Mirrorless-Cameras or
   * Audio/Microphones): 24 items a page with the same fields, filters, sorts and price range as search, new items by
   * default (Adorama's own category view) or used items, and the category's subcategories and parent for browsing. A
   * path Adorama does not know is a charged 404. Usually takes 2 to 10 s, at times about 25 s; allow 120 s. Costs 1
   * credit.
   */
  async category(options: AdoramaCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options, ADORAMA_TIMEOUT);
  }

  /**
   * One Adorama product by SKU or page link: price, list price, sale end date, mail-in rebate total, stock status and
   * expected date, UPC and maker part number, gray-market, refurbished, discontinued and no-returns flags, what is in
   * the box, highlights, category path, every variant (colors and kits each with its own price and stock, or every
   * used unit with its grade, price and what is included), NYC store pickup flags, Adorama's review summary with its
   * star breakdown, its Q&A counts and up to the 30 newest review texts (title, text, date; never a reviewer's name).
   * A SKU Adorama does not know is a charged 404. Usually takes 2 to 10 s, at times about 25 s; allow 120 s. Costs 1
   * credit.
   */
  async product(options: AdoramaProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options, ADORAMA_TIMEOUT);
  }
}
