import type { Scavio } from "../client.js";

// Scheels (scheels.com, one US store; 8 endpoints). Prices in USD: country takes "us" only. Every option and its doc
// mirrors the API's own request schema; Scavio fetches the public page on request. Prices are as shown by Scheels;
// min_price / max_price span the item's variant prices and min_regular_price / max_regular_price the regular prices
// next to them; on_sale and promotional_sale are the site's own flags. Scavio computes no saving. search, category and
// brand return the first 24 items of the grid only (the site loads further items as the shopper scrolls, and that is
// not offered), with the site's four sorts and its On Sale refinement; no other filters of the site's filter panel are
// offered, and page takes 1 only, so it is not an option here. The server enforces the value rules and the one-of rules
// (category slug or url, brand only with slug; product, storeStock and reviews product_id, sku or url; max_stores only
// with zip). search, category, brand, reviews and suggestions raise the request timeout to SCHEELS_TIMEOUT and never
// lower a longer client timeout; product, storeStock and stores keep the client's own timeout. Credits: 1 per call.
// Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for search, category, brand, reviews and suggestions (20 to 60 seconds is common). */
export const SCHEELS_TIMEOUT = 180_000;

/** us (default): Scheels (scheels.com, one US store), prices in USD. */
export type ScheelsCountry = "us";

/** most_popular (default), newest, price_asc or price_desc (the site's four sorts). */
export type ScheelsSort = "most_popular" | "newest" | "price_asc" | "price_desc";

/** Sort and On Sale refinement shared by search, category and brand. */
export interface ScheelsGridOptions {
  /** most_popular (default), newest, price_asc or price_desc (the site's four sorts). */
  sort?: ScheelsSort;
  /** true: only the items the site flags as on sale (its own On Sale refinement). */
  on_sale?: boolean;
  /** us (default): Scheels (scheels.com, one US store), prices in USD. */
  country?: ScheelsCountry;
}

export interface ScheelsSearchOptions extends ScheelsGridOptions {
  /** Keywords, e.g. yeti cooler. */
  query: string;
  [key: string]: unknown;
}

export interface ScheelsCategoryOptions extends ScheelsGridOptions {
  /** A category page's slug as the site links it (/c/<slug>): running-shoes, fishing-reels, flash-sale and the like. */
  slug?: string;
  /**
   * Or a category link, e.g. https://www.scheels.com/c/running-shoes or
   * https://www.scheels.com/c/running-shoes/b/hoka/sale (its brand, on-sale part and sort are kept unless you send
   * your own).
   */
  url?: string;
  /** With slug: only this brand in the category (the site's own /c/<slug>/b/<brand> page), e.g. HOKA. */
  brand?: string;
  [key: string]: unknown;
}

export interface ScheelsBrandOptions extends ScheelsGridOptions {
  /** A brand name as the site shows it (YETI, Carhartt, The North Face). */
  brand: string;
  /** Optional category slug: the brand within that category (default: across the store), e.g. drinkware. */
  category?: string;
  [key: string]: unknown;
}

/** A product by product_id, sku or link (product and reviews). */
export interface ScheelsProductOptions {
  /** The product id as the site writes it (items[].product_id of search), e.g. 35481-104050. */
  product_id?: string;
  /** Or a variant's SKU (variants[].sku of product, items[].sku of search), e.g. 19277618041: that variant is marked requested. */
  sku?: string;
  /** Or a product link, e.g. https://www.scheels.com/p/35481-104050. */
  url?: string;
  /** us (default): Scheels (scheels.com, one US store), prices in USD. */
  country?: ScheelsCountry;
  [key: string]: unknown;
}

export type ScheelsReviewsOptions = ScheelsProductOptions;

/** product_id, sku or url, with optional filters. */
export interface ScheelsStoreStockOptions {
  /** The product id as the site writes it (items[].product_id of search), e.g. 35481-104050. */
  product_id?: string;
  /**
   * A variant's SKU (alone it names the product too), or with product_id / url one or more SKUs to show, up to 50
   * (default: every variant).
   */
  sku?: string | string[];
  /** Or a product link, e.g. https://www.scheels.com/p/35481-104050. */
  url?: string;
  /** Only these store numbers, one or an array of up to 50 (stores[].store_number of stores, e.g. 064). */
  store?: string | string[];
  /** Only stores in this state (2-letter code, as the store's stock record gives it). */
  state?: string;
  /** Only the stores nearest to this US ZIP code (max_stores), nearest first. */
  zip?: string;
  /** With zip: how many of the nearest stores, 1 to 50 (default 5). */
  max_stores?: number;
  /** true: only stores with units in stock. */
  in_stock_only?: boolean;
  /** us (default): Scheels (scheels.com, one US store), prices in USD. */
  country?: ScheelsCountry;
  [key: string]: unknown;
}

