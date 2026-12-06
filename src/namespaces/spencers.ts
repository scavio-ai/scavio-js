import type { Scavio } from "../client.js";

// Spencer's and Spirit Halloween (spencersonline.com and spirithalloween.com, one company; 8 endpoints). brand picks
// the store on every endpoint: spencers (default) or spirithalloween; ids are per brand. US store, prices in USD and
// the same online and in every store. Every option and its doc mirrors the API's own request schema; Scavio fetches
// the public page on request. price and original_price are the prices as shown by Spencer's / Spirit Halloween
// (on_sale when the price is below the original price); promotions are the site's own text and are never applied to
// a price. Spirit Halloween stores are seasonal: store pickup runs only while its Halloween stores are open (about
// August to October). Reviews never name who wrote them. Credits: 1 per call. The server enforces the value rules and
// the one-of rules (category path, url or category_id; product, store-stock and reviews product_id or url; stores
// zip, state or url; store-stock zip or address). Every call raises the request timeout to SPENCERS_TIMEOUT and never
// lowers a longer client timeout. Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every spencers call (stores, store-stock and reviews answer in up to 15, 20 and 45 s). */
export const SPENCERS_TIMEOUT = 180_000;

/** spencers (default; spencersonline.com) or spirithalloween (spirithalloween.com). */
export type SpencersBrand = "spencers" | "spirithalloween";

/** The site's sorts. */
export type SpencersSort = "featured" | "newest" | "top_rated" | "price_asc" | "price_desc" | "best_sellers";

interface SpencersGridOptions {
  /** spencers (default; spencersonline.com) or spirithalloween (spirithalloween.com). */
  brand?: SpencersBrand;
  /**
   * featured, newest, top_rated, price_asc, price_desc or best_sellers (the site's sorts). Omitted: the site's default
   * order.
   */
  sort?: SpencersSort;
  /** Page, from 1. */
  page?: number;
  /** Items per page: 24 or 48 (default 48), the site's own page sizes. */
  page_size?: 24 | 48;
  /**
   * Facet filters as facet name to one value, both from an answer's facets (e.g. size_display_name,
   * license_display_name, color_display_name, gender_display_name, product_classification). Up to 5.
   */
  filters?: Record<string, string>;
  /** true: items in stock online only. */
  in_stock?: boolean;
}

export interface SpencersSearchOptions extends SpencersGridOptions {
  /** Keywords. */
  query: string;
  [key: string]: unknown;
}

export interface SpencersCategoryOptions extends SpencersGridOptions {
  /** A category path from categories (departments, licenses, sale and clearance). */
  path?: string;
  /** Or a category link, e.g. https://www.spencersonline.com/category/clearance/3257.uts (sets brand). */
  url?: string;
  /** Or a category number (categories[].category_id, e.g. 310). */
  category_id?: string;
  [key: string]: unknown;
}

export interface SpencersCategoriesOptions {
  /** spencers (default; spencersonline.com) or spirithalloween (spirithalloween.com). */
  brand?: SpencersBrand;
  [key: string]: unknown;
}

export interface SpencersProductOptions {
  /** A product id: items[].product_id of search, or the number in a product link. */
  product_id?: string;
  /**
   * Or a product link, e.g. https://www.spencersonline.com/product/16-inch-black-base-magma-lava-lamp/175091.uts
   * (sets brand).
   */
  url?: string;
  /** spencers (default; spencersonline.com) or spirithalloween (spirithalloween.com). */
  brand?: SpencersBrand;
  [key: string]: unknown;
}

export interface SpencersSuggestionsOptions {
  /** What has been typed so far. */
  query: string;
  /** spencers (default; spencersonline.com) or spirithalloween (spirithalloween.com). */
  brand?: SpencersBrand;
  [key: string]: unknown;
}

export interface SpencersStoresOptions {
  /** A 5-digit US ZIP code. */
  zip?: string;
  /** With zip: miles, 10, 25, 50 (default) or 100. */
  radius?: 10 | 25 | 50 | 100;
  /** Or a 2-letter state (Spencer's also Canadian provinces): its cities. */
  state?: string;
  /** With state: one city's stores, e.g. Aurora. */
  city?: string;
  /** Or a store locator state or city page link, e.g. https://stores.spencersonline.com/il/aurora/ (sets brand). */
  url?: string;
  /** spencers (default; spencersonline.com) or spirithalloween (spirithalloween.com). */
  brand?: SpencersBrand;
  [key: string]: unknown;
}

