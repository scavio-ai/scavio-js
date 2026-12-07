import type { Scavio } from "../client.js";

// TackleDirect (tackledirect.com, one US store; prices in USD; 5 endpoints). An online store: no store or store stock
// endpoints. Every option and its doc mirrors the API's own request schema; Scavio fetches the public page on request.
// Prices are as shown by TackleDirect (price_label and percent_off_text are the site's own words); savings are never
// computed. Anonymous view only: members-only items and member prices are never returned, and the site publishes no
// unit counts. search takes query (optional when filters are sent: a browse of the store by filters), the site's seven
// sorts, page (50 a page, page 1 shows 49: its 50th slot is the site's own banner) and filters: an object of facet
// params (facets[].param, e.g. manufacturer, nt_tackle_type, nt_item_availability) to one plain-text value or an array
// of values (facets[].options[].value, as returned), or for the range facets (ss_price, pd_rating,
// item_on_sale_percent) one "low-high" value (* for an open end) or { low, high }, sent unchanged. There is no category
// endpoint; the items on sale are a search filter ({ nt_item_availability: "On Sale" }). The server enforces the value
// rules and the one-of rules (search query or filters; product url or sku). productGroup raises the request timeout to
// TACKLEDIRECT_TIMEOUT and never lowers a longer client timeout; every other method keeps the client's own timeout.
// Credits: 1 per call on every endpoint. Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for productGroup (20 to 60 seconds is common). */
export const TACKLEDIRECT_TIMEOUT = 180_000;

/** us (default): TackleDirect (tackledirect.com, one US store), prices in USD. */
export type TackledirectCountry = "us";

/** relevance (default), most_popular, highest_rated, best_selling, newest, price_asc or price_desc (the site's own sorts). */
export type TackledirectSort =
  | "relevance"
  | "most_popular"
  | "highest_rated"
  | "best_selling"
  | "newest"
  | "price_asc"
  | "price_desc";

/** A range facet's bounds (ss_price, pd_rating, item_on_sale_percent); leave one out (or "*") for an open end. */
export interface TackledirectRange {
  low?: string | number;
  high?: string | number;
}

/**
 * The site's own filters: facets[].param -> one value or an array of facets[].options[].value, as returned (plain
 * text), e.g. { manufacturer: ["St. Croix"] }. Several values of one facet match any of them. Range facets (ss_price,
 * pd_rating, item_on_sale_percent) take one "low-high" value, * for an open end (e.g. "10-24.99" or "1499-*"), or
 * { low, high }. Items on sale: { nt_item_availability: "On Sale" }. Up to 10 facets and 20 values each.
 */
export type TackledirectFilters = Record<string, string | string[] | TackledirectRange>;

export interface TackledirectSearchOptions {
  /** Keywords, e.g. gamakatsu octopus hook. Optional when filters are sent (a browse of the whole store by filters). */
  query?: string;
  /** relevance (default), most_popular, highest_rated, best_selling, newest, price_asc or price_desc. */
  sort?: TackledirectSort;
  /** Page, 50 items per page (the site's own size), 1 to 200. */
  page?: number;
  /** The site's own filters: facets[].param to one value, an array of values or a range, as returned. */
  filters?: TackledirectFilters;
  /** us (default): TackleDirect (tackledirect.com, one US store), prices in USD. */
  country?: TackledirectCountry;
  [key: string]: unknown;
}

/** A product by link or SKU (one of them). */
export interface TackledirectProductOptions {
  /**
   * A product link (items[].url of search), or its path, e.g.
   * https://www.tackledirect.com/ocean-tackle-international-oti-5106-10-raptor-lure-hooks-10-0-3pk.html.
   */
  url?: string;
  /**
   * Or a SKU as the site writes it (items[].sku or child_skus of search), e.g. OTI-5106-10: the page the site's own
   * search box opens for it.
   */
  sku?: string;
  /** us (default): TackleDirect (tackledirect.com, one US store), prices in USD. */
  country?: TackledirectCountry;
  [key: string]: unknown;
}

/** A product page by link. */
export interface TackledirectPageOptions {
  /** A product link (items[].url of search), or its path, e.g. /penn-ally-ii-boat-conventional-rods.html. */
  url: string;
  /** us (default): TackleDirect (tackledirect.com, one US store), prices in USD. */
  country?: TackledirectCountry;
  [key: string]: unknown;
}

export type TackledirectProductGroupOptions = TackledirectPageOptions;
export type TackledirectReviewsOptions = TackledirectPageOptions;

export interface TackledirectSuggestionsOptions {
  /** The letters typed into the site's search box, at least 2, e.g. penn re. */
  query: string;
  /** us (default): TackleDirect (tackledirect.com, one US store), prices in USD. */
  country?: TackledirectCountry;
  [key: string]: unknown;
}

export class TackledirectNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, minTimeout?: number): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/tackledirect/${path}`, options, undefined, minTimeout);
  }

  /**
   * TackleDirect keyword search (or a browse by filters), 50 items per page up to page 200 (page 1 shows 49 items: its
   * 50th slot is the site's own banner), with the site's seven sorts and its own filters with counts in facets, and per
   * item the SKU, brand, image, price (or price_from / price_to for a page of several models) and MSRP as shown, the
   * site's own on_sale, sale_percent_off, free_shipping and new flags, and its own stock code and words (stock_code /
   * stock_text: 1 In-Stock, 2 Available, 3 Pre-Order). There is no category endpoint; the items on sale are a filter.
   * has_options marks a page for several models: send its url to productGroup. Costs 1 credit.
   */
  async search(options: TackledirectSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One product, by link or SKU, as its page shows it: SKU, UPC, MPN, GTIN, item_type (product or group), price with
   * the site's own price_label ('Now'), Was price, the site's own percent_off_text ('50% Off'), MSRP, in_stock,
   * purchasable, availability, rating and rating_count, review_family, the Prop 65 text and the breadcrumbs. No image
   * field (use items[].image of search). A group page shows no price of its own (item_type group, every price null):
   * productGroup lists its models. An unknown link or SKU is a charged 404. Costs 1 credit.
   */
  async product(options: TackledirectProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * The models a group page offers (rods in several lengths and powers, line in several tests): each model's SKU, name,
   * link, price, availability (the page's own code: InStock, OutOfStock, PreOrder), in_stock and image. The page can
   * take 20 to 60 s to answer; some calls fail at the source and are answered as an unbilled 502. An unknown link is
   * a charged 404. Costs 1 credit.
   */
  async productGroup(options: TackledirectProductGroupOptions): Promise<Record<string, unknown>> {
    return this.post("product-group", options, TACKLEDIRECT_TIMEOUT);
  }

  /**
   * A product's review rollup (rating, review_count, the 1-5 rating_breakdown, recommend_percent_text) and the first
   * 10 reviews its page shows only (no paging): rating, title, text, date, verified_buyer, pros and cons. Reviews are
   * shared by a product family (review_family). Reviewer names and locations are never returned. An unknown link is a
   * charged 404. Costs 1 credit.
   */
  async reviews(options: TackledirectReviewsOptions): Promise<Record<string, unknown>> {
    return this.post("reviews", options);
  }

  /**
   * The searches the site's search box suggests for a few letters, in its own order; send one as query to search.
   * Costs 1 credit.
   */
  async suggestions(options: TackledirectSuggestionsOptions): Promise<Record<string, unknown>> {
    return this.post("suggestions", options);
  }
}
