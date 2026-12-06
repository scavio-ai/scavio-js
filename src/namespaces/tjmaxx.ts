import type { Scavio } from "../client.js";

// T.J. Maxx (tjmaxx.tjx.com, the US off-price retailer's online store; 7 endpoints). US only (stores include Puerto
// Rico), prices in USD, online assortment only (no store prices, store stock or pickup). Every option and its doc
// mirrors the API's own request schema; Scavio fetches the public page on request. Prices are T.J. Maxx's online
// prices as its site shows them; original_price is the struck-through original price on marked-down and clearance
// items and compare_at_price is the Compare At price as shown by T.J. Maxx, both returned as shown. Credits: 1 per
// call. The server enforces the value rules and the one-of rules (category category or url; product and revealBrand
// style_id or url; store store_id or url). filters are refinement ids sent exactly as given, as an array. Every call
// raises the request timeout to TJMAXX_TIMEOUT and never lowers a longer client timeout. Failed calls and refused
// inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every tjmaxx call (a search without results can take up to about 60 s). */
export const TJMAXX_TIMEOUT = 180_000;

/** Listing order: the site's sort menu. */
export type TjmaxxSort = "relevance" | "newest" | "brand_asc" | "brand_desc" | "price_asc" | "price_desc";

/** Store features from the directory's own store-feature icons. */
export type TjmaxxStoreFeature = "delivery_service" | "homegoods" | "the_runway";

/** Sort, refinements and paging shared by search and category. */
export interface TjmaxxListOptions {
  /** Page (1-200). */
  page?: number;
  /** Items per page (1-180, default 180, the site's own). */
  page_size?: number;
  /** relevance (the site's featured order, default), newest, brand_asc, brand_desc, price_asc or price_desc: the site's sort menu. */
  sort?: TjmaxxSort;
  /**
   * Up to 8 refinement ids exactly as an earlier answer gives them in facets[].values[].filter (category, size,
   * color, price), as an array, e.g. ["58827"]. Several filters narrow together. Sent as is.
   */
  filters?: Array<string | number>;
}

export interface TjmaxxSearchOptions extends TjmaxxListOptions {
  /** Keywords, e.g. throw blanket. */
  query: string;
  [key: string]: unknown;
}

export interface TjmaxxCategoryOptions extends TjmaxxListOptions {
  /**
   * A category as the site writes it: categories[].category or a listing's subcategories[].category (e.g.
   * "clearance/_/N-3951437597", "new-arrivals/_/N-842114098"), or its N- id alone ("3951437597").
   */
  category?: string | number;
  /** A category link (https://tjmaxx.tjx.com/store/shop/<slug>/_/N-<id>) instead of category. */
  url?: string;
  [key: string]: unknown;
}

export interface TjmaxxItemOptions {
  /** A style id (items[].style_id: digits, or a collection id starting COL), e.g. 1001204350. */
  style_id?: string | number;
  /** A product link (items[].url) instead of style_id. */
  url?: string;
  [key: string]: unknown;
}

export interface TjmaxxProductOptions extends TjmaxxItemOptions {
  /** Optional: a color id (items[].color_id or colors[].color_id), e.g. NS16274493; the answer carries every color's SKUs either way. */
  color_id?: string;
}

export interface TjmaxxStoresOptions {
  /** Two-letter state or territory code (e.g. PA, PR). */
  state?: string;
  /** City name (exact, case-insensitive). */
  city?: string;
  /** A ZIP code or its first digits, e.g. 191. */
  zip?: string;
  /** Store features every store must have: delivery_service, homegoods, the_runway. */
  features?: TjmaxxStoreFeature[];
  /** Page (1-100). */
  page?: number;
  /** Stores per page (1-500, default 100). */
  page_size?: number;
  [key: string]: unknown;
}

export interface TjmaxxStoreOptions {
  /** A store id (stores[].store_id), e.g. 611. */
  store_id?: string | number;
  /** A store page link (stores[].url) instead of store_id. */
  url?: string;
  [key: string]: unknown;
}

export class TjmaxxNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, timeout = TJMAXX_TIMEOUT): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/tjmaxx/${path}`, options, undefined, timeout);
  }

  /**
   * T.J. Maxx's keyword search, sorted (relevance, newest, brand, price), refined (category, size, color, price
   * range) and paged (up to 180 a page), with the total, facets (each value with its selected flag) and items with
   * the price, original price and Compare At price as shown, the hidden-brand flag, the low-stock line and colors.
   * A search without results is an empty list. Costs 1 credit.
   */
  async search(options: TjmaxxSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One category listing by category path, N- id or link (clearance, new arrivals, women, home and every menu
   * category), sorted, refined and paged like search. Returns the category, breadcrumbs, items, facets and the
   * page's own subcategory links. An unknown category is a charged 404. Costs 1 credit.
   */
  async category(options: TjmaxxCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /** T.J. Maxx's main menu: each top link with its menu groups and links (send a category to category). No input. Costs 1 credit. */
  async categories(options: Record<string, unknown> = {}): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }

  /**
   * One item by style id or link: price, price type, clearance flag, original price and the Compare At price as
   * shown by T.J. Maxx with the site's own explanation of it, the exact units shown as available online per SKU and
   * in total, colors, sizes, shipping surcharge, details, breadcrumbs and images. A collection id (COL...) answers the
   * collection with its items. An unknown item is a charged 404. Costs 1 credit.
   */
  async product(options: TjmaxxProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * The brand behind a grid tile whose brand is hidden (items[].brand_hidden, the site's "reveal designer" link).
   * An unknown item is a charged 404. Costs 1 credit.
   */
  async revealBrand(options: TjmaxxItemOptions): Promise<Record<string, unknown>> {
    return this.post("reveal-brand", options);
  }

  /**
   * T.J. Maxx's store directory (every US store it lists, incl. Puerto Rico), filtered by state, city, ZIP start and
   * store features, in the directory's own order (no distance search): address, business phone, hours, features
   * and store page link. Costs 1 credit.
   */
  async stores(options: TjmaxxStoresOptions = {}): Promise<Record<string, unknown>> {
    return this.post("stores", options);
  }

  /**
   * One store by store id or store page link: address, business phone, hours, features, latitude, longitude and the
   * page's own nearby stores. An unknown store is a charged 404. Costs 1 credit.
   */
  async store(options: TjmaxxStoreOptions): Promise<Record<string, unknown>> {
    return this.post("store", options);
  }
}
