import type { Scavio } from "../client.js";

// JB Hi-Fi (jbhifi.com.au, AUD, and jbhifi.co.nz, NZD): 11 endpoints. Every option and its doc mirrors the API's
// own request schema; Scavio fetches the public page on request. A was price is returned only when JB Hi-Fi shows
// one; store_stock gives in stock and on display flags (no unit counts). SKUs and store ids differ per market. The
// server enforces the value rules and the one-of rules. Every call raises the request timeout to JBHIFI_TIMEOUT
// (JBHIFI_SLOW_TIMEOUT on the slow endpoints) and never lowers a longer client timeout. Failed calls and refused
// inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every jbhifi call except the slow ones. */
export const JBHIFI_TIMEOUT = 120_000;
/** Minimum request timeout (ms) for search, storeStock, stores, category, brand, deals, catalogues, reviews. */
export const JBHIFI_SLOW_TIMEOUT = 180_000;

export interface JbHifiSearchOptions {
  /** Keywords (required). */
  query: string;
  /** Page, 1-8 (default 1). */
  page?: number;
  /** 36 (default), 72 or 100 products a page. */
  page_size?: 36 | 72 | 100;
  /** relevance (default), price_asc, price_desc, newest, oldest, name_asc, name_desc, rating_desc. */
  sort?: "relevance" | "price_asc" | "price_desc" | "newest" | "oldest" | "name_asc" | "name_desc" | "rating_desc";
  /** Products of this brand (facets.Brand[].value). */
  brand?: string;
  /**
   * Facet filters as the listing's facets name them: { name: value or [values] } (e.g. Category, "Sold by", "Screen
   * Size (Inches)").
   */
  filters?: Record<string, string | string[]>;
  /**
   * au (jbhifi.com.au, AUD, default) or nz (jbhifi.co.nz, NZD). A JB Hi-Fi link sets it. SKUs and store ids differ
   * between the two.
   */
  country?: "au" | "nz";
  [key: string]: unknown;
}

export interface JbHifiProductOptions {
  /** A product handle (items[].handle; the end of a product link). Send handle, sku or url. */
  handle?: string;
  /** A JB Hi-Fi SKU (items[].sku) of the market in country. */
  sku?: string | number;
  /** A jbhifi.com.au or jbhifi.co.nz product link (sets country). */
  url?: string;
  /**
   * au (jbhifi.com.au, AUD, default) or nz (jbhifi.co.nz, NZD). A JB Hi-Fi link sets it. SKUs and store ids differ
   * between the two.
   */
  country?: "au" | "nz";
  [key: string]: unknown;
}

export interface JbHifiStoreStockOptions {
  /** A product handle (items[].handle; the end of a product link). Send handle, sku or url. */
  handle?: string;
  /**
   * 1-20 JB Hi-Fi store ids (stores[].store_id) of the market: a list, a number or comma-separated. Send store_id or
   * postcode.
   */
  store_id?: string | number | Array<string | number>;
  /** A JB Hi-Fi SKU (items[].sku) of the market in country. */
  sku?: string | number;
  /** A jbhifi.com.au or jbhifi.co.nz product link (sets country). */
  url?: string;
  /**
   * au (jbhifi.com.au, AUD, default) or nz (jbhifi.co.nz, NZD). A JB Hi-Fi link sets it. SKUs and store ids differ
   * between the two.
   */
  country?: "au" | "nz";
  /** A 4-digit postcode: the stores nearest it. */
  postcode?: string | number;
  /** With postcode: stores to return, 1-50 (default 10). */
  limit?: number;
  [key: string]: unknown;
}

export interface JbHifiStoresOptions {
  /** A 4-digit postcode: stores sorted nearest it, with distance_km. Without it, every store of the market. */
  postcode?: string | number;
  /** Australia: ACT, NSW, NT, QLD, SA, TAS, VIC or WA. New Zealand: North Island or South Island. */
  state?: string;
  /** store, home (JB Hi-Fi Home) or warehouse. */
  type?: "store" | "home" | "warehouse";
  /** Stores to return, 1-300 (default 20 near a postcode, else all). */
  limit?: number;
  /**
   * au (jbhifi.com.au, AUD, default) or nz (jbhifi.co.nz, NZD). A JB Hi-Fi link sets it. SKUs and store ids differ
   * between the two.
   */
  country?: "au" | "nz";
  [key: string]: unknown;
}

