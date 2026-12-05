import type { Scavio } from "../client.js";

// Bunnings (bunnings.com.au and bunnings.co.nz, Australia and New Zealand's largest home improvement and
// hardware chain): 11 endpoints. Every option and its doc mirrors the API's own request schema. country au
// (AUD, default) or nz (NZD); a Bunnings link sets it. Prices follow the store's pricing region and stock is
// per store with exact units, aisle and bay: send store_id (default: the store Bunnings picks for a new
// visitor, 6400 in Australia, 9489 in New Zealand). Bunnings shows no was price, so none is returned; promotion
// labels (offers) are returned verbatim. Credits: 1 per call; stock 1 per store answered (1-10 store_ids). The
// server enforces the value rules and the one-of rules (product, stock and reviews: item_number or url; store:
// store_id or url; specials: category or query). Every call raises the request timeout to BUNNINGS_TIMEOUT
// (stores, reviews and suggestions, which take 15-50 s, to BUNNINGS_SLOW_TIMEOUT) and never lowers a longer
// client timeout. Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every bunnings call except stores, reviews and suggestions. */
export const BUNNINGS_TIMEOUT = 120_000;
/** Minimum request timeout (ms) for stores, reviews and suggestions. */
export const BUNNINGS_SLOW_TIMEOUT = 180_000;

/** au (bunnings.com.au, AUD, default) or nz (bunnings.co.nz, NZD). */
export type BunningsCountry = "au" | "nz";
/** relevance (default), price_asc, price_desc, rating_desc, rating_asc, name_asc, name_desc, newest, oldest. */
export type BunningsSort =
  | "relevance"
  | "price_asc"
  | "price_desc"
  | "rating_desc"
  | "rating_asc"
  | "name_asc"
  | "name_desc"
  | "newest"
  | "oldest";

interface BunningsMarket {
  country?: BunningsCountry;
  [key: string]: unknown;
}

interface BunningsListing extends BunningsMarket {
  /** Page, 1-based (1-100); 36 products a page. */
  page?: number;
  sort?: BunningsSort;
  /** A Bunnings store code (stores[].store_id, e.g. "6400", "2435"): prices are its pricing region, stock is its own. */
  store_id?: string | number;
}

interface BunningsItemRef extends BunningsMarket {
  /** A Bunnings item number (items[].item_number). Send it as a string: leading zeros count. Send item_number or url. */
  item_number?: string | number;
  /** A bunnings.com.au or bunnings.co.nz product link instead of item_number (sets country). */
  url?: string;
}

export interface BunningsSearchOptions extends BunningsListing {
  /** Keywords, e.g. "cordless drill". */
  query: string;
  /** Products of this brand (facets.brands[].value, e.g. "Ozito"). */
  brand?: string;
  /** Products carrying this Bunnings promotion label (facets.offers[].value). */
  offer?: string;
}

export interface BunningsProductOptions extends BunningsItemRef {
  /** A Bunnings store code: price, stock units and aisle / bay at that store. */
  store_id?: string | number;
}

export interface BunningsStockOptions extends BunningsItemRef {
  /** 1-10 store codes (a list or comma-separated), one market, e.g. ["6400", "2435", "2325"]. */
  store_ids: Array<string | number> | string;
}

export interface BunningsCategoryOptions extends BunningsListing {
  /** A category path from categories (e.g. "/tools/power-tools/drills") or a Bunnings category link. */
  category: string;
  /** Products of this brand (facets.brands[].value). */
  brand?: string;
  /** Products carrying this Bunnings promotion label (facets.offers[].value). */
  offer?: string;
}

export type BunningsCategoriesOptions = BunningsMarket;

export interface BunningsBrandOptions extends BunningsListing {
  /** A brand slug (items[].brand_slug, e.g. "ozito-pxc"), or a Bunnings brand link. */
  brand: string;
}

export interface BunningsSpecialsOptions extends BunningsListing {
  /** A Bunnings promotion label as the site writes it (e.g. "Redemption Offer", "Bulk Pack", "New Arrival"). */
  offer: string;
  /** A category path (send category or query). */
  category?: string;
  /** Keywords (send category or query). */
  query?: string;
  /** Products of this brand (facets.brands[].value). */
  brand?: string;
}

