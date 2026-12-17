import type { Scavio } from "../client.js";

// Kleinanzeigen (Germany's classifieds marketplace, 4 endpoints). Every option and its doc mirrors the API's own request
// schema; Scavio fetches the public page on request. Kleinanzeigen (kleinanzeigen.de, Germany's classifieds marketplace,
// formerly eBay Kleinanzeigen): Germany, prices in EUR, values in German as Kleinanzeigen gives them. One market, so
// there is no country or language option. search takes query, category_id or both; radius_km needs location_id; a page
// above 50 is refused with a 400 (Kleinanzeigen shows at most 50 pages per search). ad takes id or url, not both.
// Prices are as shown on Kleinanzeigen: VB means negotiable (Verhandlungsbasis), Zu verschenken means given away. The
// earlier price is the seller's own earlier price as the page shows it. Savings are never computed. Private sellers'
// names are never returned: a private seller is returned as a Kleinanzeigen user id and seller type only; a commercial
// seller adds its Kleinanzeigen shop name and link where the page shows one (null otherwise). Phone numbers, email
// addresses and IBANs written into titles and descriptions are replaced with [phone removed] / [email removed] /
// [iban removed]. Every method raises the request timeout to KLEINANZEIGEN_TIMEOUT; a longer client timeout is never
// lowered.
// Credits: 1 per call. Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every kleinanzeigen method (usually 15 to 25 s; allow 90 s). */
export const KLEINANZEIGEN_TIMEOUT = 90_000;

/** Radius around location_id in km. */
export type KleinanzeigenRadius = 5 | 10 | 20 | 30 | 50 | 100 | 150 | 200;

/** offered or wanted (Gesuche). Default: both. */
export type KleinanzeigenAdType = "offered" | "wanted";

/** private or commercial. Default: both. */
export type KleinanzeigenSellerType = "private" | "commercial";

/** yes (shipping possible) or no (pickup). Default: both. */
export type KleinanzeigenShipping = "yes" | "no";

/** relevance (default, Kleinanzeigen's own order), newest, price_asc or price_desc. */
export type KleinanzeigenSort = "relevance" | "newest" | "price_asc" | "price_desc";

/** Send query, category_id or both. */
export interface KleinanzeigenSearchOptions {
  /** Words typed into Kleinanzeigen's search box, e.g. fahrrad. Send query, category_id or both. */
  query?: string;
  /**
   * A category id as categories lists it (e.g. 216 Autos, 217 Fahrräder & Zubehör, 173 Smartphones). Default: all
   * categories. Send query, category_id or both.
   */
  category_id?: string | number;
  /** A place id as locations gives it (e.g. 3331 Berlin, 6411 München). Default: all of Germany. */
  location_id?: string | number;
  /**
   * Radius around location_id in km: one of 5, 10, 20, 30, 50, 100, 150, 200. Needs location_id; without it the place
   * itself is searched.
   */
  radius_km?: KleinanzeigenRadius;
  /** offered or wanted (Gesuche). Default: both. */
  ad_type?: KleinanzeigenAdType;
  /** private or commercial. Default: both. */
  seller_type?: KleinanzeigenSellerType;
  /** yes (shipping possible) or no (pickup). Default: both. */
  shipping?: KleinanzeigenShipping;
  /** true: ads with Kleinanzeigen's Direkt kaufen (buy now) option. */
  buy_now_only?: boolean;
  /** Lowest price in EUR (whole euros). */
  min_price?: number;
  /** Highest price in EUR (whole euros). */
  max_price?: number;
  /** One of relevance, newest, price_asc, price_desc (default relevance, Kleinanzeigen's own order). */
  sort?: KleinanzeigenSort;
  /** Page number, about 25 ads per page, 1 to 50 (Kleinanzeigen shows at most 50 pages per search). Default 1. */
  page?: number;
  [key: string]: unknown;
}

/** Send id or url, not both. */
export interface KleinanzeigenAdOptions {
  /** items[].id of search: the number in an ad link, e.g. "3226354265". Send id or url, not both. */
  id?: string | number;
  /**
   * An ad link (items[].url of search), e.g.
   * https://www.kleinanzeigen.de/s-anzeige/woom-4-explorer-20-zoll-kinderfahrrad-magnetic-blue/3591749951-217-1146.
   * Send id or url, not both.
   */
  url?: string;
  [key: string]: unknown;
}

export interface KleinanzeigenCategoriesOptions {
  [key: string]: unknown;
}

export interface KleinanzeigenLocationsOptions {
  /**
   * A town, district or postcode as typed into Kleinanzeigen's place box (at least 2 characters), e.g. München or
   * 80331.
   */
  query: string;
  [key: string]: unknown;
}

export class KleinanzeigenNamespace {
  constructor(private client: Scavio) {}

  private post(endpoint: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/kleinanzeigen/${endpoint}`, options, undefined, KLEINANZEIGEN_TIMEOUT);
  }

  /**
   * Ads on Kleinanzeigen for the words typed and the category, place and radius chosen, with its filters (offered or
   * wanted ads, private or commercial sellers, shipping possible or pickup, Direkt kaufen, price range) and its sorts
   * (relevance, newest, lowest price, highest price): about 25 ads per page, up to page 50, with the result count the
   * page states. Cars, homes and jobs come with their short attributes as the result list shows them. Each ad with its
   * price, price type and price text, the earlier price as shown, postcode, town, distance, date, top ad, shipping and
   * buy now flags, attributes, images and the seller. A page above 50 is refused with a 400. Usually 15 to 25 s;
   * allow 90 s. Costs 1 credit.
   */
  async search(options: KleinanzeigenSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One ad on Kleinanzeigen by its id or link: title, price and price type, the earlier price as shown, offered or
   * wanted, condition and every attribute in the ad's detail list (cars, homes and jobs included), the ticked features,
   * the category path with ids, the place (postcode, town, district, state), the date shown, the description, the
   * photos, the shipping line as shown, whether the ad offers Direkt kaufen (buy now) and the seller. View counts are
   * not returned. A sold or reserved state is not returned. An ad that was removed or expired is a charged 404.
   * Usually 15 to 25 s; allow 90 s. Costs 1 credit.
   */
  async ad(options: KleinanzeigenAdOptions): Promise<Record<string, unknown>> {
    return this.post("ad", options);
  }

  /**
   * Kleinanzeigen's own category list: every top category (Auto, Rad & Boot, Immobilien, Elektronik, Jobs and more)
   * with its sub-categories, each with the id to send to search and the ad count the page shows. Usually 15 to 25 s;
   * allow 90 s. Costs 1 credit.
   */
  async categories(options: KleinanzeigenCategoriesOptions = {}): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }

  /**
   * The places Kleinanzeigen suggests for a town, district or postcode, each with the id to send to search as
   * location_id. A text Kleinanzeigen suggests no place for answers with count 0. Usually 15 to 25 s; allow 90 s.
   * Costs 1 credit.
   */
  async locations(options: KleinanzeigenLocationsOptions): Promise<Record<string, unknown>> {
    return this.post("locations", options);
  }
}
