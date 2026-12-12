import type { Scavio } from "../client.js";

// B&H Photo (bhphotovideo.com, US, 2 endpoints). Every option and its doc mirrors the API's own request schema; Scavio
// fetches the public page on request. Store: United States (USD). Prices are in USD as shown by B&H Photo: the price
// it shows now, the higher price it shows struck through beside it, and its own savings labels with the amounts it
// prints. Savings are never computed; a price the site does not show is null. Stock is the site's own status code and
// message, both returned: B&H Photo shows "In Stock" for the status IN_STOCK and the message for every other status.
// The site shows no unit counts. When the site refuses a request, the answer is an uncharged 502: try again later.
// Every method raises the request timeout to BHPHOTO_TIMEOUT and never lowers a longer client timeout. Credits: 2 per
// call. Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every method (4 to 12 s is usual; allow 90 s). */
export const BHPHOTO_TIMEOUT = 90_000;

/** us (the only store served; default). Prices are in USD. */
export type BhphotoCountry = "us";

/** search: the site's nine sorts (default relevance, the site's Best Match order). */
export type BhphotoSort =
  | "relevance"
  | "best_sellers"
  | "price_asc"
  | "price_desc"
  | "top_rated"
  | "most_rated"
  | "brand_asc"
  | "brand_desc"
  | "newest";

/**
 * ONE filter per search in total, as {facet id: value}: facets[].id and facets[].options[].value of an answer, e.g.
 * { fct_a_filter_by: "03_INSTOCK" } for in-stock items or { fct_brand_name: "sandisk" }. A second {facet id: value}
 * pair is refused; the price band is not a filter (price_range is for information). A value the site did not apply
 * comes back in unmatched_filters.
 */
export type BhphotoFilters = Record<string, string | number>;

export interface BhphotoSearchOptions {
  /** Words typed into the site's search box, e.g. sony a7 iv. */
  query: string;
  /** us (the only store served; default). */
  country?: BhphotoCountry;
  /** relevance (default), best_sellers, price_asc, price_desc, top_rated, most_rated, brand_asc, brand_desc or newest. */
  sort?: BhphotoSort;
  /** One {facet id: value} pair per search in total. */
  filters?: BhphotoFilters;
  /** The page of results, 28 items a page (default 1, up to 100). */
  page?: number;
  [key: string]: unknown;
}

/** Send id or url. */
export interface BhphotoProductOptions {
  /** B&H Photo's product number: items[].id of search (the number in a product link before -REG), e.g. "1667800". */
  id?: string | number;
  /** A product page link, e.g. https://www.bhphotovideo.com/c/product/1667800-REG/sony_ilce_7m4_b_alpha_a7_iv_mirrorless.html. */
  url?: string;
  /** us (the only store served; default). */
  country?: BhphotoCountry;
  [key: string]: unknown;
}

export class BhphotoNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/bhphoto/${path}`, options, undefined, BHPHOTO_TIMEOUT);
  }

  /**
   * What B&H Photo (bhphotovideo.com) finds for the words typed: cameras, lenses, audio, lighting, computers and pro
   * video gear. 28 items a page with the site's total, price and struck-through regular price, savings labels, stock
   * status, stock message and the text shown beside each item (stock_text, returned apart), rating and review count,
   * the lowest used, open-box and refurbished offer, mail-in rebates, badges and key features; the site's filters with
   * counts (category, brand, in stock, free shipping, rating and the category's own specs) and its nine sorts. One
   * {facet id: value} pair per search in total. Usually takes 4 to 12 s; allow 90 s. Costs 2 credits.
   */
  async search(options: BhphotoSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One B&H Photo product by its number or page link: price, struck-through regular price and savings labels, stock
   * status and message, the site's delivery estimate with the place it assumed (the place can differ between
   * requests), pickup status at its New York City SuperStore with the store's published address, the lowest used,
   * open-box and refurbished offer, every configuration and kit option with its own price and stock, rating and review
   * count, key features, what is in the box, full specifications with UPC, mail-in rebates, protection plan prices and
   * the per-order limit. A number the site does not know is a charged 404. Usually takes 4 to 12 s; allow 90 s. Costs
   * 2 credits.
   */
  async product(options: BhphotoProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }
}
