import type { Scavio } from "../client.js";

// Rack Room Shoes (rackroomshoes.com, one US store shared with Off Broadway Shoe Warehouse; 8 endpoints). Prices in
// USD: country takes "us" only. Every option and its doc mirrors the API's own request schema; Scavio fetches the
// public page on request. price is the price as shown by Rack Room Shoes and compare_price the higher price it shows
// next to it; when the site shows "See Price in Cart" instead, both are null and price_visible is false. Scavio
// computes no saving. Credits: 1 per call, except storeStock by zip: ceil((N + 1) / 5) for N stores checked
// (max_stores, default 4 = 1 credit, 5 = 2, 20 = 5; held for max_stores, charged for the stores actually checked);
// credits_used in the response is the exact charge. The server enforces the value rules and the one-of rules (category
// code or url; product and reviews code or url; stores zip or latitude + longitude; store-stock store or zip, with
// max_stores only with zip). filters is an object of facet names (facets[].name, e.g. category, style, sizeWomens,
// priceRange) to one plain-text value or an array of values, sent unchanged. search, category, sale, brand,
// storeStock and reviews raise the request timeout to RACKROOMSHOES_TIMEOUT and never lower a longer client timeout;
// product and stores keep the client's own timeout. Failed calls and refused inputs are not charged; a not-found is
// charged.

/** Minimum request timeout (ms) for search, category, sale, brand, storeStock and reviews (20 seconds or more). */
export const RACKROOMSHOES_TIMEOUT = 180_000;

/** us (default): Rack Room Shoes (rackroomshoes.com, one US store with Off Broadway Shoe Warehouse), prices in USD. */
export type RackroomshoesCountry = "us";

/** relevance (default), new_arrivals, top_rated, brand_asc, brand_desc, price_asc or price_desc (the site's seven sorts). */
export type RackroomshoesSort =
  | "relevance"
  | "new_arrivals"
  | "top_rated"
  | "brand_asc"
  | "brand_desc"
  | "price_asc"
  | "price_desc";

/**
 * The grid's own filters: facets[].name of an answer (gender, brand, category, colorFamilies, sizeWomens, sizeMens, the
 * kids' size facets, style, feature, width, availability, priceRange, rating, materials, heelHeightRange) to one
 * options[].value or an array of values, e.g. { style: "Bootie & Ankle Boots", sizeWomens: ["8", "8.5"] }. Values are
 * plain text as options[].value gives it (e.g. Athletic & Sneakers, $20 - $29.99); a URL-encoded value is accepted too;
 * a value may not contain ":" or "\" or start with "-". Several values of a multi_select facet match any of them;
 * several values of a facet with multi_select false must all match (the site's own rule). The same value works on
 * search, category, sale and brand.
 */
export type RackroomshoesFilters = Record<string, string | string[]>;

/** Sorts, paging and filters shared by search, category, sale and brand. */
export interface RackroomshoesGridOptions {
  /** relevance (default), new_arrivals, top_rated, brand_asc, brand_desc, price_asc or price_desc (the site's seven sorts). */
  sort?: RackroomshoesSort;
  /** Page, from 1. The site serves up to 1,000 items of a grid: 34 pages of 30 or 12 pages of 90. */
  page?: number;
  /** 30 (default) or 90 items a page (the site's two page sizes). */
  page_size?: 30 | 90;
  /** The grid's own filters: facets[].name to one options[].value or an array of values. Plain text, sent unchanged. */
  filters?: RackroomshoesFilters;
  /** us (default): Rack Room Shoes (rackroomshoes.com, one US store with Off Broadway Shoe Warehouse), prices in USD. */
  country?: RackroomshoesCountry;
}

export interface RackroomshoesSearchOptions extends RackroomshoesGridOptions {
  /** Keywords, e.g. boots. */
  query: string;
  [key: string]: unknown;
}

export interface RackroomshoesCategoryOptions extends RackroomshoesGridOptions {
  /** A category page's code as the site links it (/cs/<code>): womens, mens, kids, womens-boots, athleticandsneakers and the like. */
  code?: string;
  /**
   * Or a category link, e.g. https://www.rackroomshoes.com/cs/womens (its own filters, page, page size and sort are
   * kept unless you send your own).
   */
  url?: string;
  [key: string]: unknown;
}

export interface RackroomshoesSaleOptions extends RackroomshoesGridOptions {
  [key: string]: unknown;
}

export interface RackroomshoesBrandOptions extends RackroomshoesGridOptions {
  /**
   * The brand page's code as the site links it (/cs/<code>): nike, crocs, dr.martens, heydude, timberland and the like.
   * A brand name is turned into the site's code (lower case, words joined, & as and).
   */
  brand: string;
  [key: string]: unknown;
}

/** A product by code or link (product and reviews). */
export interface RackroomshoesProductOptions {
  /** The product's 6-digit code (items[].code of search, category, sale or brand), e.g. 402698. */
  code?: string;
  /** Or a product link, e.g. https://www.rackroomshoes.com/p/nike-womens-court-vision-low-sneaker/402698. */
  url?: string;
  /** us (default): Rack Room Shoes (rackroomshoes.com, one US store with Off Broadway Shoe Warehouse), prices in USD. */
  country?: RackroomshoesCountry;
  [key: string]: unknown;
}

