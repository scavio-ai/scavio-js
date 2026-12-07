import type { Scavio } from "../client.js";

// Louis Vuitton's online store (4 endpoints). Every option and its doc mirrors the API's own request schema; Scavio
// fetches the public page on request. Keyword search is not available: the path is categories, then category, then
// product. Markets on these three: us (USD, English), fr (EUR, French) and jp (JPY, Japanese); each is that
// storefront's own products, prices and text. stores is the US store locator. Prices are as shown by Louis Vuitton in
// the storefront's currency; an item the site marks Price Upon Request has price_on_request true and no price. Every
// method raises the request timeout to LOUISVUITTON_TIMEOUT and never lowers a longer client timeout. Credits: 2 per
// call on every endpoint and market. Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every method (3 to 15 s is usual, up to about 120 s). */
export const LOUISVUITTON_TIMEOUT = 120_000;

/** The storefront: us (default, USD, in English), fr (EUR, in French) or jp (JPY, in Japanese). */
export type LouisvuittonCountry = "us" | "fr" | "jp";

export interface LouisvuittonCategoriesOptions {
  /** The storefront (default us). */
  country?: LouisvuittonCountry;
  [key: string]: unknown;
}

export interface LouisvuittonCategoryOptions {
  /** A category link: url of categories, or categories[].url of product. Filtered and search links are refused. */
  url: string;
  /** Page number (24 items per page; default 1, up to 100). */
  page?: number;
  /** Not needed: the link's storefront picks the country. When sent, it must be the same. */
  country?: LouisvuittonCountry;
  [key: string]: unknown;
}

export interface LouisvuittonProductOptions {
  /**
   * A product link ending in the SKU: items[].url of category, variants[].url of product, or the link of the product
   * page. A SKU alone does not work.
   */
  url: string;
  /** Not needed: the link's storefront picks the country. When sent, it must be the same. */
  country?: LouisvuittonCountry;
  [key: string]: unknown;
}

export interface LouisvuittonStoresOptions {
  /** A two-letter US state code, e.g. NY. Default: all states. */
  state?: string;
  /** Part of the city or store name, e.g. New York. */
  city?: string;
  [key: string]: unknown;
}

export class LouisvuittonNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/louisvuitton/${path}`, options, undefined, LOUISVUITTON_TIMEOUT);
  }

  /**
   * The product categories in the menu, each with its link for category. Keyword search is not available: start here to
   * find products. Usually takes 3 to 15 s, up to about 120 s; a call that fails at the source is answered as an
   * unbilled 502. Costs 2 credits.
   */
  async categories(options: LouisvuittonCategoriesOptions = {}): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }

  /**
   * One category by its link: 24 items per page with price, the site's flag for buying online now (buy_online) and the
   * site's total. Sorting and filters are not available. Some categories are shown by the site in sections: those answer
   * the first items of each section, up to 4 sections per page, with total null. Send the current link: an old one can
   * answer an unbilled 502. A category the storefront does not have is a charged 404. Usually takes 3 to 15 s, up to
   * about 120 s; a call that fails at the source is answered as an unbilled 502. Costs 2 credits.
   */
  async category(options: LouisvuittonCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * One product by its link: price, color, material, size, dimensions, details, its categories, and its other colors and
   * sizes with their prices. The same design in other materials or models is listed with its link, without a price.
   * sold_online says whether the site sells it online; it is not stock and can stay true while the item is out of stock.
   * The site gives no unit counts and has no reviews. Send the current link: an old one can answer an unbilled 502. A
   * product that is gone is a charged 404. Usually takes 3 to 15 s, up to about 120 s; a call that fails at the source
   * is answered as an unbilled 502. Costs 2 credits.
   */
  async product(options: LouisvuittonProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * The US stores in Louis Vuitton's own store locator, by state or city, with address, phone, hours and departments.
   * Product stock in a store is not available. A closed store can stay listed, with (CLOSED) in its name. Usually takes
   * 3 to 15 s, up to about 120 s; a call that fails at the source is answered as an unbilled 502. Costs 2 credits.
   */
  async stores(options: LouisvuittonStoresOptions = {}): Promise<Record<string, unknown>> {
    return this.post("stores", options);
  }
}
