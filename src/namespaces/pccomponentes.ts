import type { Scavio } from "../client.js";

// PcComponentes (pccomponentes.com and its pt, fr, it, de and be storefronts; EUR): 8 endpoints. Every option and
// its doc mirrors the API's own request schema; Scavio fetches the public page on request. Strike prices and the
// site's own 30, 60 and 90-day lowest prices are returned as shown by PcComponentes. deals is Spain only. The
// server enforces the value rules and the one-of rules. Every call raises the request timeout to
// PCCOMPONENTES_TIMEOUT and never lowers a longer client timeout. Failed calls and refused inputs are not charged;
// a not-found is charged.

/** Minimum request timeout (ms) for every pccomponentes call. */
export const PCCOMPONENTES_TIMEOUT = 180_000;

export interface PcComponentesSearchOptions {
  /** Search keywords, as a shopper types them (a product id also works). */
  query: string;
  /**
   * relevance (default), price_asc, price_desc, best_selling, discount (largest discount as shown), top_rated or
   * newest.
   */
  sort?: "relevance" | "price_asc" | "price_desc" | "best_selling" | "discount" | "top_rated" | "newest";
  /** Page, 1-based (total_pages in the answer). */
  page?: number;
  /** Lowest price in EUR. */
  price_min?: number;
  /** Highest price in EUR. */
  price_max?: number;
  /** new: new products; refurbished: refurbished units. */
  condition?: "new" | "refurbished";
  /** Products sold by PcComponentes, or by marketplace sellers. */
  seller_type?: "pccomponentes" | "marketplace";
  /** Brand ids as facets.brands[].id lists them (e.g. 486 for Crucial). */
  brands?: Array<string | number>;
  /**
   * Storefront: es (pccomponentes.com, the default), pt (.pt), fr (.fr), it (.it), de (.de) or be (.be). Prices,
   * sellers, delivery text and product links differ per storefront.
   */
  country?: "es" | "pt" | "fr" | "it" | "de" | "be";
  /** For country be: nl (the default) or fr (the French Belgian storefront). Other countries have one language each. */
  language?: "es" | "pt" | "fr" | "it" | "de" | "nl";
  [key: string]: unknown;
}

export interface PcComponentesProductOptions {
  /** The PcComponentes product id (items[].product_id). The same on every storefront. */
  product_id?: string | number;
  /** The product slug on the requested storefront (items[].slug). Slugs differ per storefront. */
  slug?: string;
  /**
   * A product link on any PcComponentes storefront (items[].url). With a different country, the same product on that
   * storefront is returned.
   */
  url?: string;
  /**
   * A refurbished unit's grade as a card's link carries it (?refurbished=<grade>). With product_id, the refurbished
   * card is chosen.
   */
  refurbished?: string;
  /**
   * Storefront: es (pccomponentes.com, the default), pt (.pt), fr (.fr), it (.it), de (.de) or be (.be). Prices,
   * sellers, delivery text and product links differ per storefront.
   */
  country?: "es" | "pt" | "fr" | "it" | "de" | "be";
  /** For country be: nl (the default) or fr (the French Belgian storefront). Other countries have one language each. */
  language?: "es" | "pt" | "fr" | "it" | "de" | "nl";
  [key: string]: unknown;
}

export interface PcComponentesReviewsOptions {
  /** The PcComponentes product id (items[].product_id). */
  product_id: string | number;
  /** Page, 1-based. */
  page?: number;
  /** Reviews per page, at most 50 (default 20). */
  page_size?: number;
  /** relevance: the site's own order (the order offered). */
  order?: "relevance";
  /**
   * Storefront: es (pccomponentes.com, the default), pt (.pt), fr (.fr), it (.it), de (.de) or be (.be). Prices,
   * sellers, delivery text and product links differ per storefront.
   */
  country?: "es" | "pt" | "fr" | "it" | "de" | "be";
  /** For country be: nl (the default) or fr (the French Belgian storefront). Other countries have one language each. */
  language?: "es" | "pt" | "fr" | "it" | "de" | "nl";
  [key: string]: unknown;
}

export interface PcComponentesCategoriesOptions {
  /**
   * Storefront: es (pccomponentes.com, the default), pt (.pt), fr (.fr), it (.it), de (.de) or be (.be). Prices,
   * sellers, delivery text and product links differ per storefront.
   */
  country?: "es" | "pt" | "fr" | "it" | "de" | "be";
  /** For country be: nl (the default) or fr (the French Belgian storefront). Other countries have one language each. */
  language?: "es" | "pt" | "fr" | "it" | "de" | "nl";
  [key: string]: unknown;
}

