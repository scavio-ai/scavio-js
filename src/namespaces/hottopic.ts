import type { Scavio } from "../client.js";

// Hot Topic and BoxLunch (hottopic.com and boxlunch.com, one company; 8 endpoints). brand picks the store on every
// endpoint: hottopic (default) or boxlunch; ids are per brand. US store, prices in USD. Every option and its doc
// mirrors the API's own request schema; Scavio fetches the public page on request. price is the price as shown by
// Hot Topic / BoxLunch, was_price the struck list price shown next to it, price_is_from a "From" price (lowest size);
// promotions are the site's own text and are never applied to a price. Store availability has no unit counts; reviews
// never name who wrote them. Credits: 1 per call. The server enforces the value rules and the one-of rules (category
// path, url or category_id; product, store-stock and reviews pid or url; stores and store-stock zip or latitude +
// longitude). Every call raises the request timeout to HOTTOPIC_TIMEOUT and never lowers a longer client timeout.
// Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every hottopic call (reviews answer in 30 to 80 s). */
export const HOTTOPIC_TIMEOUT = 120_000;

/** hottopic (default; hottopic.com) or boxlunch (boxlunch.com). */
export type HottopicBrand = "hottopic" | "boxlunch";

/** The site's six sorts. */
export type HottopicSort = "featured" | "best_sellers" | "new_arrivals" | "price_asc" | "price_desc" | "top_rated";

/** A filter value, or up to 5 values. */
export type HottopicFilterValue = string | number | Array<string | number>;

interface HottopicGridOptions {
  /** hottopic (default; hottopic.com) or boxlunch (boxlunch.com). */
  brand?: HottopicBrand;
  /**
   * featured, best_sellers, new_arrivals, price_asc, price_desc or top_rated (the site's six sorts). Omitted: the
   * site's default order.
   */
  sort?: HottopicSort;
  /** Page, from 1. */
  page?: number;
  /** Items per page, 1 to 120 (default 20). */
  page_size?: number;
  /**
   * Filters as name to value (or up to 5 values): license, band, size, gender, product_type, color, rating, plus brand
   * (Hot Topic) or silhouette (BoxLunch). Values come from an answer's facets[].options[].value.
   */
  filters?: Record<string, HottopicFilterValue>;
  /** true: clearance items only. */
  clearance?: boolean;
  /** Minimum price in USD. */
  min_price?: number;
  /** Maximum price in USD. */
  max_price?: number;
  /** Only items available for pickup at this store (stores[].store_id, same brand). */
  store_id?: string;
}

export interface HottopicSearchOptions extends HottopicGridOptions {
  /** Keywords. */
  query: string;
  [key: string]: unknown;
}

export interface HottopicCategoryOptions extends HottopicGridOptions {
  /** A category path from categories (departments, sale and clearance, license and band pages). */
  path?: string;
  /** Or a category link, e.g. https://www.boxlunch.com/sale/shop-all-clearance/ (sets brand). */
  url?: string;
  /** Or a category id (e.g. funko-pop). */
  category_id?: string;
  [key: string]: unknown;
}

export interface HottopicCategoriesOptions {
  /** hottopic (default; hottopic.com) or boxlunch (boxlunch.com). */
  brand?: HottopicBrand;
  [key: string]: unknown;
}

export interface HottopicProductOptions {
  /** An 8-digit product id: items[].pid of search, a variants[].sku of product, or the number in a product link. */
  pid?: string;
  /**
   * Or a product link, e.g. https://www.hottopic.com/product/funko-star-wars-pop-han-solo-vinyl-bobblehead/36821215.html
   * (sets brand).
   */
  url?: string;
  /** hottopic (default; hottopic.com) or boxlunch (boxlunch.com). */
  brand?: HottopicBrand;
  [key: string]: unknown;
}

export interface HottopicSuggestionsOptions {
  /** What has been typed so far. */
  query: string;
  /** hottopic (default; hottopic.com) or boxlunch (boxlunch.com). */
  brand?: HottopicBrand;
  [key: string]: unknown;
}

