import type { Scavio } from "../client.js";

// SharkNinja (www.sharkninja.com and its country stores, where Shark and Ninja are sold on one site; 6 endpoints).
// Every option and its doc mirrors the API's own request schema; Scavio fetches the public page on request. search,
// category, product, variant and suggestions answer on seven stores, each in its own currency and language: country
// us (default, USD), ca (CAD, language en or fr), gb (GBP), de (EUR, German), fr (EUR, French), pl (PLN, Polish) or mx
// (MXN, Spanish); reviews takes country "us" and language "en" only. Prices are as shown by SharkNinja in the store's
// currency: the price it sells at today and the struck price it shows next to it, with the site's own badges and
// promotion texts as written; savings are never computed. SharkNinja shows no unit counts or UPCs. search and category
// take the site's sorts (each store offers its own subset), page (16 a page, up to 60), brand (shark or ninja),
// filters: an object of facet ids (facets[].id) to one value or a list of values (facets[].options[].value, as
// returned), up to 6 with brand, and min_price / max_price. The server enforces the value rules and the one-of rules
// (category path or url; product and reviews pid or url). reviews raises the request timeout to SHARKNINJA_TIMEOUT and
// never lowers a longer client timeout; search, category, product, variant and suggestions keep the client's own
// timeout. Credits: 1 per call on every endpoint and market. Failed calls and refused inputs are not charged; a
// not-found is charged.

/** Minimum request timeout (ms) for reviews (20 to 60 s is usual, up to about 180 s). */
export const SHARKNINJA_TIMEOUT = 180_000;

/**
 * The store: us (default, www.sharkninja.com, USD), ca (CAD, language en or fr), gb (GBP), de (EUR, German), fr (EUR,
 * French), pl (PLN, Polish) or mx (MXN, Spanish).
 */
export type SharkninjaCountry = "us" | "ca" | "gb" | "de" | "fr" | "pl" | "mx";

/**
 * Only the Canadian store has two: en (default) or fr. Every other store has its own language (en on us and gb, de on
 * de, fr on fr, pl on pl, es on mx).
 */
export type SharkninjaLanguage = "en" | "fr" | "de" | "pl" | "es";

/**
 * One of the site's sorts: best_match, price_asc and price_desc on every store; top_sellers on the Canadian, Polish and
 * Mexican stores, highest_rated on the Canadian and Polish stores, most_popular on the Mexican store (omit for the
 * site's own default order).
 */
export type SharkninjaSort = "best_match" | "price_asc" | "price_desc" | "top_sellers" | "highest_rated" | "most_popular";

/** shark or ninja: the site's own brand filter. */
export type SharkninjaBrand = "shark" | "ninja";

/**
 * The site's own filters: facets[].id of an answer -> one of its facets[].options[].value as returned, or a list of
 * them (e.g. { classificationSubSubCategory: "Air Fryers" }, { color: ["Black", "White"] }). Up to 6 filters, brand
 * included.
 */
export type SharkninjaFilters = Record<string, string | number | Array<string | number>>;

interface SharkninjaMarketOptions {
  /** The store (default us). */
  country?: SharkninjaCountry;
  /** en (default) or fr on ca; every other store has its own language. */
  language?: SharkninjaLanguage;
}

interface SharkninjaGridOptions extends SharkninjaMarketOptions {
  /** One of the site's sorts (each store offers its own subset; omit for the site's own default order). */
  sort?: SharkninjaSort;
  /** Page number (16 items per page, the site's own page size; default 1, up to 60). */
  page?: number;
  /** shark or ninja: the site's own brand filter. */
  brand?: SharkninjaBrand;
  /** The site's own filters: facets[].id to one facets[].options[].value or a list of them; up to 6 with brand. */
  filters?: SharkninjaFilters;
  /** Lowest price in the store's currency (the price facet's options carry min_price / max_price). */
  min_price?: number;
  /** Highest price. */
  max_price?: number;
}

export interface SharkninjaSearchOptions extends SharkninjaGridOptions {
  /** Words typed into the site's search box, e.g. air fryer. */
  query: string;
  [key: string]: unknown;
}

export interface SharkninjaCategoryOptions extends SharkninjaGridOptions {
  /**
   * A category path as breadcrumbs and the site's menu link it (e.g. /kitchen/small-kitchen-appliances, /fr/... on the
   * Canadian store in French).
   */
  path?: string;
  /** Or a category link on a SharkNinja store. */
  url?: string;
  [key: string]: unknown;
}

export interface SharkninjaProductOptions extends SharkninjaMarketOptions {
  /**
   * A model number: items[].pid of search, variants[].sku of product, or the id that ends a product link (e.g. AF181,
   * BC151WH).
   */
  pid?: string | number;
  /** Or a product link on a SharkNinja store (its store and language pick the market). */
  url?: string;
  [key: string]: unknown;
}

