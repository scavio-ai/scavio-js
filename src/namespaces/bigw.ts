import type { Scavio } from "../client.js";

// Big W (bigw.com.au, the Australian discount department store chain; AUD): 10 endpoints. Every option and its doc
// mirrors the API's own request schema; Scavio fetches the public page on request. Was prices, was dates, savings
// and labels are returned as shown by Big W; store_stock gives in, low or out of stock (no unit counts). The server
// enforces the value rules and the one-of rules. Every call raises the request timeout to BIGW_TIMEOUT
// (BIGW_SLOW_TIMEOUT on the slow endpoints) and never lowers a longer client timeout. Failed calls and refused
// inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every bigw call except the slow ones. */
export const BIGW_TIMEOUT = 120_000;
/** Minimum request timeout (ms) for product, categories, storeStock. */
export const BIGW_SLOW_TIMEOUT = 180_000;

export interface BigWSearchOptions {
  /** Keywords, as typed in the Big W search box. */
  query: string;
  /** Page (1-42), 48 items per page; Big W lists up to 2,000 results per listing. */
  page?: number;
  /** relevance (default), name_asc, name_desc, price_asc, price_desc or newest. */
  sort?: "relevance" | "name_asc" | "name_desc" | "price_asc" | "price_desc" | "newest";
  /** true: restrict to items Big W shows as in stock. */
  in_stock?: boolean;
  /** Restrict to this category (categories[].category_id, e.g. 6412118). */
  category_id?: string | number;
  /** Restrict to this brand, as Big W lists it (items[].brand, e.g. Breville; any case). */
  brand?: string;
  /**
   * A deal filter: clearance, price_drop, big_deal, lowest_7_days, lowest_14_days, new or special (Big W's own deal
   * labels).
   */
  deal?: "clearance" | "price_drop" | "big_deal" | "lowest_7_days" | "lowest_14_days" | "new" | "special";
  /** big_w (sold by Big W) or marketplace (sold by a marketplace seller). */
  sold_by?: "big_w" | "marketplace";
  [key: string]: unknown;
}

export interface BigWSuggestionsOptions {
  /** The start of a search, as typed. */
  query: string;
  [key: string]: unknown;
}

export interface BigWProductOptions {
  /** A Big W product code (items[].code, e.g. 6000502, or a colour group such as 1822801-blossom). */
  code?: string | number;
  /** A bigw.com.au product link (https://www.bigw.com.au/product/<name>/p/<code>), instead of code. */
  url?: string;
  /** NAT (national, default) or a state / territory: NSW, VIC, QLD, WA, SA, TAS, ACT, NT. */
  state?: "NAT" | "NSW" | "VIC" | "QLD" | "WA" | "SA" | "TAS" | "ACT" | "NT";
  [key: string]: unknown;
}

export interface BigWPricesOptions {
  /** 1 to 150 Big W product codes (items[].code). */
  codes: Array<string | number>;
  /** NAT (national, default) or a state / territory: NSW, VIC, QLD, WA, SA, TAS, ACT, NT. */
  state?: "NAT" | "NSW" | "VIC" | "QLD" | "WA" | "SA" | "TAS" | "ACT" | "NT";
  [key: string]: unknown;
}

export interface BigWCategoryOptions {
  /**
   * A Big W category id (categories[].category_id, e.g. 6412118 PS5) or a bigw.com.au category link (.../c/6412118).
   */
  category_id: string | number;
  /** Page (1-42), 48 items per page; Big W lists up to 2,000 results per listing. */
  page?: number;
  /** relevance (default), name_asc, name_desc, price_asc, price_desc or newest. */
  sort?: "relevance" | "name_asc" | "name_desc" | "price_asc" | "price_desc" | "newest";
  /** true: restrict to items Big W shows as in stock. */
  in_stock?: boolean;
  /** Restrict to this brand, as Big W lists it (items[].brand, e.g. Breville; any case). */
  brand?: string;
  /**
   * A deal filter: clearance, price_drop, big_deal, lowest_7_days, lowest_14_days, new or special (Big W's own deal
   * labels).
   */
  deal?: "clearance" | "price_drop" | "big_deal" | "lowest_7_days" | "lowest_14_days" | "new" | "special";
  /** big_w (sold by Big W) or marketplace (sold by a marketplace seller). */
  sold_by?: "big_w" | "marketplace";
  [key: string]: unknown;
}

export interface BigWCategoriesOptions {
  /** A category id: that category and its subcategories. Without it: the whole tree. */
  category_id?: string | number;
  [key: string]: unknown;
}

export interface BigWBrandOptions {
  /** A brand name as Big W lists it (items[].brand or the brand facet, e.g. Breville, LEGO; any case). */
  brand: string;
  /** Page (1-42), 48 items per page; Big W lists up to 2,000 results per listing. */
  page?: number;
  /** relevance (default), name_asc, name_desc, price_asc, price_desc or newest. */
  sort?: "relevance" | "name_asc" | "name_desc" | "price_asc" | "price_desc" | "newest";
  /** true: restrict to items Big W shows as in stock. */
  in_stock?: boolean;
  /** Restrict to this category (categories[].category_id, e.g. 6412118). */
  category_id?: string | number;
  /**
   * A deal filter: clearance, price_drop, big_deal, lowest_7_days, lowest_14_days, new or special (Big W's own deal
   * labels).
   */
  deal?: "clearance" | "price_drop" | "big_deal" | "lowest_7_days" | "lowest_14_days" | "new" | "special";
  /** big_w (sold by Big W) or marketplace (sold by a marketplace seller). */
  sold_by?: "big_w" | "marketplace";
  [key: string]: unknown;
}

