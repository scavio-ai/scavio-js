import type { Scavio } from "../client.js";

// Five Below (fivebelow.com; 8 endpoints). US only, prices in USD. Every option and its doc mirrors the API's own
// request schema; Scavio fetches the public page on request. Prices are as shown by Five Below and national (no
// store price); the site shows no was or compare-at price: on_clearance is its own clearance flag and sticker its own
// multi-buy text. in_stock_online is a flag, not a unit count: exact units per SKU at one store and at the online
// ship center come from storeStock, a two-step flow (stores -> store -> storeStock with the store's store_id,
// latitude and longitude). avg_units_sold_past_7_days / avg_units_sold_past_14_days are Five Below's own published
// average units sold over the past 7 / 14 days, as given by the site; Scavio derives nothing from them (null when the
// site gives none; a listing normally carries only the 7-day figure). Credits: 1 per call. The server enforces the value rules and the one-of rules (category
// path or url; product and storeStock slug or url; stores state or url, city with state; store url, or state, city
// and store_id together). Every call raises the request timeout to FIVEBELOW_TIMEOUT and never lowers a longer client
// timeout. Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every fivebelow call (search, category, suggestions and store stock answer in up to about 40 s). */
export const FIVEBELOW_TIMEOUT = 180_000;

/** Category order: the category page's own sort menu. */
export type FivebelowCategorySort = "featured" | "best_seller" | "new_arrivals" | "price_asc" | "price_desc";

export interface FivebelowSearchOptions {
  /** Keywords, as typed in Five Below's search box. */
  query: string;
  /** Page (1-42), 24 per page. */
  page?: number;
  [key: string]: unknown;
}

export interface FivebelowCategoryOptions {
  /** A category path: categories[].path (the part of a category link after /categories/), e.g. tech/headphone-shop. */
  path?: string;
  /** Or a category link, e.g. https://www.fivebelow.com/categories/tech/headphone-shop. */
  url?: string;
  /** Page (1-42), 24 per page. */
  page?: number;
  /** featured (default), best_seller, new_arrivals, price_asc or price_desc: the category page's own sort menu. */
  sort?: FivebelowCategorySort;
  [key: string]: unknown;
}

export interface FivebelowCategoriesOptions {
  [key: string]: unknown;
}

export interface FivebelowProductOptions {
  /** A product slug: products[].slug of search or category, or the last part of a product link. */
  slug?: string;
  /** Or a Five Below product link, e.g. https://www.fivebelow.com/products/bluetooth-elite-wireless-headphones-with-mic. */
  url?: string;
  [key: string]: unknown;
}

export interface FivebelowStoreStockOptions {
  /** A product slug: products[].slug of search or category, or the last part of a product link. */
  slug?: string;
  /** Or a Five Below product link, e.g. https://www.fivebelow.com/products/bluetooth-elite-wireless-headphones-with-mic. */
  url?: string;
  /** A store number: store.store_id (or stores[].store_id), e.g. 8116. */
  store_id: string | number;
  /** The store's latitude: store.latitude. */
  latitude: number;
  /** The store's longitude: store.longitude. */
  longitude: number;
  [key: string]: unknown;
}

export interface FivebelowStoresOptions {
  /** A 2-letter US state: its cities with a store. */
  state?: string;
  /** With state: that city's stores, e.g. Dallas. */
  city?: string;
  /** Or a store directory state or city page, e.g. https://locations.fivebelow.com/tx/dallas. */
  url?: string;
  [key: string]: unknown;
}

export interface FivebelowStoreOptions {
  /** A store page: stores[].url, e.g. https://locations.fivebelow.com/ny/astoria/22-23-31st-street. */
  url?: string;
  /** Or state, city and store_id together: a 2-letter US state. */
  state?: string;
  /** With state and store_id: the store's city. */
  city?: string;
  /** With state and city: a store number: stores[].store_id. */
  store_id?: string | number;
  [key: string]: unknown;
}

export interface FivebelowSuggestionsOptions {
  /** What has been typed so far. */
  query: string;
  [key: string]: unknown;
}

export class FivebelowNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, timeout = FIVEBELOW_TIMEOUT): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/fivebelow/${path}`, options, undefined, timeout);
  }

  /**
   * Five Below's product search, 24 per page in the site's order (the search page has no sort menu), with the total,
   * total pages and facets; redirected_to_category names the category page when the site answers a keyword with one.
   * Products with price as shown by Five Below, in_stock_online (a flag, not a unit count), every variant and
   * avg_units_sold_past_7_days: Five Below's own published average units sold over the past 7 days, as given by the
   * site (avg_units_sold_past_14_days is normally null on a listing; product has both). Costs 1 credit.
   */
  async search(options: FivebelowSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One category's products by path (from categories) or url, 24 per page, sorted featured (default), best_seller,
   * new_arrivals, price_asc or price_desc (the category page's own sort menu). The Clearance category lists the items
   * the site marks on_clearance. Rows carry the same avg_units_sold_past_7_days / avg_units_sold_past_14_days as
   * search, as given by the site. An unknown path is a charged 404. Costs 1 credit.
   */
  async category(options: FivebelowCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /** Five Below's category map: path (send it to category), name, title, level, parent_path, url. Costs 1 credit. */
  async categories(options: FivebelowCategoriesOptions = {}): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }

  /**
   * One product by slug or url with every variant: sku (Five Below's item number), upc, price, color, style, size,
   * the site's product and price state, order limit and release date, plus avg_units_sold_past_7_days and
   * avg_units_sold_past_14_days: Five Below's own published average units sold over the past 7 / 14 days, as given by
   * the site; Scavio derives nothing from them. No reviews (the site has none). An unknown slug is a charged 404.
   * Costs 1 credit.
   */
  async product(options: FivebelowProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * Exact units per SKU of one product at one Five Below store and at the online ship center, as Five Below's product
   * page shows them. Send the product slug (or url) with store_id, latitude and longitude from store. One store per
   * request; stores near a ZIP code are not offered. An unknown slug, or coordinates where the site answers another
   * store, is a charged 404. Costs 1 credit.
   */
  async storeStock(options: FivebelowStoreStockOptions): Promise<Record<string, unknown>> {
    return this.post("store-stock", options);
  }

  /**
   * Five Below's store directory: by state its cities; by state and city (or a directory link) its stores with store
   * number, address, the store's public phone and weekly hours. An unknown state or city is a charged 404. Costs 1
   * credit.
   */
  async stores(options: FivebelowStoresOptions): Promise<Record<string, unknown>> {
    return this.post("stores", options);
  }

  /**
   * One Five Below store by its page link (stores[].url) or by state, city and store_id: address, public phone,
   * coordinates, weekly and holiday hours and services. Use store_id, latitude and longitude with storeStock. An
   * unknown store is a charged 404. Costs 1 credit.
   */
  async store(options: FivebelowStoreOptions): Promise<Record<string, unknown>> {
    return this.post("store", options);
  }

  /** The search box's suggestions (up to 5) and the up to 5 searches it shows when empty (trending). Costs 1 credit. */
  async suggestions(options: FivebelowSuggestionsOptions): Promise<Record<string, unknown>> {
    return this.post("suggestions", options);
  }
}
