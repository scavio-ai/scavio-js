import type { Scavio } from "../client.js";

// Titleist (www.titleist.com and the brand's own stores in Canada, the UK, Germany, Japan and Korea; 6 endpoints).
// Every option and its doc mirrors the API's own request schema; Scavio fetches the public page on request. search,
// category, product, variant and suggestions answer on six stores, each with its own catalog, prices and product ids:
// country us (default, USD), ca (CAD), gb (GBP), de (EUR, German), jp (JPY, Japanese) or kr (KRW, Korean); fitters
// takes us, ca or gb only (the other stores have no fitter locator). Prices are as shown by Titleist in the store's
// currency, with the unit it writes after a price (e.g. /dozen, /Iron) and the site's promotion callouts and badges as
// written; list_price is null unless the site shows a struck price, and savings are never computed. Titleist shows no
// unit counts; no reviews, store stock or images are returned. search and category take the site's sorts, page (12 a
// page on search, 24 on category, up to 50), filters: an object of facet ids (facets[].id) to one value or a list of
// values (facets[].options[].value, as returned), up to 6, and min_price / max_price together. The server enforces the
// value rules and the one-of rules (category path or url; product pid or url; variant variant_id or master_id with
// options; fitters location or zip). Every method keeps the client's own timeout. Credits: 1 per call on every endpoint
// and market. Failed calls and refused inputs are not charged; a not-found is charged.

/**
 * The store: us (default, www.titleist.com, USD), ca (www.titleist.ca, CAD), gb (www.titleist.co.uk, GBP), de
 * (www.titleist.de, EUR, German), jp (www.titleist.co.jp, JPY, Japanese) or kr (www.titleist.co.kr, KRW, Korean).
 */
export type TitleistCountry = "us" | "ca" | "gb" | "de" | "jp" | "kr";

/** us (default), ca or gb: the store whose fitter locator is asked (the other Titleist stores have no locator). */
export type TitleistFitterCountry = "us" | "ca" | "gb";

/**
 * One of the site's sorts (omit for the site's own default order). Each store offers its own set: jp has no newest. On
 * search, sort is offered in ca, gb and de only.
 */
export type TitleistSort = "featured" | "best_sellers" | "newest" | "price_desc" | "price_asc";

/**
 * The site's own filters: facets[].id of an answer -> one of its facets[].options[].value as returned (plain text), or
 * a list of them (e.g. { golfBallFeel: "Very Soft" }, { color: ["White", "Yellow"] }). Up to 6 filters.
 */
export type TitleistFilters = Record<string, string | number | Array<string | number>>;

/**
 * Location types (the locator's checkboxes). Default fitting_center, fitting_event, premier_fitting_partner,
 * fitting_partner (the locator's own default; retail partners only when asked).
 */
export type TitleistFitterType =
  | "fitting_center"
  | "fitting_event"
  | "premier_fitting_partner"
  | "fitting_partner"
  | "retail_partner";

/** One of 5, 10, 25, 50, 75, 100 (the locator's own choices; miles in us and gb, km in ca; default 50). */
export type TitleistRadius = 5 | 10 | 25 | 50 | 75 | 100;

interface TitleistMarketOptions {
  /** The store (default us). */
  country?: TitleistCountry;
}

interface TitleistGridOptions extends TitleistMarketOptions {
  /** One of the site's sorts (each store offers its own set; omit for the site's own default order). */
  sort?: TitleistSort;
  /** Page number (12 items per page on search, 24 on category; default 1, up to 50). */
  page?: number;
  /** The site's own filters: facets[].id to one facets[].options[].value or a list of them; up to 6. */
  filters?: TitleistFilters;
  /** Lowest price of a price band (the price facet's options carry min_price / max_price); send with max_price. */
  min_price?: number;
  /** Highest price of a price band; send with min_price. */
  max_price?: number;
}

export interface TitleistSearchOptions extends TitleistGridOptions {
  /** Words typed into the site's search box, e.g. pro v1. */
  query: string;
  [key: string]: unknown;
}

export interface TitleistCategoryOptions extends TitleistGridOptions {
  /**
   * A category path as breadcrumbs and the site's menu link it (e.g. /golf-balls/, /golf-clubs/golf-wedges/,
   * /golf-gear/golf-gloves/).
   */
  path?: string;
  /** Or a category link on a Titleist store (its store picks the market). */
  url?: string;
  [key: string]: unknown;
}

export interface TitleistProductOptions extends TitleistMarketOptions {
  /**
   * A product id: items[].pid of search or category, or the id ending a product link (e.g. 005PV1T; 005PV1T-J on the
   * Japan store). A variant id also works (the page opens on that variant). A club id carries its build (e.g.
   * 862C:CA-RH:CBW-4410): send it whole.
   */
  pid?: string | number;
  /**
   * Or a product link on a Titleist store, e.g. https://www.titleist.com/product/pro-v1/005PV1T.html (its store picks
   * the market).
   */
  url?: string;
  [key: string]: unknown;
}

