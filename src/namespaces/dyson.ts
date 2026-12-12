import type { Scavio } from "../client.js";

// Dyson (dyson.com and its country shops, 2 endpoints). Every option and its doc mirrors the API's own request schema;
// Scavio fetches the public page on request. Machines, accessories and spare parts. Shops: us, gb, ca (en, fr), ie,
// de, fr, it, es, nl, be (fr, nl), ch (de, fr, it), at, dk, se, no, fi, pt; default us, each in its own language and
// currency. Prices are as shown by Dyson in the shop's currency: the price it asks now, the price it shows struck
// through next to it and its own savings text. Scavio never computes a saving. Every method raises the request timeout
// to DYSON_TIMEOUT and never lowers a longer client timeout. Credits: 1 per call. Failed calls and refused inputs are
// not charged; a not-found is charged.

/** Minimum request timeout (ms) for every method (2 to 8 s is usual; allow 60 s). */
export const DYSON_TIMEOUT = 60_000;

/**
 * The shop's country: us (default), gb, ca, ie, de, fr, it, es, nl, be, ch, at, dk, se, no, fi or pt. Prices come in
 * that shop's currency (USD, GBP, CAD, EUR, CHF, DKK, SEK, NOK).
 */
export type DysonCountry =
  | "us"
  | "gb"
  | "ca"
  | "ie"
  | "de"
  | "fr"
  | "it"
  | "es"
  | "nl"
  | "be"
  | "ch"
  | "at"
  | "dk"
  | "se"
  | "no"
  | "fi"
  | "pt";

/**
 * The shop's language where it has several: ca en (default) or fr; be fr (default) or nl; ch de (default), fr or it.
 * Every other country has one.
 */
export type DysonLanguage = "en" | "fr" | "nl" | "de" | "it";

/** search: the site's own sorts (default relevance). */
export type DysonSort =
  | "relevance"
  | "discount"
  | "name_asc"
  | "name_desc"
  | "machines_first"
  | "accessories_first"
  | "spare_parts_first"
  | "content_first";

/**
 * The site's own filters: {facet id: value or [values]} from facets[].id and facets[].options[].value of an answer,
 * e.g. { type: "machines", category: "Cordless vacuums" }; several values of one facet match any of them (up to 10).
 * Facet ids: type, category, color, compatibility; type is machines, accessories, spare_parts, content.
 */
export type DysonFilters = Record<string, string | string[]>;

/** Send query or filters (filters alone list a whole category). */
export interface DysonSearchOptions {
  /** Words typed into Dyson's search box, or a product code, e.g. cordless vacuum. May be left out when filters are sent. */
  query?: string;
  /** us (default), gb, ca, ie, de, fr, it, es, nl, be, ch, at, dk, se, no, fi or pt. Prices come in that shop's currency. */
  country?: DysonCountry;
  /** ca en (default) or fr; be fr (default) or nl; ch de (default), fr or it. */
  language?: DysonLanguage;
  /** relevance (default), discount, name_asc, name_desc, machines_first, accessories_first, spare_parts_first or content_first. */
  sort?: DysonSort;
  /** The site's own filters: facets[].id to a facets[].options[].value or a list of them, as returned. */
  filters?: DysonFilters;
  /** The page of results (default 1, up to 100). */
  page?: number;
  /** Results per page, 1 to 48 (default 20, as on Dyson's own page). */
  page_size?: number;
  [key: string]: unknown;
}

/** Send id or url. */
export interface DysonProductOptions {
  /** Dyson's product code: items[].id of search (machines, accessories and spare parts alike), e.g. "626417-01". */
  id?: string;
  /** A product link on a Dyson shop served here, e.g. https://www.dyson.com/vacuum-cleaners/cordless/v15/detect-yellow; its country and language are read from it. */
  url?: string;
  /** us (default), gb, ca, ie, de, fr, it, es, nl, be, ch, at, dk, se, no, fi or pt. */
  country?: DysonCountry;
  /** ca en (default) or fr; be fr (default) or nl; ch de (default), fr or it. */
  language?: DysonLanguage;
  [key: string]: unknown;
}

export class DysonNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/dyson/${path}`, options, undefined, DYSON_TIMEOUT);
  }

  /**
   * What Dyson's own shop finds for the words typed: vacuums, hair care, air purifiers, fans, heaters, lighting,
   * refurbished machines, accessories and spare parts. Up to 48 rows a page with the site's total, the price as shown,
   * the struck-through price and savings text, stock status with the site's stock band code, new and discontinued
   * flags, the notify-me flag, category, highlights, warranty, the site's offer text and the star rating with its
   * counts; the site's filters with counts (type, category, color, compatibility) and its eight sorts. With filters and
   * no words it lists a whole category. Usually takes 2 to 8 s; allow 60 s. Costs 1 credit.
   */
  async search(options: DysonSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One Dyson product by its code or link (a machine, an accessory or a spare part): the price as shown, the
   * struck-through price and savings text, stock status, new and discontinued flags, the notify-me flag, category,
   * highlights, the main claim, warranty, the site's offer text, the star rating with its counts, what is in the box,
   * the other versions Dyson links to it and the accessories and spare parts it lists for it (id and name). A product
   * the shop does not have is a charged 404. Usually takes 2 to 8 s; allow 60 s. Costs 1 credit.
   */
  async product(options: DysonProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }
}