export interface SharkninjaVariantOptions extends SharkninjaMarketOptions {
  /**
   * A variant's model number: variants[].sku of product, colors[].variant_id of search or variant, or the id that ends
   * a product link (e.g. AF181SD).
   */
  variant_id: string | number;
  [key: string]: unknown;
}

export interface SharkninjaSuggestionsOptions extends SharkninjaMarketOptions {
  /** Words typed into the search box so far, e.g. blend. */
  query: string;
  [key: string]: unknown;
}

export interface SharkninjaReviewsOptions {
  /**
   * A model number: items[].pid of search, variants[].sku of product, or the id that ends a product link (e.g. AF181,
   * BC151WH).
   */
  pid?: string | number;
  /** Or a product link on www.sharkninja.com. */
  url?: string;
  /** us (default): the US store. */
  country?: "us";
  /** en (default). */
  language?: "en";
  [key: string]: unknown;
}

export class SharkninjaNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, minTimeout?: number): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/sharkninja/${path}`, options, undefined, minTimeout);
  }

  /**
   * The results of the site's search box for the words typed: 16 items per page with the site's total, its own filters
   * (facets: brand, category, product type, price band, color, collection, features, and more; no per-option counts)
   * and its sorts, on the US, Canadian (English or French), UK, German, French, Polish or Mexican store, each in its own
   * currency and language. Page 2 and later carry items, total and sorts; the filters come with page 1. When the site
   * answers a search with one of its category pages, landing_url names it. Each item carries pid, name, model, the
   * price and struck price as shown by SharkNinja, badges, promotions and its color swatches with each color's
   * variant_id. A filter value the site did not apply is a charged 404; when the site shows no results the list is
   * empty. A call that fails at the source is answered as an unbilled 502. Costs 1 credit.
   */
  async search(options: SharkninjaSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One category page by its path (e.g. /vacuums-air-care/vacuum-cleaners, as breadcrumbs link it; a /fr path is the
   * Canadian store in French) or link: 16 items per page with the site's total, its filters and its sorts, as in
   * search. A path the store does not have is a charged 404. A call that fails at the source is answered as an
   * unbilled 502. Costs 1 credit.
   */
  async category(options: SharkninjaCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * One product as its page gives it, by pid or link: the variant shown with its price and struck price, badges,
   * every color it comes in with its own price (variants, price_range), breadcrumbs, what is in the box, the review
   * widget's rating and count and the 8 reviews the page lists (on the stores outside the US those reviews can be in
   * English, as the site shows them). Stock is not returned here: call variant with a variants[].sku for availability.
   * SharkNinja shows no unit counts or UPCs. Reviewer names are never returned. A product the store does not offer is
   * a charged 404. A call that fails at the source is answered as an unbilled 502. Costs 1 credit.
   */
  async product(options: SharkninjaProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * One variant (a color) of a product as its page shows it when that color is picked, by variant_id: price, struck
   * price, the site's own stock flag and message (e.g. Out of Stock), the back-in-stock date exactly as it shows it
   * (e.g. Mon Dec 07 2026), its low-stock flag, the discontinued and coming-soon flags, the order quantity limits,
   * every color with the site's flags, promotion texts, what is in the box, warranty and the product details.
   * SharkNinja shows no unit counts, UPCs or store stock. An item sold to signed-in members only carries no price. A
   * variant the store does not offer is a charged 404. A call that fails at the source is answered as an unbilled 502.
   * Costs 1 credit.
   */
  async variant(options: SharkninjaVariantOptions): Promise<Record<string, unknown>> {
    return this.post("variant", options);
  }

  /**
   * What the site's search box suggests for the words typed so far: its top products with their ids and the price
   * text it shows, categories and popular searches. Costs 1 credit.
   */
  async suggestions(options: SharkninjaSuggestionsOptions): Promise<Record<string, unknown>> {
    return this.post("suggestions", options);
  }

  /**
   * The reviews of a product as its page loads them, by pid or link: the first 8 in the site's order, the reviews with
   * photos it loads (up to 50) and the site's own totals: total ratings, listed reviews, average, rating distribution,
   * recommendation counts, sub-rating averages and question and answer counts. Each review carries the site's own
   * incentivized-review and verified-buyer badges and SharkNinja's own reply. Later pages of reviews are not
   * available. Reviewer names, nicknames, ids and locations are never returned. US store. Usually takes 20 to 60 s, up
   * to about 180 s; a call that fails at the source is answered as an unbilled 502. Costs 1 credit.
   */
  async reviews(options: SharkninjaReviewsOptions): Promise<Record<string, unknown>> {
    return this.post("reviews", options, SHARKNINJA_TIMEOUT);
  }
}
