import type { Scavio } from "../client.js";

// Shopee, 8 endpoints over 8 stores. Every method raises the request timeout to SHOPEE_TIMEOUT; a longer client
// timeout wins.
export const SHOPEE_TIMEOUT = 100_000;

export interface ShopeeSearchOptions {
  /** Search words. The store's own language finds the most. */
  query: string;
  /** Shopee store. */
  country: "sg" | "my" | "ph" | "id" | "th" | "vn" | "tw" | "br";
  /** Sort order. Defaults to relevance. */
  sort_by?: "relevance" | "popular" | "newest" | "price_asc" | "price_desc";
  /** Lowest price, in the store's currency. */
  min_price?: number;
  /** Highest price, in the store's currency. */
  max_price?: number;
  /** Most products to return, 1 to 100. Defaults to 20. */
  limit?: number;
  [key: string]: unknown;
}

/** Send url, or shop_id, item_id and country. */
export interface ShopeeProductOptions {
  /** Shopee product link, ending in i.<shop id>.<item id> or /product/<shop id>/<item id>. Short links are not read. */
  url?: string;
  /** Instead of url, with item_id and country. */
  shop_id?: string;
  /** Instead of url, with shop_id and country. */
  item_id?: string;
  /** Shopee store. Needed only without url. */
  country?: "sg" | "my" | "ph" | "id" | "th" | "vn" | "br";
  [key: string]: unknown;
}

/** Send url, or shop_id, item_id and country. */
export interface ShopeeProductSpecsOptions {
  /** Shopee product link, ending in i.<shop id>.<item id> or /product/<shop id>/<item id>. Short links are not read. */
  url?: string;
  /** Instead of url, with item_id and country. */
  shop_id?: string;
  /** Instead of url, with shop_id and country. */
  item_id?: string;
  /** Shopee store. Needed only without url. */
  country?: "sg" | "my" | "ph" | "id" | "th" | "vn" | "tw" | "br";
  [key: string]: unknown;
}

/** Send url, or shop_id, item_id and country. */
export interface ShopeeReviewsOptions {
  /** Shopee product link, ending in i.<shop id>.<item id> or /product/<shop id>/<item id>. Short links are not read. */
  url?: string;
  /** Instead of url, with item_id and country. */
  shop_id?: string;
  /** Instead of url, with shop_id and country. */
  item_id?: string;
  /** Shopee store. Needed only without url. */
  country?: "sg" | "my" | "ph" | "th" | "vn" | "tw" | "br";
  /** Only reviews with this star rating. */
  rating?: number;
  /** Only reviews with photos or video. Not together with rating. */
  with_media?: boolean;
  /** next_page_token from the last response, with the same parameters. */
  page_token?: string;
  [key: string]: unknown;
}

export interface ShopeeShopOptions {
  /** Shop username, numeric shop id, or shop link. */
  shop: string;
  /** Shopee store. Not needed when shop is a link. */
  country?: "sg" | "my" | "ph" | "id" | "th" | "vn" | "tw" | "br";
  [key: string]: unknown;
}

export interface ShopeeCategoriesOptions {
  /** Shopee store. */
  country: "sg" | "my" | "ph" | "id" | "th" | "vn" | "tw" | "br";
  [key: string]: unknown;
}

export interface ShopeeTrendingOptions {
  /** Shopee store. */
  country: "sg" | "my" | "ph" | "id" | "th" | "vn" | "tw";
  [key: string]: unknown;
}

export interface ShopeeSuggestionsOptions {
  /** The words typed so far, in the store's own language. */
  query: string;
  /** Shopee store. */
  country: "sg" | "my" | "ph" | "id" | "th" | "vn" | "tw" | "br";
  [key: string]: unknown;
}

export class ShopeeNamespace {
  constructor(private client: Scavio) {}

  private post(endpoint: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/shopee/${endpoint}`, options, undefined, SHOPEE_TIMEOUT);
  }

  /**
   * Search one Shopee store: up to 100 products with title, price, currency, shop and item id, image, link and,
   * where Shopee shows them, original price, discount, rating, units sold and location. There is no second page. 10
   * credits per 20 products returned. Nothing found, refused inputs and failed calls are free. Usually 7 to 30 s;
   * allow 100 s.
   */
  async search(options: ShopeeSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One Shopee product by link or ids: title, description, price, currency, rating, review count, image, shop and
   * variants. Shopee hides the price of some products; price is then null. Not available for Taiwan: use the specs
   * there. 3 credits. Nothing found, refused inputs and failed calls are free. Usually 5 to 60 s; allow 100 s.
   */
  async product(options: ShopeeProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * What a Shopee product is, by link or ids: description, brand, category path, every image, variations and SKUs
   * with stock yes or no, attributes, where it ships from, and the shop profile. No price. 1 credit. Nothing found,
   * refused inputs and failed calls are free. Usually 3 to 25 s; allow 100 s.
   */
  async productSpecs(options: ShopeeProductSpecsOptions): Promise<Record<string, unknown>> {
    return this.post("product/specs", options);
  }

  /**
   * Reviews of one Shopee product, 20 per page: stars, text, date, variant bought, photos and video, seller reply,
   * and separate ratings for quality, service and delivery. Not available for Indonesia. 20 credits per page.
   * Nothing found, refused inputs and failed calls are free. Usually 5 to 30 s; allow 100 s.
   */
  async reviews(options: ShopeeReviewsOptions): Promise<Record<string, unknown>> {
    return this.post("reviews", options);
  }

  /**
   * One Shopee shop: rating with good, neutral and bad counts, followers, number of products, response rate and
   * time, cancellation rate, official shop or not, opening date and last active time. 1 credit. Nothing found,
   * refused inputs and failed calls are free. Usually 2 to 11 s; allow 100 s.
   */
  async shop(options: ShopeeShopOptions): Promise<Record<string, unknown>> {
    return this.post("shop", options);
  }

  /**
   * The category tree of one Shopee store in its own language, about 250 to 400 categories with id, level and
   * parent. 1 credit. Nothing found, refused inputs and failed calls are free. Usually 2 to 4 s; allow 100 s.
   */
  async categories(options: ShopeeCategoriesOptions): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }

  /**
   * What people search for now on one Shopee store, 10 to 35 keywords in Shopee's order. Not available for Brazil.
   * 1 credit. Nothing found, refused inputs and failed calls are free. Usually 2 to 3 s; allow 100 s.
   */
  async trending(options: ShopeeTrendingOptions): Promise<Record<string, unknown>> {
    return this.post("trending", options);
  }

  /**
   * The suggestions Shopee shows while someone types a search, in its order. 1 credit. Nothing found, refused
   * inputs and failed calls are free. Usually 2 to 3 s; allow 100 s.
   */
  async suggestions(options: ShopeeSuggestionsOptions): Promise<Record<string, unknown>> {
    return this.post("suggestions", options);
  }
}
