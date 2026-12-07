import type { Scavio } from "../client.js";

// PacSun (pacsun.com, the US store; 9 endpoints). Prices in USD: country takes "us" only. Every option and its doc
// mirrors the API's own request schema; Scavio fetches the public page on request. price is the price as shown by
// PacSun and list_price the struck-through list price it shows beside it; on_sale only says the site shows the price as
// reduced; promotions and badges are the site's own lines and tags as shown (any end date in them is the site's text).
// Scavio computes no saving. likes is the site's own like count, exactly as shown. Credits: 1 per call. The server
// enforces the value rules and the one-of rules (category path or url; product pid or url; store-stock sku alone, or
// pid / url with size; stores zip or latitude + longitude; store slug or url). filters is an object of refinement ids
// (facets[].attribute, e.g. brand, size, mens-shop-by-style) to one plain-text value or an array of values, sent
// unchanged (a value may not contain "|": send an array). category, brand, product and storeStock raise the request
// timeout to PACSUN_TIMEOUT and never lower a longer client timeout; search, sale, stores, store and suggestions keep
// the client's own timeout. Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for category, brand, product and storeStock (a page can take 20 seconds or more). */
export const PACSUN_TIMEOUT = 180_000;

/** us (default): the PacSun US store, prices in USD. */
export type PacsunCountry = "us";

/** featured, newest, best_sellers, price_asc or price_desc (the site's five sorts); omitted = the site's default order. */
export type PacsunSort = "featured" | "newest" | "best_sellers" | "price_asc" | "price_desc";

/** mens, womens or kids. */
export type PacsunDepartment = "mens" | "womens" | "kids";

/**
 * The grid's own refinements: facets[].attribute of an answer (e.g. brand, size, color, gender, mens-shop-by-style) to
 * one options[].value or an array of values (several values of one refinement match any of them; up to 6 refinements,
 * up to 10 values each), e.g. { "mens-shop-by-style": "Graphics & Tees", size: ["M", "L"] }. Values are plain text as
 * options[].value gives it; a URL-encoded value is accepted too. A value may not contain "|": send several values as an
 * array. The same value works on search, category, brand and sale.
 */
export type PacsunFilters = Record<string, string | string[]>;

/** Sorts, paging and filters shared by search, category, brand and sale. */
export interface PacsunGridOptions {
  /** featured, newest, best_sellers, price_asc or price_desc (the site's five sorts); omitted = the site's default order. */
  sort?: PacsunSort;
  /** Page, from 1 (up to 100). */
  page?: number;
  /** Items per page, 1-48 (default 48). */
  page_size?: number;
  /**
   * The grid's own refinements: facets[].attribute to one options[].value or an array of values. Plain text, sent
   * unchanged (a value may not contain "|": send an array).
   */
  filters?: PacsunFilters;
  /** us (default): the PacSun US store, prices in USD. */
  country?: PacsunCountry;
}

export interface PacsunSearchOptions extends PacsunGridOptions {
  /** Keywords, e.g. graphic tee. */
  query: string;
  [key: string]: unknown;
}

export interface PacsunCategoryOptions extends PacsunGridOptions {
  /**
   * A listing path as the site's menu links it, e.g. /mens/graphic-tees/, /womens/jeans/baggy/, /kids/hoodies/,
   * /new-arrivals/mens/ or a brand page such as /adidas/mens/.
   */
  path?: string;
  /** Or a listing link (its own filters and sort are kept unless you send your own). */
  url?: string;
  [key: string]: unknown;
}

export interface PacsunBrandOptions extends PacsunGridOptions {
  /** The brand page's slug as the site links it (adidas, levis, north-face, john-galt). */
  brand: string;
  /** mens, womens or kids: the brand's department page (/adidas/mens/); omitted = the brand's main page. */
  department?: PacsunDepartment;
  [key: string]: unknown;
}

export interface PacsunSaleOptions extends PacsunGridOptions {
  /** mens, womens or kids; omitted = the whole sale page. */
  department?: PacsunDepartment;
  [key: string]: unknown;
}

/** A product by id or link. */
export interface PacsunProductOptions {
  /** A PacSun product id (items[].pid of search or a listing, e.g. 0785611980010) or a variant id (sizes[].sku of product). */
  pid?: string;
  /** Or a product link, e.g. https://www.pacsun.com/fear-of-god-essentials/kids-blue-classic-raglan-hoodie-0785611980010.html. */
  url?: string;
  /** us (default): the PacSun US store, prices in USD. */
  country?: PacsunCountry;
  [key: string]: unknown;
}

/** sku alone, or pid / url with size; zip always. */
export interface PacsunStoreStockOptions extends PacsunProductOptions {
  /** A US ZIP code, e.g. 92627: the stores near it. */
  zip: string;
  /** A variant id (sizes[].sku of product, e.g. 0979708): one size of one product. Send it alone. */
  sku?: string;
  /** With pid or url: the size as the product's size picker shows it (sizes[].size, e.g. MED or KIDS 8) or its size_code. */
  size?: string;
}