export interface BunningsStoreOptions extends BunningsMarket {
  /** A Bunnings store code (e.g. "2435"). Send store_id or url. */
  store_id?: string | number;
  /** A Bunnings store link (/stores/<state>/<store>). */
  url?: string;
}

export interface BunningsStoresOptions extends BunningsMarket {
  /** Australia: act, nsw, nt, qld, sa, tas, vic or wa. New Zealand: the store's region as stores lists it. */
  state?: string;
  /** Stores whose suburb or name contains this (accents and case ignored). */
  suburb?: string;
  /** Stores nearest the store that lists this postcode (stores' own postcodes). */
  postcode?: string | number;
  /** With longitude: the stores nearest this point, with distance_km. */
  latitude?: number;
  /** With latitude. */
  longitude?: number;
  /** Stores to return, 1-400 (default 20 when nearest a point or postcode, else all). */
  limit?: number;
}

export interface BunningsReviewsOptions extends BunningsItemRef {
  /** Page, 1-8: page 1 holds up to 36 reviews, each further page up to 30, newest to oldest. */
  page?: number;
}

export interface BunningsSuggestionsOptions extends BunningsMarket {
  /** The text typed so far (2-60 characters), e.g. "pressure wa". */
  query: string;
}

export class BunningsNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, timeout = BUNNINGS_TIMEOUT): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/bunnings/${path}`, options, undefined, timeout);
  }

  /**
   * Search Bunnings products by keywords with paging, nine sorts and the brand and offer filters, priced at a
   * store's pricing region. Scavio fetches the public Bunnings page on request. Costs 1 credit.
   */
  async search(options: BunningsSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /** One Bunnings product by item number or link: price at a store, exact stock units, aisle and bay, specs and variants. Costs 1 credit. */
  async product(options: BunningsProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /** One Bunnings product at up to 10 stores of one market: each store's price, exact units, aisle and bay. Costs 1 credit per store answered. */
  async stock(options: BunningsStockOptions): Promise<Record<string, unknown>> {
    return this.post("stock", options);
  }

  /** One Bunnings category's products by path, with paging, sorts and the brand and offer filters. Costs 1 credit. */
  async category(options: BunningsCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /** The Bunnings department menu with its categories. Costs 1 credit. */
  async categories(options: BunningsCategoriesOptions = {}): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }

  /** One brand's products on Bunnings by brand slug or link, with paging and sorts. Costs 1 credit. */
  async brand(options: BunningsBrandOptions): Promise<Record<string, unknown>> {
    return this.post("brand", options);
  }

  /** Products Bunnings labels with one promotion (e.g. "Redemption Offer") inside a category or a search. Costs 1 credit. */
  async specials(options: BunningsSpecialsOptions): Promise<Record<string, unknown>> {
    return this.post("specials", options);
  }

  /** One Bunnings store by store code or link: pricing region, address, phone, hours and services. Costs 1 credit. */
  async store(options: BunningsStoreOptions): Promise<Record<string, unknown>> {
    return this.post("store", options);
  }

  /** The Bunnings store locator for one country, by state, suburb, postcode or a point. Costs 1 credit. */
  async stores(options: BunningsStoresOptions = {}): Promise<Record<string, unknown>> {
    return this.post("stores", options, BUNNINGS_SLOW_TIMEOUT);
  }

  /** One Bunnings product's customer reviews, newest to oldest, with the rating distribution; no reviewer names. Costs 1 credit. */
  async reviews(options: BunningsReviewsOptions): Promise<Record<string, unknown>> {
    return this.post("reviews", options, BUNNINGS_SLOW_TIMEOUT);
  }

  /** The search terms the Bunnings search box suggests for text typed. Costs 1 credit. */
  async suggestions(options: BunningsSuggestionsOptions): Promise<Record<string, unknown>> {
    return this.post("suggestions", options, BUNNINGS_SLOW_TIMEOUT);
  }
}
