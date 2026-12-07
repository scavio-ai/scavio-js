import type { Scavio } from "../client.js";

// Supreme's online stores and its own shops (3 endpoints). Every option and its doc mirrors the API's own request schema;
// Scavio fetches the public page on request. The site has no search: catalog lists a store whole or by category, and
// keyword filters that one list. Markets: us (USD), eu (EUR, as shown in Germany), uk (GBP) and jp (JPY); each is that
// store's own items, prices and availability. Prices are as shown by Supreme in the store's currency. When the online
// store is closed, in a queue or behind a waiting page, the answer is an uncharged 503: it is thrown at once and the
// call is not repeated. Every method raises the request timeout to SUPREME_TIMEOUT and never lowers a longer client
// timeout. Credits: 1 per call on every endpoint and market. Failed calls and refused inputs are not charged; a
// not-found is charged.

/** Minimum request timeout (ms) for every method (1 to 6 s is usual, sometimes about 25 s, up to about 120 s). */
export const SUPREME_TIMEOUT = 120_000;

/** 503 means "try again later", not in a few seconds. */
const TRY_LATER: readonly number[] = [503];

/** The online store: us (default, USD), eu (EUR, as shown in Germany), uk (GBP) or jp (JPY). */
export type SupremeMarket = "us" | "eu" | "uk" | "jp";

export type SupremeCategory =
  | "all"
  | "new"
  | "sale"
  | "jackets"
  | "shirts"
  | "tops-sweaters"
  | "sweatshirts"
  | "pants"
  | "shorts"
  | "t-shirts"
  | "hats"
  | "bags"
  | "accessories"
  | "shoes"
  | "skate";

export interface SupremeCatalogOptions {
  /** The online store (default us). */
  market?: SupremeMarket;
  /** One category of the store's menu (default all). */
  category?: SupremeCategory;
  /**
   * Keeps the items of this one list that match, e.g. box logo: each word must start a word of the name, color, style
   * code or category. A filter, not a site search.
   */
  keyword?: string;
  /** The most items to return, 1 to 500 (default: every match). */
  limit?: number;
  [key: string]: unknown;
}

/** Send handle or url, not both. */
export interface SupremeProductOptions {
  /** items[].handle of catalog, from the same market. */
  handle?: string;
  /** A product link (items[].url of catalog). Its store picks the market. */
  url?: string;
  /** The store of the handle (default us). Not needed with url; when sent, it must be the same store. */
  market?: SupremeMarket;
  [key: string]: unknown;
}

export interface SupremeStoresOptions {
  /** Part of the shop name or address, e.g. Seoul. Default: every shop. */
  city?: string;
  [key: string]: unknown;
}

export class SupremeNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/supreme/${path}`, options, undefined, SUPREME_TIMEOUT, TRY_LATER);
  }

  /**
   * What one of Supreme's online stores lists, whole or by category: each item with its price, the store's new and
   * sold-out flags, and which sizes are available. Each color is its own item. The site has no search: keyword filters
   * this one list. There are no pages. The answer is a snapshot of the page at that moment. An empty category is a
   * charged empty list. An uncharged 503 means try again later. Usually takes 1 to 6 s, sometimes about 25 s, up to
   * about 120 s. Costs 1 credit.
   */
  async catalog(options: SupremeCatalogOptions = {}): Promise<Record<string, unknown>> {
    return this.post("catalog", options);
  }

  /**
   * One item by its handle or link: price, description, images, and every size with its availability, SKU and barcode.
   * The site gives no unit counts and has no reviews. Handles differ per market; the colors of one design share its
   * style code. The answer is a snapshot of the page at that moment. An item that is gone is a charged 404. An uncharged
   * 503 means try again later. Usually takes 1 to 6 s, sometimes about 25 s, up to about 120 s. Costs 1 credit.
   */
  async product(options: SupremeProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * Supreme's own shops worldwide with address, position, phone and hours. Product stock in a shop is not available. An
   * uncharged 503 means try again later. Usually takes 1 to 6 s, sometimes about 25 s, up to about 120 s. Costs 1
   * credit.
   */
  async stores(options: SupremeStoresOptions = {}): Promise<Record<string, unknown>> {
    return this.post("stores", options);
  }
}
