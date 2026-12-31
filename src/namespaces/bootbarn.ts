import type { Scavio } from "../client.js";

// Boot Barn (western and work boots, clothing and hats), 6 endpoints on the US store, prices in USD. Every method
// raises the request timeout to BOOTBARN_TIMEOUT; a longer client timeout wins.
export const BOOTBARN_TIMEOUT = 100_000;

export type BootbarnSort = "relevance" | "best_sellers" | "newest" | "featured" | "customer_favorites" | "price_asc" | "price_desc";

export interface BootbarnSearchOptions {
  /** Search words, 1 to 100 characters. */
  query: string;
  /** Sort order. Defaults to relevance. */
  sort_by?: "relevance" | "best_sellers" | "newest" | "price_asc" | "price_desc";
  /** Page number, 1 to 250. Defaults to 1. */
  page?: number;
  [key: string]: unknown;
}

export interface BootbarnCategoryOptions {
  /** A Boot Barn category link, or its path as subcategories[].path or breadcrumb[].path gives it. */
  category: string;
  /** Sort order. Defaults to relevance. */
  sort_by?: BootbarnSort;
  /** Page number, 1 to 250. Defaults to 1. */
  page?: number;
  [key: string]: unknown;
}

/** Send url or product_id. */
export interface BootbarnProductOptions {
  /** A Boot Barn product link. Send url or product_id. */
  url?: string;
  /** Instead of url: product_id from search, category or clearance. It can have letters. */
  product_id?: string;
  [key: string]: unknown;
}

export interface BootbarnClearanceOptions {
  /** Sort order. Defaults to relevance. */
  sort_by?: BootbarnSort;
  /** Page number, 1 to 250. Defaults to 1. */
  page?: number;
  [key: string]: unknown;
}

export interface BootbarnStoresOptions {
  /** 5-digit US ZIP code. Check it first: a ZIP that does not exist is answered with stores from somewhere else. */
  zip: string;
  /** How far to look, 1 to 500 miles. Defaults to 100. */
  radius_miles?: number;
  [key: string]: unknown;
}

/** Send zip or store_id, not both. */
export interface BootbarnStoreStockOptions {
  /** One size of a product: variants[].sku of product. */
  sku: string;
  /** 5-digit US ZIP code. Check it first: a ZIP that does not exist is answered with stores from somewhere else. */
  zip?: string;
  /** Instead of zip: store_id from stores. */
  store_id?: string;
  [key: string]: unknown;
}

export class BootbarnNamespace {
  constructor(private client: Scavio) {}

  private post(endpoint: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/bootbarn/${endpoint}`, options, undefined, BOOTBARN_TIMEOUT);
  }

  /**
   * Search Boot Barn (western and work boots, clothing and hats): 24 products a page with prices and the total number
   * of results. US store, prices in USD. price is what the store charges now, regular_price the original price when
   * there is a markdown, null otherwise. Words that match nothing are answered with loose matches. Usually 2 to 13 s;
   * allow 100 s. 2 credits. Failed calls and refused inputs are free; an empty list is charged.
   */
  async search(options: BootbarnSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One page of a Boot Barn category by its link or path, 48 products a page, with its subcategories. US store, prices
   * in USD. price is what the store charges now, regular_price the original price when there is a markdown, null
   * otherwise. Usually 2 to 13 s; allow 100 s. 2 credits. Failed calls and refused inputs are free; an empty list and
   * a page the store no longer has are charged.
   */
  async category(options: BootbarnCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * One Boot Barn product by its link or id: prices, availability, description, features, images, rating and one
   * variant per size with its sku, price, availability and online_quantity, how many are left online. US store, prices
   * in USD. variants[].sku is the input of storeStock. Usually 2 to 13 s; allow 100 s. 2 credits. Failed calls and
   * refused inputs are free; a page the store no longer has is charged.
   */
  async product(options: BootbarnProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * One page of Boot Barn's online clearance, 48 products a page, with the price now and the original price. Markdowns
   * made only inside one store are not on the website. For one kind of clearance send its subcategories[].path to
   * category. US store, prices in USD. Usually 2 to 13 s; allow 100 s. 2 credits. Failed calls and refused inputs are
   * free; an empty list is charged.
   */
  async clearance(options: BootbarnClearanceOptions = {}): Promise<Record<string, unknown>> {
    return this.post("clearance", options);
  }

  /**
   * Boot Barn stores near a US ZIP code, nearest first: store_id, name, address, phone, coordinates, hours by day and
   * distance in miles. Usually 2 to 13 s; allow 100 s. 2 credits. Failed calls and refused inputs are free; an empty
   * list is charged.
   */
  async stores(options: BootbarnStoresOptions): Promise<Record<string, unknown>> {
    return this.post("stores", options);
  }

  /**
   * How many of one size a Boot Barn store has. By zip: up to 5 of the nearest stores that have it. By store_id: that
   * store alone. Only stores with stock are listed; in_stock false means no store was listed, and Boot Barn does not
   * tell a sold-out size from an unknown sku or store number. Usually 2 to 13 s; allow 100 s. 2 credits. Failed calls
   * and refused inputs are free; in_stock false is charged.
   */
  async storeStock(options: BootbarnStoreStockOptions): Promise<Record<string, unknown>> {
    return this.post("store-stock", options);
  }
}
