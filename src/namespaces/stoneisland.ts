import type { Scavio } from "../client.js";

// Stone Island's online store (6 endpoints). Every option and its doc mirrors the API's own request schema; Scavio
// fetches the public page on request. Markets on search, category, categories and product: country us (default, USD),
// gb (GBP), de (EUR, German), jp (JPY, Japanese), kr (KRW, Korean), au (AUD), ch (CHF), se (SEK) or pl (PLN); each is
// that storefront's own products, prices and text. storeAvailability answers for us, gb, de, jp and kr; stores for any
// country. Prices are as shown by Stone Island in the storefront's currency; an earlier or struck-through price is not
// included. search and category take sort, page (25 a page, up to 100) and filters: an object of facet ids
// (facets[].id) to one value or a list of values (facets[].options[].value, as listed). The server enforces the value
// rules and the one-of rules (category: category or url; product and storeAvailability: product_id or url). Every
// method raises the request timeout to STONEISLAND_TIMEOUT and never lowers a longer client timeout. Credits: 1 per call
// on every endpoint and market. Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every method (1 to 6 s is usual, up to about 120 s). */
export const STONEISLAND_TIMEOUT = 120_000;

/**
 * The storefront: us (default, USD), gb (GBP), de (EUR, in German), jp (JPY, in Japanese), kr (KRW, in Korean), au
 * (AUD), ch (CHF), se (SEK) or pl (PLN). The last four are in English.
 */
export type StoneislandCountry = "us" | "gb" | "de" | "jp" | "kr" | "au" | "ch" | "se" | "pl";

/** The countries whose stores storeAvailability checks (default us). */
export type StoneislandStockCountry = "us" | "gb" | "de" | "jp" | "kr";

/** The site's sorts (default relevance, the site's own order). */
export type StoneislandSort = "relevance" | "price_asc" | "price_desc";

/** The filter ids. A list names the ones it offers in facets[].id. */
export type StoneislandFilterId = "color" | "category" | "style" | "size" | "collection" | "material" | "fit";

/**
 * The site's own filters: facets[].id of an answer -> one of its facets[].options[].value as listed, or a list of them,
 * up to 10 (e.g. { style: "Coach Jackets", size: ["L", "XL"] }). Values are in the storefront's language; one the
 * storefront does not use gives an empty list, which is charged.
 */
export type StoneislandFilters = Partial<Record<StoneislandFilterId, string | number | Array<string | number>>>;

interface StoneislandMarketOptions {
  /** The storefront (default us). */
  country?: StoneislandCountry;
}

interface StoneislandListOptions extends StoneislandMarketOptions {
  /** relevance (default, the site's own order), price_asc or price_desc. */
  sort?: StoneislandSort;
  /** Page number (25 items per page; default 1, up to 100). */
  page?: number;
  /** The site's own filters: facets[].id to one facets[].options[].value or a list of them. */
  filters?: StoneislandFilters;
}

export interface StoneislandSearchOptions extends StoneislandListOptions {
  /** Words typed into the site's search box, in the storefront's language, or an article number such as 4100027. */
  query: string;
  [key: string]: unknown;
}

export interface StoneislandCategoryOptions extends StoneislandListOptions {
  /**
   * A category id: category of a category answer, or product breadcrumbs[].category (e.g. main-coats-jackets,
   * main-knitwear, main-shoes). The ids are the same in every language.
   */
  category?: string;
  /** Or a category link from categories (its storefront picks the country). */
  url?: string;
  [key: string]: unknown;
}

export interface StoneislandCategoriesOptions extends StoneislandMarketOptions {
  [key: string]: unknown;
}

export interface StoneislandProductOptions extends StoneislandMarketOptions {
  /**
   * A product id (model and color): items[].product_id of search or category, or the id ending a product link, e.g.
   * L2S154100027S0F27V0029. A model id without the color also works, and then lists the colors only.
   */
  product_id?: string;
  /** Or a product link, whose storefront picks the country. */
  url?: string;
  [key: string]: unknown;
}

