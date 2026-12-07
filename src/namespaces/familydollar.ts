import type { Scavio } from "../client.js";

// Family Dollar (familydollar.com, the US variety store chain; 11 endpoints). US only, prices in USD. Every option
// and its doc mirrors the API's own request schema; Scavio fetches the public page on request. Prices are as shown by
// Family Dollar: its online prices come from one national online price list, during a sale list_price and
// sale_price are both returned as given, and most items show out of stock online while a store's own stock differs.
// Exact units on hand at one store come from storeStock with the store's store_id (stores -> storeStock); the weekly
// ad needs store_number and store_id together and its prices are regional. Credits: 1 per call. The server enforces
// the value rules and the one-of rules (search q or deals; product, onlineStock, storeStock and reviews item_id or
// url; storeStock store_id; stores zip; store url or slug; weeklyAd store_number and store_id). Every call raises the
// request timeout to FAMILYDOLLAR_TIMEOUT and never lowers a longer client timeout. Failed calls and refused inputs
// are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every familydollar call (store stock, stores, reviews, coupons and the weekly ad answer in about 15-30 s). */
export const FAMILYDOLLAR_TIMEOUT = 180_000;

/** Listing order: Family Dollar's sort menu. */
export type FamilydollarSort = "relevance" | "price_low" | "price_high" | "newest" | "rating";

/** Family Dollar's Deals filter. */
export type FamilydollarDeals = "sale" | "clearance";

/** Sort, filters and paging shared by search and category. */
export interface FamilydollarListOptions {
  /** Page (1-200). */
  page?: number;
  /** Items per page (1-48, default 48, the site's own page size). */
  page_size?: number;
  /** relevance (default), price_low, price_high, newest or rating (highest average rating first): Family Dollar's sort menu. */
  sort?: FamilydollarSort;
  /** sale or clearance: only the items Family Dollar's Deals filter marks Sale or Clearance. */
  deals?: FamilydollarDeals;
  /** Up to 10 refinement ids exactly as an earlier answer gives them in facets[].values[].id (price point, material, age, ...); several are combined. */
  filters?: string[];
  /** Only this brand, as Family Dollar writes it (the Brand facet's labels), e.g. Bounty. */
  brand?: string;
  /** Only items at this price, as Family Dollar's Price facet lists it (e.g. 1.25). */
  price_point?: number | string;
  /** Only items rated this many stars and up (1-4, Family Dollar's rating filter). */
  rating?: 1 | 2 | 3 | 4;
  /** Only items Family Dollar sells in stores only. */
  in_store_only?: boolean;
  /** Lowest price (USD). */
  min_price?: number;
  /** Highest price (USD). */
  max_price?: number;
}

export interface FamilydollarSearchOptions extends FamilydollarListOptions {
  /** Keywords, e.g. paper towels (required unless deals is sent: deals alone lists every sale or clearance item). */
  q?: string;
  /** Only items in this category: categories[].dimension_id or a Category facet value id, e.g. 2434039999. */
  category?: string | number;
  [key: string]: unknown;
}

export interface FamilydollarCategoryOptions extends FamilydollarListOptions {
  /** A Family Dollar category: categories[].dimension_id (e.g. 2434039999, Laundry Care), categories[].id (e.g. fd-laundry-care) or a familydollar.com category link. */
  category: string | number;
  /** Keywords inside the category. */
  q?: string;
  [key: string]: unknown;
}

export interface FamilydollarCategoriesOptions {
  /** One category (dimension_id, id or familydollar.com category link), e.g. fd-household: its sub-categories. Without it: Family Dollar's departments with every sub-category. */
  category?: string | number;
  [key: string]: unknown;
}

export interface FamilydollarItemOptions {
  /** A Family Dollar item number (items[].item_id: FD and digits, the end of a familydollar.com product link), e.g. FD3000628. UPCs are not item numbers. */
  item_id?: string;
  /** A familydollar.com product link (items[].url) instead of item_id. */
  url?: string;
  [key: string]: unknown;
}

export interface FamilydollarStoreStockOptions extends FamilydollarItemOptions {
  /** A Family Dollar store id (stores[].store_id, from stores or store), e.g. 23635. A ZIP alone does not pick a store. */
  store_id: string | number;
  /** Optional: the store's ZIP, sent along with the store as Family Dollar's own store picker does. */
  zip?: string | number;
  /** Optional: the store's two-letter state, sent along with the store as Family Dollar's own store picker does. */
  state?: string;
}

export interface FamilydollarStoresOptions {
  /** A US ZIP code, e.g. 79603. */
  zip: string | number;
  [key: string]: unknown;
}

export interface FamilydollarStoreOptions {
  /** A Family Dollar store directory page: a state, a city or a store (stores[].url), e.g. https://locations.familydollar.com/tx/abilene/1210-n-mockingbird-ln. */
  url?: string;
  /** Instead of url: tx (a state: its cities), tx/abilene (a city: its stores) or tx/abilene/1210-n-mockingbird-ln (a store, stores[].slug). */
  slug?: string;
  [key: string]: unknown;
}

