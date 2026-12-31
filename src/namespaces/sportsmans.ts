import type { Scavio } from "../client.js";

// Sportsman's Warehouse (hunting, fishing, shooting and camping gear), 5 endpoints on the US store, prices in USD. Every
// method raises the request timeout to SPORTSMANS_TIMEOUT; a longer client timeout wins.
export const SPORTSMANS_TIMEOUT = 100_000;

export type SportsmansSort =
  | "relevance"
  | "top_rated"
  | "price_asc"
  | "price_desc"
  | "sale"
  | "newest";

export type SportsmansDepartment =
  | "ammo"
  | "guns"
  | "optics"
  | "gun_safes"
  | "shooting"
  | "hunting"
  | "archery"
  | "fishing"
  | "clothing"
  | "camo"
  | "footwear"
  | "camping"
  | "cooking"
  | "knives_tools"
  | "electronics"
  | "boating";

export interface SportsmansSearchOptions {
  /** Search words, 1 to 100 characters. */
  query: string;
  /** Sort order. Defaults to relevance. */
  sort_by?: SportsmansSort;
  /** Page number, 1 to 200. Defaults to 1. */
  page?: number;
  [key: string]: unknown;
}

export interface SportsmansCategoryOptions {
  /** A Sportsman's Warehouse category link, or its path as subcategories[].path or breadcrumb[].path gives it. It ends in c/cat and a number. */
  category: string;
  /** Sort order. Defaults to relevance. */
  sort_by?: SportsmansSort;
  /** Page number, 1 to 200. Defaults to 1. */
  page?: number;
  [key: string]: unknown;
}

/** Send url or product_id. */
export interface SportsmansProductOptions {
  /** A Sportsman's Warehouse product link. Send url or product_id. */
  url?: string;
  /** Instead of url: product_id from a list, or one size's sku. */
  product_id?: string;
  [key: string]: unknown;
}

export interface SportsmansClearanceOptions {
  /** The clearance department. */
  department: SportsmansDepartment;
  /** Sort order. Defaults to relevance. */
  sort_by?: SportsmansSort;
  /** Page number, 1 to 200. Defaults to 1. */
  page?: number;
  [key: string]: unknown;
}

/** Send state or url, not both. */
export interface SportsmansStoresOptions {
  /** Two-letter US state code. Send state or url, not both. */
  state?: string;
  /** Instead of state: one store's link, as stores[].url gives it. */
  url?: string;
  [key: string]: unknown;
}

export class SportsmansNamespace {
  constructor(private client: Scavio) {}

  private post(endpoint: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/sportsmans/${endpoint}`, options, undefined, SPORTSMANS_TIMEOUT);
  }

  /**
   * Search Sportsman's Warehouse (hunting, fishing, shooting and camping gear, clothing and footwear): 46 products a
   * page with prices, rating and the total number of results. US store, prices in USD. price is what the store
   * charges now, the lowest when sizes differ, price_max the highest then, regular_price the original price when the
   * store shows a markdown for a single price, null otherwise. Words that match nothing are answered with loose
   * matches. Usually 4 to 20 s, at times 40 s or more; allow 100 s. 1 credit. Failed calls and refused inputs are
   * free; an empty list and a page the store no longer has are charged.
   */
  async search(options: SportsmansSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One page of a Sportsman's Warehouse category by its link or path, 46 products a page, with its subcategories. A
   * top category lists its subcategories and no products: send one of their paths. US store, prices in USD. price is
   * what the store charges now, the lowest when sizes differ, price_max the highest then, regular_price the original
   * price when the store shows a markdown for a single price, null otherwise. Usually 4 to 20 s, at times 40 s or
   * more; allow 100 s. 1 credit. Failed calls and refused inputs are free; an empty list and a page the store no
   * longer has are charged.
   */
  async category(options: SportsmansCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * One Sportsman's Warehouse product by its link or id: prices, availability, description, features, images, rating
   * and one variant per size or choice with its sku, price, availability, upc and clearance, whether the store marks
   * that very size as clearance. US store, prices in USD. regular_price is known only for a product with one
   * variant. Stock is the website's, not one store's, and has no quantity. Usually 4 to 20 s, at times 40 s or more;
   * allow 100 s. 1 credit. Failed calls and refused inputs are free; a page the store no longer has is charged.
   */
  async product(options: SportsmansProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * One page of one department of Sportsman's Warehouse's online clearance, 46 products a page. Markdowns made only
   * inside one store are not on the website. US store, prices in USD. price is what the store charges now, the
   * lowest when sizes differ, price_max the highest then, regular_price the original price when the store shows a
   * markdown for a single price, null otherwise. Usually 4 to 20 s, at times 40 s or more; allow 100 s. 1 credit.
   * Failed calls and refused inputs are free; an empty list and a page the store no longer has are charged.
   */
  async clearance(options: SportsmansClearanceOptions): Promise<Record<string, unknown>> {
    return this.post("clearance", options);
  }

  /**
   * The Sportsman's Warehouse stores of a US state with city and link, or one store's address, ZIP, phone,
   * coordinates and opening hours by its link. By state only city, state and url are filled: send a url for the
   * rest. No search by ZIP. Usually 4 to 20 s, at times 40 s or more; allow 100 s. 1 credit. Failed calls and
   * refused inputs are free; a page the store no longer has is charged.
   */
  async stores(options: SportsmansStoresOptions): Promise<Record<string, unknown>> {
    return this.post("stores", options);
  }
}
