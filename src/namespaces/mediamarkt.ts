import type { Scavio } from "../client.js";

// MediaMarkt and Saturn, MediaWorld in Italy (10 countries: de, at, nl, be, ch, it, es, pl, hu, tr; local
// currency): 8 endpoints. Every option and its doc mirrors the API's own request schema; Scavio fetches the public
// page on request. Strike prices are returned with their type and label as shown by the retailer. No store stock
// and no search suggestions. The server enforces the value rules and the one-of rules. Every call raises the
// request timeout to MEDIAMARKT_TIMEOUT and never lowers a longer client timeout. Failed calls and refused inputs
// are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every mediamarkt call. */
export const MEDIAMARKT_TIMEOUT = 180_000;

export interface MediaMarktSearchOptions {
  /** Keywords. */
  query: string;
  /** de (default; Germany), at, nl, be, ch, it (MediaWorld), es, pl, hu or tr. */
  country?: "de" | "at" | "nl" | "be" | "ch" | "it" | "es" | "pl" | "hu" | "tr";
  /** Belgium: nl (default) or fr. Switzerland: de (default), fr or it. Leave out elsewhere. */
  language?: "de" | "fr" | "it" | "nl";
  /** mediamarkt (default) or saturn (Saturn, Germany only: same product ids, its own prices and reviews). */
  site?: "mediamarkt" | "saturn";
  /** relevance (default), price_asc, price_desc, rating, top_sellers or newest. */
  sort?: "relevance" | "price_asc" | "price_desc" | "rating" | "top_sellers" | "newest";
  /** Page (1-30), 12 per page. */
  page?: number;
  /** Brand filter (facets[].values[].label of the brand facet, e.g. APPLE). A brand with a space cannot be applied. */
  brand?: string;
  /**
   * mediamarkt: sold by the store itself; marketplace: partner sellers (refused where the storefront's value has a
   * space: nl, be, ch, it, hu, tr).
   */
  seller?: "mediamarkt" | "marketplace";
  /** A campaign filter value (facets[].values[] of field wsvCampaign, e.g. Coupon). */
  campaign?: string;
  /** true: refurbished products only; false: new only (where the storefront shows the filter). */
  refurbished?: boolean;
  /** Lowest price in the market currency. */
  price_min?: number | string;
  /** Highest price in the market currency. */
  price_max?: number | string;
  /** Site filters as returned in facets[].values[].filter (field:value), at most 10. */
  filters?: string[];
  [key: string]: unknown;
}

export interface MediaMarktCategoryOptions {
  /** A category id (categories[].category_id, a facet's category_id, or a product's categories[].category_id). */
  category_id?: string | number;
  /** A category link of the storefront instead of category_id (one page read; the link decides the market). */
  url?: string;
  /** de (default; Germany), at, nl, be, ch, it (MediaWorld), es, pl, hu or tr. */
  country?: "de" | "at" | "nl" | "be" | "ch" | "it" | "es" | "pl" | "hu" | "tr";
  /** Belgium: nl (default) or fr. Switzerland: de (default), fr or it. Leave out elsewhere. */
  language?: "de" | "fr" | "it" | "nl";
  /** mediamarkt (default) or saturn (Saturn, Germany only: same product ids, its own prices and reviews). */
  site?: "mediamarkt" | "saturn";
  /** relevance (default), price_asc, price_desc, rating, top_sellers or newest. */
  sort?: "relevance" | "price_asc" | "price_desc" | "rating" | "top_sellers" | "newest";
  /** Page (1-30), 12 per page. */
  page?: number;
  [key: string]: unknown;
}

export interface MediaMarktCategoriesOptions {
  /** de (default; Germany), at, nl, be, ch, it (MediaWorld), es, pl, hu or tr. */
  country?: "de" | "at" | "nl" | "be" | "ch" | "it" | "es" | "pl" | "hu" | "tr";
  /** Belgium: nl (default) or fr. Switzerland: de (default), fr or it. Leave out elsewhere. */
  language?: "de" | "fr" | "it" | "nl";
  /** mediamarkt (default) or saturn (Saturn, Germany only: same product ids, its own prices and reviews). */
  site?: "mediamarkt" | "saturn";
  [key: string]: unknown;
}

