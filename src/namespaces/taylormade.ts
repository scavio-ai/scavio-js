import type { Scavio } from "../client.js";

// TaylorMade's own online store (taylormadegolf.com and taylormadegolf.co.uk; 5 endpoints). Every option and its doc
// mirrors the API's own request schema; Scavio fetches the public page on request. search, category and product answer
// on two stores: country us (default, USD) or gb (GBP); reviews and suggestions on the US store only. Prices are as
// shown by TaylorMade in the store's currency: the price it sells at today and the struck price it shows next to it
// (list_price, null when none is shown), with the site's own badges and promotion texts as written; savings are never
// computed. An item whose price the store does not show on the page has null prices with price_hidden and
// price_message; a price for signed-in members is never returned (member_price_shown says the site has one). search
// and category take price_asc or price_desc, page (24 a page, up to 60), filters: an object of facet ids (facets[].id)
// to one value or a list of values (facets[].options[].value, as returned), up to 6, and min_price / max_price. The
// server enforces the value rules and the one-of rules (category path or url; product and reviews pid or url). Every
// method raises the request timeout to TAYLORMADE_TIMEOUT and never lowers a longer client timeout. Credits: 1 per call
// on every endpoint and market. Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every method (5 to 70 s is usual, up to about 180 s). */
export const TAYLORMADE_TIMEOUT = 180_000;

/** The store: us (default, taylormadegolf.com, USD) or gb (taylormadegolf.co.uk, GBP). */
export type TaylormadeCountry = "us" | "gb";

/** The site's price sorts (omit for the site's own order). */
export type TaylormadeSort = "price_asc" | "price_desc";

/**
 * The site's own filters: facets[].id of an answer -> one of its facets[].options[].value as returned, or a list of
 * them, up to 10 (e.g. { tm_player_type: "Game Improvement" }, { tm_enrich_hand: "Left" }). Up to 6 filters. Each list
 * offers its own.
 */
export type TaylormadeFilters = Record<string, string | number | Array<string | number>>;

interface TaylormadeGridOptions {
  /** price_asc or price_desc (omit for the site's own order). */
  sort?: TaylormadeSort;
  /** Page number (24 items per page, the site's own page size; default 1, up to 60). */
  page?: number;
  /** The site's own filters: facets[].id to one facets[].options[].value or a list of them; up to 6. */
  filters?: TaylormadeFilters;
  /** Lowest price in the store's currency (the price facet's options carry min_price / max_price). */
  min_price?: number;
  /** Highest price in the store's currency. */
  max_price?: number;
  /** The store (default us). */
  country?: TaylormadeCountry;
}

export interface TaylormadeSearchOptions extends TaylormadeGridOptions {
  /** Words typed into the site's search box, e.g. spider putter. */
  query: string;
  [key: string]: unknown;
}

export interface TaylormadeCategoryOptions extends TaylormadeGridOptions {
  /** A category path as breadcrumbs and the site's menu link it (e.g. /irons/, /putters/, /balls-core/). */
  path?: string;
  /** Or a category link on a TaylorMade store, such as landing_url of a search (its store picks the country). */
  url?: string;
  [key: string]: unknown;
}

export interface TaylormadeProductOptions {
  /** A product id: items[].pid of search or category, or the id that ends a product link (e.g. DW-TC416). */
  pid?: string;
  /** Or a product link on a TaylorMade store (its store picks the country). */
  url?: string;
  /** The store (default us). */
  country?: TaylormadeCountry;
  [key: string]: unknown;
}

export interface TaylormadeReviewsOptions {
  /** A product id: items[].pid of search or category, or the id that ends a product link (e.g. DW-TC416). */
  pid?: string;
  /** Or a product link on the US store. */
  url?: string;
  /** us (default): the US store. */
  country?: "us";
  [key: string]: unknown;
}

export interface TaylormadeSuggestionsOptions {
  /** Words typed into the search box so far, e.g. spider (at least 3 characters: the box suggests nothing for less). */
  query: string;
  /** us (default): the US store. */
  country?: "us";
  [key: string]: unknown;
}

export class TaylormadeNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/taylormade/${path}`, options, undefined, TAYLORMADE_TIMEOUT);
  }

  /**
   * The results of the site's search box for the words typed: 24 items per page with the site's total, its own filters
   * (price band, color, size and more) and its price sorts. Each item carries pid, the price and struck price as shown
   * by TaylorMade, badges, promotions and colors; an item without a price can be a page that groups several products.
   * TaylorMade answers some words with one of its own pages (e.g. tp5 or headcover): landing_url names it and its items
   * are returned; with a sort, filter, price band or later page such a search is a charged 404 that names the page to
   * send to category. A filter value the site did not apply is a charged 404. Usually takes 5 to 70 s, up to about
   * 180 s; a call that fails at the source is answered as an unbilled 502. Costs 1 credit.
   */
  async search(options: TaylormadeSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One category page by its path (e.g. /drivers/, /irons/ or /putters/, as breadcrumbs link them) or link: 24 items
   * per page with the site's total, its filters (family, player type, hand, flex, price band, sale and more) and its
   * price sorts, as in search. A filter value the site did not apply and a path without a product list are charged
   * 404s. Usually takes 5 to 70 s, up to about 180 s; a call that fails at the source is answered as an unbilled 502.
   * Costs 1 credit.
   */
  async category(options: TaylormadeCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * One product as its page gives it, by pid or link: price and struck price, the site's stock text (availability,
   * available), its stock choices (options: hand, shaft, flex, loft, color, size), the custom-build choices with the
   * upcharge shown next to each (custom_options), badges, loyalty points and the rating line (US store). Upcharges are
   * returned as shown (e.g. 420 and +$420.00) and never added into a price; custom_options can be empty. Unit counts,
   * stock per variant and store stock are not offered. A product the store does not offer is a charged 404. Usually
   * takes 5 to 70 s, up to about 180 s; a call that fails at the source is answered as an unbilled 502. Costs 1 credit.
   */
  async product(options: TaylormadeProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * The first 8 reviews of a product, in the site's order, by pid or link, with the site's own totals: total ratings,
   * listed reviews, average, rating distribution and recommendation counts. Later pages of reviews are not available.
   * Reviewer names, nicknames, ids and locations are never returned. US store only. A product the store does not offer
   * is a charged 404. Usually takes 5 to 70 s, up to about 180 s; a call that fails at the source is answered as an
   * unbilled 502. Costs 1 credit.
   */
  async reviews(options: TaylormadeReviewsOptions): Promise<Record<string, unknown>> {
    return this.post("reviews", options);
  }

  /**
   * What the site's search box suggests for the words typed so far: up to 3 products with their ids, and the searches
   * it proposes (terms). The box shows no prices, and nothing for fewer than 3 characters (a shorter query is an
   * uncharged 400). US store only. Usually takes 5 to 70 s, up to about 180 s; a call that fails at the source is
   * answered as an unbilled 502. Costs 1 credit.
   */
  async suggestions(options: TaylormadeSuggestionsOptions): Promise<Record<string, unknown>> {
    return this.post("suggestions", options);
  }
}
