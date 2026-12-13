import type { Scavio } from "../client.js";

// Corsair (Corsair's own online store, 3 endpoints). Every option and its doc mirrors the API's own request schema;
// Scavio fetches the public page on request. Markets: us (USD), ca (CAD, English or French), gb (GBP), de, fr, es and
// it (EUR, each in its own language), pl (PLN), se (SEK) and jp (JPY), each in its own currency and language. Prices
// are as shown by Corsair: the current price, the original price Corsair shows next to it and the discount it shows.
// Savings are never computed. Every price field is null when Corsair shows no price. inventory is the unit figure in
// Corsair's own data, as given (0 or below for an item sold on backorder); the gb, de, fr, es, it and se stores share
// one figure, as do us and ca. Every endpoint raises the request timeout to CORSAIR_TIMEOUT; a longer client timeout
// is never lowered. Credits: 1 per call. Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every endpoint (usually 3 to 12 s; allow 60 s). */
export const CORSAIR_TIMEOUT = 60_000;

/** One of us, ca, gb, de, fr, es, it, pl, se, jp (default us). uk is accepted for gb. */
export type CorsairCountry = "us" | "ca" | "gb" | "uk" | "de" | "fr" | "es" | "it" | "pl" | "se" | "jp";

/** The store's language: en (default) or fr for ca. Every other store answers in its own language. */
export type CorsairLanguage = "en" | "fr";

/** One of featured, newest, popular, price_asc, price_desc (default featured): the sorts of Corsair's own Sort By menu. */
export type CorsairSort = "featured" | "newest" | "popular" | "price_asc" | "price_desc";

export interface CorsairSearchOptions {
  /** Search words, as typed in Corsair's own store search (e.g. keyboard, headset, power supply, K70). */
  query: string;
  /** One of us, ca, gb, de, fr, es, it, pl, se, jp (default us). uk is accepted for gb. */
  country?: CorsairCountry;
  /** The store's language: en (default) or fr for ca. Every other store answers in its own language. */
  language?: CorsairLanguage;
  [key: string]: unknown;
}

export interface CorsairCategoryOptions {
  /**
   * A category slug as items[].categories[].slug gives it (e.g. keyboards, gaming-headsets, gaming-mouse, psu,
   * keyboards/tkl-keyboards) or a Corsair category link such as https://www.corsair.com/us/en/c/keyboards (the store
   * is read from the link).
   */
  category: string;
  /** One of featured, newest, popular, price_asc, price_desc (default featured): the sorts of Corsair's own Sort By menu. */
  sort?: CorsairSort;
  /**
   * Up to 6 filter ids as facets[].values[].id lists them (a list or comma-separated), e.g.
   * key-switches=corsair-mlx-red or stock_status=true. The value can be sent as shown (Key Switches=CORSAIR MLX Red).
   */
  filters?: string[] | string;
  /** One of us, ca, gb, de, fr, es, it, pl, se, jp (default us). uk is accepted for gb. */
  country?: CorsairCountry;
  /** The store's language: en (default) or fr for ca. Every other store answers in its own language. */
  language?: CorsairLanguage;
  [key: string]: unknown;
}

/** Send url or sku. */
export interface CorsairProductOptions {
  /**
   * A Corsair product link as items[].url gives it (the store is read from the link), e.g.
   * https://www.corsair.com/us/en/p/keyboards/ch-91d401m-na/k65-plus-wireless-75-rgb-mechanical-gaming-keyboard-cyberpunk-2077-arasaka-white-edition-ch-91d401m-na.
   * A country or language other than the link's is refused.
   */
  url?: string;
  /** A Corsair SKU as items[].sku gives it, looked up in the store of country and language (e.g. CH-91D401M-NA). */
  sku?: string;
  /** One of us, ca, gb, de, fr, es, it, pl, se, jp (default us). uk is accepted for gb. */
  country?: CorsairCountry;
  /** The store's language: en (default) or fr for ca. Every other store answers in its own language. */
  language?: CorsairLanguage;
  [key: string]: unknown;
}

export class CorsairNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/corsair/${path}`, options, undefined, CORSAIR_TIMEOUT);
  }

  /**
   * Up to 36 items of Corsair's own store search for some words (one page), in Corsair's relevance order, with
   * Corsair's total: Corsair keyboards, mice, headsets, PC components, its Elgato and SCUF items, bundles and
   * refurbished items. Each item has its SKU, name in the store's language, link, kind, price, original price and
   * discount as shown, stock state, units in Corsair's own data, backorder ship dates, badges, delivery estimate,
   * categories, bundle contents and image (null on some rows). Corsair's search offers no further pages, sorts or
   * filters; use category for sorted and filtered listings. Words Corsair matches nothing for answer no_match true
   * with no items. Usually 3 to 12 s; allow 60 s. Costs 1 credit.
   */
  async search(options: CorsairSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * Up to 24 items of one Corsair store category (one page) (e.g. keyboards, gaming-headsets, gaming-mouse, psu) in
   * Corsair's featured order, newest, popular or by price, narrowed by Corsair's own filters, with Corsair's total,
   * every filter of the category with its count and the sorts of the page; the same item fields as search. Corsair
   * answers the first page of a category only. Filters Corsair does not apply to the category come back in
   * filters_ignored. An unknown category is a charged 404. Usually 3 to 12 s; allow 60 s. Costs 1 credit.
   */
  async category(options: CorsairCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * One Corsair product page by its link or SKU: name in the store's language, price, original price and discount as
   * shown, stock state, units in Corsair's own data, backorder ship dates, options (colour, layout, wattage) with each
   * variant's SKU, link, price and stock state, bundle contents, tech specs (labels in English in every store) and
   * images. A SKU the store does not list is a charged 404. Usually 3 to 12 s; allow 60 s. Costs 1 credit.
   */
  async product(options: CorsairProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }
}