export interface MediaMarktProductOptions {
  /** A product id (items[].id). */
  product_id?: string | number;
  /** A product link of the storefront instead of product_id (the link decides the market). */
  url?: string;
  /** de (default; Germany), at, nl, be, ch, it (MediaWorld), es, pl, hu or tr. */
  country?: "de" | "at" | "nl" | "be" | "ch" | "it" | "es" | "pl" | "hu" | "tr";
  /** Belgium: nl (default) or fr. Switzerland: de (default), fr or it. Leave out elsewhere. */
  language?: "de" | "fr" | "it" | "nl";
  /** mediamarkt (default) or saturn (Saturn, Germany only: same product ids, its own prices and reviews). */
  site?: "mediamarkt" | "saturn";
  [key: string]: unknown;
}

export interface MediaMarktDealsOptions {
  /** de (default; Germany), at, nl, be, ch, it (MediaWorld), es, pl, hu or tr. */
  country?: "de" | "at" | "nl" | "be" | "ch" | "it" | "es" | "pl" | "hu" | "tr";
  /** Belgium: nl (default) or fr. Switzerland: de (default), fr or it. Leave out elsewhere. */
  language?: "de" | "fr" | "it" | "nl";
  /** mediamarkt (default) or saturn (Saturn, Germany only: same product ids, its own prices and reviews). */
  site?: "mediamarkt" | "saturn";
  /**
   * A campaign page slug (campaign_pages[].campaign_page, collections[].campaign_page) or its link. Default: the
   * storefront's main offers page.
   */
  campaign_page?: string;
  /** A campaign filter value (field wsvCampaign of a listing's facets), with query: that search's campaign products. */
  campaign?: string;
  /** With campaign: the search to filter. */
  query?: string;
  /** relevance (default), price_asc, price_desc, rating, top_sellers or newest. */
  sort?: "relevance" | "price_asc" | "price_desc" | "rating" | "top_sellers" | "newest";
  /** Page (1-30), 12 per page. */
  page?: number;
  /** Brand filter (facets[].values[].label of the brand facet, e.g. APPLE). A brand with a space cannot be applied. */
  brand?: string;
  /**
   * mediamarkt: sold by the store itself; marketplace: partner sellers (refused where the storefront's value has a
   * space: nl, be, ch, it, hu, tr).
   */
  seller?: "mediamarkt" | "marketplace";
  /** true: refurbished products only; false: new only (where the storefront shows the filter). */
  refurbished?: boolean;
  /** Lowest price in the market currency. */
  price_min?: number | string;
  /** Highest price in the market currency. */
  price_max?: number | string;
  /** Site filters as returned in facets[].values[].filter (field:value), at most 10. */
  filters?: string[];
  [key: string]: unknown;
}

export interface MediaMarktBrandOptions {
  /** The brand (as the brand facet writes it, e.g. BOSCH). */
  brand: string;
  /** Filter this search by the brand (a category facet value in filters narrows it to a category). */
  query?: string;
  /** Without query: a brand page path (sub_pages[].brand_page). Default: the brand's main page. */
  brand_page?: string;
  /** de (default; Germany), at, nl, be, ch, it (MediaWorld), es, pl, hu or tr. */
  country?: "de" | "at" | "nl" | "be" | "ch" | "it" | "es" | "pl" | "hu" | "tr";
  /** Belgium: nl (default) or fr. Switzerland: de (default), fr or it. Leave out elsewhere. */
  language?: "de" | "fr" | "it" | "nl";
  /** mediamarkt (default) or saturn (Saturn, Germany only: same product ids, its own prices and reviews). */
  site?: "mediamarkt" | "saturn";
  /** relevance (default), price_asc, price_desc, rating, top_sellers or newest. */
  sort?: "relevance" | "price_asc" | "price_desc" | "rating" | "top_sellers" | "newest";
  /** Page (1-30), 12 per page. */
  page?: number;
  /**
   * mediamarkt: sold by the store itself; marketplace: partner sellers (refused where the storefront's value has a
   * space: nl, be, ch, it, hu, tr).
   */
  seller?: "mediamarkt" | "marketplace";
  /** A campaign filter value (facets[].values[] of field wsvCampaign, e.g. Coupon). */
  campaign?: string;
  /** true: refurbished products only; false: new only (where the storefront shows the filter). */
  refurbished?: boolean;
  /** Lowest price in the market currency. */
  price_min?: number | string;
  /** Highest price in the market currency. */
  price_max?: number | string;
  /** Site filters as returned in facets[].values[].filter (field:value), at most 10. */
  filters?: string[];
  [key: string]: unknown;
}

