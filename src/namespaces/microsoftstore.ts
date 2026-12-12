import type { Scavio } from "../client.js";

// Microsoft Store hardware (microsoft.com, 3 endpoints). Every option and its doc mirrors the API's own request schema;
// Scavio fetches the public page on request. Surface, Xbox consoles, controllers and accessories, Certified Refurbished
// devices and replacement parts: an app, game or subscription id is a charged not-found. Storefronts: us, ca (en or fr),
// gb, au, nz, ie, de, fr, it, es, nl, jp; default us, each in its own language and currency. Prices are as shown by the
// Microsoft Store in the storefront's currency: the price it asks now and the original price it shows struck through
// next to it. Savings badges are the site's own text; Scavio never computes a saving. Every method raises the request
// timeout to MICROSOFTSTORE_TIMEOUT and never lowers a longer client timeout. Credits: 1 per call. Failed calls and
// refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every method (2 to 10 s is usual; allow 60 s). */
export const MICROSOFTSTORE_TIMEOUT = 60_000;

/**
 * The storefront's country: us (default), ca, gb, au, nz, ie, de, fr, it, es, nl or jp. Prices come in that
 * storefront's currency (USD, CAD, GBP, AUD, NZD, EUR, JPY).
 */
export type MicrosoftstoreCountry = "us" | "ca" | "gb" | "au" | "nz" | "ie" | "de" | "fr" | "it" | "es" | "nl" | "jp";

/** The storefront's language: en (default) or fr in ca; every other country has one language (its default). */
export type MicrosoftstoreLanguage = "en" | "fr";

/** search: the site's four sorts (default: its own relevance). */
export type MicrosoftstoreSort = "relevance" | "newest" | "price_asc" | "price_desc";

/**
 * The site's own filters, one value per facet: {facet id: value} from facets[].id and facets[].options[].value of an
 * answer, e.g. { category: "Microsoft Surface" } or { price: "100To" }. Facet ids: category, price, manufacturer,
 * harddrivesizeingb, processor, features, producttype, color.
 */
export type MicrosoftstoreFilters = Record<string, string>;

export interface MicrosoftstoreSearchOptions {
  /** Words typed into the store's search box, e.g. xbox controller. */
  query: string;
  /** us (default), ca, gb, au, nz, ie, de, fr, it, es, nl or jp. Prices come in that storefront's currency. */
  country?: MicrosoftstoreCountry;
  /** en (default) or fr in ca; every other country has one language (its default). */
  language?: MicrosoftstoreLanguage;
  /** relevance, newest, price_asc or price_desc (default: the site's own relevance). */
  sort?: MicrosoftstoreSort;
  /** The site's own filters: facets[].id to one facets[].options[].value, as returned. */
  filters?: MicrosoftstoreFilters;
  /** The page of results (default 1, up to 30). */
  page?: number;
  [key: string]: unknown;
}

/** Send id or url. */
export interface MicrosoftstoreProductOptions {
  /** The store's 12-character product id: items[].id of search, the last part of a product link, e.g. "8xn59crbsqgz". */
  id?: string;
  /** A product link, e.g. https://www.microsoft.com/en-us/d/xbox-wireless-controller/8xn59crbsqgz; its storefront is read from it. */
  url?: string;
  /** us (default), ca, gb, au, nz, ie, de, fr, it, es, nl or jp. */
  country?: MicrosoftstoreCountry;
  /** en (default) or fr in ca. */
  language?: MicrosoftstoreLanguage;
  [key: string]: unknown;
}

export interface MicrosoftstoreSuggestionsOptions {
  /** The words typed so far, e.g. surface key. */
  query: string;
  /** us (default), ca, gb, au, nz, ie, de, fr, it, es, nl or jp. */
  country?: MicrosoftstoreCountry;
  /** en (default) or fr in ca. */
  language?: MicrosoftstoreLanguage;
  [key: string]: unknown;
}

export class MicrosoftstoreNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/microsoftstore/${path}`, options, undefined, MICROSOFTSTORE_TIMEOUT);
  }

  /**
   * What the Microsoft Store finds in Hardware and Accessories for the words typed: Surface, Xbox consoles,
   * controllers, accessories, Certified Refurbished devices and replacement parts. About 90 items a page with the
   * site's total, the price as shown, the struck-through original price, the savings badge, in-stock and pre-order
   * flags, the site's filters with counts (category, price, manufacturer, hard drive size, processor, features,
   * accessory type, color) and its four sorts. The site's pages can repeat a few items of the page before: keep the
   * first of each id. Usually takes 2 to 10 s; allow 60 s. Costs 1 credit.
   */
  async search(options: MicrosoftstoreSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One Microsoft Store hardware product by its id or link (a Surface, an Xbox console, a controller, an accessory):
   * every version the site sells with its price, the struck-through original price, the savings badge and the site's
   * availability; for Surface and Xbox consoles also each version's choices (processor, color, memory, storage), stock
   * flag, pre-order flag with release date and the site's stock code. A product the site does not have (or an app,
   * game or subscription) is a charged 404. No reviews are shown on the Microsoft Store product pages. Usually takes 2
   * to 10 s; allow 60 s. Costs 1 credit.
   */
  async product(options: MicrosoftstoreProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * What the Microsoft Store search box suggests for the words typed so far: up to 5 products with their id, link and
   * product type, and up to 5 search terms. Send a products[].id with product_type Devices (hardware) to product, or a
   * term to search. Usually takes 2 to 10 s; allow 60 s. Costs 1 credit.
   */
  async suggestions(options: MicrosoftstoreSuggestionsOptions): Promise<Record<string, unknown>> {
    return this.post("suggestions", options);
  }
}