export type RackroomshoesReviewsOptions = RackroomshoesProductOptions;

/** zip, or latitude with longitude. */
export interface RackroomshoesStoresOptions {
  /** A US ZIP code, e.g. 27601: the stores near it. */
  zip?: string;
  /** Or a point: latitude (with longitude). */
  latitude?: number;
  /** Longitude of the point. */
  longitude?: number;
  /** Distance from the point, 1 to 100 miles (default 25). A ZIP search uses the store finder's own distance. */
  radius_miles?: number;
  /** Page, from 1. */
  page?: number;
  /** Stores a page, 1 to 20 (default 10). */
  page_size?: number;
  /** us (default): Rack Room Shoes (rackroomshoes.com, one US store with Off Broadway Shoe Warehouse), prices in USD. */
  country?: RackroomshoesCountry;
  [key: string]: unknown;
}

/** variant always, with one store or a zip. */
export interface RackroomshoesStoreStockOptions {
  /** A size's 12-digit code (sizes[].variant_code of product), e.g. 060724026984. */
  variant: string;
  /** One store's number (stores[].store_number of stores), e.g. 442: 1 credit. */
  store?: string;
  /** Or a US ZIP code: the size at the nearest stores (max_stores). */
  zip?: string;
  /**
   * With zip: how many of the nearest stores to check, 1 to 20 (default 4). Credits: ceil((max_stores + 1) / 5) held,
   * ceil((stores checked + 1) / 5) charged.
   */
  max_stores?: number;
  /** us (default): Rack Room Shoes (rackroomshoes.com, one US store with Off Broadway Shoe Warehouse), prices in USD. */
  country?: RackroomshoesCountry;
  [key: string]: unknown;
}

export class RackroomshoesNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, minTimeout?: number): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/rackroomshoes/${path}`, options, undefined, minTimeout);
  }

  /**
   * Rack Room Shoes keyword search, 30 or 90 items a page, with the site's seven sorts and filters in the grid's own
   * shape: total, total_exhaustive (the site's own flag for an exact count), total_pages, has_more, facets with the
   * site's counts, applied_filters (what the site applied; the site's own search can add a filter of its own for a
   * keyword, shown there with a note) and items with the price and compare price as shown. The site serves up to 1,000
   * items of one grid (34 pages of 30, 12 of 90) even when total is higher. Costs 1 credit.
   */
  async search(options: RackroomshoesSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options, RACKROOMSHOES_TIMEOUT);
  }

  /**
   * The items of one category page (/cs/<code>) by code or link, with the same filters, sorts and paging as search. A
   * code without a page is a charged 404. Costs 1 credit.
   */
  async category(options: RackroomshoesCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options, RACKROOMSHOES_TIMEOUT);
  }

  /**
   * The items of the site's On Sale page, with the same filters, sorts and paging as search. Prices and compare prices
   * as shown by Rack Room Shoes. Costs 1 credit.
   */
  async sale(options: RackroomshoesSaleOptions = {}): Promise<Record<string, unknown>> {
    return this.post("sale", options, RACKROOMSHOES_TIMEOUT);
  }

  /**
   * The items of one brand page by its code (or a brand name), with the same filters, sorts and paging as search. A
   * brand without a page is a charged 404. Costs 1 credit.
   */
  async brand(options: RackroomshoesBrandOptions): Promise<Record<string, unknown>> {
    return this.post("brand", options, RACKROOMSHOES_TIMEOUT);
  }

  /**
   * One product by code or link: price, compare price, price type, min / max price, the site's own pickup, ship and
   * expedited flags, categories, features, the style's other colors and every size with its 12-digit variant_code
   * (send it to storeStock), width, size conversion, UPC and price. A dead code is a charged 404. Costs 1 credit.
   */
  async product(options: RackroomshoesProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * The store finder's stores near a ZIP code or a point, nearest first: store number, name, banner (Rack Room Shoes
   * or Off Broadway Shoe Warehouse), address, published phone, distance, status, pickup and curbside flags, weekly
   * hours and dated special hours. Costs 1 credit.
   */
  async stores(options: RackroomshoesStoresOptions): Promise<Record<string, unknown>> {
    return this.post("stores", options);
  }

  /**
   * The site's own stock figure of one size (variant) at one store, or at the nearest stores to a ZIP code: per store
   * stock_level and status (inStock, lowStock or outOfStock as the site writes it) exactly as given, with the site's
   * value_rounded flag; never derived or totalled by Scavio. An unknown store is a charged 404, never a 0. Costs 1
   * credit for one store; by zip ceil((N + 1) / 5) for N stores checked (max_stores, default 4 = 1 credit, 5 = 2,
   * 20 = 5). credits_used in the response is the exact charge.
   */
  async storeStock(options: RackroomshoesStoreStockOptions): Promise<Record<string, unknown>> {
    return this.post("store-stock", options, RACKROOMSHOES_TIMEOUT);
  }

  /**
   * A product's review rollup and its first 10 reviews (the first page only; later pages are not offered). Reviewer
   * names, locations and self-descriptions are never returned. Costs 1 credit.
   */
  async reviews(options: RackroomshoesReviewsOptions): Promise<Record<string, unknown>> {
    return this.post("reviews", options, RACKROOMSHOES_TIMEOUT);
  }
}
