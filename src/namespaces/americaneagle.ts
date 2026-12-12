import type { Scavio } from "../client.js";

// American Eagle & Aerie (www.ae.com, one store for both brands, 3 endpoints). Every option and its doc mirrors the
// API's own request schema; Scavio fetches the public page on request. Jeans, clothing, intimates and activewear.
// Markets: us (en), ca (en or fr), mx (es or en), each in its own currency; the first language is the default. Mexico
// has its own catalog: an id from another market can be a charged 404 there. Keyword search is not offered: browse
// with categories and category. Prices are as shown by American Eagle in the market's currency: the price it asks now
// and the higher list price it shows next to a sale price. Savings are never computed. Every method raises the request
// timeout to AMERICANEAGLE_TIMEOUT and never lowers a longer client timeout. Credits: 1 per call. Failed calls and
// refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every method (usually 2 to 12 s; allow 60 s). */
export const AMERICANEAGLE_TIMEOUT = 60_000;

/** The store's market: us (default), ca or mx. Prices come in that market's currency (USD, CAD, MXN). */
export type AmericaneagleCountry = "us" | "ca" | "mx";

/** The store's language: us (en), ca (en or fr), mx (es or en); the first is the default. */
export type AmericaneagleLanguage = "en" | "fr" | "es";

/** category: featured (default, the site's own order), price_asc, price_desc, newest or online_exclusives (online-only items first). */
export type AmericaneagleSort = "featured" | "price_asc" | "price_desc" | "newest" | "online_exclusives";

/** ae (American Eagle, the default) or aerie (Aerie). */
export type AmericaneagleBrand = "ae" | "aerie";

/**
 * The site's own filters: {facet id: value or [values]} from facets[].id and facets[].options[].value of an answer,
 * e.g. { Color: "black" }; up to 10 facets and 20 values each. Several values of one facet match any of them.
 */
export type AmericaneagleFilters = Record<string, string | string[]>;

/** Send id or url. */
export interface AmericaneagleProductOptions {
  /** items[].id of category or colors[].id of product, the last part of a product link (one color of a style), e.g. "0117_6981_483". */
  id?: string;
  /** A product link, e.g. https://www.ae.com/us/en/p/men/jeans/slim-fit-jeans/ae-slim-jean/0117_6981_483; its market is read from it. */
  url?: string;
  /** us (default), ca or mx. Mexico has its own catalog: an id from another market can be a charged 404 there. */
  country?: AmericaneagleCountry;
  /** us en; ca en (default) or fr; mx es (default) or en. */
  language?: AmericaneagleLanguage;
  [key: string]: unknown;
}

/** Send id or url. */
export interface AmericaneagleCategoryOptions {
  /** A listing id as categories gives it (categories[].id, subcategories[].id), e.g. "cat870009". */
  id?: string;
  /** A listing link, e.g. https://www.ae.com/us/en/c/aerie/clothing/cat870009; its market, filter and sort are read from it. */
  url?: string;
  /** us (default), ca or mx. */
  country?: AmericaneagleCountry;
  /** us en; ca en (default) or fr; mx es (default) or en. */
  language?: AmericaneagleLanguage;
  /** One of featured, price_asc, price_desc, newest, online_exclusives (default featured). */
  sort?: AmericaneagleSort;
  /** The site's own filters: facets[].id to a facets[].options[].value or a list of them, as returned. */
  filters?: AmericaneagleFilters;
  [key: string]: unknown;
}

export interface AmericaneagleCategoriesOptions {
  /** ae (American Eagle, the default) or aerie (Aerie). */
  brand?: AmericaneagleBrand;
  /** us (default), ca or mx. */
  country?: AmericaneagleCountry;
  /** us en; ca en (default) or fr; mx es (default) or en. */
  language?: AmericaneagleLanguage;
  [key: string]: unknown;
}

export class AmericaneagleNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/americaneagle/${path}`, options, undefined, AMERICANEAGLE_TIMEOUT);
  }

  /**
   * One product of American Eagle or Aerie (ae.com) by its id or link, one color of a style: name, brand, color, the
   * price asked now and the list price during a sale, every size with its own price and the site's own online stock
   * level for that size (available, only a few left online, sold out; no unit counts), the style's other colors, the
   * site's labels and offer texts, details, materials, fit notes, breadcrumbs and images. A product the store does not
   * have is a charged 404. Usually 2 to 12 s; allow 60 s. Costs 1 credit.
   */
  async product(options: AmericaneagleProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * One listing of American Eagle or Aerie by its id or link, such as women's jeans, Aerie bras, new arrivals or
   * clearance: the listing's first 30 items in the site's order with the site's total, its filters with counts
   * (category, size, color, price, brand, fit and more), its five sorts and its sub-listings. There is no page
   * parameter: narrow the listing with filters or a sort to reach other items. A listing the store does not have is a
   * charged 404. Usually 2 to 12 s; allow 60 s. Costs 1 credit.
   */
  async category(options: AmericaneagleCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * The main menu of American Eagle or Aerie: its sections and every listing link with the id to send to category.
   * Pick brand ae (American Eagle, the default) or aerie (Aerie). Usually 2 to 12 s; allow 60 s. Costs 1 credit.
   */
  async categories(options: AmericaneagleCategoriesOptions = {}): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }
}