export interface StoneislandStoreAvailabilityOptions {
  /**
   * A product id (model and color), sent with size. Or a sku (sizes[].sku of product), which already holds the size.
   */
  product_id?: string;
  /** Or a product link, whose storefront picks the country; send size too. */
  url?: string;
  /** sizes[].size of product, e.g. L, 3X, 32 or UN (one size). Required unless product_id is a sku. */
  size?: string | number;
  /** The country whose stores are checked (default us). */
  country?: StoneislandStockCountry;
  /** With longitude: adds each store's distance from this point. */
  latitude?: number;
  /** Sent together with latitude. */
  longitude?: number;
  [key: string]: unknown;
}

export interface StoneislandStoresOptions {
  /** A two-letter country code, e.g. us, it, jp or kr. Default: all countries. */
  country?: string;
  /** Part of the city or store name, in English (e.g. New York, Munich). */
  city?: string;
  [key: string]: unknown;
}

export class StoneislandNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/stoneisland/${path}`, options, undefined, STONEISLAND_TIMEOUT);
  }

  /**
   * The product results for the words typed or an article number: 25 items per page, one per color, with the units
   * online of every size, the site's total, its price sorts and its own filters (color, category, style, size,
   * collection, material, fit). Sold-out items stay in the list, an early_access item has no price, and color filter
   * values come without counts. Usually takes 1 to 6 s, up to about 120 s; a call that fails at the source is answered
   * as an unbilled 502. Costs 1 credit.
   */
  async search(options: StoneislandSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One category by its id (e.g. main-coats-jackets) or a link from categories: 25 items per page, one per color, with
   * the units online of every size, the site's total, its price sorts and its filters, as in search. A category the
   * storefront does not have is a charged 404. Usually takes 1 to 6 s, up to about 120 s; a call that fails at the
   * source is answered as an unbilled 502. Costs 1 credit.
   */
  async category(options: StoneislandCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * The product categories in the shop menu, each with the link to send to category. The menu does not list every
   * subcategory: the style filter of a category narrows it further. Usually takes 1 to 6 s, up to about 120 s; a call
   * that fails at the source is answered as an unbilled 502. Costs 1 credit.
   */
  async categories(options: StoneislandCategoriesOptions = {}): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }

  /**
   * One product in one color, by product_id or link: every size with its price and the site's own quantity online
   * (online_units), every other color with its id, composition, care, country of manufacture, fit and the site's limited
   * availability flag. price_max is set for items whose price differs by size (kids' items). The site has no reviews. A
   * product the storefront does not sell is a charged 404. Usually takes 1 to 6 s, up to about 120 s; a call that fails
   * at the source is answered as an unbilled 502. Costs 1 credit.
   */
  async product(options: StoneislandProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * The Stone Island stores of one country (us, gb, de, jp or kr) that hold one size of a product, with the site's own
   * quantity per store (units). Stores that take no reservations on the site, such as outlets, are not covered. units
   * can differ from the shelf: call the store before a trip. An unknown product or size is a charged 404; a size no
   * store holds is an empty list, which is charged. Usually takes 1 to 6 s, up to about 120 s; a call that fails at the
   * source is answered as an unbilled 502. Costs 1 credit.
   */
  async storeAvailability(options: StoneislandStoreAvailabilityOptions): Promise<Record<string, unknown>> {
    return this.post("store-availability", options);
  }

  /**
   * The stores in Stone Island's own store locator worldwide (own stores, shops in department stores, outlets), by
   * country or city, with address, phone, hours and services as published. Other retailers that sell Stone Island are
   * not included. Usually takes 1 to 6 s, up to about 120 s; a call that fails at the source is answered as an unbilled
   * 502. Costs 1 credit.
   */
  async stores(options: StoneislandStoresOptions = {}): Promise<Record<string, unknown>> {
    return this.post("stores", options);
  }
}
