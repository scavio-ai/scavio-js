import type { Scavio } from "../client.js";

// Fnac (fnac.com, fnac.be in French and Dutch, fnac.pt, fnac.es, fnac.ch; EUR, CHF on fnac.ch): 9 endpoints. Every
// option and its doc mirrors the API's own request schema; Scavio fetches the public page on request. Strike prices
// as shown by Fnac; a used offer's seller name is withheld where Fnac withholds it. The server enforces the value
// rules and the one-of rules. Every call raises the request timeout to FNAC_TIMEOUT and never lowers a longer
// client timeout. Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every fnac call. */
export const FNAC_TIMEOUT = 180_000;

export interface FnacSearchOptions {
  /** Search text (the storefront's language works best). */
  query: string;
  /**
   * Storefront: fr (fnac.com, default), be-fr (fr.fnac.be), be-nl (nl.fnac.be), pt (fnac.pt), es (fnac.es) or ch
   * (fr.fnac.ch, prices in CHF, no marketplace). All others EUR. A link input decides the storefront itself.
   */
  site?: "fr" | "be-fr" | "be-nl" | "pt" | "es" | "ch";
  /** relevance (default), price_asc, price_desc, best_sellers or rating: the storefront's own sort options. */
  sort?: "relevance" | "price_asc" | "price_desc" | "best_sellers" | "rating";
  /**
   * Facet values to apply, as facets[].values[].filter lists them (e.g. "21!16181" or
   * "Apple!attributes.brand__Marque"), at most 10.
   */
  filters?: string[];
  /** Page (1-100), 20 products a page; total_pages says how deep the list goes. */
  page?: number;
  [key: string]: unknown;
}

export interface FnacCategoryOptions {
  /**
   * A category id as the site writes it in its links (f7795 product family, nsh130385 listing, shi59030 hub; from
   * categories) or a link to that page.
   */
  category: string;
  /**
   * Storefront: fr (fnac.com, default), be-fr (fr.fnac.be), be-nl (nl.fnac.be), pt (fnac.pt), es (fnac.es) or ch
   * (fr.fnac.ch, prices in CHF, no marketplace). All others EUR. A link input decides the storefront itself.
   */
  site?: "fr" | "be-fr" | "be-nl" | "pt" | "es" | "ch";
  /** relevance (default), price_asc, price_desc, best_sellers or rating: the storefront's own sort options. */
  sort?: "relevance" | "price_asc" | "price_desc" | "best_sellers" | "rating";
  /**
   * Facet values to apply, as facets[].values[].filter lists them (e.g. "21!16181" or
   * "Apple!attributes.brand__Marque"), at most 10.
   */
  filters?: string[];
  /** Page (1-100), 20 products a page; total_pages says how deep the list goes. */
  page?: number;
  [key: string]: unknown;
}

export interface FnacCategoriesOptions {
  /**
   * Storefront: fr (fnac.com, default), be-fr (fr.fnac.be), be-nl (nl.fnac.be), pt (fnac.pt), es (fnac.es) or ch
   * (fr.fnac.ch, prices in CHF, no marketplace). All others EUR. A link input decides the storefront itself.
   */
  site?: "fr" | "be-fr" | "be-nl" | "pt" | "es" | "ch";
  [key: string]: unknown;
}

export interface FnacDealsOptions {
  /**
   * A deal page id (nsh... listing or shi... hub; categories deal_pages lists them, e.g. Ventes Flash, Bons plans) or
   * a link to that page.
   */
  deal: string;
  /**
   * Storefront: fr (fnac.com, default), be-fr (fr.fnac.be), be-nl (nl.fnac.be), pt (fnac.pt), es (fnac.es) or ch
   * (fr.fnac.ch, prices in CHF, no marketplace). All others EUR. A link input decides the storefront itself.
   */
  site?: "fr" | "be-fr" | "be-nl" | "pt" | "es" | "ch";
  /** relevance (default), price_asc, price_desc, best_sellers or rating: the storefront's own sort options. */
  sort?: "relevance" | "price_asc" | "price_desc" | "best_sellers" | "rating";
  /**
   * Facet values to apply, as facets[].values[].filter lists them (e.g. "21!16181" or
   * "Apple!attributes.brand__Marque"), at most 10.
   */
  filters?: string[];
  /** Page (1-100), 20 products a page; total_pages says how deep the list goes. */
  page?: number;
  [key: string]: unknown;
}

export interface FnacProductOptions {
  /** Fnac product number (items[].prid, the digits after /a in a product link). */
  prid?: string | number;
  /**
   * Or a product link on any of the storefronts (a link whose path holds /a<prid>); the link decides the storefront.
   */
  url?: string;
  /**
   * Storefront: fr (fnac.com, default), be-fr (fr.fnac.be), be-nl (nl.fnac.be), pt (fnac.pt), es (fnac.es) or ch
   * (fr.fnac.ch, prices in CHF, no marketplace). All others EUR. A link input decides the storefront itself.
   */
  site?: "fr" | "be-fr" | "be-nl" | "pt" | "es" | "ch";
  [key: string]: unknown;
}