export interface JbHifiCategoryOptions {
  /** A collection path from categories (menus[].collection) or a JB Hi-Fi collection link. */
  category: string;
  /** Page, 1-8 (default 1). */
  page?: number;
  /** 36 (default), 72 or 100 products a page. */
  page_size?: 36 | 72 | 100;
  /** relevance (default), price_asc, price_desc, newest, oldest, name_asc, name_desc, rating_desc. */
  sort?: "relevance" | "price_asc" | "price_desc" | "newest" | "oldest" | "name_asc" | "name_desc" | "rating_desc";
  /** Products of this brand (facets.Brand[].value). */
  brand?: string;
  /**
   * Facet filters as the listing's facets name them: { name: value or [values] } (e.g. Category, "Sold by", "Screen
   * Size (Inches)").
   */
  filters?: Record<string, string | string[]>;
  /**
   * au (jbhifi.com.au, AUD, default) or nz (jbhifi.co.nz, NZD). A JB Hi-Fi link sets it. SKUs and store ids differ
   * between the two.
   */
  country?: "au" | "nz";
  [key: string]: unknown;
}

export interface JbHifiBrandOptions {
  /** A brand as the facets write it (facets.Brand[].value). */
  brand: string;
  /** A collection path: the brand inside it. */
  category?: string;
  /** Page, 1-8 (default 1). */
  page?: number;
  /** 36 (default), 72 or 100 products a page. */
  page_size?: 36 | 72 | 100;
  /** relevance (default), price_asc, price_desc, newest, oldest, name_asc, name_desc, rating_desc. */
  sort?: "relevance" | "price_asc" | "price_desc" | "newest" | "oldest" | "name_asc" | "name_desc" | "rating_desc";
  /**
   * Facet filters as the listing's facets name them: { name: value or [values] } (e.g. Category, "Sold by", "Screen
   * Size (Inches)").
   */
  filters?: Record<string, string | string[]>;
  /**
   * au (jbhifi.com.au, AUD, default) or nz (jbhifi.co.nz, NZD). A JB Hi-Fi link sets it. SKUs and store ids differ
   * between the two.
   */
  country?: "au" | "nz";
  [key: string]: unknown;
}

export interface JbHifiDealsOptions {
  /** on_sale (default), hottest or clearance. Send deal or collection. */
  deal?: "on_sale" | "hottest" | "clearance";
  /** Any deals or clearance collection path from categories. */
  collection?: string;
  /** Page, 1-8 (default 1). */
  page?: number;
  /** 36 (default), 72 or 100 products a page. */
  page_size?: 36 | 72 | 100;
  /** relevance (default), price_asc, price_desc, newest, oldest, name_asc, name_desc, rating_desc. */
  sort?: "relevance" | "price_asc" | "price_desc" | "newest" | "oldest" | "name_asc" | "name_desc" | "rating_desc";
  /** Products of this brand (facets.Brand[].value). */
  brand?: string;
  /**
   * Facet filters as the listing's facets name them: { name: value or [values] } (e.g. Category, "Sold by", "Screen
   * Size (Inches)").
   */
  filters?: Record<string, string | string[]>;
  /**
   * au (jbhifi.com.au, AUD, default) or nz (jbhifi.co.nz, NZD). A JB Hi-Fi link sets it. SKUs and store ids differ
   * between the two.
   */
  country?: "au" | "nz";
  [key: string]: unknown;
}

export interface JbHifiCategoriesOptions {
  /**
   * au (jbhifi.com.au, AUD, default) or nz (jbhifi.co.nz, NZD). A JB Hi-Fi link sets it. SKUs and store ids differ
   * between the two.
   */
  country?: "au" | "nz";
  [key: string]: unknown;
}

export interface JbHifiCataloguesOptions {
  /**
   * au (jbhifi.com.au, AUD, default) or nz (jbhifi.co.nz, NZD). A JB Hi-Fi link sets it. SKUs and store ids differ
   * between the two.
   */
  country?: "au" | "nz";
  [key: string]: unknown;
}

export interface JbHifiSuggestionsOptions {
  /** The text typed so far (2-60 characters). A SKU finds its product. */
  query: string;
  /**
   * au (jbhifi.com.au, AUD, default) or nz (jbhifi.co.nz, NZD). A JB Hi-Fi link sets it. SKUs and store ids differ
   * between the two.
   */
  country?: "au" | "nz";
  [key: string]: unknown;
}

