import type { Scavio } from "../client.js";

// Woolworths Australia (woolworths.com.au, Australia's largest supermarket chain; Australia only, AUD; not
// Woolworths New Zealand or Woolworths South Africa): 10 endpoints. Every option and its doc mirrors the API's
// own request schema. Prices are the national online price Woolworths shows a visitor without an account;
// was prices and promotion tags are returned verbatim as shown by Woolworths (no saving is computed). Per-store
// prices and Everyday Rewards member prices are not returned. storeStock says in stock yes / no at the stores
// nearest a postcode or a point (up to 5): Woolworths shows no unit counts there. Credits: 1; category and
// specials 2; storeStock 2 with latitude and longitude, 3 with a postcode. The server enforces the value rules
// and the one-of rules (product: stockcode or url; stores: postcode or suburb; storeStock: postcode or latitude
// and longitude). Every call raises the request timeout to WOOLWORTHS_TIMEOUT (category, specials and
// storeStock to WOOLWORTHS_SLOW_TIMEOUT) and never lowers a longer client timeout. Failed calls and refused
// inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every woolworths call except category, specials and storeStock. */
export const WOOLWORTHS_TIMEOUT = 120_000;
/** Minimum request timeout (ms) for category, specials and storeStock. */
export const WOOLWORTHS_SLOW_TIMEOUT = 180_000;

/** relevance (default), price_asc, price_desc, unit_price_asc (lowest price per kg / L / each upward) or name. */
export type WoolworthsSort = "relevance" | "price_asc" | "price_desc" | "unit_price_asc" | "name";
/** The specials groups: half_price (default), lower_shelf, buy_more_save_more, everyday_low or seasonal. */
export type WoolworthsSpecialsType = "half_price" | "lower_shelf" | "buy_more_save_more" | "everyday_low" | "seasonal";

interface WoolworthsPaged {
  /** Page (1-300), 36 items per page. */
  page?: number;
  sort?: WoolworthsSort;
  [key: string]: unknown;
}

export interface WoolworthsSearchOptions extends WoolworthsPaged {
  /** Keywords, as typed in the Woolworths search box, e.g. "milk". */
  query: string;
}

export interface WoolworthsProductOptions {
  /** A Woolworths stockcode (items[].stockcode, e.g. 88436). Send stockcode or url. */
  stockcode?: string | number;
  /** A woolworths.com.au/shop/productdetails/<stockcode>/<name> link, instead of stockcode. */
  url?: string;
  [key: string]: unknown;
}

export interface WoolworthsCategoriesOptions {
  /** A category id (e.g. "1_6E4F4E4"): only that category and its subcategories. Without it: the whole tree. */
  category_id?: string;
  [key: string]: unknown;
}

export interface WoolworthsCategoryOptions extends WoolworthsPaged {
  /** A category id as categories lists it (e.g. "1_6E4F4E4" Dairy, Eggs & Fridge; "1_223D9D6" Milk). */
  category_id: string;
}

export interface WoolworthsSpecialsOptions extends WoolworthsPaged {
  type?: WoolworthsSpecialsType;
}

export interface WoolworthsSuggestionsOptions {
  /** The start of a search, as typed, e.g. "tim t". */
  query: string;
  [key: string]: unknown;
}

export interface WoolworthsStoresOptions {
  /** A 4-digit Australian postcode (e.g. "2000"). Send postcode or suburb. */
  postcode?: string | number;
  /** An Australian suburb name (e.g. "Fremantle"), instead of postcode. */
  suburb?: string;
  /** How many stores (1-20, default 10). */
  max?: number;
  /** click_and_collect: only stores that offer Click & Collect. */
  facility?: "click_and_collect";
  [key: string]: unknown;
}

export interface WoolworthsStoreOptions {
  /** A Woolworths supermarket store number (stores[].store_no, e.g. 8964). */
  store_no: string | number;
  [key: string]: unknown;
}

export interface WoolworthsStoreStockOptions {
  /** A Woolworths stockcode (items[].stockcode, e.g. 88436). */
  stockcode: string | number;
  /** A 4-digit Australian postcode: stores near it (3 credits). Send postcode or latitude and longitude. */
  postcode?: string | number;
  /** Latitude (-44 to -9), with longitude, instead of postcode (2 credits). */
  latitude?: number;
  /** Longitude (112 to 154), with latitude. */
  longitude?: number;
  /** How many nearby stores (1-5, default 5). */
  max?: number;
  /** true: only stores where the item shows as available. */
  in_stock_only?: boolean;
  [key: string]: unknown;
}

export interface WoolworthsReviewsOptions {
  /** A Woolworths stockcode (items[].stockcode, e.g. 88436). */
  stockcode: string | number;
  /** Page (1-200), 10 reviews per page, newest to oldest. */
  page?: number;
  [key: string]: unknown;
}

export class WoolworthsNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, timeout = WOOLWORTHS_TIMEOUT): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/woolworths/${path}`, options, undefined, timeout);
  }

  /**
   * Search Woolworths Australia by keywords, with five sorts and the site's category counts. Scavio fetches the
   * public Woolworths page on request. Costs 1 credit.
   */
  async search(options: WoolworthsSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One Woolworths Australia product by stockcode or link: price, was price and promotion tags as shown by
   * Woolworths, ingredients, allergens, nutrition, Health Star Rating and the country-of-origin label. Costs 1 credit.
   */
  async product(options: WoolworthsProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /** Woolworths Australia's category tree, specials groups included, or one category and its subcategories. Costs 1 credit. */
  async categories(options: WoolworthsCategoriesOptions = {}): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }

  /** One Woolworths Australia category's products by category id, 36 per page, with sort. Costs 2 credits. */
  async category(options: WoolworthsCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options, WOOLWORTHS_SLOW_TIMEOUT);
  }

  /** One Woolworths Australia specials group, 36 per page, with was prices and promotion texts as shown by Woolworths. Costs 2 credits. */
  async specials(options: WoolworthsSpecialsOptions = {}): Promise<Record<string, unknown>> {
    return this.post("specials", options, WOOLWORTHS_SLOW_TIMEOUT);
  }

  /** The search suggestions Woolworths Australia shows for the start of a search. Costs 1 credit. */
  async suggestions(options: WoolworthsSuggestionsOptions): Promise<Record<string, unknown>> {
    return this.post("suggestions", options);
  }

  /** The Woolworths supermarkets nearest an Australian postcode or suburb (up to 20). Costs 1 credit. */
  async stores(options: WoolworthsStoresOptions): Promise<Record<string, unknown>> {
    return this.post("stores", options);
  }

  /** One Woolworths supermarket by store number: address, phone, trading hours and facilities. Costs 1 credit. */
  async store(options: WoolworthsStoreOptions): Promise<Record<string, unknown>> {
    return this.post("store", options);
  }

  /**
   * Whether one Woolworths Australia product shows as available (yes / no, no unit counts) at the stores nearest
   * a postcode or a point (up to 5). Costs 2 credits with latitude and longitude, 3 with a postcode.
   */
  async storeStock(options: WoolworthsStoreStockOptions): Promise<Record<string, unknown>> {
    return this.post("store-stock", options, WOOLWORTHS_SLOW_TIMEOUT);
  }

  /** One Woolworths Australia product's reviews, newest to oldest, 10 per page, with the rating summary; no reviewer names. Costs 1 credit. */
  async reviews(options: WoolworthsReviewsOptions): Promise<Record<string, unknown>> {
    return this.post("reviews", options);
  }
}
