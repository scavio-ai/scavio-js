import type { Scavio } from "../client.js";

// Jumbo Supermarkten (jumbo.com online groceries; the Netherlands, EUR): 8 endpoints. Every option and its doc
// mirrors the API's own request schema; Scavio fetches the public page on request. Offer prices are returned as
// shown by Jumbo. The server enforces the value rules and the one-of rules. Every call raises the request timeout
// to JUMBO_TIMEOUT and never lowers a longer client timeout. Failed calls and refused inputs are not charged; a
// not-found is charged.

/** Minimum request timeout (ms) for every jumbo call. */
export const JUMBO_TIMEOUT = 180_000;

export interface JumboSearchOptions {
  /** Search text, as typed in the shop's search box (Dutch product names work best). */
  query: string;
  /**
   * Narrow the search to one category path (facets key category, values[].apply.category, e.g. zuivel,-boter-en-
   * eieren).
   */
  category?: string;
  /** One brand, as the brand facet returns it (facets key Merken, values[].apply.brand). */
  brand?: string;
  /** true: the products the shop lists as on offer (its Aanbiedingen filter). */
  on_offer?: boolean;
  /**
   * Up to 10 attribute filters as the facets return them ("Group:Value", values[].apply.filters), e.g.
   * Dieetvoorkeur:Biologisch or Lactosevrije melk:Ja. Values of one group widen the list; different groups narrow it.
   */
  filters?: string[];
  /**
   * popularity (default), price_asc, price_desc or unit_price_asc (price per kg / l / piece, low to high): the shop's
   * own four orders.
   */
  sort?: "popularity" | "price_asc" | "price_desc" | "unit_price_asc";
  /** Page (default 1), 24 products a page; total_pages says how deep the list goes. */
  page?: number;
  [key: string]: unknown;
}

export interface JumboProductOptions {
  /** A Jumbo sku (items[].sku: digits then letters, e.g. 293407STK). */
  sku?: string;
  /** Or a product link: https://www.jumbo.com/producten/<name>-<sku>. */
  url?: string;
  [key: string]: unknown;
}

export interface JumboOffersOptions {
  [key: string]: unknown;
}

export interface JumboOfferOptions {
  /** A Jumbo promotion id (offers promotions[].promotion_id, e.g. 3024022 or wa49_rollade). */
  promotion_id?: string | number;
  /** Or an offer link: https://www.jumbo.com/aanbiedingen/<name>/<id>. */
  url?: string;
  [key: string]: unknown;
}

export interface JumboCategoriesOptions {
  /** A category path to list the level under it (default: the top level). */
  category?: string;
  [key: string]: unknown;
}

export interface JumboCategoryOptions {
  /**
   * A category path (categories subcategories[].category, e.g. koffie-en-thee or koffie-en-thee/koffiebonen) or a
   * jumbo.com/producten/... category link.
   */
  category: string;
  /** One brand, as the brand facet returns it (facets key Merken, values[].apply.brand). */
  brand?: string;
  /** true: the products the shop lists as on offer (its Aanbiedingen filter). */
  on_offer?: boolean;
  /**
   * Up to 10 attribute filters as the facets return them ("Group:Value", values[].apply.filters), e.g.
   * Dieetvoorkeur:Biologisch or Lactosevrije melk:Ja. Values of one group widen the list; different groups narrow it.
   */
  filters?: string[];
  /**
   * popularity (default), price_asc, price_desc or unit_price_asc (price per kg / l / piece, low to high): the shop's
   * own four orders.
   */
  sort?: "popularity" | "price_asc" | "price_desc" | "unit_price_asc";
  /** Page (default 1), 24 products a page; total_pages says how deep the list goes. */
  page?: number;
  [key: string]: unknown;
}

export interface JumboStoresOptions {
  /** A Dutch town or city (e.g. Eindhoven, Den Haag, Utrecht) or a jumbo.com/winkel/<city> link. */
  city: string;
  [key: string]: unknown;
}

export interface JumboStoreOptions {
  /** A Jumbo store id (stores[].store_id). */
  store_id?: string | number;
  /**
   * Or the store's link with its store id (stores[].store_page:
   * https://www.jumbo.com/winkel/<city>/<store>?storeId=<id>).
   */
  url?: string;
  [key: string]: unknown;
}

export class JumboNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, timeout = JUMBO_TIMEOUT): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/jumbo/${path}`, options, undefined, timeout);
  }

  /** Search Jumbo Supermarkten online groceries. Costs 1 credit. */
  async search(options: JumboSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /** One Jumbo product in full, by sku or link. Costs 1 credit. */
  async product(options: JumboProductOptions = {}): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /** Jumbo's current offers, as the offers page shows them. Costs 1 credit. */
  async offers(options: JumboOffersOptions = {}): Promise<Record<string, unknown>> {
    return this.post("offers", options);
  }

  /**
   * The products in one Jumbo promotion (e.g. Campina, Optimel en Vifit: 10% korting), by promotion id or link. Costs
   * 1 credit.
   */
  async offer(options: JumboOfferOptions = {}): Promise<Record<string, unknown>> {
    return this.post("offer", options);
  }

  /** The Jumbo category tree one level at a time. Costs 1 credit. */
  async categories(options: JumboCategoriesOptions = {}): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }

  /**
   * One Jumbo category's products by category path or link, with brand, on_offer and attribute filters, sort and
   * paging. Costs 1 credit.
   */
  async category(options: JumboCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /** Jumbo stores within 10 km of a Dutch town or city centre, as Jumbo's city page lists them. Costs 1 credit. */
  async stores(options: JumboStoresOptions): Promise<Record<string, unknown>> {
    return this.post("stores", options);
  }

  /** One Jumbo store by store id or link. Costs 1 credit. */
  async store(options: JumboStoreOptions = {}): Promise<Record<string, unknown>> {
    return this.post("store", options);
  }
}
