import type { Scavio } from "../client.js";

// SparkFun (SparkFun Electronics' own online store, 3 endpoints). Every option and its doc mirrors the API's own
// request schema; Scavio fetches the public page on request. One US store, prices in USD. Prices are as shown by
// SparkFun: the price, the struck regular price next to a special price and the lowest quantity price it shows (As
// low as). Savings are never computed. stock is SparkFun's stock label as shown; SparkFun shows no stock count.
// Every endpoint raises the request timeout to SPARKFUN_TIMEOUT; a longer client timeout is never lowered.
// Credits: 1 per call. Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every endpoint (usually 2 to 10 s; allow 60 s). */
export const SPARKFUN_TIMEOUT = 60_000;

/** Optional: us (SparkFun's online store is one US store, prices in USD). */
export type SparkfunCountry = "us";

/** Items a page: 12, 24, 36, 48 (default 24), the sizes of SparkFun's own items-per-page menu. */
export type SparkfunPerPage = 12 | 24 | 36 | 48;

/**
 * One of relevance, name_asc, name_desc, price_asc, price_desc, newest, oldest (default relevance): the sorts of
 * SparkFun's own sort menu (newest / oldest by release date).
 */
export type SparkfunSearchSort =
  | "relevance"
  | "name_asc"
  | "name_desc"
  | "price_asc"
  | "price_desc"
  | "newest"
  | "oldest";

/**
 * One of position, name_asc, name_desc, price_asc, price_desc, newest, oldest (default position, SparkFun's own
 * category order): the sorts of SparkFun's own sort menu.
 */
export type SparkfunCategorySort =
  | "position"
  | "name_asc"
  | "name_desc"
  | "price_asc"
  | "price_desc"
  | "newest"
  | "oldest";

/** The listing options search and category share. */
export interface SparkfunListingOptions {
  /** Page number (default 1, up to 200). */
  page?: number;
  /** Items a page: 12, 24, 36, 48 (default 24), the sizes of SparkFun's own items-per-page menu. */
  per_page?: SparkfunPerPage;
  /**
   * Up to 8 filter ids as facets[].values[].id gives them (a list or comma-separated), e.g.
   * sf_global_qwiic_connector=8262 (has a Qwiic connector), sf_original_product=1 (SparkFun original) or
   * sf_our_brands=5815 (a brand). Several values of one facet match any of them.
   */
  filters?: string[] | string;
  /** Optional: us (SparkFun's online store is one US store, prices in USD). */
  country?: SparkfunCountry;
}

export interface SparkfunSearchOptions extends SparkfunListingOptions {
  /**
   * Search words, as typed in SparkFun's own store search (e.g. arduino, temperature sensor, zed-f9p, qwiic oled,
   * DEV-11021).
   */
  query: string;
  /**
   * One of relevance, name_asc, name_desc, price_asc, price_desc, newest, oldest (default relevance): the sorts of
   * SparkFun's own sort menu (newest / oldest by release date).
   */
  sort?: SparkfunSearchSort;
  [key: string]: unknown;
}

export interface SparkfunCategoryOptions extends SparkfunListingOptions {
  /**
   * A category path as subcategories[].path or breadcrumb[].path gives it (e.g. gnss,
   * development-boards/microcontrollers/arduino, sensors/environmental-sensors/temperature) or a SparkFun category
   * link such as https://www.sparkfun.com/gnss.html.
   */
  category: string;
  /**
   * One of position, name_asc, name_desc, price_asc, price_desc, newest, oldest (default position, SparkFun's own
   * category order): the sorts of SparkFun's own sort menu.
   */
  sort?: SparkfunCategorySort;
  [key: string]: unknown;
}

/** Send slug or url. */
export interface SparkfunProductOptions {
  /**
   * A SparkFun product page name as items[].slug gives it (the link without https://www.sparkfun.com/ and .html).
   * Send slug or url.
   */
  slug?: string;
  /** A SparkFun product link as items[].url gives it, e.g. https://www.sparkfun.com/sparkfun-rtk-facet.html. Send slug or url. */
  url?: string;
  /** Optional: us (SparkFun's online store is one US store, prices in USD). */
  country?: SparkfunCountry;
  [key: string]: unknown;
}

export class SparkfunNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/sparkfun/${path}`, options, undefined, SPARKFUN_TIMEOUT);
  }

  /**
   * One page of SparkFun's own store search for some words (development boards, sensors, GNSS / RTK, kits, parts), in
   * its relevance order or by name, price or release date, narrowed by its own filters (form factor, Qwiic connector,
   * brand, SparkFun original and more), with SparkFun's total and page count and every filter with its counts. Each
   * item has its product id, SKU, name, slug, link, image, price, struck regular price, "As low as" quantity price and
   * stock label as shown (In stock, Backorder, Discontinued). Several values of one filter match any of them. Words
   * SparkFun matches nothing for answer no_match true with no items. Usually 2 to 10 s; allow 60 s. Costs 1 credit.
   */
  async search(options: SparkfunSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One page of a SparkFun store category (e.g. gnss, sensors/environmental-sensors/temperature,
   * development-boards/microcontrollers/arduino) by its path or link, in the same sorts, page sizes and filters as
   * search, with SparkFun's total and page count, every filter with its counts, the category path and its
   * subcategories with counts; the same item fields as search. An unknown category is a charged 404. Usually 2 to 10
   * s; allow 60 s. Costs 1 credit.
   */
  async category(options: SparkfunCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * One SparkFun product page by its link or slug: name, SKU, product id, price, the struck regular price next to a
   * special price, the quantity price breaks of its Stock/Discounts box, the stock label, retired status and the
   * notices the page shows, a short overview, the Features & Specs list, documentation links (schematics, datasheets,
   * hookup guides, libraries), images, videos and the category path. A retired product shows no price and every price
   * field is null. SparkFun shows no stock count. Review texts are not returned. An unknown product is a charged 404.
   * Usually 2 to 10 s; allow 60 s. Costs 1 credit.
   */
  async product(options: SparkfunProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }
}