export interface SpencersStoreStockOptions {
  /** A product id: items[].product_id of search, or the number in a product link. */
  product_id?: string;
  /**
   * Or a product link, e.g. https://www.spencersonline.com/product/16-inch-black-base-magma-lava-lamp/175091.uts
   * (sets brand).
   */
  url?: string;
  /** A 5-digit US ZIP code. */
  zip?: string;
  /** Or a city and state, e.g. "Dallas, TX". */
  address?: string;
  /** The variant (color and size) to check: product variants[].variant_id. Default: the first variant. */
  variant_id?: string;
  /** The store for store_units: a stores[].store_id. Default: the nearest store with the item. */
  store_id?: string;
  /** spencers (default; spencersonline.com) or spirithalloween (spirithalloween.com). */
  brand?: SpencersBrand;
  [key: string]: unknown;
}

export interface SpencersReviewsOptions {
  /** A product id: items[].product_id of search, or the number in a product link. */
  product_id?: string;
  /**
   * Or a product link, e.g. https://www.spencersonline.com/product/16-inch-black-base-magma-lava-lamp/175091.uts
   * (sets brand).
   */
  url?: string;
  /** Review page (6 per page), 1 to 10. */
  page?: number;
  /** spencers (default; spencersonline.com) or spirithalloween (spirithalloween.com). */
  brand?: SpencersBrand;
  [key: string]: unknown;
}

export class SpencersNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, timeout = SPENCERS_TIMEOUT): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/spencers/${path}`, options, undefined, timeout);
  }

  /**
   * Keyword search, 24 or 48 a page, in the site's six sorts with facet filters (size, license, color, gender, product
   * type and more) and in_stock; items with price, original_price, on_sale, online stock units, rating and promotions
   * as shown by Spencer's / Spirit Halloween, plus facets. A keyword the site answers with a category page returns that
   * category's items (redirected_to). Costs 1 credit.
   */
  async search(options: SpencersSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * The items of one category (departments, licenses and fandoms, sale and clearance) by path, url or category_id, with
   * the same filters and sorts as search. An unknown category is a charged 404. Costs 1 credit.
   */
  async category(options: SpencersCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /** The site menu: sections with their category links (a path or category_id goes to category). Costs 1 credit. */
  async categories(options: SpencersCategoriesOptions = {}): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }

  /**
   * One product with every color and size by product_id or url: price, original_price, on_sale, ship-to-me units,
   * delivery options, rating, details and variants with their own price, ship-to-me units and availability. A dead id
   * is a charged 404. Costs 1 credit.
   */
  async product(options: SpencersProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /** The search box's suggestions: suggested terms, a spelling hint, its top products and categories. Costs 1 credit. */
  async suggestions(options: SpencersSuggestionsOptions): Promise<Record<string, unknown>> {
    return this.post("suggestions", options);
  }

  /**
   * The brand's stores from its store locator by zip (the nearest cities in the ZIP's state within radius), by state
   * (its cities), by state and city or by a locator link, with address, business phone, hours and planned open and
   * close dates. Spirit Halloween stores are seasonal (off-season only its Spirit Christmas pop-ups are listed). Costs
   * 1 credit.
   */
  async stores(options: SpencersStoresOptions): Promise<Record<string, unknown>> {
    return this.post("stores", options);
  }

  /**
   * Store pickup for one product near a ZIP or a city as the product page's store picker shows it: up to 10 nearest
   * stores for one variant, the exact units per variant at one store, and the same-day delivery check (zip only).
   * Spirit Halloween pickup runs only while its Halloween stores are open (about August to October); off-season the
   * answer is empty. Costs 1 credit.
   */
  async storeStock(options: SpencersStoreStockOptions): Promise<Record<string, unknown>> {
    return this.post("store-stock", options);
  }

  /**
   * One page (6, newest first) of a product's reviews with the review summary; no reviewer names, nicknames,
   * locations or photo captions. A dead id is a charged 404. Costs 1 credit.
   */
  async reviews(options: SpencersReviewsOptions): Promise<Record<string, unknown>> {
    return this.post("reviews", options);
  }
}
