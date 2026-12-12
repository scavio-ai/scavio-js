import type { Scavio } from "../client.js";

// Wallapop, the second-hand marketplace of Spain, Italy and Portugal (5 endpoints). Every option and its doc mirrors
// the API's own request schema; Scavio fetches the public page on request. Spain, Italy and Portugal (country es, it,
// pt): prices in EUR, text in the language of each Wallapop site. Prices are the asking prices as shown by Wallapop;
// savings are never computed. A seller is returned as a Wallapop user id with the site's own top-profile and
// professional flags; a professional seller adds the shop name Wallapop shows. A private seller's name, picture,
// profile link, join date and location are never returned, nor the map point of a listing or seller. Phone numbers
// and email addresses written into listings and reviews are replaced with [phone removed] / [email removed]. Every
// method raises the request timeout to WALLAPOP_TIMEOUT and never lowers a longer client timeout. Credits: 1 per
// call. Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every method (1 to 8 s is usual; allow 60 s). */
export const WALLAPOP_TIMEOUT = 60_000;

/** es (default, Spain), it (Italy) or pt (Portugal): the Wallapop site to read. */
export type WallapopCountry = "es" | "it" | "pt";

/** relevance (default), newest, closest, price_asc or price_desc. closest needs city, or latitude and longitude. */
export type WallapopSort = "relevance" | "newest" | "closest" | "price_asc" | "price_desc";

/** Wallapop's own condition values. */
export type WallapopCondition = "new" | "as_good_as_new" | "good" | "fair" | "has_given_it_all";

/** Wallapop's own date filter, by a listing's last update. */
export type WallapopPostedWithin = "today" | "last_7_days" | "last_30_days";

export interface WallapopSearchOptions {
  /** Words typed into Wallapop's search box, e.g. bicicleta. Send query, category_id or both. */
  query?: string;
  /** es (default), it or pt. */
  country?: WallapopCountry;
  /** categories[].category_id of categories, e.g. "17000" (bikes) or "100" (cars). */
  category_id?: string | number;
  /** subcategory_id of a deeper node of categories, e.g. "10108". Needs its category_id. */
  subcategory_id?: string | number;
  /**
   * A main city of the market (province or district capitals and other big cities, e.g. Madrid, Barcelona, Sevilla,
   * Milano, Lisboa, Porto). Or send latitude and longitude. With no place the search is centred on the market's main
   * city (Madrid, Roma or Lisboa).
   */
  city?: string;
  /** Centre of the search, with longitude. */
  latitude?: number;
  /** Centre of the search, with latitude. */
  longitude?: number;
  /** Only listings within this many km of the city or point (1 to 500). Needs city, or latitude and longitude. */
  distance_km?: number;
  /** Lowest price in EUR. */
  min_price?: number;
  /** Highest price in EUR. */
  max_price?: number;
  /** One or more of new, as_good_as_new, good, fair, has_given_it_all. */
  condition?: WallapopCondition | WallapopCondition[];
  /** true: only listings that can be shipped. */
  shippable_only?: boolean;
  /** today, last_7_days or last_30_days: Wallapop's own date filter, by a listing's last update. */
  posted_within?: WallapopPostedWithin;
  /** relevance (default), newest, closest, price_asc or price_desc. */
  sort?: WallapopSort;
  /** next_page of the previous answer, unchanged: the next 40 listings. Send it with country only; it lasts about a day. */
  next_page?: string;
  [key: string]: unknown;
}

/** Send one of slug, id or url. */
export interface WallapopItemOptions {
  /** items[].slug of search or seller_items, e.g. "iphone-13-87-128gb-1333360034". */
  slug?: string;
  /** items[].id of search, e.g. "8j3832nkeyz9". */
  id?: string;
  /** An item link of es, it or pt.wallapop.com (items[].url of search); its site sets the market. */
  url?: string;
  /** es (default), it or pt. With an id and no country, the item's own market is used. */
  country?: WallapopCountry;
  [key: string]: unknown;
}

export interface WallapopCategoriesOptions {
  /** es (default), it or pt. */
  country?: WallapopCountry;
  [key: string]: unknown;
}

export interface WallapopSellerItemsOptions {
  /** items[].seller.user_id of search or seller.user_id of item, e.g. "wzyn587ge2j5". */
  user_id: string;
  /** es (default), it or pt. */
  country?: WallapopCountry;
  /** next_page of the previous sellerItems answer, unchanged: the next 40. */
  next_page?: string;
  [key: string]: unknown;
}

export interface WallapopSellerReviewsOptions {
  /** items[].seller.user_id of search or seller.user_id of item, e.g. "wzyn587ge2j5". */
  user_id: string;
  /** es (default), it or pt. */
  country?: WallapopCountry;
  /** Page number, 40 reviews per page (default 1, up to 100). */
  page?: number;
  [key: string]: unknown;
}

export class WallapopNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/wallapop/${path}`, options, undefined, WALLAPOP_TIMEOUT);
  }

  /**
   * Listings on Wallapop for the words typed and the category chosen, around a city or a point: 40 listings per page
   * in Wallapop's own order or by newest, closest or price, with its distance, price, condition, shippable-only and
   * date-posted filters, and the next_page value for the following 40 (Wallapop gives no total count). Without a
   * place the search is centred on the market's main city (Madrid, Roma, Lisboa). Wallapop mixes listings from its
   * other markets into results, most of all without distance_km (location.country_code is the listing's own
   * country). Usually takes 1 to 8 s; allow 60 s. Costs 1 credit.
   */
  async search(options: WallapopSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One listing by its slug, id or link: title, description, price (and the instalment price on cars where shown),
   * condition, brand, model, every attribute Wallapop lists (cars too), categories, photos, the reserved and sold
   * flags, views and favourites as shown, Wallapop's delivery options with their cost and delivery days, the city and
   * postal code, and the seller. A listing that was removed is a charged 404. Usually takes 1 to 8 s; allow 60 s.
   * Costs 1 credit.
   */
  async item(options: WallapopItemOptions): Promise<Record<string, unknown>> {
    return this.post("item", options);
  }

  /**
   * Wallapop's own category tree for a market, in the language of its site: every category and subcategory with the
   * category_id and subcategory_id to send to search. Usually takes 1 to 8 s; allow 60 s. Costs 1 credit.
   */
  async categories(options: WallapopCategoriesOptions = {}): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }

  /**
   * The listings a seller has on Wallapop, by the seller's user id: 40 per page with the next_page value for the
   * following page, each with price, condition, attributes, photos and shipping. The seller is given by user id only.
   * An unknown user id is a charged 404. Usually takes 1 to 8 s; allow 60 s. Costs 1 credit.
   */
  async sellerItems(options: WallapopSellerItemsOptions): Promise<Record<string, unknown>> {
    return this.post("seller_items", options);
  }

  /**
   * The reviews a seller has on Wallapop, by the seller's user id, 40 per page, newest first: rating from 1 to 5,
   * Wallapop's 0 to 100 score, the comment where one was written, the date, the kind of deal (buy or sell) and
   * whether it was shipped, and the item reviewed where Wallapop names it. Reviewers are never returned. An unknown
   * user id is a charged 404. Usually takes 1 to 8 s; allow 60 s. Costs 1 credit.
   */
  async sellerReviews(options: WallapopSellerReviewsOptions): Promise<Record<string, unknown>> {
    return this.post("seller_reviews", options);
  }
}
