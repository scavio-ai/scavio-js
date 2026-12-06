import type { Scavio } from "../client.js";

// Party City (partycity.com; 9 endpoints). Party City today is partycity.com: an online store, US only, prices in
// USD, with pickup at franchise stores and Party City at Staples locations. Every option and its doc mirrors the
// API's own request schema; Scavio fetches the public page on request. Prices and compare_at_price (the store's own
// struck-through price) are as shown by Party City; available is the online availability as shown (no unit counts).
// Store pickup lists the franchise stores the site shows for one variant, with no unit counts or store prices.
// Reviews never name who wrote them. Credits: 1 per call. The server enforces the value rules and the one-of rules
// (product and reviews handle or url; pickup variant_id, or handle / url with an optional sku; stores zip, state or
// url). Every call raises the request timeout to PARTYCITY_TIMEOUT and never lowers a longer client timeout. Failed
// calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every partycity call (collection products, stores and reviews answer in up to 15, 15 and 40 s). */
export const PARTYCITY_TIMEOUT = 180_000;

/** Search order: relevance (default), price_asc or price_desc. */
export type PartycitySearchSort = "relevance" | "price_asc" | "price_desc";

/** Collection order (the site's own collection page in that order). */
export type PartycityCollectionSort =
  | "manual"
  | "best-selling"
  | "title-ascending"
  | "title-descending"
  | "price-ascending"
  | "price-descending"
  | "created-ascending"
  | "created-descending";

export interface PartycitySearchOptions {
  /** Keywords, as typed in Party City's search box. */
  query: string;
  /** Page (1-42), 24 per page. */
  page?: number;
  /** relevance (default), price_asc or price_desc. */
  sort?: PartycitySearchSort;
  /** true: only products the site shows as in stock online. */
  in_stock?: boolean;
  /**
   * Facet filters as facet key to one value or up to 5 values, keys and values from facets[] of an answer (occasion,
   * themes, characters, birthday_themes, milestone_birthday, holidays, guest_count, balloons_by_type,
   * product_category, product_type, gender, sport, accessories, color, material). Up to 6 keys.
   */
  filters?: Record<string, string | string[]>;
  [key: string]: unknown;
}

export interface PartycitySuggestionsOptions {
  /** What has been typed so far. */
  query: string;
  /** Suggestions per type (1-10, default 10). */
  limit?: number;
  [key: string]: unknown;
}

export interface PartycityProductOptions {
  /** A product handle, as in its link (/products/<handle>): products[].handle of search. */
  handle?: string;
  /** Or a Party City product link, e.g. https://www.partycity.com/products/modern-birthday-latex-balloons-15ct. */
  url?: string;
  [key: string]: unknown;
}

export interface PartycityCollectionsOptions {
  /** Page (1+). */
  page?: number;
  /** Collections per page (1-250, default 250: every collection in one answer). */
  limit?: number;
  [key: string]: unknown;
}

export interface PartycityCollectionProductsOptions {
  /** A collection handle: collections[].handle, or /collections/<handle> in a link. */
  handle: string;
  /**
   * Order: manual, best-selling, title-ascending, title-descending, price-ascending, price-descending,
   * created-ascending, created-descending. Without sort: the collection's default order with limit per page.
   */
  sort?: PartycityCollectionSort;
  /** Page (1+). */
  page?: number;
  /** Without sort: rows per page (1-250, default 50). With sort the site's own page size applies (36 when measured). */
  limit?: number;
  [key: string]: unknown;
}

export interface PartycityPickupOptions {
  /** A variant id: product variants[].id, or search products[].variant_id. */
  variant_id?: string;
  /** Or a product handle (with sku to pick a variant; default the first variant). */
  handle?: string;
  /** Or a Party City product link, e.g. https://www.partycity.com/products/modern-birthday-latex-balloons-15ct. */
  url?: string;
  /** With handle or url: the variant's sku (product variants[].sku). */
  sku?: string;
  [key: string]: unknown;
}

