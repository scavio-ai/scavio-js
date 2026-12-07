import type { Scavio } from "../client.js";

// Darty (darty.com; France, EUR): 11 endpoints. Every option and its doc mirrors the API's own request schema;
// Scavio fetches the public page on request. Strike prices and their labels are returned verbatim as shown by
// Darty. The server enforces the value rules and the one-of rules. Every call raises the request timeout to
// DARTY_TIMEOUT and never lowers a longer client timeout. Failed calls and refused inputs are not charged; a not-
// found is charged.

/** Minimum request timeout (ms) for every darty call. */
export const DARTY_TIMEOUT = 180_000;

export interface DartySearchOptions {
  /** Search text, as typed in the site's search box. */
  query: string;
  /** relevance (default, the site's own order), price_asc, price_desc, rating or newest. */
  sort?: "relevance" | "price_asc" | "price_desc" | "rating" | "newest";
  /** Page (default 1), 30 products a page; total_pages says how deep the list goes. */
  page?: number;
  /**
   * Filters from a previous answer's facets[].values[].filter (e.g. {"cat": "29052"}, {"m": "SAMSU"}, {"avis":
   * "400"}). Keys: cat, univ, m, c, cfid, avis, state, flag, prix_barre.
   */
  filters?: Record<string, string | number>;
  [key: string]: unknown;
}

export interface DartyCategoryOptions {
  /**
   * A Darty category link (…/index.html), one of its facet or brand pages (filtre__…, marque__…), or a link from
   * facets / sort_options (https://www.darty.com/nav/extra/list?cat=…).
   */
  url: string;
  /** relevance (default, the site's own order), price_asc, price_desc, rating or newest. */
  sort?: "relevance" | "price_asc" | "price_desc" | "rating" | "newest";
  /** Page (default 1), 30 products a page; total_pages says how deep the list goes. */
  page?: number;
  [key: string]: unknown;
}

export interface DartyCategoriesOptions {
  /** A Darty category link to list its subcategories; leave out for Darty's site plan (groups of category links). */
  url?: string;
  [key: string]: unknown;
}

export interface DartyDealsOptions {
  /** A Darty category link (…/index.html): deals reads that category's Bons Plans page. */
  url: string;
  /** relevance (default, the site's own order), price_asc, price_desc, rating or newest. */
  sort?: "relevance" | "price_asc" | "price_desc" | "rating" | "newest";
  /** Page (default 1), 30 products a page; total_pages says how deep the list goes. */
  page?: number;
  [key: string]: unknown;
}

export interface DartyProductOptions {
  /**
   * A Darty product code (items[].codic): digits for Darty's own range (e.g. 7460252), MC + digits for a marketplace
   * listing.
   */
  codic?: string | number;
  /** Or a darty.com product link (https://www.darty.com/nav/achat/…/<product>.html). */
  url?: string;
  [key: string]: unknown;
}

export interface DartyOffersOptions {
  /**
   * A Darty product code (items[].codic): digits for Darty's own range (e.g. 7460252), MC + digits for a marketplace
   * listing.
   */
  codic: string | number;
  /** relevance (default, the site's own ranking), price_asc, price_desc, seller_rating or delivery. */
  sort?: "relevance" | "price_asc" | "price_desc" | "seller_rating" | "delivery";
  [key: string]: unknown;
}

export interface DartyReviewsOptions {
  /**
   * A Darty product code (items[].codic): digits for Darty's own range (e.g. 7460252), MC + digits for a marketplace
   * listing.
   */
  codic: string | number;
  /** after_purchase (default): Avis après achat. long_term: Avis longue durée (reviews posted after months of use). */
  type?: "after_purchase" | "long_term";
  /** newest (default), oldest, rating_desc or rating_asc. */
  sort?: "newest" | "oldest" | "rating_desc" | "rating_asc";
  /** Page (default 1), 20 reviews a page. */
  page?: number;
  [key: string]: unknown;
}

export interface DartyStoreStockOptions {
  /**
   * A Darty product code (items[].codic): digits for Darty's own range (e.g. 7460252), MC + digits for a marketplace
   * listing.
   */
  codic: string | number;
  /** A French postcode (5 digits). */
  zip_code: string | number;
  [key: string]: unknown;
}

export interface DartyStoreOptions {
  /** A Darty store code (store-stock stores[].store_code). */
  store_code: string | number;
  [key: string]: unknown;
}

export interface DartyStoresOptions {
  /** A region slug (regions[].region), optionally with a department: auvergne-rhone-alpes/rhone. */
  region?: string;
  /** A city slug (cities[].city or top_cities[].city, e.g. lyon). */
  city?: string;
  /** Or a magasin.darty.com directory link. */
  url?: string;
  /** Page of a region or department (50 stores a page). */
  page?: number;
  [key: string]: unknown;
}

export interface DartySuggestionsOptions {
  /** The start of a search, as typed. */
  query: string;
  [key: string]: unknown;
}

export class DartyNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, timeout = DARTY_TIMEOUT): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/darty/${path}`, options, undefined, timeout);
  }

  /** Search Darty (darty.com, France, prices in EUR). Costs 1 credit. */
  async search(options: DartySearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /** One Darty category's products by category link, with sort and paging. Costs 1 credit. */
  async category(options: DartyCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /** Darty's categories. Costs 1 credit. */
  async categories(options: DartyCategoriesOptions = {}): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }

  /**
   * A Darty category's Bons Plans page (products with a promotion running), by category link, with sort and paging.
   * Costs 1 credit.
   */
  async deals(options: DartyDealsOptions): Promise<Record<string, unknown>> {
    return this.post("deals", options);
  }

  /** One Darty product in full, by codic or link. Costs 1 credit. */
  async product(options: DartyProductOptions = {}): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * Every offer on a Darty product's offers page (Darty and marketplace sellers; new, refurbished and used), by codic,
   * with sort. Costs 2 credits.
   */
  async offers(options: DartyOffersOptions): Promise<Record<string, unknown>> {
    return this.post("offers", options);
  }

  /** A Darty product's customer reviews, by codic. Costs 1 credit. */
  async reviews(options: DartyReviewsOptions): Promise<Record<string, unknown>> {
    return this.post("reviews", options);
  }

  /** Click and collect for one Darty product near a French postcode, per store. Costs 1 credit. */
  async storeStock(options: DartyStoreStockOptions): Promise<Record<string, unknown>> {
    return this.post("store-stock", options);
  }

  /** One Darty store by store code. Costs 1 credit. */
  async store(options: DartyStoreOptions): Promise<Record<string, unknown>> {
    return this.post("store", options);
  }

  /** Darty's store directory by region, department or city. Costs 1 credit. */
  async stores(options: DartyStoresOptions = {}): Promise<Record<string, unknown>> {
    return this.post("stores", options);
  }

  /** Darty's search box suggestions for the start of a search. Costs 1 credit. */
  async suggestions(options: DartySuggestionsOptions): Promise<Record<string, unknown>> {
    return this.post("suggestions", options);
  }
}
