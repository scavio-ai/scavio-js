import type { Scavio } from "../client.js";

// Skate Warehouse (skatewarehouse.com, the US online skate shop; 6 endpoints). US only, prices in USD, online only
// (no store prices or store stock). Every option and its doc mirrors the API's own request schema; Scavio fetches the
// public page on request. Prices are Skate Warehouse's online prices as its site shows them; msrp is the
// struck-through price as shown (the site's own footnote: MSRP or original selling price; actual sales may not have
// occurred at it), and Scavio computes nothing from it. Credits: 1 per call. The server enforces the value rules and
// the one-of rules (category category or url; product and reviews code or url). filters are {facet, value} objects
// sent unchanged, as an array (a value can contain a comma). Every call raises the request timeout to
// SKATEWAREHOUSE_TIMEOUT and never lowers a longer client timeout. Failed calls and refused inputs are not charged; a
// not-found is charged.

/** Minimum request timeout (ms) for every skatewarehouse call (most calls answer in a few seconds). */
export const SKATEWAREHOUSE_TIMEOUT = 180_000;

/** Listing order: the sorts the site's filtered results offer. */
export type SkatewarehouseSort = "relevance" | "price_asc" | "price_desc" | "name_asc" | "name_desc";

/** Items per page: the site's own page sizes. */
export type SkatewarehousePageSize = 20 | 50 | 100;

/** One filter exactly as an earlier answer gives it in facets[].values[].filter or facets[].filter. */
export interface SkatewarehouseFilter {
  /** The facet name, e.g. Brand, Size, Color, Price, New, Clearance, Bestseller or a type-specific facet. */
  facet: string;
  /** The value as given, e.g. "Adidas", "[40 TO 49.99]" or "true". Sent unchanged (it can contain a comma). */
  value: string;
}

/** Sort, filters and paging shared by search and category. */
export interface SkatewarehouseListOptions {
  /** Page (1-200). */
  page?: number;
  /** 20, 50 (default) or 100 items per page: the site's own page sizes. */
  page_size?: SkatewarehousePageSize;
  /** relevance (default), price_asc, price_desc, name_asc or name_desc: the sorts the site's filtered results offer. */
  sort?: SkatewarehouseSort;
  /**
   * Up to 8 filters exactly as an earlier answer gives them in facets[].values[].filter or facets[].filter (Brand,
   * Size, Color, Price, New, Clearance, Bestseller and type-specific facets), e.g. [{ facet: "Brand", value: "Adidas" }].
   * Sent unchanged.
   */
  filters?: SkatewarehouseFilter[];
}

export interface SkatewarehouseSearchOptions extends SkatewarehouseListOptions {
  /** Keywords, e.g. black hoodie. */
  query: string;
  [key: string]: unknown;
}

export interface SkatewarehouseCategoryOptions extends SkatewarehouseListOptions {
  /**
   * A category code (categories[].code or brands[].code, e.g. "SALESHOE", "BONESBR", "NIKE") or a category page path
   * (categories[].path, e.g. "decks.html", "wheels.html").
   */
  category?: string;
  /** A skatewarehouse.com category link (catpage-<CODE>.html or a category page such as decks.html) instead of category. */
  url?: string;
  /**
   * The site's product type for the category (category.product_type of an earlier answer, e.g. Shoes, Wheels, Decks):
   * adds the filters the site offers within that type (e.g. Upper Material, Sole Type).
   */
  product_type?: string;
  [key: string]: unknown;
}

export interface SkatewarehouseItemOptions {
  /** A Skate Warehouse product code (items[].code; the code in a product link's descpage-<CODE>.html), e.g. BSREDBR. */
  code?: string;
  /** A skatewarehouse.com product link (items[].url) instead of code. */
  url?: string;
  [key: string]: unknown;
}

export interface SkatewarehouseProductOptions extends SkatewarehouseItemOptions {
  /** A color code (items[].color_code), as the site's product links carry it, e.g. SI. */
  color?: string;
}

export class SkatewarehouseNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, timeout = SKATEWAREHOUSE_TIMEOUT): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/skatewarehouse/${path}`, options, undefined, timeout);
  }

  /**
   * Skate Warehouse's keyword search, sorted (relevance, price, name), filtered (brand, size, color, price range, new,
   * clearance, best seller) and paged (20, 50 or 100 a page), with the total, facets with their counts and items with
   * the price and MSRP as shown, badges, deal line, rating and review count. This is the site's full filtered list of
   * matches: it can list more items than the site's quick search box, which sends some words straight to a category
   * page. Costs 1 credit.
   */
  async search(options: SkatewarehouseSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One category, brand or clearance listing by code (e.g. SALESHOE, BONESBR) or category page (e.g. decks.html),
   * sorted, filtered and paged like search, with the category page's sub-category links. category.name is null for a
   * category sent by code. An unknown category is a charged 404. Costs 1 credit.
   */
  async category(options: SkatewarehouseCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * One product by code or link (optional color): brand, style number, season, price and price range, MSRP and the
   * site's own "You Save" line as shown, sale badge, deal line, notices, every SKU (size / color) with its price,
   * GTIN-13 and the stock text exactly as shown ("Yes", a number or "6+"; in_stock_units only when a plain number is
   * shown), description bullets, rating, star distribution and reviews (no reviewer names). An unknown product is a
   * charged 404. Costs 1 credit.
   */
  async product(options: SkatewarehouseProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * All reviews of one product in one answer: rating, title, text, date and the site's own "Would Recommend" mark,
   * with the rating and star distribution. No reviewer names or places. An unknown product is a charged 404. Costs 1
   * credit.
   */
  async reviews(options: SkatewarehouseItemOptions): Promise<Record<string, unknown>> {
    return this.post("reviews", options);
  }

  /** Every brand on Skate Warehouse's brands page, with its code (send it to category) and the popular flag. No input. Costs 1 credit. */
  async brands(options: Record<string, unknown> = {}): Promise<Record<string, unknown>> {
    return this.post("brands", options);
  }

  /** Skate Warehouse's category menu: groups, sub-groups, codes and category pages (send code or path to category). No input. Costs 1 credit. */
  async categories(options: Record<string, unknown> = {}): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }
}