export interface HottopicStoresOptions {
  /** A 5-digit US ZIP code. */
  zip?: string;
  /** Or a point: latitude with longitude (e.g. for Canadian Hot Topic stores). */
  latitude?: number;
  /** Longitude, with latitude. */
  longitude?: number;
  /** Miles: 25 (default), 50 or 100, the store finder's own choices. */
  radius?: 25 | 50 | 100;
  /** hottopic (default; hottopic.com) or boxlunch (boxlunch.com). */
  brand?: HottopicBrand;
  [key: string]: unknown;
}

export interface HottopicStoreStockOptions {
  /** An 8-digit product id: items[].pid of search, a variants[].sku of product, or the number in a product link. */
  pid?: string;
  /**
   * Or a product link, e.g. https://www.hottopic.com/product/funko-star-wars-pop-han-solo-vinyl-bobblehead/36821215.html
   * (sets brand).
   */
  url?: string;
  /** A 5-digit US ZIP code. */
  zip?: string;
  /** Or a point: latitude with longitude (e.g. for Canadian Hot Topic stores). */
  latitude?: number;
  /** Longitude, with latitude. */
  longitude?: number;
  /** Miles: 50 (default), 25 or 100. */
  radius?: 25 | 50 | 100;
  /** hottopic (default; hottopic.com) or boxlunch (boxlunch.com). */
  brand?: HottopicBrand;
  [key: string]: unknown;
}

export interface HottopicReviewsOptions {
  /** An 8-digit product id: items[].pid of search, a variants[].sku of product, or the number in a product link. */
  pid?: string;
  /**
   * Or a product link, e.g. https://www.hottopic.com/product/funko-star-wars-pop-han-solo-vinyl-bobblehead/36821215.html
   * (sets brand).
   */
  url?: string;
  /** hottopic (default; hottopic.com) or boxlunch (boxlunch.com). */
  brand?: HottopicBrand;
  [key: string]: unknown;
}

export class HottopicNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, timeout = HOTTOPIC_TIMEOUT): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/hottopic/${path}`, options, undefined, timeout);
  }

  /**
   * Keyword search, up to 120 a page, in the site's six sorts with filters (license, band, size, gender, product type,
   * color, rating, brand or silhouette), clearance, a price range and pickup at one store; items with price, was_price,
   * price_is_from, rating and promotions as shown by Hot Topic / BoxLunch, plus facets and price ranges. Costs 1 credit.
   */
  async search(options: HottopicSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * The items of one category (departments, sale and clearance, license and band pages) by path, url or category_id,
   * with the same filters and sorts as search. A path that is not a category is a charged 404. Costs 1 credit.
   */
  async category(options: HottopicCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /** The site menu: sections with their category links (a path goes to category). Costs 1 credit. */
  async categories(options: HottopicCategoriesOptions = {}): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }

  /**
   * One product (a master, a single item, or one variant by its sku) by pid or url: price, was_price, availability,
   * ship-to-me line, pre-order window, promotions, rating, options and variants with sku, color, size, list price and
   * availability. A dead id is a charged 404. Costs 1 credit.
   */
  async product(options: HottopicProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /** The search box's suggestions: a term and the category it sits in. Costs 1 credit. */
  async suggestions(options: HottopicSuggestionsOptions): Promise<Record<string, unknown>> {
    return this.post("suggestions", options);
  }

  /**
   * Stores of one brand near a US ZIP or a point, nearest first, with address, business phone, hours and distance
   * (Hot Topic lists US and Canadian stores, BoxLunch US stores). Costs 1 credit.
   */
  async stores(options: HottopicStoresOptions): Promise<Record<string, unknown>> {
    return this.post("stores", options);
  }

  /**
   * In-store availability of one product at the brand's stores near a US ZIP or a point, as the product page's store
   * panel shows it: pickup today, ship to store or unavailable, In Stock or Low Stock, the ready time, presale and
   * backorder flags. No unit counts. For apparel send the variant sku of one size. Costs 1 credit.
   */
  async storeStock(options: HottopicStoreStockOptions): Promise<Record<string, unknown>> {
    return this.post("store-stock", options);
  }

  /**
   * The newest reviews (up to 8) of one product with its review statistics; no reviewer names, nicknames or
   * locations. A dead id is a charged 404. Costs 1 credit.
   */
  async reviews(options: HottopicReviewsOptions): Promise<Record<string, unknown>> {
    return this.post("reviews", options);
  }
}