export interface BigWDealsOptions {
  /**
   * clearance (Clearance), price_drop (Price Drop), big_deal (Big Deal), lowest_7_days (Lowest price in 7 days),
   * lowest_14_days (Lowest price in 14 days), new (New) or special (Special): Big W's own deal labels.
   */
  type: "clearance" | "price_drop" | "big_deal" | "lowest_7_days" | "lowest_14_days" | "new" | "special";
  /** Page (1-42), 48 items per page; Big W lists up to 2,000 results per listing. */
  page?: number;
  /** relevance (default), name_asc, name_desc, price_asc, price_desc or newest. */
  sort?: "relevance" | "name_asc" | "name_desc" | "price_asc" | "price_desc" | "newest";
  /** true: restrict to items Big W shows as in stock. */
  in_stock?: boolean;
  /** Restrict to this category (categories[].category_id, e.g. 6412118). */
  category_id?: string | number;
  /** Restrict to this brand, as Big W lists it (items[].brand, e.g. Breville; any case). */
  brand?: string;
  /** big_w (sold by Big W) or marketplace (sold by a marketplace seller). */
  sold_by?: "big_w" | "marketplace";
  [key: string]: unknown;
}

export interface BigWStoresOptions {
  /** A 4-digit Australian postcode. */
  postcode?: string | number;
  /** An Australian suburb name, instead of postcode. */
  suburb?: string;
  /** Latitude, with longitude, instead of postcode. */
  latitude?: number;
  /** Longitude, with latitude. */
  longitude?: number;
  /** How many stores (1-50, default 10). */
  max?: number;
  [key: string]: unknown;
}

export interface BigWStoreStockOptions {
  /** A Big W product code (items[].code). */
  code: string | number;
  /** 1 to 10 Big W store ids (stores[].store_id, e.g. 0130). */
  store_id: string | number | Array<string | number>;
  /** A 4-digit Australian postcode: adds the delivery options and estimates for it. */
  delivery_postcode?: string | number;
  /**
   * The suburb of delivery_postcode. Without it, the suburb Big W lists at the top for the postcode is used (3 credits
   * instead of 2).
   */
  delivery_suburb?: string;
  [key: string]: unknown;
}

export class BigWNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, timeout = BIGW_TIMEOUT): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/bigw/${path}`, options, undefined, timeout);
  }

  /**
   * Search Big W (bigw.com.au, the Australian discount department store chain; Australian stores, AUD; Big W has no
   * New Zealand site). Costs 1 credit.
   */
  async search(options: BigWSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /** The search suggestions Big W shows for the start of a search. Costs 1 credit. */
  async suggestions(options: BigWSuggestionsOptions): Promise<Record<string, unknown>> {
    return this.post("suggestions", options);
  }

  /**
   * One Big W product by code or product link. Costs 2 credits; 1 when the product page does not answer and just the
   * price fields are returned (page_read false), and 1 for a not-found.
   */
  async product(options: BigWProductOptions = {}): Promise<Record<string, unknown>> {
    return this.post("product", options, BIGW_SLOW_TIMEOUT);
  }

  /** Prices of up to 150 Big W products in one call, national or for one state / territory. Costs 1 credit. */
  async prices(options: BigWPricesOptions): Promise<Record<string, unknown>> {
    return this.post("prices", options);
  }

  /**
   * One Big W category's products by category id, 48 per page, with sort and filters (in_stock, brand, deal, sold_by).
   * Costs 1 credit.
   */
  async category(options: BigWCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /** Big W's category tree as the site's navigation lists it. Costs 1 credit. */
  async categories(options: BigWCategoriesOptions = {}): Promise<Record<string, unknown>> {
    return this.post("categories", options, BIGW_SLOW_TIMEOUT);
  }

  /**
   * One brand's products at Big W, 48 per page, with sort and filters (in_stock, category_id, deal, sold_by). Costs 1
   * credit.
   */
  async brand(options: BigWBrandOptions): Promise<Record<string, unknown>> {
    return this.post("brand", options);
  }

  /** Big W products under one of its deal labels, 48 per page. Costs 1 credit. */
  async deals(options: BigWDealsOptions): Promise<Record<string, unknown>> {
    return this.post("deals", options);
  }

  /**
   * The Big W stores nearest an Australian postcode, suburb or point (up to 50), sorted by distance. Costs 1 credit.
   */
  async stores(options: BigWStoresOptions = {}): Promise<Record<string, unknown>> {
    return this.post("stores", options);
  }

  /**
   * Whether one Big W product is in stock at up to 10 stores, with pickup and, for a delivery postcode, the delivery
   * options and estimates, as the product page shows them. Costs 2 credits; 3 with a delivery_postcode and no
   * delivery_suburb (the suburb is looked up first).
   */
  async storeStock(options: BigWStoreStockOptions): Promise<Record<string, unknown>> {
    return this.post("store-stock", options, BIGW_SLOW_TIMEOUT);
  }
}
