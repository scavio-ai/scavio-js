import type { Scavio } from "../client.js";

// Marktplaats (marktplaats.nl, the Netherlands' largest classifieds marketplace) plus its Belgian sites
// 2dehands.be (Dutch) and 2ememain.be (French), chosen with site; EUR: 8 endpoints. Every option and its doc
// mirrors the API's own request schema. priceGuide is the asking-price range of current ads similar to a query on
// marktplaats.nl only: asking prices of live ads, not sold prices or a market value. Paid placements are flagged.
// Private sellers' names, bidders, contact details, coordinates and licence plates are never returned. Credits: 1
// per call; sellerListings page 2 and later up to 2. The server enforces the value rules and the one-of rules
// (search: query or category_id; listing: id or url; seller and sellerListings: seller_id or url). Every call
// raises the request timeout to MARKTPLAATS_TIMEOUT and never lowers a longer client timeout. Failed calls and
// refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every marktplaats call. */
export const MARKTPLAATS_TIMEOUT = 120_000;

/** marktplaats.nl (default; Netherlands, Dutch), 2dehands.be (Belgium, Dutch) or 2ememain.be (Belgium, French). */
export type MarktplaatsSite = "marktplaats.nl" | "2dehands.be" | "2ememain.be";
/** The site's condition filter. */
export type MarktplaatsCondition = "new" | "refurbished" | "as_good_as_new" | "used" | "not_working";
/** relevance, newest, oldest, price_asc or price_desc. Without it: the site's own order. */
export type MarktplaatsSort = "relevance" | "newest" | "oldest" | "price_asc" | "price_desc";

interface MarktplaatsOnSite {
  site?: MarktplaatsSite;
  [key: string]: unknown;
}

export interface MarktplaatsSearchOptions extends MarktplaatsOnSite {
  /** Keywords, e.g. "iphone 13". Send query or category_id (or both). */
  query?: string;
  /** A top-level category id (categories[].id, e.g. 820). For a subcategory use browse. */
  category_id?: string | number;
  condition?: MarktplaatsCondition;
  /** Facet value ids from facets[].values[].id (e.g. 34 = shipping offered), at most 10. */
  attribute_ids?: Array<string | number>;
  /** Lowest asking price in euros. */
  price_min?: number | string;
  /** Highest asking price in euros. */
  price_max?: number | string;
  /** A postcode in the site's country (NL 1234AB, BE 1234), with distance_km. */
  postcode?: string;
  /** Radius around postcode in km (1-250; with postcode). */
  distance_km?: number;
  sort?: MarktplaatsSort;
  /** Page (1-167), 30 per page. */
  page?: number;
}

export interface MarktplaatsBrowseOptions extends MarktplaatsOnSite {
  /** A top-level category key (categories[].key on the same site, e.g. "fietsen-en-brommers"). */
  category: string;
  /** A subcategory key of that category (e.g. "fietsen-dames-damesfietsen"). */
  subcategory: string;
  /** One facet value id of the subcategory (facets[].values[].id, e.g. 3408). */
  filter_value_id?: string | number;
  /** Keywords within the subcategory. */
  query?: string;
  /** Page (1-167), 30 per page. */
  page?: number;
}

export interface MarktplaatsListingOptions extends MarktplaatsOnSite {
  /** A listing id (items[].id, e.g. "m2473524999"). Send id or url. */
  id?: string;
  /** An ad link from one of the three sites, instead of id (the link decides the site). */
  url?: string;
}

export interface MarktplaatsSellerOptions extends MarktplaatsOnSite {
  /** A seller id (items[].seller.id, e.g. 19190757). Send seller_id or url. */
  seller_id?: string | number;
  /** A seller link from one of the three sites (/u/<name>/<id>/), instead of seller_id. */
  url?: string;
}

export interface MarktplaatsSellerListingsOptions extends MarktplaatsSellerOptions {
  /** Page (1-167), 30 per page. */
  page?: number;
}

export interface MarktplaatsCategoriesOptions extends MarktplaatsOnSite {
  /** A top-level category id: its subcategories with live listing counts. Without it: the top-level categories. */
  category_id?: string | number;
}

export interface MarktplaatsSuggestionsOptions extends MarktplaatsOnSite {
  /** What a visitor has typed in the search box, e.g. "fatb". */
  prefix: string;
}

export interface MarktplaatsPriceGuideOptions {
  /** What to price, e.g. "playstation 5". */
  query: string;
  /** marktplaats.nl only. */
  site?: "marktplaats.nl";
  [key: string]: unknown;
}

export class MarktplaatsNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/marktplaats/${path}`, options, undefined, MARKTPLAATS_TIMEOUT);
  }

  /**
   * Search live ads on Marktplaats, 2dehands or 2ememain by keywords and/or a top-level category, with condition,
   * facet values, an asking-price range, a postcode and radius and a sort. Scavio fetches the public page on
   * request. Costs 1 credit.
   */
  async search(options: MarktplaatsSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /** A subcategory's listing page, with one facet value, keywords and paging. Costs 1 credit. */
  async browse(options: MarktplaatsBrowseOptions): Promise<Record<string, unknown>> {
    return this.post("browse", options);
  }

  /** One ad by id or link: asking price, bidding (amounts and times only), shipping, attributes and vehicle details. Costs 1 credit. */
  async listing(options: MarktplaatsListingOptions): Promise<Record<string, unknown>> {
    return this.post("listing", options);
  }

  /** One seller by id or link: type, rating, review count, city (business name for business sellers only). Costs 1 credit. */
  async seller(options: MarktplaatsSellerOptions): Promise<Record<string, unknown>> {
    return this.post("seller", options);
  }

  /** A seller's live ads, 30 per page. Costs 1 credit; page 2 and later up to 2. */
  async sellerListings(options: MarktplaatsSellerListingsOptions): Promise<Record<string, unknown>> {
    return this.post("seller-listings", options);
  }

  /** The category tree: the top-level categories, or one category's subcategories with live listing counts. Costs 1 credit. */
  async categories(options: MarktplaatsCategoriesOptions = {}): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }

  /** The search box's suggestions for typed text. Costs 1 credit. */
  async suggestions(options: MarktplaatsSuggestionsOptions): Promise<Record<string, unknown>> {
    return this.post("suggestions", options);
  }

  /**
   * The asking-price range (low, mid, high bands) of current ads similar to a query on marktplaats.nl: asking
   * prices of live ads, not sold prices or a market value. Costs 1 credit.
   */
  async priceGuide(options: MarktplaatsPriceGuideOptions): Promise<Record<string, unknown>> {
    return this.post("price-guide", options);
  }
}
