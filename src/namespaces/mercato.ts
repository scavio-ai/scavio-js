import type { Scavio } from "../client.js";

// Mercato (the US online marketplace for independent grocers, butchers, bakeries and specialty food
// shops; US only, USD): 11 endpoints, 1 credit each. Every option and its doc mirrors the API's own
// request schema. Prices are set per store; search, stores, productGlobal and deliverySlots need a
// 5-digit ZIP. Mercato shows no UPC or SKU: store_product_id (one store's listing) and product_id
// (the product across stores) are the ids. The server enforces the value rules and the one-of rule
// (productGlobal takes product_id or url). Every call raises the request timeout to MERCATO_TIMEOUT
// (productGlobal to MERCATO_PRODUCT_GLOBAL_TIMEOUT) and never lowers a longer client timeout. Failed
// calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every mercato call except productGlobal. */
export const MERCATO_TIMEOUT = 120_000;
/** Minimum request timeout (ms) for productGlobal (it can take two page loads). */
export const MERCATO_PRODUCT_GLOBAL_TIMEOUT = 180_000;

/** A 5-digit US ZIP code: the answer lists what Mercato shows a visitor in that ZIP. */
export type MercatoZip = string | number;

/** featured, popularity, price or name. Without it: the site's own order (relevance for a query). */
export type MercatoSort = "featured" | "popularity" | "price" | "name";

interface MercatoStoreRef {
  /** A Mercato store slug (stores[].slug, e.g. "sahadis") or a mercato.com/shop/... store link. */
  store: string;
  [key: string]: unknown;
}

export interface MercatoSearchOptions {
  /** What to look for across the stores near the ZIP, e.g. "olive oil". */
  query: string;
  zip: MercatoZip;
  /** A Mercato category id (categories[].category_id, e.g. 120 Pantry); the same at every store. */
  category_id?: string | number;
  /** Page (1-40), 9 stores per page. */
  page?: number;
  [key: string]: unknown;
}

export interface MercatoStoresOptions {
  zip: MercatoZip;
  /** Page (1-40), 9 stores per page. */
  page?: number;
  [key: string]: unknown;
}

export type MercatoStoreOptions = MercatoStoreRef;

export interface MercatoStoreProductsOptions extends MercatoStoreRef {
  /** Keywords within the store. Without it: the store's catalogue (or the category's). */
  query?: string;
  /** A Mercato category id (categories[].category_id, e.g. 111 Meat). */
  category_id?: string | number;
  sort?: MercatoSort;
  /** asc or desc, with sort only (default: desc for featured and popularity, asc for price and name). */
  order?: "asc" | "desc";
  /** Page (1-250), 20 products per page. */
  page?: number;
}

export interface MercatoDealsOptions extends MercatoStoreRef {
  /** Page (1-250), 20 products per page. */
  page?: number;
}

export interface MercatoProductOptions {
  /** A store product id (products[].store_product_id, e.g. 2898940): one store's listing of a product. */
  store_product_id: string | number;
  [key: string]: unknown;
}

export interface MercatoProductGlobalOptions {
  /** A Mercato product id (products[].product_id, e.g. 55043): the product across stores. Send product_id or url. */
  product_id?: string | number;
  /** A mercato.com/item/<name>/<id> product link, instead of product_id. */
  url?: string;
  zip: MercatoZip;
  [key: string]: unknown;
}

export interface MercatoCategoriesOptions {
  /** A Mercato store id (stores[].store_id or storeInfo store_id, e.g. 59). */
  store_id: string | number;
  [key: string]: unknown;
}

export interface MercatoStoreReviewsOptions extends MercatoCategoriesOptions {
  /** Page (1-250), 20 reviews per page. */
  page?: number;
}

export interface MercatoStoreInfoOptions {
  /** A Mercato store slug (e.g. "sahadis"), its store id (e.g. 59) or a mercato.com/shop/... store link. */
  store: string | number;
  [key: string]: unknown;
}

export interface MercatoDeliverySlotsOptions extends MercatoCategoriesOptions {
  zip: MercatoZip;
}

export class MercatoNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, timeout = MERCATO_TIMEOUT): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/mercato/${path}`, options, undefined, timeout);
  }

  /**
   * Search the Mercato stores near a US ZIP for a product: the stores that list it, nearest first,
   * each with up to 15 matching products at that store's price. Scavio fetches the public Mercato
   * page on request. Costs 1 credit.
   */
  async search(options: MercatoSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /** The Mercato stores that serve a US ZIP, nearest first, with fees, minimums and next delivery. Costs 1 credit. */
  async stores(options: MercatoStoresOptions): Promise<Record<string, unknown>> {
    return this.post("stores", options);
  }

  /** One Mercato store by slug, as its page shows it: hours, about, aisles, its first 20 products and groupings. Costs 1 credit. */
  async store(options: MercatoStoreOptions): Promise<Record<string, unknown>> {
    return this.post("store", options);
  }

  /** One Mercato store's products with its prices: keywords, a category, a sort and paging (20 per page). Costs 1 credit. */
  async storeProducts(options: MercatoStoreProductsOptions): Promise<Record<string, unknown>> {
    return this.post("store-products", options);
  }

  /** One Mercato store's discounted items, with the original and sale price, the offer, its limit and end time. Costs 1 credit. */
  async deals(options: MercatoDealsOptions): Promise<Record<string, unknown>> {
    return this.post("deals", options);
  }

  /**
   * One store's listing of a product on Mercato: price (per pound for weighed items), sale price,
   * stock, ingredients, nutrition and the store it belongs to. Costs 1 credit.
   */
  async product(options: MercatoProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * One Mercato product as a visitor in a US ZIP sees it: the first store's listing and price, the
   * other stores that list it (not priced here) and related products. Costs 1 credit.
   */
  async productGlobal(options: MercatoProductGlobalOptions): Promise<Record<string, unknown>> {
    return this.post("product-global", options, MERCATO_PRODUCT_GLOBAL_TIMEOUT);
  }

  /** One Mercato store's categories in three levels, with the store's item count in each. Costs 1 credit. */
  async categories(options: MercatoCategoriesOptions): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }

  /** One Mercato store's reviews, newest first (20 per page); no reviewer names. Costs 1 credit. */
  async storeReviews(options: MercatoStoreReviewsOptions): Promise<Record<string, unknown>> {
    return this.post("store-reviews", options);
  }

  /** One Mercato store's published business details, by slug or id. Costs 1 credit. */
  async storeInfo(options: MercatoStoreInfoOptions): Promise<Record<string, unknown>> {
    return this.post("store-info", options);
  }

  /**
   * One Mercato store's delivery and pickup windows for the next 30 days as offered to a visitor in
   * a US ZIP (nothing is booked), with the delivery fee per window. Costs 1 credit.
   */
  async deliverySlots(options: MercatoDeliverySlotsOptions): Promise<Record<string, unknown>> {
    return this.post("delivery-slots", options);
  }
}
