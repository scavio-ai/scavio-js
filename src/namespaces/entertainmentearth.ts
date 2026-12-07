import type { Scavio } from "../client.js";

// Entertainment Earth (entertainmentearth.com, the US store; 7 endpoints). Prices in USD: country takes "us" only.
// Every option and its doc mirrors the API's own request schema; Scavio fetches the public page on request. price is
// the price as shown by Entertainment Earth and was_price a struck price shown next to it; Scavio computes no saving
// from them. availability is the site's own stock words and arrival_month the pre-order arrival month and year exactly
// as shown (never a day). Credits: 1 per call. The server enforces the value rules and the one-of rules (listing path
// or url; product sku or url; deals: sort, page, page_size, filters and availability apply to section not_mint only).
// filters is an object of facet names (facets[].attribute, e.g. Theme, Product Type) to one plain-text value or an
// array of values, sent unchanged (a value can contain a comma and is never split). Every call raises the request
// timeout to ENTERTAINMENTEARTH_TIMEOUT and never lowers a longer client timeout. Failed calls and refused inputs are
// not charged; a not-found is charged.

/** Minimum request timeout (ms) for every entertainmentearth call (a page can take 20 seconds or more). */
export const ENTERTAINMENTEARTH_TIMEOUT = 180_000;

/** us (default): the Entertainment Earth US store, prices in USD. */
export type EntertainmentearthCountry = "us";

/** The site's seven sorts. Omitted: the site's default order. */
export type EntertainmentearthSort =
  | "best_sellers"
  | "price_asc"
  | "price_desc"
  | "newly_added"
  | "hot_off_the_truck"
  | "name_asc"
  | "name_desc";

/** Items per page: 60 (default), 99 or 198 (the site's own page sizes). */
export type EntertainmentearthPageSize = 60 | 99 | 198;

/** in_stock or pre_order (the site's own Show: In-Stock / Pre-Order). Omitted: all. */
export type EntertainmentearthAvailability = "in_stock" | "pre_order";

/** company (default), theme, product_type or character. */
export type EntertainmentearthCategoryKind = "company" | "theme" | "product_type" | "character";

/** deals (default): the site's deals page; not_mint: the site's discounted Not Mint listing. */
export type EntertainmentearthDealSection = "deals" | "not_mint";

/**
 * The grid's own refinements: facets[].attribute of an answer (e.g. Theme, Product Type, Company) to one
 * options[].value or an array of values (several values of one facet match any of them; up to 8 facets, up to 10
 * values each), e.g. { Theme: "Monsters, Inc.", "Product Type": ["Vinyl Figures", "Action Figures"] }. Values are
 * plain text as the facets show them, sent exactly as given: a value with a comma is one value, never split.
 */
export type EntertainmentearthFilters = Record<string, string | string[]>;

/** Sorts, paging, filters and availability shared by search, listing and deals (section not_mint). */
export interface EntertainmentearthGridOptions {
  /** best_sellers, price_asc, price_desc, newly_added, hot_off_the_truck, name_asc or name_desc (the site's seven sorts). */
  sort?: EntertainmentearthSort;
  /** Page, from 1 (up to 200). */
  page?: number;
  /** Items per page: 60 (default), 99 or 198 (the site's own page sizes). */
  page_size?: EntertainmentearthPageSize;
  /**
   * The grid's own refinements: facets[].attribute to one options[].value or an array of values. Plain text, sent
   * unchanged (a value with a comma is one value).
   */
  filters?: EntertainmentearthFilters;
  /** in_stock or pre_order (the site's own Show: In-Stock / Pre-Order). Omitted: all. */
  availability?: EntertainmentearthAvailability;
  /** us (default): the Entertainment Earth US store, prices in USD. */
  country?: EntertainmentearthCountry;
}

export interface EntertainmentearthSearchOptions extends EntertainmentearthGridOptions {
  /** Keywords, or an item number, e.g. black series. */
  query: string;
  [key: string]: unknown;
}

export interface EntertainmentearthListingOptions extends EntertainmentearthGridOptions {
  /**
   * A listing path as the site links it: a theme (/s/godzilla/t), product type (/s/vinyl-figures/p), company
   * (/s/hasbro/c), character (/s/ghidorah/h), collection (.../o) or shop (/s/not-mint/s), or a combination
   * (/s/godzilla/action-figures/tp).
   */
  path?: string;
  /** Or a listing link (its own filters, page size, page and sort are kept unless you send your own). */
  url?: string;
  [key: string]: unknown;
}

