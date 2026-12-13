import type { Scavio } from "../client.js";

// PiShop (PiShop's own online stores for Raspberry Pi boards, kits and accessories, 3 endpoints). Every option and its
// doc mirrors the API's own request schema; Scavio fetches the public page on request. Two PiShop stores: us
// (www.pishop.us, USD, default) and ca (www.pishop.ca, CAD), each with its own products, ids, categories, prices and
// stock. Prices are as shown by PiShop, before tax: the price and the struck price it shows next to a sale price.
// Savings are never computed. Product stock is the units shown as available to sell.
// Every endpoint raises the request timeout to PISHOP_TIMEOUT; a longer client timeout is never lowered.
// Credits: 1 per call. Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every endpoint (usually 2 to 15 s; allow 60 s). */
export const PISHOP_TIMEOUT = 60_000;

/**
 * The PiShop store to read: us (www.pishop.us, prices in USD, default) or ca (www.pishop.ca, prices in CAD). A store
 * link sent as url or category sets it.
 */
export type PishopCountry = "us" | "ca";

/**
 * One of relevance, featured, newest, bestselling, name_asc, name_desc, rating, price_asc, price_desc (default
 * relevance): the sorts of PiShop's own sort menu.
 */
export type PishopSearchSort =
  | "relevance"
  | "featured"
  | "newest"
  | "bestselling"
  | "name_asc"
  | "name_desc"
  | "rating"
  | "price_asc"
  | "price_desc";

/**
 * One of featured, newest, bestselling, name_asc, name_desc, rating, price_asc, price_desc; leave it out for the
 * category's own default order.
 */
export type PishopCategorySort =
  | "featured"
  | "newest"
  | "bestselling"
  | "name_asc"
  | "name_desc"
  | "rating"
  | "price_asc"
  | "price_desc";

/** The listing options search and category share. */
export interface PishopListingOptions {
  /** Page number (default 1, up to 100); 20 items a page. */
  page?: number;
  /**
   * The PiShop store to read: us (www.pishop.us, prices in USD, default) or ca (www.pishop.ca, prices in CAD). A
   * store link sent as url or category sets it.
   */
  country?: PishopCountry;
}

export interface PishopSearchOptions extends PishopListingOptions {
  /**
   * Search words, as typed in PiShop's own store search (e.g. raspberry pi 5, pico 2 w, compute module 5, nvme hat,
   * SC1432).
   */
  query: string;
  /**
   * One of relevance, featured, newest, bestselling, name_asc, name_desc, rating, price_asc, price_desc (default
   * relevance): the sorts of PiShop's own sort menu.
   */
  sort?: PishopSearchSort;
  /**
   * Up to 3 filter ids as facets[].values[].id gives them (a list or comma-separated): in_stock=1 (items PiShop lists
   * as in stock), one brand (e.g. brand=38) and one category (e.g. category=24).
   */
  filters?: string[] | string;
  [key: string]: unknown;
}

export interface PishopCategoryOptions extends PishopListingOptions {
  /**
   * A category path as breadcrumb[].path gives it (e.g. power, raspberry-pi/pi-boards, power/power-supplies) or a
   * PiShop category link such as https://www.pishop.us/product-category/power/. Each store has its own category paths.
   */
  category: string;
  /**
   * One of featured, newest, bestselling, name_asc, name_desc, rating, price_asc, price_desc; leave it out for the
   * category's own default order.
   */
  sort?: PishopCategorySort;
  /**
   * Up to 2 filter ids as facets[].values[].id gives them (a list or comma-separated): in_stock=1 (items PiShop lists
   * as in stock) and one brand (e.g. brand=38).
   */
  filters?: string[] | string;
  [key: string]: unknown;
}

/** Send slug or url. */
export interface PishopProductOptions {
  /**
   * A PiShop product page name as items[].slug gives it (the part of the link after /product/, e.g.
   * raspberry-pi-5-8gb). Send slug or url.
   */
  slug?: string;
  /** A PiShop product link as items[].url gives it, e.g. https://www.pishop.us/product/raspberry-pi-5-8gb/. Send slug or url. */
  url?: string;
  /**
   * The PiShop store to read: us (www.pishop.us, prices in USD, default) or ca (www.pishop.ca, prices in CAD). A
   * store link sent as url or category sets it.
   */
  country?: PishopCountry;
  [key: string]: unknown;
}

export class PishopNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/pishop/${path}`, options, undefined, PISHOP_TIMEOUT);
  }

  /**
   * One page of PiShop's own store search for some words (Raspberry Pi boards, Pico, Compute Modules, HATs, kits,
   * displays, cases, power supplies and other maker parts), 20 items a page in its relevance order or by name, price,
   * newest, best selling or review rating, narrowed to items in stock, one brand or one category, with PiShop's total
   * and page count (its own count, which can include products it does not list). Each item has its product id, name,
   * slug, link, price, the struck price next to a sale price, a short description, availability (in_stock or
   * out_of_stock as each listing shows it) and has_add_ons. Words PiShop matches nothing for answer no_match true with
   * no items. Usually 2 to 15 s; allow 60 s. Costs 1 credit.
   */
  async search(options: PishopSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One page of a PiShop store category (e.g. raspberry-pi/pi-boards, power, power/power-supplies) by its path or
   * link, 20 items a page in the category's own order or the same sorts as search, narrowed to items in stock or one
   * brand, with the category name, its breadcrumb and whether a further page exists (has_next_page); the same item
   * fields as search. PiShop shows no total for a category. An unknown category is a charged 404. Usually 2 to 15 s;
   * allow 60 s. Costs 1 credit.
   */
  async category(options: PishopCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * One PiShop product page by its link or slug: name, product id, SKU, MPN, UPC and GTIN where given, brand,
   * condition, model, price, the struck price next to a sale price, the exact units shown as available to sell and on
   * hand, the in-stock and purchasable flags, the stock wording and backorder figures, the Essential extras add-ons
   * with their ids, SKUs and in-stock flags, the description's opening paragraph and spec lists, the category path,
   * and the star rating, review count and reviews the page shows (rating, title, date, text). Reviewer names are never
   * returned. Images are not returned. An unknown product is a charged 404. Usually 2 to 15 s; allow 60 s. Costs 1
   * credit.
   */
  async product(options: PishopProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }
}