/** Every store when neither state nor zip is sent. */
export interface ScheelsStoresOptions {
  /** Only stores in this state (2-letter code), e.g. ND. */
  state?: string;
  /** A US ZIP code: stores nearest first, with their straight-line distance. */
  zip?: string;
  /** us (default): Scheels (scheels.com, one US store), prices in USD. */
  country?: ScheelsCountry;
  [key: string]: unknown;
}

export interface ScheelsSuggestionsOptions {
  /** The letters typed into the site's search box, at least 2, e.g. yeti. */
  query: string;
  /** us (default): Scheels (scheels.com, one US store), prices in USD. */
  country?: ScheelsCountry;
  [key: string]: unknown;
}

export class ScheelsNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, minTimeout?: number): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/scheels/${path}`, options, undefined, minTimeout);
  }

  /**
   * Scheels keyword search: the first 24 items of the grid only, in the site's own order for one of its four sorts,
   * with its On Sale refinement (on_sale): total (the site's own count), has_more and items with min / max price and
   * min / max regular price as shown, the site's own on_sale and promotional_sale flags, rating, review count, badge
   * and the item's variant SKUs. No other filters are offered. Can take 20 to 60 s. Costs 1 credit.
   */
  async search(options: ScheelsSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options, SCHEELS_TIMEOUT);
  }

  /**
   * The items of one category page (/c/<slug>, optionally one brand within it) by slug or link, with the same first
   * 24 items, sorts and on_sale as search. A slug without a page is a charged 404; a page the site has moved is a
   * charged 404 naming its new address. Can take 20 to 60 s. Costs 1 credit.
   */
  async category(options: ScheelsCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options, SCHEELS_TIMEOUT);
  }

  /**
   * The items of one brand's page, across the store or within a category, with the same first 24 items, sorts and
   * on_sale as search. A brand without a page is a charged 404. Can take 20 to 60 s. Costs 1 credit.
   */
  async brand(options: ScheelsBrandOptions): Promise<Record<string, unknown>> {
    return this.post("brand", options, SCHEELS_TIMEOUT);
  }

  /**
   * One product by product_id, sku or link as its page shows it: category, specifications, features, restricted
   * states, the ships-from-vendor flag, the site's own social proof and callout labels, and every variant with its SKU,
   * UPC, color, size, price, list price and the site's exact online_units. Product questions and answers are not
   * returned. An unknown id or SKU is a charged 404. Costs 1 credit.
   */
  async product(options: ScheelsProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * The site's own exact units of each variant of a product at each Scheels store, with in_stock and low_stock flags,
   * never derived or totalled by Scavio. Filter by sku, store, state or the stores nearest a ZIP (distance computed by
   * Scavio). other_channels (a banquet table, Scheels Hardware, Canada availability) are never stores and never counted
   * as stores. An unknown id or SKU is a charged 404. Costs 1 credit.
   */
  async storeStock(options: ScheelsStoreStockOptions): Promise<Record<string, unknown>> {
    return this.post("store-stock", options);
  }

  /**
   * Every Scheels store as the site lists it, or those in a state, or nearest first from a ZIP (distance computed by
   * Scavio): address, published phone and curbside phone, time zone, weekly hours and the site's pickup flags. Costs 1
   * credit.
   */
  async stores(options: ScheelsStoresOptions = {}): Promise<Record<string, unknown>> {
    return this.post("stores", options);
  }

  /**
   * A product's review rollup (rating, 1-5 star breakdown, rating dimension averages, counts) and the reviews its page
   * shows in one visit: up to 63, in the widget's own order, with buyer comments; later reviews are not offered.
   * Reviewer and commenter names are never returned; the review widget's summary is not returned. Can take 20 to 60 s.
   * Costs 1 credit.
   */
  async reviews(options: ScheelsReviewsOptions): Promise<Record<string, unknown>> {
    return this.post("reviews", options, SCHEELS_TIMEOUT);
  }

  /**
   * The searches and products the site's search box suggests for a few letters, in its own order. Can take 20 to
   * 60 s. Costs 1 credit.
   */
  async suggestions(options: ScheelsSuggestionsOptions): Promise<Record<string, unknown>> {
    return this.post("suggestions", options, SCHEELS_TIMEOUT);
  }
}