export interface PartycityStoresOptions {
  /** A 5-digit US ZIP code: locations of the nearest locator cities in the ZIP's state. */
  zip?: string;
  /** With zip: miles, 10, 25, 50 (default) or 100. */
  radius?: 10 | 25 | 50 | 100;
  /** Or a 2-letter US state: its cities. */
  state?: string;
  /** With state: one city's locations, e.g. Dallas. */
  city?: string;
  /** Or a store locator state, city or store page, e.g. https://stores.partycity.com/us/tx/dallas/. */
  url?: string;
  [key: string]: unknown;
}

export interface PartycityReviewsOptions {
  /** A product handle, as in its link (/products/<handle>): products[].handle of search. */
  handle?: string;
  /** Or a Party City product link, e.g. https://www.partycity.com/products/modern-birthday-latex-balloons-15ct. */
  url?: string;
  [key: string]: unknown;
}

export interface PartycityDealsOptions {
  [key: string]: unknown;
}

export class PartycityNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, timeout = PARTYCITY_TIMEOUT): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/partycity/${path}`, options, undefined, timeout);
  }

  /**
   * Party City's product search, 24 per page, sorted by relevance or price, with in_stock and facet filters
   * (occasion, themes, characters, color, material and more, from facets); products with price as shown by Party
   * City, the total as the site states it and facets. The search reaches about the first 1,000 results. Costs 1
   * credit.
   */
  async search(options: PartycitySearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /** The search box's suggestions: products, collections and suggested queries. Costs 1 credit. */
  async suggestions(options: PartycitySuggestionsOptions): Promise<Record<string, unknown>> {
    return this.post("suggestions", options);
  }

  /**
   * One product by handle or url with every variant: sku (Party City's item number), barcode (the UPC where listed),
   * price, compare_at_price and online availability. Not included: franchise store prices and per-store stock. An
   * unknown handle is a charged 404. Costs 1 credit.
   */
  async product(options: PartycityProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * Party City's published collections (categories, themes, occasions, characters) with their product counts. Costs 1
   * credit.
   */
  async collections(options: PartycityCollectionsOptions = {}): Promise<Record<string, unknown>> {
    return this.post("collections", options);
  }

  /**
   * One collection's products by handle: the collection's default order up to 250 per page, or with sort the site's
   * own collection page in that order (36 per page when measured). An unknown collection is a charged 404. Costs 1
   * credit.
   */
  async collectionProducts(options: PartycityCollectionProductsOptions): Promise<Record<string, unknown>> {
    return this.post("collection-products", options);
  }

  /**
   * Store pickup for one variant (variant_id, or a product handle / url with sku): the franchise stores Party City
   * lists for pickup with the site's own availability text, address and business phone. No unit counts or store
   * prices. An unknown variant or product is a charged 404. Costs 1 credit.
   */
  async pickup(options: PartycityPickupOptions): Promise<Record<string, unknown>> {
    return this.post("pickup", options);
  }

  /**
   * Locations from Party City's store locator (Party City at Staples shop-in-shops and franchise stores) by zip (the
   * nearest locator cities in the ZIP's state within radius), by state (its cities) or by state and city / a locator
   * link, with address, business phone, weekly hours and services. An unknown state or city is a charged 404. Costs
   * 1 credit.
   */
  async stores(options: PartycityStoresOptions): Promise<Record<string, unknown>> {
    return this.post("stores", options);
  }

  /**
   * A product's rating summary and its first 5 reviews (newest first); first page only. No reviewer names, locations
   * or photos. An unknown handle is a charged 404. Costs 1 credit.
   */
  async reviews(options: PartycityReviewsOptions): Promise<Record<string, unknown>> {
    return this.post("reviews", options);
  }

  /**
   * Party City's current promotions from its coupons and deals page, each with its terms and dates in the site's own
   * words. Costs 1 credit.
   */
  async deals(options: PartycityDealsOptions = {}): Promise<Record<string, unknown>> {
    return this.post("deals", options);
  }
}
