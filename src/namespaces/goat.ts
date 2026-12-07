import type { Scavio } from "../client.js";

// GOAT (goat.com, the sneaker and apparel marketplace; one global catalogue, product text in English): 8 endpoints.
// Every option and its doc mirrors the API's own request schema; Scavio fetches the public page on request
// (countries is a constant list, no request). Size prices (lowest ask, instant-ship lowest, last sale, stock
// status) are returned as shown by GOAT in the market currency chosen by country and currency; recent sales are in
// US dollars in every market, with no buyer data. The server enforces the value rules and the one-of rules. Every
// call raises the request timeout to GOAT_TIMEOUT and never lowers a longer client timeout. Failed calls and
// refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every goat call. */
export const GOAT_TIMEOUT = 120_000;

export interface GoatSearchOptions {
  /**
   * Keywords, as typed in the GOAT search box. Optional: without query or sku the filters browse the whole catalogue.
   */
  query?: string;
  /** A style code (SKU), instead of query, e.g. IX8180 001. */
  sku?: string;
  /**
   * popular (default), newest_release (release date, newest first; with year, upcoming releases), price_asc or
   * price_desc.
   */
  sort?: "popular" | "newest_release" | "price_asc" | "price_desc";
  /** Page (1-100), 12 products per page. */
  page?: number;
  /** One or more of new_no_defects, new_with_defects, used, goat_clean. */
  condition?: string | string[];
  /** One or more brand slugs (the brands endpoint's brands[].slug, e.g. nike, air-jordan, new-balance). */
  brand?: string | string[];
  /**
   * One or more category slugs (the categories endpoint's categories[].slug: footwear, apparel, accessories, bags,
   * ...).
   */
  category?: string | string[];
  /** One or more product type slugs (categories[].product_types[].slug: sneakers, boots, tops, bottoms, ...). */
  product_type?: string | string[];
  /** One or more of men, women, youth, infant. */
  gender?: string | string[];
  /** One or more color slugs (black, white, grey, multi-color, ...; the categories endpoint's colors[].value). */
  color?: string | string[];
  /** One or more release years (e.g. 2025; a coming year with sort newest_release lists upcoming releases). */
  year?: string | number | Array<string | number>;
  /**
   * A US shoe size (e.g. 10 or 10.5; the men's run unless one gender is filtered) or a size key from the categories
   * endpoint (sizes[].genders[].sizes[].key, e.g. universal_tops_men_m). With a size, lowest_price is for that size.
   */
  size?: string | number | Array<string | number>;
  /** Lowest price, in US dollars (GOAT's price filter is in USD whatever the display currency). */
  price_min?: number;
  /** Highest price, in US dollars. */
  price_max?: number;
  /** true: restrict to products GOAT shows with an instant-ship price. */
  instant_ship?: boolean;
  /** true: restrict to products GOAT flags as under retail. */
  under_retail?: boolean;
  /** A GOAT collection slug (e.g. just-dropped, most-wanted-new, new-arrivals-apparel). */
  collection?: string;
  /**
   * The market: a 2-letter country code as GOAT lists it (the countries endpoint; Britain is UK, GB is accepted).
   * Default US.
   */
  country?: string;
  /**
   * The display currency: USD, EUR, GBP, CAD, AUD, JPY, KRW, CNY, HKD, TWD, SGD, MYR, PHP, MXN. Default: the country's
   * currency in GOAT's list.
   */
  currency?: "USD" | "EUR" | "GBP" | "CAD" | "AUD" | "JPY" | "KRW" | "CNY" | "HKD" | "TWD" | "SGD" | "MYR" | "PHP" | "MXN";
  [key: string]: unknown;
}

export interface GoatProductOptions {
  /** A GOAT product id (search items[].id). */
  product_id?: string | number;
  /** A GOAT product slug (search items[].slug), instead of product_id. */
  slug?: string;
  /** A goat.com product link, instead of product_id or slug. */
  url?: string;
  /**
   * The market: a 2-letter country code as GOAT lists it (the countries endpoint; Britain is UK, GB is accepted).
   * Default US.
   */
  country?: string;
  /**
   * The display currency: USD, EUR, GBP, CAD, AUD, JPY, KRW, CNY, HKD, TWD, SGD, MYR, PHP, MXN. Default: the country's
   * currency in GOAT's list.
   */
  currency?: "USD" | "EUR" | "GBP" | "CAD" | "AUD" | "JPY" | "KRW" | "CNY" | "HKD" | "TWD" | "SGD" | "MYR" | "PHP" | "MXN";
  [key: string]: unknown;
}

export interface GoatPricesOptions {
  /** A GOAT product id (search items[].id or product id). */
  product_id: string | number;
  /**
   * The market: a 2-letter country code as GOAT lists it (the countries endpoint; Britain is UK, GB is accepted).
   * Default US.
   */
  country?: string;
  /**
   * The display currency: USD, EUR, GBP, CAD, AUD, JPY, KRW, CNY, HKD, TWD, SGD, MYR, PHP, MXN. Default: the country's
   * currency in GOAT's list.
   */
  currency?: "USD" | "EUR" | "GBP" | "CAD" | "AUD" | "JPY" | "KRW" | "CNY" | "HKD" | "TWD" | "SGD" | "MYR" | "PHP" | "MXN";
  [key: string]: unknown;
}