export interface EntertainmentearthProductOptions {
  /**
   * An Entertainment Earth item number: items[].sku of search or listing, or the code ending a product link (e.g.
   * HSG2286; a sized item adds its size, e.g. BWPCUNI XXX-LARGE).
   */
  sku?: string;
  /** Or a product link: an entertainmentearth.com product page address ending in the item number (e.g. items[].url of search). */
  url?: string;
  /** us (default): the Entertainment Earth US store, prices in USD. */
  country?: EntertainmentearthCountry;
  [key: string]: unknown;
}

export interface EntertainmentearthCategoriesOptions {
  /** company (default), theme, product_type or character. */
  kind?: EntertainmentearthCategoryKind;
  /** top (the site's Top 100, default), all, one letter a-z, or # (names starting with a digit). */
  letter?: string;
  /** us (default): the Entertainment Earth US store, prices in USD. */
  country?: EntertainmentearthCountry;
  [key: string]: unknown;
}

export interface EntertainmentearthDealsOptions extends EntertainmentearthGridOptions {
  /**
   * deals (default): the site's deals page and its current offers; not_mint: the site's discounted Not Mint listing
   * (sort, page, page_size, filters and availability apply).
   */
  section?: EntertainmentearthDealSection;
  [key: string]: unknown;
}

export interface EntertainmentearthDropZoneOptions {
  /** us (default): the Entertainment Earth US store, prices in USD. */
  country?: EntertainmentearthCountry;
  [key: string]: unknown;
}

export interface EntertainmentearthSuggestionsOptions {
  /** What has been typed so far, e.g. godz. */
  query: string;
  /** us (default): the Entertainment Earth US store, prices in USD. */
  country?: EntertainmentearthCountry;
  [key: string]: unknown;
}

export class EntertainmentearthNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, timeout = ENTERTAINMENTEARTH_TIMEOUT): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/entertainmentearth/${path}`, options, undefined, timeout);
  }

  /**
   * Entertainment Earth keyword search with the site's seven sorts, 60 / 99 / 198 per page, filters in the grid's own
   * shape and availability (in_stock / pre_order): the total, has_more, facets with the site's counts,
   * applied_filters (the site's own echo of what it applied) and items with the price and was price as shown, the
   * site's own stock words and the pre-order arrival_month as shown (never a day). A keyword the site answers with one
   * of its landing pages returns that page's items and landing_page {path, url}; an item number the site sends to its
   * product returns product {sku, url}. Costs 1 credit.
   */
  async search(options: EntertainmentearthSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * The items of one listing page (a theme, product type, company, character, collection or shop page, or a
   * combination) by path or link, with the same filters, availability, sorts and paging as search. A path that is not
   * a listing is a charged 404. Costs 1 credit.
   */
  async listing(options: EntertainmentearthListingOptions): Promise<Record<string, unknown>> {
    return this.post("listing", options);
  }

  /**
   * One product by item number or link: price, was price and savings_text (the site's own words) as shown, stock words,
   * arrival_month, pre_order / in_stock / sold_out, sizes, UPC, company, theme, product type, character, collection,
   * studio, age, country of origin, package size and weight, specs, shipping notes and the site's related items. The
   * site shows no reviews. A dead item number is a charged 404. Costs 1 credit.
   */
  async product(options: EntertainmentearthProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * The site's A-Z category pages (companies, themes, product types, characters) by kind and letter: each category's
   * name, item count as shown (null on the full list, letter all), path and url for listing, and the site's A-Z
   * links. Costs 1 credit.
   */
  async categories(options: EntertainmentearthCategoriesOptions = {}): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }

  /**
   * The site's deals page (its current offers with their own details text and the items each shows) or, with section
   * not_mint, its discounted Not Mint listing with struck prices (sort, page, page_size, filters and availability
   * apply to not_mint only). Costs 1 credit.
   */
  async deals(options: EntertainmentearthDealsOptions = {}): Promise<Record<string, unknown>> {
    return this.post("deals", options);
  }

  /**
   * The site's Drop Zone calendar of upcoming product launches: status, date and time (Pacific Time) exactly as shown
   * (the site shows no year), the site's label line, titles and, once dropped, the product {sku, url}. Costs 1
   * credit.
   */
  async dropZone(options: EntertainmentearthDropZoneOptions = {}): Promise<Record<string, unknown>> {
    return this.post("drop-zone", options);
  }

  /**
   * The search box's suggestions: term, type (shop, theme, collection, character, company or item), the site's own
   * count (not always the listing's total), a path for listing or a query for search. Costs 1 credit.
   */
  async suggestions(options: EntertainmentearthSuggestionsOptions): Promise<Record<string, unknown>> {
    return this.post("suggestions", options);
  }
}