export interface PcComponentesCategoryOptions {
  /**
   * A category path as the categories endpoint lists it (categories[].path, e.g. tarjetas-graficas or tarjetas-
   * graficas/nvidia on es; paths differ per storefront) or a category link.
   */
  category: string;
  /**
   * relevance (default), price_asc, price_desc, best_selling, discount (largest discount as shown), top_rated or
   * newest.
   */
  sort?: "relevance" | "price_asc" | "price_desc" | "best_selling" | "discount" | "top_rated" | "newest";
  /** Page, 1-based (total_pages in the answer). */
  page?: number;
  /**
   * Storefront: es (pccomponentes.com, the default), pt (.pt), fr (.fr), it (.it), de (.de) or be (.be). Prices,
   * sellers, delivery text and product links differ per storefront.
   */
  country?: "es" | "pt" | "fr" | "it" | "de" | "be";
  /** For country be: nl (the default) or fr (the French Belgian storefront). Other countries have one language each. */
  language?: "es" | "pt" | "fr" | "it" | "de" | "nl";
  [key: string]: unknown;
}

export interface PcComponentesBrandOptions {
  /** A brand slug (facets.brands[].slug, e.g. crucial, msi, logitech) or a brand link. */
  brand: string;
  /** Optional: one category slug of the brand (e.g. placas-base on es). */
  category?: string;
  /**
   * relevance (default), price_asc, price_desc, best_selling, discount (largest discount as shown), top_rated or
   * newest.
   */
  sort?: "relevance" | "price_asc" | "price_desc" | "best_selling" | "discount" | "top_rated" | "newest";
  /** Page, 1-based (total_pages in the answer). */
  page?: number;
  /**
   * Storefront: es (pccomponentes.com, the default), pt (.pt), fr (.fr), it (.it), de (.de) or be (.be). Prices,
   * sellers, delivery text and product links differ per storefront.
   */
  country?: "es" | "pt" | "fr" | "it" | "de" | "be";
  /** For country be: nl (the default) or fr (the French Belgian storefront). Other countries have one language each. */
  language?: "es" | "pt" | "fr" | "it" | "de" | "nl";
  [key: string]: unknown;
}

export interface PcComponentesDealsOptions {
  /**
   * relevance (default), price_asc, price_desc, best_selling, discount (largest discount as shown), top_rated or
   * newest.
   */
  sort?: "relevance" | "price_asc" | "price_desc" | "best_selling" | "discount" | "top_rated" | "newest";
  /** Page, 1-based (total_pages in the answer). */
  page?: number;
  /**
   * Storefront: es (pccomponentes.com, the default), pt (.pt), fr (.fr), it (.it), de (.de) or be (.be). Prices,
   * sellers, delivery text and product links differ per storefront.
   */
  country?: "es" | "pt" | "fr" | "it" | "de" | "be";
  /** For country be: nl (the default) or fr (the French Belgian storefront). Other countries have one language each. */
  language?: "es" | "pt" | "fr" | "it" | "de" | "nl";
  [key: string]: unknown;
}

export interface PcComponentesSellerOptions {
  /** A marketplace store slug (offers[].seller_slug of the product endpoint, e.g. ocasionia-store) or a store link. */
  seller: string;
  /** Page of the store's products, 20 each. */
  page?: number;
  /**
   * Storefront: es (pccomponentes.com, the default), pt (.pt), fr (.fr), it (.it), de (.de) or be (.be). Prices,
   * sellers, delivery text and product links differ per storefront.
   */
  country?: "es" | "pt" | "fr" | "it" | "de" | "be";
  /** For country be: nl (the default) or fr (the French Belgian storefront). Other countries have one language each. */
  language?: "es" | "pt" | "fr" | "it" | "de" | "nl";
  [key: string]: unknown;
}

export class PcComponentesNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, timeout = PCCOMPONENTES_TIMEOUT): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/pccomponentes/${path}`, options, undefined, timeout);
  }

  /** Search PcComponentes. Costs 1 credit. */
  async search(options: PcComponentesSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /** One product of PcComponentes. Costs 1 credit. */
  async product(options: PcComponentesProductOptions = {}): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /** Customer reviews of one product of PcComponentes. Costs 1 credit. */
  async reviews(options: PcComponentesReviewsOptions): Promise<Record<string, unknown>> {
    return this.post("reviews", options);
  }

  /** The category menu of PcComponentes. Costs 1 credit. */
  async categories(options: PcComponentesCategoriesOptions = {}): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }

  /** One category of PcComponentes. Costs 1 credit. */
  async category(options: PcComponentesCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /** One brand's products on PcComponentes. Costs 1 credit. */
  async brand(options: PcComponentesBrandOptions): Promise<Record<string, unknown>> {
    return this.post("brand", options);
  }

  /** The weekly top offers of PcComponentes. Costs 1 credit. */
  async deals(options: PcComponentesDealsOptions = {}): Promise<Record<string, unknown>> {
    return this.post("deals", options);
  }

  /** A marketplace store on PcComponentes. Costs 1 credit. */
  async seller(options: PcComponentesSellerOptions): Promise<Record<string, unknown>> {
    return this.post("seller", options);
  }
}