export interface JbHifiReviewsOptions {
  /** A product handle (items[].handle; the end of a product link). Send handle, sku or url. */
  handle?: string;
  /** A JB Hi-Fi SKU (items[].sku) of the market in country. */
  sku?: string | number;
  /** A jbhifi.com.au or jbhifi.co.nz product link (sets country). */
  url?: string;
  /**
   * au (jbhifi.com.au, AUD, default) or nz (jbhifi.co.nz, NZD). A JB Hi-Fi link sets it. SKUs and store ids differ
   * between the two.
   */
  country?: "au" | "nz";
  /** Page, 1-5 (default 1): page 1 holds 8 reviews, each further page up to 30. */
  page?: number;
  [key: string]: unknown;
}

export class JbHifiNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, timeout = JBHIFI_TIMEOUT): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/jbhifi/${path}`, options, undefined, timeout);
  }

  /**
   * Search the products of JB Hi-Fi (jbhifi.com.au and jbhifi.co.nz, the Australian and New Zealand consumer
   * electronics retailer). Costs 1 credit.
   */
  async search(options: JbHifiSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options, JBHIFI_SLOW_TIMEOUT);
  }

  /**
   * One product of JB Hi-Fi (jbhifi.com.au and jbhifi.co.nz, the Australian and New Zealand consumer electronics
   * retailer). Costs 1 credit.
   */
  async product(options: JbHifiProductOptions = {}): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * One product at JB Hi-Fi stores, from JB Hi-Fi (jbhifi.com.au and jbhifi.co.nz, the Australian and New Zealand
   * consumer electronics retailer). Costs 1 credit by store_id, 2 with a postcode (the product page plus the store
   * finder).
   */
  async storeStock(options: JbHifiStoreStockOptions = {}): Promise<Record<string, unknown>> {
    return this.post("store-stock", options, JBHIFI_SLOW_TIMEOUT);
  }

  /** JB Hi-Fi stores of one country. Costs 1 credit. */
  async stores(options: JbHifiStoresOptions = {}): Promise<Record<string, unknown>> {
    return this.post("stores", options, JBHIFI_SLOW_TIMEOUT);
  }

  /**
   * One collection (category) of JB Hi-Fi (jbhifi.com.au and jbhifi.co.nz, the Australian and New Zealand consumer
   * electronics retailer). Costs 1 credit.
   */
  async category(options: JbHifiCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options, JBHIFI_SLOW_TIMEOUT);
  }

  /**
   * One brand's products on JB Hi-Fi (jbhifi.com.au and jbhifi.co.nz, the Australian and New Zealand consumer
   * electronics retailer). Costs 1 credit.
   */
  async brand(options: JbHifiBrandOptions): Promise<Record<string, unknown>> {
    return this.post("brand", options, JBHIFI_SLOW_TIMEOUT);
  }

  /**
   * JB Hi-Fi's deal collections on JB Hi-Fi (jbhifi.com.au and jbhifi.co.nz, the Australian and New Zealand consumer
   * electronics retailer). Costs 1 credit.
   */
  async deals(options: JbHifiDealsOptions = {}): Promise<Record<string, unknown>> {
    return this.post("deals", options, JBHIFI_SLOW_TIMEOUT);
  }

  /**
   * The site menu of JB Hi-Fi (jbhifi.com.au and jbhifi.co.nz, the Australian and New Zealand consumer electronics
   * retailer). Costs 1 credit.
   */
  async categories(options: JbHifiCategoriesOptions = {}): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }

  /** The current catalogues JB Hi-Fi lists on JB Hi-Fi. Costs 1 credit. */
  async catalogues(options: JbHifiCataloguesOptions = {}): Promise<Record<string, unknown>> {
    return this.post("catalogues", options, JBHIFI_SLOW_TIMEOUT);
  }

  /** What the JB Hi-Fi search box suggests for text typed, on JB Hi-Fi. Costs 1 credit. */
  async suggestions(options: JbHifiSuggestionsOptions): Promise<Record<string, unknown>> {
    return this.post("suggestions", options);
  }

  /**
   * Customer reviews of one product on JB Hi-Fi (jbhifi.com.au and jbhifi.co.nz, the Australian and New Zealand
   * consumer electronics retailer). Costs 1 credit by handle or url, 2 by sku alone (the SKU is looked up first).
   */
  async reviews(options: JbHifiReviewsOptions = {}): Promise<Record<string, unknown>> {
    return this.post("reviews", options, JBHIFI_SLOW_TIMEOUT);
  }
}
