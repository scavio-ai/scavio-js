import type { Scavio } from "../client.js";

// Shopify stores: any store built on Shopify, read by its domain (8 endpoints). Not affiliated with Shopify; each
// store's own terms apply. Every option and its doc mirrors the API's own request schema; Scavio reads the store's
// public pages on request. domain (the store's bare hostname) is required on every call; country asks for one
// market, and market.currency is the currency the store answered in (a country the store does not serve falls back
// to its primary market). Prices and compare-at prices as shown by the store; availability true / false only, no
// stock counts. Credits: 1 per call. The server enforces the value rules and the one-of rules (product handle or
// url; recommendations product_id or handle). Every call raises the request timeout to SHOPIFY_TIMEOUT and never
// lowers a longer client timeout. Refused inputs and failed calls are not charged; not a Shopify store (400),
// password protected (403), not found (404) and a catalog that cannot be read (422) are charged.

/** Minimum request timeout (ms) for every shopify call. */
export const SHOPIFY_TIMEOUT = 180_000;

export interface ShopifyStoreOptions {
  /**
   * The store's domain, bare (example.com or shop.example.com); a leading https:// and a trailing / are accepted. No
   * path, query, port or user; IP addresses, localhost and internal names are refused.
   */
  domain: string;
  /**
   * Two-letter country (ISO 3166-1 alpha-2) to price for, when the store sells to that country as a separate market. A
   * store that does not answers its primary market: market.currency says what you got.
   */
  country?: string;
  [key: string]: unknown;
}

export interface ShopifyProductsOptions {
  /**
   * The store's domain, bare (example.com or shop.example.com); a leading https:// and a trailing / are accepted. No
   * path, query, port or user; IP addresses, localhost and internal names are refused.
   */
  domain: string;
  /** Page (1+). page * limit must stay within 25000. */
  page?: number;
  /** Rows per page (1-250, default 50). */
  limit?: number;
  /**
   * Two-letter country (ISO 3166-1 alpha-2) to price for, when the store sells to that country as a separate market. A
   * store that does not answers its primary market: market.currency says what you got.
   */
  country?: string;
  [key: string]: unknown;
}

export interface ShopifyProductOptions {
  /**
   * The store's domain, bare (example.com or shop.example.com); a leading https:// and a trailing / are accepted. No
   * path, query, port or user; IP addresses, localhost and internal names are refused.
   */
  domain: string;
  /** The product's handle, as in its link (/products/<handle>). */
  handle?: string;
  /** A product link on the same store, instead of handle. */
  url?: string;
  /**
   * Two-letter country (ISO 3166-1 alpha-2) to price for, when the store sells to that country as a separate market. A
   * store that does not answers its primary market: market.currency says what you got.
   */
  country?: string;
  [key: string]: unknown;
}

export interface ShopifyCollectionsOptions {
  /**
   * The store's domain, bare (example.com or shop.example.com); a leading https:// and a trailing / are accepted. No
   * path, query, port or user; IP addresses, localhost and internal names are refused.
   */
  domain: string;
  /** Page (1+). page * limit must stay within 25000. */
  page?: number;
  /** Rows per page (1-250, default 50). */
  limit?: number;
  [key: string]: unknown;
}

export interface ShopifyCollectionProductsOptions {
  /**
   * The store's domain, bare (example.com or shop.example.com); a leading https:// and a trailing / are accepted. No
   * path, query, port or user; IP addresses, localhost and internal names are refused.
   */
  domain: string;
  /** The collection's handle (collections[].handle, or /collections/<handle> in its link). */
  handle: string;
  /**
   * Order: manual, best-selling, title-ascending, title-descending, price-ascending, price-descending, created-
   * ascending, created-descending. Without sort: the collection's default order with limit per page.
   */
  sort?: "manual" | "best-selling" | "title-ascending" | "title-descending" | "price-ascending" | "price-descending" | "created-ascending" | "created-descending";
  /** Page (1+). Without sort page * limit must stay within 25000; with sort, 1-100. */
  page?: number;
  /** Rows per page without sort (1-250, default 50). With sort the store's own page size applies. */
  limit?: number;
  /**
   * Two-letter country (ISO 3166-1 alpha-2) to price for, when the store sells to that country as a separate market. A
   * store that does not answers its primary market: market.currency says what you got.
   */
  country?: string;
  [key: string]: unknown;
}

