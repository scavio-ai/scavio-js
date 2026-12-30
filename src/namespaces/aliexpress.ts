import type { Scavio } from "../client.js";

// AliExpress: 6 endpoints, 1 credit each (sellerProducts 2 from January 31, 2027). Every option and its doc mirrors the API's own request
// schema. ship_to changes prices, VAT, delivery estimates and which items appear at all, so send it
// explicitly. product(), seller() and sellerProducts() typically answer in 20-60 seconds: they raise
// the request timeout to ALIEXPRESS_DETAIL_TIMEOUT, the listing endpoints to ALIEXPRESS_TIMEOUT, and
// neither ever lowers a longer client timeout.

/** Minimum request timeout (ms) for search, category and reviews. */
export const ALIEXPRESS_TIMEOUT = 90_000;
/** Minimum request timeout (ms) for product, seller and sellerProducts (20-60 s typical). */
export const ALIEXPRESS_DETAIL_TIMEOUT = 240_000;

export type AliexpressSort = "best_match" | "orders" | "price_low" | "price_high";

export type AliexpressReviewFilter = "all" | "image" | "local" | "additional" | "with_personal";

interface AliexpressListingOptions {
  /** Results page, 1-based (60 items per full page). */
  page?: number;
  /** Sort order. Default best_match; orders sorts by units sold. */
  sort_by?: AliexpressSort;
  /** Minimum price, in the selected currency. */
  min_price?: number;
  /** Maximum price, in the selected currency. With a price filter total_results is null. */
  max_price?: number;
  /** Only items shipped from this 2-letter country (e.g. "US" for local warehouses, "CN"). */
  ship_from?: string;
  /** Only items with free shipping. */
  free_shipping?: boolean;
  /**
   * 2-letter ISO destination country, default "US". Changes prices, VAT, delivery estimates and
   * which items appear at all.
   */
  ship_to?: string;
  /** 3-letter ISO currency for returned prices, default "USD". */
  currency?: string;
  [key: string]: unknown;
}

export interface AliexpressSearchOptions extends AliexpressListingOptions {
  /** Search terms (1-500 characters), e.g. "usb c hub". */
  query: string;
  /** Restrict the search to one AliExpress category id, e.g. "44". */
  category_id?: string;
}

export interface AliexpressCategoryOptions extends AliexpressListingOptions {
  /** AliExpress category id (the number in a /category/<id>/... URL), e.g. "44". */
  category_id: string;
}

export interface AliexpressReviewsOptions {
  /**
   * AliExpress product id or product URL. Both id spaces are accepted (canonical 1005..., or the
   * 3256... alias search pages emit), e.g. "1005006677984952".
   */
  product_id: string;
  /** Reviews page, 1-based. */
  page?: number;
  /** Reviews per page, 1-50. Default 20. */
  page_size?: number;
  /**
   * all (default), image (with photos), local (buyer's country), additional (follow-up reviews),
   * with_personal (with personal info).
   */
  filter?: AliexpressReviewFilter;
  [key: string]: unknown;
}

export interface AliexpressProductOptions {
  /** AliExpress product id or product URL (1005... or 3256... ids), e.g. "1005006677984952". */
  product_id: string;
  /** 2-letter ISO destination country, default "US". */
  ship_to?: string;
  /** 3-letter ISO currency for returned prices, default "USD". */
  currency?: string;
  [key: string]: unknown;
}

export interface AliexpressSellerOptions {
  /**
   * AliExpress store id, or any storefront URL containing /store/<id>, e.g. "1101547016".
   * product() returns its seller's store_id when the page shows it.
   */
  store_id: string;
  [key: string]: unknown;
}

export interface AliexpressSellerProductsOptions extends AliexpressSellerOptions {
  /** Catalogue page, 1-based (30 items per page). */
  page?: number;
}

export class AliexpressNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, timeout: number): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/aliexpress/${path}`, options, undefined, timeout);
  }

  /**
   * Search AliExpress products: data.products[] with price, original_price, discount_percent,
   * rating, sold_text and exact_sold, ship_from, free_shipping, delivery {min_days, max_days,
   * date_from, date_to} and images, plus total_results, total_pages and related_searches. 60 items
   * per full page. Costs 1 credit.
   */
  async search(options: AliexpressSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options, ALIEXPRESS_TIMEOUT);
  }

  /**
   * Products within an AliExpress category, in the same product shape and with the same filters as
   * search(), plus category_path. Sort by orders for the category's best sellers. Costs 1 credit.
   */
  async category(options: AliexpressCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options, ALIEXPRESS_TIMEOUT);
  }

  /**
   * Customer reviews for one product: text with English translation, star rating, buyer country,
   * SKU variant and photos, plus summary (rating breakdown) and impressions. Up to 50 per call.
   * reviews_pool is "merged_similar_products" when AliExpress pools reviews across sellers of the
   * same item. Costs 1 credit.
   */
  async reviews(options: AliexpressReviewsOptions): Promise<Record<string, unknown>> {
    return this.post("reviews", options, ALIEXPRESS_TIMEOUT);
  }

  /**
   * Full details for one product: title, price, original_price, discount_percent, rating,
   * review_count, variants [{name, selected, options, option_count}], images, free_shipping and the
   * seller (seller_name, store_id, seller_positive_rate, seller_followers; null when the page does
   * not show them). Typically 20-60 seconds. Costs 1 credit.
   */
  async product(options: AliexpressProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options, ALIEXPRESS_DETAIL_TIMEOUT);
  }

  /**
   * A storefront's profile: store_id, store_url, name, followers, rating, opened and product_count;
   * fields AliExpress does not publish for that store are null. Typically 20-60 seconds. Costs 1
   * credit.
   */
  async seller(options: AliexpressSellerOptions): Promise<Record<string, unknown>> {
    return this.post("seller", options, ALIEXPRESS_DETAIL_TIMEOUT);
  }

  /**
   * A seller's catalogue, 30 items per page with total_products: per item the id, title, price, list
   * price, currency, rating, order count and image. Storefronts that publish no catalogue return 404.
   * Typically 20-60 seconds. Costs 1 credit (2 from January 31, 2027).
   */
  async sellerProducts(options: AliexpressSellerProductsOptions): Promise<Record<string, unknown>> {
    return this.post("seller-products", options, ALIEXPRESS_DETAIL_TIMEOUT);
  }
}
