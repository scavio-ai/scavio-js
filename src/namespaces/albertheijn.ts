import type { Scavio } from "../client.js";

// Albert Heijn (ah.nl, the Netherlands, and ah.be, Belgium; EUR): 8 endpoints. Every option and its doc mirrors the
// API's own request schema; Scavio fetches the public page on request. Bonus and was prices are returned as shown
// by Albert Heijn; a Gall & Gall card price comes apart as member_price. The server enforces the value rules and
// the one-of rules. Every call raises the request timeout to ALBERTHEIJN_TIMEOUT and never lowers a longer client
// timeout. Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every albertheijn call. */
export const ALBERTHEIJN_TIMEOUT = 180_000;

export interface AlbertHeijnSearchOptions {
  /** Search text, as typed in the shop's search box (Dutch product names work best). */
  query: string;
  /**
   * nl (default): Albert Heijn Netherlands, ah.nl. be: Albert Heijn Belgium, ah.be. Both in Dutch with prices in EUR;
   * prices, Bonus offers and promotion ids differ per market. 1 credit a call.
   */
  country?: "nl" | "be";
  /** Page (default 1), 36 products a page; total_pages says how deep the list goes. */
  page?: number;
  /**
   * The shop's own orders: RELEVANCE (default), PRICE_LOW_HIGH, PRICE_HIGH_LOW, NUTRI_SCORE_A_E, CALORIES_LOW_HIGH,
   * SUGAR_LOW_HIGH, CARBOHYDRATE_LOW_HIGH, FAT_LOW_HIGH, SALT_LOW_HIGH, PROTEIN_HIGH_LOW, FIBER_HIGH_LOW.
   */
  sort?: "RELEVANCE" | "PRICE_LOW_HIGH" | "PRICE_HIGH_LOW" | "NUTRI_SCORE_A_E" | "CALORIES_LOW_HIGH" | "SUGAR_LOW_HIGH" | "CARBOHYDRATE_LOW_HIGH" | "FAT_LOW_HIGH" | "SALT_LOW_HIGH" | "PROTEIN_HIGH_LOW" | "FIBER_HIGH_LOW";
  /** Brand filter: one value as facets returns it (facets[].values[].value). */
  brand?: string;
  /**
   * Diet filter (e.g. biologisch, vegetarisch, laag-suiker): one value as facets returns it (facets[].values[].value).
   */
  diet?: string;
  /** Allergy filter (e.g. zonder-gluten, zonder-lactose): one value as facets returns it (facets[].values[].value). */
  allergy?: string;
  /** Nutri-Score filter: a to e. */
  nutri_score?: "a" | "b" | "c" | "d" | "e";
  /** Price band as facets returns it, in euro cents: "[100,200)" is 1.00 to 2.00 EUR. */
  price_range?: string;
  /** Product type filter: a facets Soort value (a category id). */
  category_id?: number;
  /** true: keep the products with a Bonus offer this week. */
  bonus?: boolean;
  [key: string]: unknown;
}

export interface AlbertHeijnProductOptions {
  /** An Albert Heijn product id (items[].product_id, e.g. wi441199). */
  product_id?: string | number;
  /**
   * Or a product link: https://www.ah.nl/producten/product/wi<id>/<name> (or ah.be). A link with its name answers
   * faster than an id alone.
   */
  url?: string;
  /**
   * nl (default): Albert Heijn Netherlands, ah.nl. be: Albert Heijn Belgium, ah.be. Both in Dutch with prices in EUR;
   * prices, Bonus offers and promotion ids differ per market. 1 credit a call.
   */
  country?: "nl" | "be";
  [key: string]: unknown;
}

export interface AlbertHeijnBonusOptions {
  /**
   * nl (default): Albert Heijn Netherlands, ah.nl. be: Albert Heijn Belgium, ah.be. Both in Dutch with prices in EUR;
   * prices, Bonus offers and promotion ids differ per market. 1 credit a call.
   */
  country?: "nl" | "be";
  /**
   * Bonus week number (bonus_periods[].week): the current week by default; the shop also shows next week from midweek.
   */
  week?: number;
  /** Keep one Bonus category (categories[].id, e.g. kaas, ETOS, GALL). */
  category?: string;
  [key: string]: unknown;
}

export interface AlbertHeijnBonusGroupOptions {
  /**
   * A Bonus promotion id (bonus promotions[].promotion_id; some carry a leading minus, e.g. -22728). Ids are per
   * market.
   */
  promotion_id?: string | number;
  /** Or a Bonus group link: https://www.ah.nl/bonus/groep/<id> (or ah.be). */
  url?: string;
  /**
   * nl (default): Albert Heijn Netherlands, ah.nl. be: Albert Heijn Belgium, ah.be. Both in Dutch with prices in EUR;
   * prices, Bonus offers and promotion ids differ per market. 1 credit a call.
   */
  country?: "nl" | "be";
  /** The Bonus week the promotion belongs to (default: the current week). */
  week?: number;
  [key: string]: unknown;
}

