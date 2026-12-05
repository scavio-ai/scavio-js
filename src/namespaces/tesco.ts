import type { Scavio } from "../client.js";

// Tesco (the UK's largest supermarket; tesco.com, GBP, and tesco.ie, EUR): 7 endpoints. Every option and its
// doc mirrors the API's own request schema. country gb (default) or ie; a tesco.ie link answers for ie. Scavio
// fetches the public Tesco page on request and returns what the page shows. Prices are the national online price
// per market; Clubcard Prices and offer texts are returned as shown by Tesco, with their dates. product carries
// the 10 most recent reviews (no reviewer names). Not available: store or postcode prices, search suggestions,
// delivery slots. Credits: 2 per call in gb, 1 in ie. The server enforces the value rules and the one-of rules
// (product: product_id or url; offer: promotion_id or url). Every call raises the request timeout to
// TESCO_TIMEOUT and never lowers a longer client timeout. Failed calls and refused inputs are not charged; a
// not-found is charged.

/** Minimum request timeout (ms) for every tesco call. */
export const TESCO_TIMEOUT = 120_000;

/** gb (tesco.com, GBP, default; 2 credits a call) or ie (tesco.ie, EUR; 1 credit a call). */
export type TescoCountry = "gb" | "ie";
/** relevance (default), price_asc or price_desc (the shop's own three orders). */
export type TescoSort = "relevance" | "price_asc" | "price_desc";

interface TescoMarket {
  country?: TescoCountry;
  [key: string]: unknown;
}

export interface TescoSearchOptions extends TescoMarket {
  /** Search text, as typed in the shop's search box, e.g. "semi skimmed milk". */
  query: string;
  /** Page (1-400); total_pages says how deep the list goes. */
  page?: number;
  sort?: TescoSort;
  /** Products per page: 24 (default) or 48. */
  count?: 24 | 48;
}

export interface TescoProductOptions extends TescoMarket {
  /** A Tesco product id (items[].product_id, e.g. "254656543"). Send product_id or url. */
  product_id?: string | number;
  /** Or a product link: https://www.tesco.com/shop/en-GB/products/<id> (tesco.ie: /shop/en-IE/products/<id>). */
  url?: string;
}

export interface TescoCategoryOptions extends TescoMarket {
  /** A browse path (e.g. "groceries-and-essentials/fresh-food/milk-butter-and-eggs") or a tesco.com / tesco.ie browse link. */
  category: string;
  /** Page (1-400). */
  page?: number;
  sort?: TescoSort;
}

export interface TescoCategoriesOptions extends TescoMarket {
  /** A browse path to list the level under it (default: groceries-and-essentials in gb, fresh-food in ie). */
  category?: string;
}

export interface TescoOffersOptions extends TescoMarket {
  /** Page (1-400), 24 a page. */
  page?: number;
  /** true: keep the rows of the page that carry a Clubcard Price offer. */
  clubcard_only?: boolean;
}

export interface TescoOfferOptions extends TescoMarket {
  /** A Tesco promotion id (items[].promotions[].promotion_id, e.g. "103531952"). Send promotion_id or url. */
  promotion_id?: string | number;
  /** Or a promotion link: https://www.tesco.com/shop/en-GB/promotions/<id>. */
  url?: string;
  /** Page (1-400). */
  page?: number;
}

export interface TescoStoresOptions extends TescoMarket {
  /** A postcode, Eircode or town (e.g. "M1 1AE", "Leeds"; in ie: "D02", "Cork"). */
  query: string;
  /** Search radius in miles, 1 to 50 (default 10). */
  radius?: number;
  /** Stores to skip (10 per answer): 0, 10, 20... up to 490. */
  offset?: number;
}

export class TescoNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/tesco/${path}`, options, undefined, TESCO_TIMEOUT);
  }

  /** Search Tesco groceries (tesco.com or tesco.ie), with each row's offers and Clubcard Prices as shown by Tesco. Costs 2 credits in gb, 1 in ie. */
  async search(options: TescoSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One Tesco product in full: price, Clubcard Price with its dates, ingredients, allergens, nutrition and the 10
   * most recent reviews. Costs 2 credits in gb, 1 in ie.
   */
  async product(options: TescoProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /** One Tesco category's products by browse path or link, with sort and paging. Costs 2 credits in gb, 1 in ie. */
  async category(options: TescoCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /** The Tesco category tree one level at a time, with the shop's product count in each. Costs 2 credits in gb, 1 in ie. */
  async categories(options: TescoCategoriesOptions = {}): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }

  /** Every product on offer in the Tesco shop, 24 a page, with each offer's text and dates. Costs 2 credits in gb, 1 in ie. */
  async offers(options: TescoOffersOptions = {}): Promise<Record<string, unknown>> {
    return this.post("offers", options);
  }

  /** The products in one Tesco promotion, by promotion id or link. Costs 2 credits in gb, 1 in ie. */
  async offer(options: TescoOfferOptions): Promise<Record<string, unknown>> {
    return this.post("offer", options);
  }

  /** Tesco stores near a postcode, Eircode or town, 10 per answer, with hours and services. Costs 2 credits in gb, 1 in ie. */
  async stores(options: TescoStoresOptions): Promise<Record<string, unknown>> {
    return this.post("stores", options);
  }
}