export interface FamilydollarCouponsOptions {
  /** Only coupons in this Family Dollar department (coupons[].categories, e.g. fd-household, fd-beauty, STOREWIDE). */
  category?: string;
  /** Only coupons whose offer, brand or description contains this text. */
  q?: string;
  [key: string]: unknown;
}

export interface FamilydollarWeeklyAdOptions {
  /** A Family Dollar store number (stores[].store_number), e.g. 1722. */
  store_number: string | number;
  /** The same store's id (stores[].store_id), e.g. 21722: the weekly ad page needs both. */
  store_id: string | number;
  /** Optional: the store's ZIP. */
  zip?: string | number;
  /** Optional: the store's two-letter state. */
  state?: string;
  [key: string]: unknown;
}

export class FamilydollarNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, timeout = FAMILYDOLLAR_TIMEOUT): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/familydollar/${path}`, options, undefined, timeout);
  }

  /**
   * Family Dollar's search: keywords (q, optional when deals is sent), sorted (relevance, price, newest, rating),
   * filtered (category, deals sale or clearance, brand, price point, rating, in-store only, price range, any facet
   * value) and paged (48 a page), with the total, facets and items with price, list and sale price as shown, case
   * price and pack, rating and the online availability. Costs 1 credit.
   */
  async search(options: FamilydollarSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One category listing by categories[].dimension_id, id or a familydollar.com category link, sorted, filtered and
   * paged like search (clearance is a category). An unknown category is a charged 404. Costs 1 credit.
   */
  async category(options: FamilydollarCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * Family Dollar's category tree: without category the departments with every sub-category, with category that
   * category's sub-categories (id, name, dimension_id, url, children). An unknown category is a charged 404. Costs 1
   * credit.
   */
  async categories(options: FamilydollarCategoriesOptions = {}): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }

  /**
   * One item by item number or link: list and sale price as shown, unit price text, case price and case pack,
   * minimum quantity, UPCs, the clearance, new, SNAP and in-store-only flags, rating and review count,
   * specifications, categories and its online stock. An unknown item is a charged 404. Costs 1 credit.
   */
  async product(options: FamilydollarItemOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * Family Dollar's online stock answer for one item: status, in_stock, units, orderable_units. Online inventory
   * only: most items show out of stock online, and a store's stock differs (storeStock). An unknown item is a charged
   * 404. Costs 1 credit.
   */
  async onlineStock(options: FamilydollarItemOptions): Promise<Record<string, unknown>> {
    return this.post("online-stock", options);
  }

  /**
   * Units of one item on hand at one store (store_id from stores or store), as Family Dollar's product page reports
   * them, with its status, the list and promo price the page received for that store as given, and ship-to-store
   * and delivery lines from the distribution centres Family Dollar names (units, whole cases, estimated dates). A ZIP
   * alone does not pick a store. An unknown item or store is a charged 404. Costs 1 credit.
   */
  async storeStock(options: FamilydollarStoreStockOptions): Promise<Record<string, unknown>> {
    return this.post("store-stock", options);
  }

  /**
   * The Family Dollar stores near a US ZIP as its store finder lists them (12 nearest): store_id, store_number,
   * address, public phone, coordinates, distance, hours, the pickup flag and services (EBT, WIC, ATM, propane and
   * more). Costs 1 credit.
   */
  async stores(options: FamilydollarStoresOptions): Promise<Record<string, unknown>> {
    return this.post("stores", options);
  }

  /**
   * Family Dollar's store directory by url or slug: a state (its cities), a city (its stores) or a store page (the
   * store with hours, services and nearby stores). An unknown page is a charged 404. Costs 1 credit.
   */
  async store(options: FamilydollarStoreOptions): Promise<Record<string, unknown>> {
    return this.post("store", options);
  }

  /**
   * The newest reviews of one item as its product page shows them (up to 8, no paging) with the rating breakdown.
   * No reviewer names, locations or photos. An unknown item is a charged 404. Costs 1 credit.
   */
  async reviews(options: FamilydollarItemOptions): Promise<Record<string, unknown>> {
    return this.post("reviews", options);
  }

  /**
   * Family Dollar's digital coupons as its coupon page lists them to a visitor who is not signed in: offer, brand,
   * description, terms and dates as shown; category and q narrow the list. Costs 1 credit.
   */
  async coupons(options: FamilydollarCouponsOptions = {}): Promise<Record<string, unknown>> {
    return this.post("coupons", options);
  }

  /**
   * The weekly ad Family Dollar shows for one store (store_number and store_id together): its flyers with validity
   * dates and the items with price text and pre / post text exactly as the ad prints them. Weekly ad prices are
   * regional. An unknown store is a charged 404. Costs 1 credit.
   */
  async weeklyAd(options: FamilydollarWeeklyAdOptions): Promise<Record<string, unknown>> {
    return this.post("weekly-ad", options);
  }
}
