import type { Scavio } from "../client.js";

// Under Armour (www.underarmour.com, the brand's own store; 5 endpoints). Every option and its doc mirrors the API's
// own request schema; Scavio fetches the public page on request. search and product answer on two stores, each in its
// own currency and language: us (default: www.underarmour.com/en-us, USD) and de (www.underarmour.de/de-de, EUR, in
// German); reviews, stores and store take country "us" only. Prices are as shown by Under Armour in the store's
// currency: the price it sells at today and its own list price, with the site's promotion callouts and their end
// dates as written; savings are never computed. Items or colors sold to signed-in members only, and SKUs the site
// marks exclusive, carry no price. search takes page (24 a page, up to 100) and, on the US store only, the site's two
// sorts and filters: an object of facet ids (facets[].id) to ONE value (facets[].values[].value, as returned), up to
// 3, sent unchanged; the German store returns its default order only. Category pages are not available: the site's
// refinements stand in for them. The server enforces the value rules and the one-of rules (product and reviews path
// or url; store store_id or url). search raises the request timeout to UNDERARMOUR_TIMEOUT and never lowers a longer
// client timeout; product, reviews, stores and store keep the client's own timeout. Credits: 1 per call on every
// endpoint and market. Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for search (12 to 75 seconds is usual, up to about 135). */
export const UNDERARMOUR_TIMEOUT = 180_000;

/** The store: us (default: www.underarmour.com/en-us, USD) or de (www.underarmour.de/de-de, EUR, in German). */
export type UnderarmourCountry = "us" | "de";

/**
 * now_trending or price_low_high on the US store (default now_trending: the site's own order); the German store
 * returns its own order only.
 */
export type UnderarmourSort = "now_trending" | "price_low_high";

/**
 * The site's own refinements: facets[].id of an answer -> ONE of its facets[].values[].value, as returned (e.g.
 * { gender: "Womens" }, { subsilhouette: "Hoodies and Sweatshirts" }, { icons: "Keeps You Warm" }). Up to 3 filters,
 * one value each. They stand in for category pages. US store only.
 */
export type UnderarmourFilters = Record<string, string | number | [string | number]>;

export interface UnderarmourSearchOptions {
  /** Words typed into the site's search box, e.g. hoodie. */
  query: string;
  /** now_trending or price_low_high on the US store (default now_trending); the German store: its own order only. */
  sort?: UnderarmourSort;
  /** Page number (24 items per page, default 1, up to 100). */
  page?: number;
  /** The site's own refinements: facets[].id to ONE facets[].values[].value, as returned; up to 3. US store only. */
  filters?: UnderarmourFilters;
  /** The store (default us). */
  country?: UnderarmourCountry;
  [key: string]: unknown;
}

export interface UnderarmourProductOptions {
  /**
   * A product's path as the site links it: items[].product_path of search (/p/<name>/<style>.html), e.g.
   * /p/ua_rival_fleece_mens_hoodie/1379861.html.
   */
  path?: string;
  /**
   * Or a product link, e.g. https://www.underarmour.de/de-de/p/ua-rival-fleece/6013448.html (its store picks the
   * market).
   */
  url?: string;
  /** Optional: one color code (colors[].color, e.g. 001) to narrow variants to. */
  color?: string;
  /** The store (default us). */
  country?: UnderarmourCountry;
  [key: string]: unknown;
}

export interface UnderarmourReviewsOptions {
  /**
   * A product's path as the site links it (items[].product_path of search), e.g.
   * /p/ua_rival_fleece_mens_hoodie/1379861.html.
   */
  path?: string;
  /** Or a product link on www.underarmour.com/en-us. */
  url?: string;
  /** us (default): the US store. */
  country?: "us";
  [key: string]: unknown;
}

export interface UnderarmourStoresOptions {
  /**
   * Omit for the directory (countries and their regions); send one regions[].region (e.g. US/MD, CA/ON or AE/*) for
   * that region's stores.
   */
  region?: string;
  /** us (default): the US store. */
  country?: "us";
  [key: string]: unknown;
}

export interface UnderarmourStoreOptions {
  /** A store id as stores[].store_id gives it, e.g. UABH-10300LPPS2. */
  store_id?: string;
  /** Or a store page link, e.g. https://www.underarmour.com/en-us/stores/detail/UABH-10300LPPS2/. */
  url?: string;
  /** us (default): the US store. */
  country?: "us";
  [key: string]: unknown;
}

export class UnderarmourNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, minTimeout?: number): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/underarmour/${path}`, options, undefined, minTimeout);
  }

  /**
   * The results of the site's search box for the words typed: 24 items per page with the site's total and its own
   * refinement boxes and counts (facets), usable as filters on the US store, in the site's sorts (now_trending,
   * price_low_high); the German store has no sorts or filters and returns its default order only. Price and rating
   * boxes are listed in reference_facets for reference only. Category pages are not available: the refinements stand
   * in for them. Each item carries style_id, name, sub_header, product_path, the price range and list price range as
   * shown by Under Armour, promotions, members_only and its colors. Usually takes 12 to 75 s, up to about 135 s, and
   * sometimes fails at the source: such a call is answered as an unbilled 502, and trying again later usually works.
   * Costs 1 credit.
   */
  async search(options: UnderarmourSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options, UNDERARMOUR_TIMEOUT);
  }

  /**
   * One style as its page gives it, by path or link, on the US or German store, with every color and every SKU
   * (variants): price and list price as shown by Under Armour, promotions, UPC, sizes, lengths, colors, features,
   * specs, care, icons, the rating, and Under Armour's own EXACT online_units per SKU (purchase_limit is the site's
   * per-order limit, not a unit count). A style the site does not offer is a charged 404. Store stock is not
   * available. Costs 1 credit.
   */
  async product(options: UnderarmourProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * The first 10 reviews of a product as its page gives them, by path or link, in the site's own order, with the
   * site's own totals: average, total, rating distribution, recommendation counts, secondary rating averages and
   * question and answer counts. Later pages are not available. Reviewer names, nicknames, ids and locations are never
   * returned. US store. Costs 1 credit.
   */
  async reviews(options: UnderarmourReviewsOptions): Promise<Record<string, unknown>> {
    return this.post("reviews", options);
  }

  /**
   * Under Armour's own store directory: without region, every country with its regions as the directory page lists
   * them; with region (e.g. US/TX), that region's stores with their store_id, name and page. Store stock is not
   * available. Costs 1 credit.
   */
  async stores(options: UnderarmourStoresOptions = {}): Promise<Record<string, unknown>> {
    return this.post("stores", options);
  }

  /**
   * One Under Armour store as its page gives it, by store_id or link: name, store type, address, the store's
   * published phone, weekly hours, special hours as written, coordinates and in-store pickup flag. Store stock is not
   * available. Costs 1 credit.
   */
  async store(options: UnderarmourStoreOptions): Promise<Record<string, unknown>> {
    return this.post("store", options);
  }
}