export interface TitleistVariantOptions extends TitleistMarketOptions {
  /** A variant id: pid of product or variant, or items[].swatches[].variant_id of search (e.g. T2029S-H12). */
  variant_id?: string;
  /** Or the product id (master_id of product, e.g. 005PV1T), with options. */
  master_id?: string;
  /**
   * With master_id: attribute -> value as product options list them (options[].attribute ->
   * options[].values[].value), e.g. { color: "WHT", playNumber: "12" } or { hand: "Reg Rig", size: "XL" }.
   */
  options?: Record<string, string | number>;
  [key: string]: unknown;
}

export interface TitleistSuggestionsOptions extends TitleistMarketOptions {
  /** Words typed into the search box so far, e.g. pro v. */
  query: string;
  [key: string]: unknown;
}

export interface TitleistFittersOptions {
  /** A ZIP or postal code, or a city and state, as the locator's box takes them (e.g. 60601, M5V 3L9, Austin, TX). */
  location?: string;
  /** Or a ZIP or postal code (same as location). */
  zip?: string | number;
  /** One of 5, 10, 25, 50, 75, 100 (miles in us and gb, km in ca; default 50). */
  radius?: TitleistRadius;
  /** Location types (the locator's checkboxes; default every fitting type, retail partners only when asked). */
  types?: TitleistFitterType[];
  /** type (default, the locator's own order by location type) or distance. */
  sort?: "type" | "distance";
  /** us (default), ca or gb. */
  country?: TitleistFitterCountry;
  [key: string]: unknown;
}

export class TitleistNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/titleist/${path}`, options);
  }

  /**
   * The product results of the site's search box for the words typed: 12 items per page with the site's product
   * count, its own filters with counts (ball feel, flight and spin, family, color, category, price band and more),
   * the categories it links and, where the store offers them (ca, gb, de), its sorts. Each item carries pid, the price
   * as shown by Titleist with price_text and price_unit, badges, members_only and its color swatches with each
   * color's variant_id. A search the site sends to one of its own pages without products is an empty list with that
   * page in redirect_url. A filter value the site did not apply is a charged 404. A call that fails at the source is
   * answered as an unbilled 502. Costs 1 credit.
   */
  async search(options: TitleistSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One category page by its path (e.g. /golf-balls/, /golf-clubs/golf-drivers/, as breadcrumbs link them) or link:
   * 24 items per page with the site's total, its filters with counts and its sorts (featured, best sellers, newest,
   * price), as in search. A path the site does not have is a charged 404. A call that fails at the source is answered
   * as an unbilled 502. Costs 1 credit.
   */
  async category(options: TitleistCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * One product as its page gives it, by pid or link: the variant shown with its price, stock status and shipping
   * estimate, every color, size, hand and play number with the site's own availability flags (options,
   * play_numbers), promotion callouts as written and, for clubs, the build choices (hand, loft, shaft) with the
   * upcharge the site shows for each (custom_options). Upcharges are returned as shown (e.g. 375 and (+$375)) and
   * never added into a price. Also breadcrumbs, the product family and the customize link. Items sold to signed-in
   * Team Titleist members only carry no price figure, only the price text the site shows. Titleist shows no unit
   * counts; no reviews, store stock or images are returned. A product the site does not offer is a charged 404. A
   * call that fails at the source is answered as an unbilled 502. Costs 1 credit.
   */
  async product(options: TitleistProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * One variant of a product as its page shows it when that color, size, hand or play number is picked, by
   * variant_id or by master_id with options: its own ids, its own price (a play number can cost more than the
   * standard one), the site's stock status and words (e.g. Out of Stock Online) and its shipping estimate. Titleist
   * shows no unit counts; no reviews, store stock or images are returned. A selection the site does not offer is a
   * charged 404. A call that fails at the source is answered as an unbilled 502. Costs 1 credit.
   */
  async variant(options: TitleistVariantOptions): Promise<Record<string, unknown>> {
    return this.post("variant", options);
  }

  /**
   * What the site's search box suggests for the words typed so far: its top products with their ids and the price
   * text it shows (no price figure), and the term lists it shows. Costs 1 credit.
   */
  async suggestions(options: TitleistSuggestionsOptions): Promise<Record<string, unknown>> {
    return this.post("suggestions", options);
  }

  /**
   * Club fitting centers, fitting partners, fitting events and retail partners near a ZIP or postal code, as the
   * fitter locator lists them, by location or zip: business name, address, distance (miles in the US and the UK, km in
   * Canada), coordinates, the location's fitting features and flags, the business's website where the locator lists
   * one, and the event count and dates, with the locator's own counts per type. Contacts are never returned: no
   * phone, e-mail or contact name. Offered for the US, Canada and the UK; the other Titleist stores have no fitter
   * locator. A call that fails at the source is answered as an unbilled 502. Costs 1 credit.
   */
  async fitters(options: TitleistFittersOptions): Promise<Record<string, unknown>> {
    return this.post("fitters", options);
  }
}