export interface MediaMarktStoresOptions {
  /** de (default; Germany), at, nl, be, ch, it (MediaWorld), es, pl, hu or tr. */
  country?: "de" | "at" | "nl" | "be" | "ch" | "it" | "es" | "pl" | "hu" | "tr";
  /** Belgium: nl (default) or fr. Switzerland: de (default), fr or it. Leave out elsewhere. */
  language?: "de" | "fr" | "it" | "nl";
  /** mediamarkt (default) or saturn (Saturn, Germany only: same product ids, its own prices and reviews). */
  site?: "mediamarkt" | "saturn";
  [key: string]: unknown;
}

export interface MediaMarktStoreOptions {
  /** A store's link name (stores[].store). */
  store?: string;
  /** A store link of the storefront instead of store. */
  url?: string;
  /** de (default; Germany), at, nl, be, ch, it (MediaWorld), es, pl, hu or tr. */
  country?: "de" | "at" | "nl" | "be" | "ch" | "it" | "es" | "pl" | "hu" | "tr";
  /** Belgium: nl (default) or fr. Switzerland: de (default), fr or it. Leave out elsewhere. */
  language?: "de" | "fr" | "it" | "nl";
  /** mediamarkt (default) or saturn (Saturn, Germany only: same product ids, its own prices and reviews). */
  site?: "mediamarkt" | "saturn";
  [key: string]: unknown;
}

export class MediaMarktNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, timeout = MEDIAMARKT_TIMEOUT): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/mediamarkt/${path}`, options, undefined, timeout);
  }

  /** Search products on MediaMarkt. Costs 1 credit; 2 in Spain (country es or a mediamarkt.es link). */
  async search(options: MediaMarktSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /** A category's product listing on MediaMarkt. Costs 1 credit; 2 in Spain (country es or a mediamarkt.es link). */
  async category(options: MediaMarktCategoryOptions = {}): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * The storefront's category navigation on MediaMarkt. Costs 1 credit; 2 in Spain (country es or a mediamarkt.es
   * link).
   */
  async categories(options: MediaMarktCategoriesOptions = {}): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }

  /** One product on MediaMarkt. Costs 1 credit; 2 in Spain (country es or a mediamarkt.es link). */
  async product(options: MediaMarktProductOptions = {}): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /** Offers on MediaMarkt. Costs 1 credit; 2 in Spain (country es or a mediamarkt.es link). */
  async deals(options: MediaMarktDealsOptions = {}): Promise<Record<string, unknown>> {
    return this.post("deals", options);
  }

  /** A brand's products on MediaMarkt. Costs 1 credit; 2 in Spain (country es or a mediamarkt.es link). */
  async brand(options: MediaMarktBrandOptions): Promise<Record<string, unknown>> {
    return this.post("brand", options);
  }

  /** The store directory of MediaMarkt. Costs 1 credit; 2 in Spain (country es or a mediamarkt.es link). */
  async stores(options: MediaMarktStoresOptions = {}): Promise<Record<string, unknown>> {
    return this.post("stores", options);
  }

  /** One store of MediaMarkt. Costs 1 credit; 2 in Spain (country es or a mediamarkt.es link). */
  async store(options: MediaMarktStoreOptions = {}): Promise<Record<string, unknown>> {
    return this.post("store", options);
  }
}