export interface ShopifySearchOptions {
  /**
   * The store's domain, bare (example.com or shop.example.com); a leading https:// and a trailing / are accepted. No
   * path, query, port or user; IP addresses, localhost and internal names are refused.
   */
  domain: string;
  /** Keywords, as typed in the store's search box. */
  query: string;
  /** Page (1-100); the number per page is the store's own. */
  page?: number;
  /**
   * Order: relevance, price-ascending, price-descending, title-ascending, title-descending, created-ascending,
   * created-descending (default relevance).
   */
  sort?: "relevance" | "price-ascending" | "price-descending" | "title-ascending" | "title-descending" | "created-ascending" | "created-descending";
  /** true: only products the store shows as available. */
  available_only?: boolean;
  /** Lowest price, in the store's currency. */
  price_min?: number;
  /** Highest price, in the store's currency. */
  price_max?: number;
  /**
   * Two-letter country (ISO 3166-1 alpha-2) to price for, when the store sells to that country as a separate market. A
   * store that does not answers its primary market: market.currency says what you got.
   */
  country?: string;
  [key: string]: unknown;
}

export interface ShopifySuggestionsOptions {
  /**
   * The store's domain, bare (example.com or shop.example.com); a leading https:// and a trailing / are accepted. No
   * path, query, port or user; IP addresses, localhost and internal names are refused.
   */
  domain: string;
  /** The start of a search, as typed. */
  query: string;
  /** Suggestions per type (1-10, default 10). */
  limit?: number;
  /**
   * Two-letter country (ISO 3166-1 alpha-2) to price for, when the store sells to that country as a separate market. A
   * store that does not answers its primary market: market.currency says what you got.
   */
  country?: string;
  [key: string]: unknown;
}

export interface ShopifyRecommendationsOptions {
  /**
   * The store's domain, bare (example.com or shop.example.com); a leading https:// and a trailing / are accepted. No
   * path, query, port or user; IP addresses, localhost and internal names are refused.
   */
  domain: string;
  /** The product's numeric id (products[].id or product.id). */
  product_id?: string | number;
  /** The product's handle, instead of product_id. */
  handle?: string;
  /** Products (1-10, default 10). */
  limit?: number;
  /**
   * Two-letter country (ISO 3166-1 alpha-2) to price for, when the store sells to that country as a separate market. A
   * store that does not answers its primary market: market.currency says what you got.
   */
  country?: string;
  [key: string]: unknown;
}

export class ShopifyNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, timeout = SHOPIFY_TIMEOUT): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/shopify/${path}`, options, undefined, timeout);
  }

  /**
   * One store built on Shopify, by its domain: name, city, province, country, primary currency, the countries it ships
   * to, published product and collection counts, and whether its catalog can be read. Costs 1 credit.
   */
  async store(options: ShopifyStoreOptions): Promise<Record<string, unknown>> {
    return this.post("store", options);
  }

  /**
   * The store's catalog, newest published first, up to 250 a page (page * limit at most 25,000), with variants,
   * prices, compare-at prices and availability as shown by the store. Costs 1 credit.
   */
  async products(options: ShopifyProductsOptions): Promise<Record<string, unknown>> {
    return this.post("products", options);
  }

  /**
   * One product by handle or product link: description, images, options and variants with price, compare-at price,
   * availability, SKU, barcode and weight, as shown by the store. Costs 1 credit.
   */
  async product(options: ShopifyProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * The store's published collections, up to 250 a page; products_count is the store's own figure and can be higher
   * than what the collection lists. Costs 1 credit.
   */
  async collections(options: ShopifyCollectionsOptions): Promise<Record<string, unknown>> {
    return this.post("collections", options);
  }

  /**
   * One collection's products by handle, in the store's default order (up to 250 a page) or one of 8 sorts (the
   * store's own collection page, often 16 to 24 rows). Costs 1 credit.
   */
  async collectionProducts(options: ShopifyCollectionProductsOptions): Promise<Record<string, unknown>> {
    return this.post("collection-products", options);
  }

  /**
   * The store's own product search with sort, available_only and a price range in the store's currency; no total,
   * about the first 1,000 results, page up to 100. Costs 1 credit.
   */
  async search(options: ShopifySearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * The store's search-box suggestions for the start of a search: up to 10 products, collections and queries, no
   * paging. Costs 1 credit.
   */
  async suggestions(options: ShopifySuggestionsOptions): Promise<Record<string, unknown>> {
    return this.post("suggestions", options);
  }

  /** The products the store recommends with one product, by product_id or handle, up to 10. Costs 1 credit. */
  async recommendations(options: ShopifyRecommendationsOptions): Promise<Record<string, unknown>> {
    return this.post("recommendations", options);
  }
}