export interface AlbertHeijnCategoriesOptions {
  /**
   * nl (default): Albert Heijn Netherlands, ah.nl. be: Albert Heijn Belgium, ah.be. Both in Dutch with prices in EUR;
   * prices, Bonus offers and promotion ids differ per market. 1 credit a call.
   */
  country?: "nl" | "be";
  [key: string]: unknown;
}

export interface AlbertHeijnCategoryOptions {
  /** A category id from categories[] or subcategories[]. */
  category_id?: number;
  /** That category's slug, exactly as categories[] or subcategories[] gives it (a wrong slug is a not-found). */
  slug?: string;
  /** Or a category link: https://www.ah.nl/producten/<id>/<slug> (or ah.be). */
  url?: string;
  /**
   * nl (default): Albert Heijn Netherlands, ah.nl. be: Albert Heijn Belgium, ah.be. Both in Dutch with prices in EUR;
   * prices, Bonus offers and promotion ids differ per market. 1 credit a call.
   */
  country?: "nl" | "be";
  /** Page (default 1), 36 products a page; total_pages says how deep the list goes. */
  page?: number;
  /**
   * The shop's own orders: RELEVANCE (default), PRICE_LOW_HIGH, PRICE_HIGH_LOW, NUTRI_SCORE_A_E, CALORIES_LOW_HIGH,
   * SUGAR_LOW_HIGH, CARBOHYDRATE_LOW_HIGH, FAT_LOW_HIGH, SALT_LOW_HIGH, PROTEIN_HIGH_LOW, FIBER_HIGH_LOW.
   */
  sort?: "RELEVANCE" | "PRICE_LOW_HIGH" | "PRICE_HIGH_LOW" | "NUTRI_SCORE_A_E" | "CALORIES_LOW_HIGH" | "SUGAR_LOW_HIGH" | "CARBOHYDRATE_LOW_HIGH" | "FAT_LOW_HIGH" | "SALT_LOW_HIGH" | "PROTEIN_HIGH_LOW" | "FIBER_HIGH_LOW";
  [key: string]: unknown;
}

export interface AlbertHeijnStoresOptions {
  /** A city or town (e.g. Amsterdam, Den Haag, Utrecht; in be: Antwerpen, Gent, Brussel). */
  city: string;
  /**
   * nl (default): Albert Heijn Netherlands, ah.nl. be: Albert Heijn Belgium, ah.be. Both in Dutch with prices in EUR;
   * prices, Bonus offers and promotion ids differ per market. 1 credit a call.
   */
  country?: "nl" | "be";
  [key: string]: unknown;
}

export interface AlbertHeijnStoreOptions {
  /** An Albert Heijn store id (stores[].store_id). */
  store_id?: string | number;
  /** Or a store link: https://www.ah.nl/winkels/nederland/<city>/<street>/<id> (or ah.be /winkels/belgie/...). */
  url?: string;
  /**
   * nl (default): Albert Heijn Netherlands, ah.nl. be: Albert Heijn Belgium, ah.be. Both in Dutch with prices in EUR;
   * prices, Bonus offers and promotion ids differ per market. 1 credit a call.
   */
  country?: "nl" | "be";
  [key: string]: unknown;
}

export class AlbertHeijnNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, timeout = ALBERTHEIJN_TIMEOUT): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/albertheijn/${path}`, options, undefined, timeout);
  }

  /**
   * Search Albert Heijn: ah.nl (the Netherlands; country nl, the default) or ah.be (Belgium; country be), in Dutch,
   * prices in EUR. Costs 1 credit.
   */
  async search(options: AlbertHeijnSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /** One Albert Heijn product in full, by product id or link. Costs 1 credit. */
  async product(options: AlbertHeijnProductOptions = {}): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /** The weekly Bonus offers of Albert Heijn. Costs 1 credit. */
  async bonus(options: AlbertHeijnBonusOptions = {}): Promise<Record<string, unknown>> {
    return this.post("bonus", options);
  }

  /** The products in one Bonus promotion (e.g. 1+1 gratis on a range), by promotion id or link. Costs 1 credit. */
  async bonusGroup(options: AlbertHeijnBonusGroupOptions = {}): Promise<Record<string, unknown>> {
    return this.post("bonus-group", options);
  }

  /** The top-level product categories of Albert Heijn. Costs 1 credit. */
  async categories(options: AlbertHeijnCategoriesOptions = {}): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }

  /**
   * One Albert Heijn category's products by category_id + slug (from categories or subcategories) or link, with sort
   * and paging. Costs 1 credit.
   */
  async category(options: AlbertHeijnCategoryOptions = {}): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /** Every Albert Heijn store in a city or town. Costs 1 credit. */
  async stores(options: AlbertHeijnStoresOptions): Promise<Record<string, unknown>> {
    return this.post("stores", options);
  }

  /** One Albert Heijn store's page by store id or link. Costs 1 credit. */
  async store(options: AlbertHeijnStoreOptions = {}): Promise<Record<string, unknown>> {
    return this.post("store", options);
  }
}