/** zip, or latitude with longitude. */
export interface PacsunStoresOptions {
  /** A US ZIP code (searched from its center point), e.g. 60601. */
  zip?: string;
  /** Or a point: latitude, with longitude. */
  latitude?: number;
  /** Longitude, with latitude. */
  longitude?: number;
  /** Miles: 15, 30 (default), 50, 100 or 300 (the store finder's own choices). */
  radius?: 15 | 30 | 50 | 100 | 300;
  /** us (default): the PacSun US store, prices in USD. */
  country?: PacsunCountry;
  [key: string]: unknown;
}

export interface PacsunStoreOptions {
  /** A store's slug (stores[].slug of stores), e.g. dulles-towne-center-sterling-va-0358. */
  slug?: string;
  /** Or a store link, e.g. https://www.pacsun.com/store/dulles-towne-center-sterling-va-0358. */
  url?: string;
  /** us (default): the PacSun US store, prices in USD. */
  country?: PacsunCountry;
  [key: string]: unknown;
}

export interface PacsunSuggestionsOptions {
  /** What has been typed so far, e.g. jean. */
  query: string;
  /** us (default): the PacSun US store, prices in USD. */
  country?: PacsunCountry;
  [key: string]: unknown;
}

export class PacsunNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, minTimeout?: number): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/pacsun/${path}`, options, undefined, minTimeout);
  }

  /**
   * PacSun keyword search, up to 48 items a page, with the site's five sorts and filters in the grid's own shape:
   * total, total_pages, has_more, facets with the site's counts where it shows them, applied_filters (what the site
   * reports as applied) and items with the price, list price, promotion lines and badges as shown, the site's on_sale
   * flag and its own like count. The results are the site's own matches, which are loose: an unusual query can still
   * return items. Costs 1 credit.
   */
  async search(options: PacsunSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * The items of one listing page (a category, collection or brand page as the site's menu links it) by path or link,
   * with the same filters, sorts and paging as search. A path that is not a listing page is a charged 404; filters
   * that match nothing answer an empty page. Costs 1 credit.
   */
  async category(options: PacsunCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options, PACSUN_TIMEOUT);
  }

  /**
   * The items of one brand page by slug (optionally its mens, womens or kids page), with the same filters, sorts and
   * paging as search. A brand without that page is a charged 404. Costs 1 credit.
   */
  async brand(options: PacsunBrandOptions): Promise<Record<string, unknown>> {
    return this.post("brand", options, PACSUN_TIMEOUT);
  }

  /**
   * The items of the sale page (all, mens, womens or kids), with the same filters, sorts and paging as search. Prices
   * and promotion lines as shown by PacSun. Costs 1 credit.
   */
  async sale(options: PacsunSaleOptions = {}): Promise<Record<string, unknown>> {
    return this.post("sale", options);
  }

  /**
   * One product by id or link: price, list price, price texts, promotion lines, badges, likes, breadcrumbs, features,
   * images, colors and every size with its variant id (sku: send it to storeStock), the size picker's in_stock and
   * selectable flags and availability (stock words, never unit counts). Each color is its own product id. A dead
   * product id is a charged 404. Costs 1 credit.
   */
  async product(options: PacsunProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options, PACSUN_TIMEOUT);
  }

  /**
   * The site's own in-store pickup status of one size at the stores near a US ZIP code, nearest first: each store's
   * status as the site shows it (e.g. Available, Out of Stock), never a unit count, with its published phone and
   * hours. Send sku alone, or pid / url with size. A size the product does not offer is a charged 404 that lists its
   * sizes. Costs 1 credit.
   */
  async storeStock(options: PacsunStoreStockOptions): Promise<Record<string, unknown>> {
    return this.post("store-stock", options, PACSUN_TIMEOUT);
  }

  /**
   * The stores the site's store finder lists near a ZIP code or a point (radius 15, 30, 50, 100 or 300 miles) with
   * slug, address, published phone, map point, distance and hours. Costs 1 credit.
   */
  async stores(options: PacsunStoresOptions): Promise<Record<string, unknown>> {
    return this.post("stores", options);
  }

  /**
   * One store as its page shows it by slug or link: address, published phone, map point, in-store pickup flag and
   * hours as shown. A dead slug is a charged 404. Costs 1 credit.
   */
  async store(options: PacsunStoreOptions): Promise<Record<string, unknown>> {
    return this.post("store", options);
  }

  /**
   * The search box's own suggestions: terms (send a term's query to search) and products (send pid to product) with
   * the price and list price as shown. Costs 1 credit.
   */
  async suggestions(options: PacsunSuggestionsOptions): Promise<Record<string, unknown>> {
    return this.post("suggestions", options);
  }
}