export interface GoatSalesOptions {
  /** A GOAT product slug (search items[].slug) or a goat.com product link. */
  slug: string;
  /** next_cursor of the previous page, for older sales. */
  cursor?: string;
  [key: string]: unknown;
}

export interface GoatBrandsOptions {
  /** Restrict to brands with products matching these keywords. */
  query?: string;
  /** Restrict to brands in these categories (categories[].slug). */
  category?: string | string[];
  /**
   * The market: a 2-letter country code as GOAT lists it (the countries endpoint; Britain is UK, GB is accepted).
   * Default US.
   */
  country?: string;
  /**
   * The display currency: USD, EUR, GBP, CAD, AUD, JPY, KRW, CNY, HKD, TWD, SGD, MYR, PHP, MXN. Default: the country's
   * currency in GOAT's list.
   */
  currency?: "USD" | "EUR" | "GBP" | "CAD" | "AUD" | "JPY" | "KRW" | "CNY" | "HKD" | "TWD" | "SGD" | "MYR" | "PHP" | "MXN";
  [key: string]: unknown;
}

export interface GoatCategoriesOptions {
  /** Counts for products matching these keywords. */
  query?: string;
  /** Counts for these brands (brands[].slug). */
  brand?: string | string[];
  /**
   * The market: a 2-letter country code as GOAT lists it (the countries endpoint; Britain is UK, GB is accepted).
   * Default US.
   */
  country?: string;
  /**
   * The display currency: USD, EUR, GBP, CAD, AUD, JPY, KRW, CNY, HKD, TWD, SGD, MYR, PHP, MXN. Default: the country's
   * currency in GOAT's list.
   */
  currency?: "USD" | "EUR" | "GBP" | "CAD" | "AUD" | "JPY" | "KRW" | "CNY" | "HKD" | "TWD" | "SGD" | "MYR" | "PHP" | "MXN";
  [key: string]: unknown;
}

export interface GoatRelatedOptions {
  /** A GOAT product id (search items[].id). */
  product_id: string | number;
  /**
   * The market: a 2-letter country code as GOAT lists it (the countries endpoint; Britain is UK, GB is accepted).
   * Default US.
   */
  country?: string;
  /**
   * The display currency: USD, EUR, GBP, CAD, AUD, JPY, KRW, CNY, HKD, TWD, SGD, MYR, PHP, MXN. Default: the country's
   * currency in GOAT's list.
   */
  currency?: "USD" | "EUR" | "GBP" | "CAD" | "AUD" | "JPY" | "KRW" | "CNY" | "HKD" | "TWD" | "SGD" | "MYR" | "PHP" | "MXN";
  [key: string]: unknown;
}

export interface GoatCountriesOptions {
  /** true: restrict to the countries GOAT lists as shipped to. */
  ships_to?: boolean;
  [key: string]: unknown;
}

export class GoatNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, timeout = GOAT_TIMEOUT): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/goat/${path}`, options, undefined, timeout);
  }

  /**
   * Search GOAT by keywords or style code (sku), sorted popular, newest_release, price_asc or price_desc, with
   * filters (condition, brand, category, size, price, instant_ship, under_retail, ...). Costs 1 credit.
   */
  async search(options: GoatSearchOptions = {}): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One GOAT product by id, slug or link. Costs 2 credits; 1 when the size prices do not answer and the catalogue is
   * returned without them (prices_read false), and 1 for a not-found.
   */
  async product(options: GoatProductOptions = {}): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * The size prices of one GOAT product, as its product page shows them (the size and condition picker). Costs 1
   * credit.
   */
  async prices(options: GoatPricesOptions): Promise<Record<string, unknown>> {
    return this.post("prices", options);
  }

  /** A GOAT product's recent purchases, as its page shows them, newest first, 20 per page. Costs 1 credit. */
  async sales(options: GoatSalesOptions): Promise<Record<string, unknown>> {
    return this.post("sales", options);
  }

  /** The brands GOAT lists, with GOAT's product count for each, optionally for a query or category. Costs 1 credit. */
  async brands(options: GoatBrandsOptions = {}): Promise<Record<string, unknown>> {
    return this.post("brands", options);
  }

  /** GOAT's category tree with product counts, optionally for a query or brand. Costs 1 credit. */
  async categories(options: GoatCategoriesOptions = {}): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }

  /** The products GOAT recommends on one product's page (up to 8). Costs 1 credit. */
  async related(options: GoatRelatedOptions): Promise<Record<string, unknown>> {
    return this.post("related", options);
  }

  /**
   * The countries and currencies GOAT lists (the values of country and currency on the other endpoints). Free: 0
   * credits (a constant list, served without a request to GOAT).
   */
  async countries(options: GoatCountriesOptions = {}): Promise<Record<string, unknown>> {
    return this.post("countries", options);
  }
}
