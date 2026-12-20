import type { Scavio } from "../client.js";

// Etsy, 5 endpoints. Options and docs mirror the API's own request schemas.

export interface EtsyProductOptions {
  /** Etsy listing id or a listing URL containing /listing/<id>/ (any etsy domain). */
  listing: string;
  [key: string]: unknown;
}

export interface EtsyReviewsOptions {
  /** Etsy shop name or a shop URL like https://www.etsy.com/shop/StonehousePotteryOH. */
  shop: string;
  /** Results page, 1-based. */
  page?: number;
  [key: string]: unknown;
}

export interface EtsySearchOptions {
  query: string;
  /** Results page, 1-based. */
  page?: number;
  /**
   * Result sort order. Defaults to relevance (Etsy's own default). most_recent sorts by newest listings.
   */
  sort?: "relevance" | "lowest_price" | "highest_price" | "most_recent";
  /** Minimum price filter, in the marketplace currency (USD). */
  min_price?: number;
  /** Maximum price filter, in the marketplace currency (USD). */
  max_price?: number;
  /** Only listings that offer free shipping. */
  free_shipping?: boolean;
  /** Only listings currently discounted. */
  on_sale?: boolean;
  [key: string]: unknown;
}

export interface EtsyShopOptions {
  /** Etsy shop name or a shop URL like https://www.etsy.com/shop/StonehousePotteryOH. */
  shop: string;
  [key: string]: unknown;
}

export interface EtsyShopProductsOptions {
  /** Etsy shop name or a shop URL like https://www.etsy.com/shop/StonehousePotteryOH. */
  shop: string;
  /** Results page, 1-based. */
  page?: number;
  /**
   * Result sort order. Defaults to relevance (Etsy's own default). most_recent sorts by newest listings.
   */
  sort?: "relevance" | "lowest_price" | "highest_price" | "most_recent";
  [key: string]: unknown;
}

export class EtsyNamespace {
  constructor(private client: Scavio) {}

  private send(endpoint: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/etsy/${endpoint}`, options);
  }

  /**
   * Full details for one listing: description, price, availability, material, category path, ship-from, all
   * images, buyer-selectable variations, aggregate rating and the first page of reviews, plus the shop.
   * Accepts a listing id or a listing URL. Costs 2 credits.
   */
  async product(options: EtsyProductOptions): Promise<Record<string, unknown>> {
    return this.send("product", options);
  }

  /**
   * A shop's reviews, paginated across all its listings (~14 per page). Each review carries rating, author,
   * date, text, reviewer avatar and the source listing it belongs to. A listing's own first-page reviews ride
   * the product endpoint. Costs 2 credits.
   */
  async reviews(options: EtsyReviewsOptions): Promise<Record<string, unknown>> {
    return this.send("reviews", options);
  }

  /**
   * Search Etsy listings: title, price with discounts, image, shop, the shop's rating and review count (Etsy
   * search cards show the seller rating, not a per-listing one; the listing's own rating is on /etsy/product),
   * ad and free-shipping flags. Paginated by page. Costs 2 credits.
   */
  async search(options: EtsySearchOptions): Promise<Record<string, unknown>> {
    return this.send("search", options);
  }

  /**
   * A shop's profile and stats: headline, location, logo and banner, year opened, sales and admirer counts,
   * rating, review and listing counts, star-seller flag, announcement, about and sections. Accepts a shop name
   * or a shop URL. Costs 2 credits.
   */
  async shop(options: EtsyShopOptions): Promise<Record<string, unknown>> {
    return this.send("shop", options);
  }

  /**
   * A page of a shop's listings, same card shape as search (shop-grid cards carry no per-card rating).
   * Paginated by page. Costs 2 credits.
   */
  async shopProducts(options: EtsyShopProductsOptions): Promise<Record<string, unknown>> {
    return this.send("shop/products", options);
  }
}
