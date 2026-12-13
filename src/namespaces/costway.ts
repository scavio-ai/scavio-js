import type { Scavio } from "../client.js";

// Costway (the online home, furniture, appliance and outdoor store, 2 endpoints). Every option and its doc mirrors the
// API's own request schema; Scavio fetches the public page on request. Costway (the online home, furniture, appliance
// and outdoor store): costway.com for the United States, prices in USD, and costway.ca for Canada, prices in CAD.
// Two markets via country: us (the default) and ca, each with the site's own listings and prices. Prices are as shown
// on Costway: the price, the compare figure the site prints next to it ("Comp. Value" on costway.com) and the saving
// line as printed. Savings are never computed. 48 items a page on costway.com, 36 on costway.ca, up to 200 pages; the
// site prints no result count, so pages is the last page number its pagination shows. No filters. Review texts are
// not returned. Every method raises the request timeout to COSTWAY_TIMEOUT; a longer client timeout is never lowered.
// Credits: 1 per call. Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every costway method (usually 2 to 9 s; allow 45 s). */
export const COSTWAY_TIMEOUT = 45_000;

/** us (the default: costway.com, prices in USD) or ca (costway.ca, prices in CAD). */
export type CostwayCountry = "us" | "ca";

/** One of relevance, price_asc, price_desc, rating, best_sellers (default relevance, the site's own order). */
export type CostwaySort = "relevance" | "price_asc" | "price_desc" | "rating" | "best_sellers";

export interface CostwaySearchOptions {
  /**
   * Keywords, as typed in the site's search box: a kind of item, a room, a material or a product name (e.g. office
   * chair; up to 150 characters).
   */
  query: string;
  /** 1 (the default) to 200; 48 items a page on costway.com, 36 on costway.ca. */
  page?: number;
  /** One of relevance, price_asc, price_desc, rating, best_sellers (default relevance, the site's own order). */
  sort?: CostwaySort;
  /** us (the default: costway.com, prices in USD) or ca (costway.ca, prices in CAD). */
  country?: CostwayCountry;
  [key: string]: unknown;
}

/** Send url or path. */
export interface CostwayProductOptions {
  /**
   * A Costway product link as items[].url gives it (costway.com or costway.ca; the link sets the market), e.g.
   * https://www.costway.com/criss-cross-home-office-chair-with-airbag-lumbar-support.html. Send url or path.
   */
  url?: string;
  /**
   * The product link's page name (<name>.html), with country, e.g.
   * criss-cross-home-office-chair-with-airbag-lumbar-support.html. Send url or path.
   */
  path?: string;
  /**
   * us (the default: costway.com, prices in USD) or ca (costway.ca, prices in CAD). A Costway link sets it by itself;
   * a different country beside a link is refused.
   */
  country?: CostwayCountry;
  [key: string]: unknown;
}

export class CostwayNamespace {
  constructor(private client: Scavio) {}

  private post(endpoint: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/costway/${endpoint}`, options, undefined, COSTWAY_TIMEOUT);
  }

  /**
   * Search Costway by keywords (sofa, office chair, mini fridge, patio set): every item the results page lists (48 a
   * page on costway.com, 36 on costway.ca) with its name, price, the compare figure and saving line where the card
   * prints them (compare_price, compare_label, save_text), its tags (Clearance, New Arrivals, Bestseller), the offer
   * line, the stock line as shown (low stock, out of stock), the "sold recently" line, free shipping and 2-Day
   * Delivery flags, colour and size counts and the review count, sorted by relevance, price, rating or best sellers;
   * pages, count and has_next_page. A search that matches nothing is an empty answer (charged); a page past the last
   * is a charged 404. Usually 2 to 9 s; allow 45 s. Costs 1 credit.
   */
  async search(options: CostwaySearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One Costway item by link or page name: name, sku, item number, brand, the price, compare figure and saving line
   * as shown, the sale label (e.g. Clearance), the coupon line, availability, rating and review count, shipping terms
   * (free shipping, handling and transit days) and return terms, the option selectors (colour, set or size) with the
   * values offered, the Specifications table (dimensions, materials, weight capacity, package contents), the category
   * path and the main image. An unknown item is a charged 404. Usually 2 to 9 s; allow 45 s. Costs 1 credit.
   */
  async product(options: CostwayProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }
}