export interface FnacOffersOptions {
  /** Fnac product number (items[].prid, the digits after /a in a product link). */
  prid?: string | number;
  /**
   * Or a product link on any of the storefronts (a link whose path holds /a<prid>); the link decides the storefront.
   */
  url?: string;
  /**
   * Storefront: fr (fnac.com, default), be-fr (fr.fnac.be), be-nl (nl.fnac.be), pt (fnac.pt), es (fnac.es) or ch
   * (fr.fnac.ch, prices in CHF, no marketplace). All others EUR. A link input decides the storefront itself.
   */
  site?: "fr" | "be-fr" | "be-nl" | "pt" | "es" | "ch";
  /** all (default), new or used (the site's Occasion filter, which includes refurbished offers). */
  condition?: "all" | "new" | "used";
  /** relevance (default), best_sellers, price_asc, price_desc, seller_rating or delivery_time. */
  sort?: "relevance" | "best_sellers" | "price_asc" | "price_desc" | "seller_rating" | "delivery_time";
  /** Page (1-50), 10 offers a page. */
  page?: number;
  [key: string]: unknown;
}

export interface FnacReviewsOptions {
  /** Fnac product number (items[].prid, the digits after /a in a product link). */
  prid?: string | number;
  /**
   * Or a product link on any of the storefronts (a link whose path holds /a<prid>); the link decides the storefront.
   */
  url?: string;
  /**
   * Storefront: fr (fnac.com, default), be-fr (fr.fnac.be), be-nl (nl.fnac.be), pt (fnac.pt), es (fnac.es) or ch
   * (fr.fnac.ch, prices in CHF, no marketplace). All others EUR. A link input decides the storefront itself.
   */
  site?: "fr" | "be-fr" | "be-nl" | "pt" | "es" | "ch";
  /** newest (default), most_helpful, rating_desc or rating_asc. */
  sort?: "newest" | "most_helpful" | "rating_desc" | "rating_asc";
  /** Page (1-500), 10 reviews a page. */
  page?: number;
  [key: string]: unknown;
}

export interface FnacStoreStockOptions {
  /** Fnac product number (items[].prid, the digits after /a in a product link). */
  prid?: string | number;
  /**
   * Or a product link on any of the storefronts (a link whose path holds /a<prid>); the link decides the storefront.
   */
  url?: string;
  /**
   * Storefront: fr (fnac.com, default), be-fr (fr.fnac.be), be-nl (nl.fnac.be), pt (fnac.pt), es (fnac.es) or ch
   * (fr.fnac.ch, prices in CHF, no marketplace). All others EUR. A link input decides the storefront itself.
   */
  site?: "fr" | "be-fr" | "be-nl" | "pt" | "es" | "ch";
  /** Latitude of the point to search around (with longitude). */
  latitude?: number;
  /** Longitude (with latitude). */
  longitude?: number;
  /**
   * Or a postcode of the storefront's country (75001, 1000, 28013, 1200-195, 1201), located through the site's own
   * store finder.
   */
  postcode?: string;
  [key: string]: unknown;
}

export interface FnacStoresOptions {
  /**
   * Storefront: fr (fnac.com, default), be-fr (fr.fnac.be), be-nl (nl.fnac.be), pt (fnac.pt), es (fnac.es) or ch
   * (fr.fnac.ch, prices in CHF, no marketplace). All others EUR. A link input decides the storefront itself.
   */
  site?: "fr" | "be-fr" | "be-nl" | "pt" | "es" | "ch";
  /** Latitude of the point to search around (with longitude). */
  latitude?: number;
  /** Longitude (with latitude). */
  longitude?: number;
  /**
   * Or a postcode of the storefront's country (75001, 1000, 28013, 1200-195, 1201), located through the site's own
   * store finder.
   */
  postcode?: string;
  [key: string]: unknown;
}

export class FnacNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, timeout = FNAC_TIMEOUT): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/fnac/${path}`, options, undefined, timeout);
  }

  /** Search products on Fnac. Costs 1 credit. */
  async search(options: FnacSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /** A category's product list on Fnac. Costs 1 credit. */
  async category(options: FnacCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /** The site plan of Fnac. Costs 1 credit. */
  async categories(options: FnacCategoriesOptions = {}): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }

  /** A deal page of Fnac. Costs 1 credit. */
  async deals(options: FnacDealsOptions): Promise<Record<string, unknown>> {
    return this.post("deals", options);
  }

  /** One product on Fnac. Costs 1 credit. */
  async product(options: FnacProductOptions = {}): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /** The marketplace offers of one product on Fnac. Costs 1 credit. */
  async offers(options: FnacOffersOptions = {}): Promise<Record<string, unknown>> {
    return this.post("offers", options);
  }

  /** Customer reviews of one product on Fnac. Costs 2 credits. */
  async reviews(options: FnacReviewsOptions = {}): Promise<Record<string, unknown>> {
    return this.post("reviews", options);
  }

  /** In-store availability of one product at the Fnac stores nearest a point. Costs 1 credit. */
  async storeStock(options: FnacStoreStockOptions = {}): Promise<Record<string, unknown>> {
    return this.post("store-stock", options);
  }

  /** The Fnac stores nearest a point. Costs 1 credit. */
  async stores(options: FnacStoresOptions = {}): Promise<Record<string, unknown>> {
    return this.post("stores", options);
  }
}
