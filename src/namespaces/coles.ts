import type { Scavio } from "../client.js";

// Coles (coles.com.au, one of Australia's two largest supermarket chains; Australia only, AUD): 8 endpoints,
// 1 credit each. Every option and its doc mirrors the API's own request schema. Prices, stock units and aisles
// are per store: send store_id for the store you choose (default 7674); store_used says which store the page
// priced at. Prices, was prices and savings are returned as shown by Coles (no saving is computed). Coles shows
// no end date for its specials; reviews and Flybuys member prices are not available. The server enforces the
// value rules and the one-of rules (product takes product_id or url, store takes store_id or url). Every call
// raises the request timeout to COLES_TIMEOUT (stores to COLES_STORES_TIMEOUT) and never lowers a longer client
// timeout. Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every coles call except stores. */
export const COLES_TIMEOUT = 120_000;
/** Minimum request timeout (ms) for stores (the store finder takes 15-30 s). */
export const COLES_STORES_TIMEOUT = 180_000;

/** Only products on this kind of special. */
export type ColesSpecial = "half_price" | "multibuy";
/** Search sorts: relevance (default), price_asc or unit_price_asc. */
export type ColesSearchSort = "relevance" | "price_asc" | "unit_price_asc";
/** Listing sorts: recommended (the page's own order), price_asc, unit_price_asc or best_selling. */
export type ColesListSort = "recommended" | "price_asc" | "unit_price_asc" | "best_selling";

interface ColesAtStore {
  /**
   * A Coles store number (stores[].store_id of a brand_id COL store, e.g. 313 Karratha WA). Prices, stock and
   * aisles are that store's. Default 7674, the store Coles shows a visitor who has not chosen one.
   */
  store_id?: string | number;
  [key: string]: unknown;
}

interface ColesListing extends ColesAtStore {
  sort?: ColesListSort;
  special?: ColesSpecial;
  /** Page (1-200), 48 products per page. */
  page?: number;
}

export interface ColesSearchOptions extends ColesAtStore {
  /** Keywords, or a Coles product id, e.g. "milk". */
  query: string;
  sort?: ColesSearchSort;
  special?: ColesSpecial;
  /** Page (1-200), 48 products per page. */
  page?: number;
}

export interface ColesProductOptions extends ColesAtStore {
  /** A Coles product id (items[].product_id, e.g. 8150288). Send product_id or url. */
  product_id?: string | number;
  /** A coles.com.au/product/... link, instead of product_id. */
  url?: string;
}

export interface ColesCategoryOptions extends ColesListing {
  /** A category path, 1 to 3 levels (categories[].path, e.g. "dairy-eggs-fridge/milk"), or a coles.com.au/browse/... link. */
  category: string;
}

export interface ColesCategoriesOptions {
  /** A category path (e.g. "dairy-eggs-fridge"): its subcategories. Without it: every department. */
  category?: string;
  [key: string]: unknown;
}

export interface ColesSpecialsOptions extends ColesAtStore {
  /** half_price or multibuy. Without it: every product on special. */
  type?: ColesSpecial;
  sort?: ColesListSort;
  /** Page (1-200), 48 products per page. */
  page?: number;
}

export interface ColesBrandOptions extends ColesListing {
  /** A Coles brand id (facets.brands[].id, e.g. 3955134709), its slug-id (air-wick-3308789130) or a coles.com.au/brands/... link. */
  brand: string | number;
}

export interface ColesStoreOptions {
  /** A Coles store number (stores[].store_id, e.g. 313). Send store_id or url. */
  store_id?: string | number;
  /** A coles.com.au/find-stores/coles/... store link, instead of store_id. */
  url?: string;
  [key: string]: unknown;
}

export interface ColesStoresOptions {
  /** A 4-digit Australian postcode (e.g. "2000") or a suburb name (e.g. "Fremantle"). */
  location: string | number;
  /** true: Coles Supermarkets stores only. Default false: every Coles group store (Liquorland, First Choice Liquor, Vintage Cellars too). */
  coles_only?: boolean;
  [key: string]: unknown;
}

export class ColesNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, timeout = COLES_TIMEOUT): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/coles/${path}`, options, undefined, timeout);
  }

  /**
   * Search Coles by keywords or product id, priced at the store you choose, with stock units, aisle and
   * Coles' brand, allergen, dietary and special filter counts. Scavio fetches the public Coles page on request.
   * Costs 1 credit.
   */
  async search(options: ColesSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /** One Coles product by id or link, priced at the store you choose, with stock units, aisle, ingredients and nutrition. Costs 1 credit. */
  async product(options: ColesProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /** One Coles category's products by path (1 to 3 levels), priced at the store you choose. Costs 1 credit. */
  async category(options: ColesCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /** Coles' category tree as the site lists it (3 levels), or one category's subcategories. Costs 1 credit. */
  async categories(options: ColesCategoriesOptions = {}): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }

  /** The products Coles has on special this week (every special, half price or multibuy), priced at the store you choose. Costs 1 credit. */
  async specials(options: ColesSpecialsOptions = {}): Promise<Record<string, unknown>> {
    return this.post("specials", options);
  }

  /** One brand's products at Coles, priced at the store you choose. Costs 1 credit. */
  async brand(options: ColesBrandOptions): Promise<Record<string, unknown>> {
    return this.post("brand", options);
  }

  /** One Coles store by store number or link: address, phone, hours, holiday hours and services. Costs 1 credit. */
  async store(options: ColesStoreOptions): Promise<Record<string, unknown>> {
    return this.post("store", options);
  }

  /** The Coles group stores nearest to an Australian postcode or suburb (up to 50), as the store finder lists them. Costs 1 credit. */
  async stores(options: ColesStoresOptions): Promise<Record<string, unknown>> {
    return this.post("stores", options, COLES_STORES_TIMEOUT);
  }
}
