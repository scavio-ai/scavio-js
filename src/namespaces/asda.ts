import type { Scavio } from "../client.js";

// Asda (one of the UK's largest supermarket chains; asda.com groceries, Great Britain, GBP): 8 endpoints, 1
// credit each. Every option and its doc mirrors the API's own request schema. Prices are the national online
// price; Rollback, was prices, multibuys and Asda Rewards values are returned as shown by Asda. fuelPrices lists
// petrol and diesel prices (pence per litre) per Asda filling station near a postcode, with the date Asda gives.
// Ratings are the aggregate only (no review texts); George clothing and per-store prices are not covered. The
// server enforces the value rules and the one-of rule (product: product_id or url). Every call raises the request
// timeout to ASDA_TIMEOUT (search, category and offers, which take 10-60 s, to ASDA_SLOW_TIMEOUT) and never
// lowers a longer client timeout. Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every asda call except search, category and offers. */
export const ASDA_TIMEOUT = 120_000;
/** Minimum request timeout (ms) for search, category and offers. */
export const ASDA_SLOW_TIMEOUT = 180_000;

/** relevance (default), price_asc, price_desc, unit_price_asc, unit_price_desc or rating_desc. */
export type AsdaSort = "relevance" | "price_asc" | "price_desc" | "unit_price_asc" | "unit_price_desc" | "rating_desc";

export interface AsdaSearchOptions {
  /** Search text, as typed in the shop's search box, e.g. "semi skimmed milk". */
  query: string;
  /** Page (1-100). */
  page?: number;
  sort?: AsdaSort;
  [key: string]: unknown;
}

export interface AsdaProductOptions {
  /** An Asda product id (items[].product_id, e.g. "165468"). Send product_id or url. */
  product_id?: string | number;
  /** Or a product link: https://www.asda.com/groceries/product/<shelf>/<name>/<id>. */
  url?: string;
  [key: string]: unknown;
}

export interface AsdaCategoryOptions {
  /** A category path as categories returns it (aisle or shelf paths answer products) or an asda.com groceries category link. */
  category: string;
  /** Page (1-100). */
  page?: number;
  [key: string]: unknown;
}

export interface AsdaCategoriesOptions {
  /** A department id (categories[].departments[].id) to list its aisles and shelves; omit for the top menu. */
  department_id?: string | number;
  [key: string]: unknown;
}

export interface AsdaOffersOptions {
  /** multibuys (default) or rollback. */
  type?: "multibuys" | "rollback";
  /** Page (1-100). */
  page?: number;
  [key: string]: unknown;
}

export interface AsdaStoresOptions {
  /** A UK postcode or town (e.g. "LS11 5AD", "Cardiff"). */
  postcode: string;
  /** Search radius in miles, 1 to 50 (default 25). */
  radius?: number;
  /** Stores to skip, nearest at the top: 0, 10, 20... (fuelPrices: 0, 20, 40...), up to 490. */
  offset?: number;
  [key: string]: unknown;
}

export type AsdaFuelPricesOptions = AsdaStoresOptions;

export interface AsdaStoreOptions {
  /** A store page link (stores[].store_page) or its path region/city/store (stores[].store_path). */
  store: string;
  [key: string]: unknown;
}

export class AsdaNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, timeout = ASDA_TIMEOUT): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/asda/${path}`, options, undefined, timeout);
  }

  /**
   * Search Asda groceries with six sorts and the shop's own query suggestions; Rollback, was prices, multibuys and
   * Asda Rewards values as shown by Asda. Scavio fetches the public Asda page on request. Costs 1 credit.
   */
  async search(options: AsdaSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options, ASDA_SLOW_TIMEOUT);
  }

  /** One Asda product in full: price, was price, Asda Rewards value, GTIN, ingredients, allergens and nutrition. Costs 1 credit. */
  async product(options: AsdaProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /** One Asda aisle's or shelf's products by path or link (a category or department path answers its landing list). Costs 1 credit. */
  async category(options: AsdaCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options, ASDA_SLOW_TIMEOUT);
  }

  /** The Asda grocery menu, or one department's aisles and shelves. Costs 1 credit. */
  async categories(options: AsdaCategoriesOptions = {}): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }

  /** Asda's multibuy or Rollback offer list, a page at a time. Costs 1 credit. */
  async offers(options: AsdaOffersOptions = {}): Promise<Record<string, unknown>> {
    return this.post("offers", options, ASDA_SLOW_TIMEOUT);
  }

  /** Asda stores near a UK postcode or town, 10 per answer, with hours, services and fuel prices. Costs 1 credit. */
  async stores(options: AsdaStoresOptions): Promise<Record<string, unknown>> {
    return this.post("stores", options);
  }

  /** One Asda store page by link or path. Costs 1 credit. */
  async store(options: AsdaStoreOptions): Promise<Record<string, unknown>> {
    return this.post("store", options);
  }

  /** Petrol and diesel prices (pence per litre) per Asda filling station near a UK postcode or town, with Asda's date. Costs 1 credit. */
  async fuelPrices(options: AsdaFuelPricesOptions): Promise<Record<string, unknown>> {
    return this.post("fuel-prices", options);
  }
}
