import type { Scavio } from "../client.js";

// Albertsons Companies grocery banners (Safeway, Vons, Pavilions, Albertsons, Jewel-Osco, ACME Markets, Shaw's, Star
// Market, Tom Thumb, Randalls, Carrs, Haggen; 6 endpoints), one banner per request via banner (default safeway), each
// on its own site. US only, prices in USD. Every option and its doc mirrors the API's own request schema; Scavio
// fetches the banner's public page on request. Prices are the store's prices as the banner's site shows them to a
// visitor who is not signed in; promo carries the promotion exactly as shown (its label such as Club Card Price,
// Member Price or Sale Price, the amount its text shows, the text verbatim, its end date). Scavio computes no discount
// or saving. product and weeklyAd answer for the banner's default store (store_id in the answer says which store);
// department takes a store_id. Keyword search, the deals listings and coupons are not offered. Credits: 1 per call.
// The server enforces the value rules and the one-of rules (product product_id or url; department department or
// url). Every call raises the request timeout to ALBERTSONS_TIMEOUT and never lowers a longer client timeout. Failed
// calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every albertsons call (the weekly ad and suggestions take about 15-60 s). */
export const ALBERTSONS_TIMEOUT = 180_000;

/**
 * The banner (its own site): safeway (Safeway, default), vons (Vons), pavilions (Pavilions), albertsons
 * (Albertsons), jewelosco (Jewel-Osco), acmemarkets (ACME Markets), shaws (Shaw's), starmarket (Star Market),
 * tomthumb (Tom Thumb), randalls (Randalls), carrsqc (Carrs) or haggen (Haggen).
 */
export type AlbertsonsBanner =
  | "safeway"
  | "vons"
  | "pavilions"
  | "albertsons"
  | "jewelosco"
  | "acmemarkets"
  | "shaws"
  | "starmarket"
  | "tomthumb"
  | "randalls"
  | "carrsqc"
  | "haggen";

export interface AlbertsonsBannerOptions {
  /** The banner (its own site), default safeway. Prices differ by banner and by store. */
  banner?: AlbertsonsBanner;
  [key: string]: unknown;
}

export interface AlbertsonsProductOptions extends AlbertsonsBannerOptions {
  /** A product id (digits; items[].product_id), e.g. 960536091. The same id works on every banner. */
  product_id?: string | number;
  /** A product link on a banner's site instead of product_id (the banner is read from the link). */
  url?: string;
}

export interface AlbertsonsDepartmentOptions extends AlbertsonsBannerOptions {
  /** A department as categories gives it (departments[].department), e.g. breakfast-cereal. */
  department?: string;
  /** A department link (https://www.safeway.com/shop/mf/aisles/<department>?loc=<store id>) instead of department. */
  url?: string;
  /** The store whose prices and stock to show (stores[].store_id, e.g. 3132). Required unless the link carries loc=. */
  store_id?: string | number;
}

export interface AlbertsonsCategoriesOptions extends AlbertsonsBannerOptions {
  /** Optional store id (stores[].store_id, e.g. 3132): with one, the departments carry their department_id. */
  store_id?: string | number;
}

export interface AlbertsonsStoresOptions extends AlbertsonsBannerOptions {
  /** A 5-digit US ZIP code, e.g. 94611. */
  zip: string;
}

/** weeklyAd answers for the banner's default store and its division only: a store_id is refused. */
export type AlbertsonsWeeklyAdOptions = AlbertsonsBannerOptions;

export interface AlbertsonsSuggestionsOptions extends AlbertsonsBannerOptions {
  /** What a shopper has typed so far (2-50 characters), e.g. chees. */
  query: string;
}

export class AlbertsonsNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, timeout = ALBERTSONS_TIMEOUT): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/albertsons/${path}`, options, undefined, timeout);
  }

  /**
   * One product by product id or link, priced at the banner's default store (store_id in the answer says which
   * store; the product page does not take a store, use department for another store's prices): price, regular price,
   * unit prices, the promotion as shown with its own label, text and end date, UPC, aisle, the units shown for
   * delivery, pickup and in store, nutrition, allergens, ingredients, images, the review rollup and the first page of
   * reviews (never reviewer names). A product the store does not sell has available false and every price null. A
   * product the banner's default store does not list is a charged 404. Costs 1 credit.
   */
  async product(options: AlbertsonsProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * One department of one store (store_id from stores): the department page's own product carousels at that store's
   * prices and stock (up to 14 products each, with the carousel's own total; no paging) and the department's aisles
   * with their ids. An unknown department is a charged 404. Costs 1 credit.
   */
  async department(options: AlbertsonsDepartmentOptions): Promise<Record<string, unknown>> {
    return this.post("department", options);
  }

  /**
   * The departments of one banner with their aisles (send department to department). With a store_id, each
   * department carries its department_id; without one, department_id is null. Costs 1 credit.
   */
  async categories(options: AlbertsonsCategoriesOptions = {}): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }

  /**
   * The grocery stores of one banner near a 5-digit US ZIP, as the banner's store locator lists them (nearest
   * first): address, business phone, distance, position, hours and holiday hours, services, pharmacy flag and store
   * page link. A ZIP without stores is an empty list (charged). Costs 1 credit.
   */
  async stores(options: AlbertsonsStoresOptions): Promise<Record<string, unknown>> {
    return this.post("stores", options);
  }

  /**
   * The current weekly ad of one banner for the banner's default store and its division (the ad is per division and
   * the page does not take a store): the opened publication's items with the price line and the ad's own deal line
   * as shown, plus the other publications' names and dates. Costs 1 credit.
   */
  async weeklyAd(options: AlbertsonsWeeklyAdOptions = {}): Promise<Record<string, unknown>> {
    return this.post("weekly-ad", options);
  }

  /**
   * The suggestions the search box of one banner shows for what a shopper has typed, in its order, with the
   * department and brand where the box shows them. Keyword search itself is not offered. Costs 1 credit.
   */
  async suggestions(options: AlbertsonsSuggestionsOptions): Promise<Record<string, unknown>> {
    return this.post("suggestions", options);
  }
}
