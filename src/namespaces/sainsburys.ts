import type { Scavio } from "../client.js";

// Sainsbury's (one of the UK's largest supermarket chains; sainsburys.co.uk online groceries, GBP): 9 endpoints,
// 1 credit each. Every option and its doc mirrors the API's own request schema. Prices are the national online
// price; Nectar Prices (with the non-Nectar price, start and end), was prices and offers are returned as shown by
// Sainsbury's. stores takes a latitude and longitude (the locator takes a point, not a postcode). Not available:
// store or postcode prices, search suggestions, store stock and delivery slots. The server enforces the value
// rules and the one-of rules (product and reviews: url, slug or product_uid; offers: promotion_id, query or
// category; store: code or url). Every call raises the request timeout to SAINSBURYS_TIMEOUT and never lowers a
// longer client timeout. Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every sainsburys call. */
export const SAINSBURYS_TIMEOUT = 120_000;

/** relevance (default), price_asc, price_desc or rating (the site's own four orders). */
export type SainsburysSort = "relevance" | "price_asc" | "price_desc" | "rating";

interface SainsburysPaged {
  /** Page (1-200); total_pages says how deep the list goes. */
  page?: number;
  /** Products per page: 30 (default), 60 or 90. */
  page_size?: 30 | 60 | 90;
  sort?: SainsburysSort;
  [key: string]: unknown;
}

interface SainsburysProductRef {
  /** A product link: https://www.sainsburys.co.uk/gol-ui/product/<slug>. Send one of url, slug or product_uid. */
  url?: string;
  /** Or the product link's last part (items[].slug). */
  slug?: string;
  /** Or a Sainsbury's product id (items[].product_uid, e.g. 357937). */
  product_uid?: string | number;
  [key: string]: unknown;
}

export interface SainsburysSearchOptions extends SainsburysPaged {
  /** Search text, as typed in the site's search box, e.g. "semi skimmed milk". */
  query: string;
  /** Keep one brand, as the Brand facet lists it (e.g. "Warburtons"). */
  brand?: string;
  /** true: products on offer (the site's Offers & Nectar Prices filter). */
  offers_only?: boolean;
}

export type SainsburysProductOptions = SainsburysProductRef;

export interface SainsburysReviewsOptions extends SainsburysProductRef {
  /** Review page (1-1000, 10 a page, newest at the top). */
  page?: number;
}

export interface SainsburysCategoryOptions extends SainsburysPaged {
  /** A category id (e.g. "1019342" for Fresh milk) or a category link ending in /c:<id>. */
  category: string;
}

export interface SainsburysOffersOptions extends SainsburysPaged {
  /** One offer's product list: a promotion id (e.g. "10779119") or its /gol-ui/promo-lister/<id> link. Send one of promotion_id, query or category. */
  promotion_id?: string;
  /** Or: the products on offer for a search. */
  query?: string;
  /** Or: the products on offer in a category (category id or link). */
  category?: string;
  /** true: keep the rows with a Nectar Price or a Nectar offer. */
  nectar_only?: boolean;
}

export interface SainsburysStoresOptions {
  /** Latitude of the point to search from (in the UK, 49 to 61). */
  lat: number;
  /** Longitude of the point to search from (in the UK, -9 to 2.5). */
  lng: number;
  /** Page of 25 stores (1-60). */
  page?: number;
  [key: string]: unknown;
}

export interface SainsburysStoreOptions {
  /** A store code (stores[].code), 4 digits with its leading zeros, e.g. "0009". Send code or url. */
  code?: string;
  /** Or a store link: https://stores.sainsburys.co.uk/<code>/<name>. */
  url?: string;
  [key: string]: unknown;
}

export class SainsburysNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/sainsburys/${path}`, options, undefined, SAINSBURYS_TIMEOUT);
  }

  /**
   * Search Sainsbury's groceries with four sorts, a brand filter and an offers filter; Nectar Prices as shown by
   * Sainsbury's. Scavio fetches the public Sainsbury's page on request. Costs 1 credit.
   */
  async search(options: SainsburysSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /** One Sainsbury's product in full: price, Nectar Price with its dates, ingredients, allergy advice and nutrition. Costs 1 credit. */
  async product(options: SainsburysProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /** One Sainsbury's product's reviews, 10 a page, newest at the top; no reviewer names. Costs 1 credit. */
  async reviews(options: SainsburysReviewsOptions): Promise<Record<string, unknown>> {
    return this.post("reviews", options);
  }

  /** The whole Sainsbury's grocery category tree. Costs 1 credit. */
  async categories(options: Record<string, unknown> = {}): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }

  /** One Sainsbury's category's products by category id or link, with sort and paging. Costs 1 credit. */
  async category(options: SainsburysCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /** Sainsbury's offers: one multibuy's product list by promotion id, or the products on offer for a query or a category. Costs 1 credit. */
  async offers(options: SainsburysOffersOptions): Promise<Record<string, unknown>> {
    return this.post("offers", options);
  }

  /** Sainsbury's supermarkets and Local stores within 15 miles of a latitude and longitude, 25 a page. Costs 1 credit. */
  async stores(options: SainsburysStoresOptions): Promise<Record<string, unknown>> {
    return this.post("stores", options);
  }

  /** One Sainsbury's store in full by code or link, with hours, facilities and the services inside it. Costs 1 credit. */
  async store(options: SainsburysStoreOptions): Promise<Record<string, unknown>> {
    return this.post("store", options);
  }

  /** The searches the Sainsbury's site lists as trending now. Costs 1 credit. */
  async trending(options: Record<string, unknown> = {}): Promise<Record<string, unknown>> {
    return this.post("trending", options);
  }
}
