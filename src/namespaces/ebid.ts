import type { Scavio } from "../client.js";

// eBid (ebid.net, the online auction and fixed-price marketplace; one shared listing pool on 23 country sites and
// the eu hub, chosen per call with country, uk by default): 10 endpoints. Every option and its doc mirrors the
// API's own request schema; Scavio fetches the public page on request. Values are returned as shown by eBid: prices
// in the seller's currency with eBid's own estimate in the site currency. completed returns ended listings, which
// are not necessarily sold. Bidder, buyer and asker usernames are never returned. The server enforces the value
// rules, query-or-category on search and completed, and the id-or-url rule of listing. Every call raises the
// request timeout to EBID_TIMEOUT and never lowers a longer client timeout. Failed calls and refused inputs are not
// charged; a not-found is charged.

/** Minimum request timeout (ms) for every ebid call. */
export const EBID_TIMEOUT = 180_000;

export interface EbidSearchOptions {
  /** Keywords, as typed in the eBid search box (required unless category is given). */
  query?: string;
  /**
   * The eBid country site: uk, us, au, ca, ie, nz, in, hk, my, sg, za, eu, de, at, fr, es, it, nl, be, dk, se, no, pt,
   * br (uk is the default; eu is eBid's Europe hub). The site sets the language, the currency prices are estimated in
   * and the listings offered to that market.
   */
  country?: "uk" | "us" | "au" | "ca" | "ie" | "nz" | "in" | "hk" | "my" | "sg" | "za" | "eu" | "de" | "at" | "fr" | "es" | "it" | "nl" | "be" | "dk" | "se" | "no" | "pt" | "br";
  /**
   * ending_soonest (default), ending_latest, title_asc, title_desc, price_asc, price_desc, newest, used_first or
   * new_first.
   */
  sort?: "ending_soonest" | "ending_latest" | "title_asc" | "title_desc" | "price_asc" | "price_desc" | "newest" | "used_first" | "new_first";
  /** Page (1-500), 59 listings per page. */
  page?: number;
  /**
   * An eBid category id (categories[].category_id or the categories endpoint's category_id, e.g. 642 Coins &
   * Banknotes).
   */
  category?: string | number;
  /** new, used, refurbished, unused or parts (eBid's condition filter). */
  condition?: "new" | "used" | "refurbished" | "unused" | "parts";
  /** Lowest price, in the site's currency. */
  min_price?: number;
  /** Highest price, in the site's currency. */
  max_price?: number;
  /** true: only listings with a buy-now price. */
  buy_now_only?: boolean;
  /** Only items located in this country (a country site code, e.g. us). */
  located_in?: "uk" | "us" | "au" | "ca" | "ie" | "nz" | "in" | "hk" | "my" | "sg" | "za" | "de" | "at" | "fr" | "es" | "it" | "nl" | "be" | "dk" | "se" | "no" | "pt" | "br";
  /** With distance: only items within that distance of this postcode / ZIP. */
  postcode?: string;
  /** With postcode: 5, 10, 25, 100, 200, 500, 1000 (miles on the English sites, as eBid offers them). */
  distance?: number;
  /** Only sellers with at least this feedback score. */
  min_feedback?: number;
  /** true: match the query in listing descriptions too. */
  search_descriptions?: boolean;
  [key: string]: unknown;
}

export interface EbidCompletedOptions {
  /** Keywords (required unless category is given). */
  query?: string;
  /**
   * The eBid country site: uk, us, au, ca, ie, nz, in, hk, my, sg, za, eu, de, at, fr, es, it, nl, be, dk, se, no, pt,
   * br (uk is the default; eu is eBid's Europe hub). The site sets the language, the currency prices are estimated in
   * and the listings offered to that market.
   */
  country?: "uk" | "us" | "au" | "ca" | "ie" | "nz" | "in" | "hk" | "my" | "sg" | "za" | "eu" | "de" | "at" | "fr" | "es" | "it" | "nl" | "be" | "dk" | "se" | "no" | "pt" | "br";
  /**
   * closed_newest (default), closed_oldest, title_asc, title_desc, price_asc, price_desc, newest_start, used_first or
   * new_first.
   */
  sort?: "closed_newest" | "closed_oldest" | "title_asc" | "title_desc" | "price_asc" | "price_desc" | "newest_start" | "used_first" | "new_first";
  /** Page (1-500), 59 listings per page. */
  page?: number;
  /**
   * An eBid category id (categories[].category_id or the categories endpoint's category_id, e.g. 642 Coins &
   * Banknotes).
   */
  category?: string | number;
  /** new, used, refurbished, unused or parts (eBid's condition filter). */
  condition?: "new" | "used" | "refurbished" | "unused" | "parts";
  /** Lowest price, in the site's currency. */
  min_price?: number;
  /** Highest price, in the site's currency. */
  max_price?: number;
  /** true: only listings with a buy-now price. */
  buy_now_only?: boolean;
  /** Only items located in this country (a country site code, e.g. us). */
  located_in?: "uk" | "us" | "au" | "ca" | "ie" | "nz" | "in" | "hk" | "my" | "sg" | "za" | "de" | "at" | "fr" | "es" | "it" | "nl" | "be" | "dk" | "se" | "no" | "pt" | "br";
  /** With distance: only items within that distance of this postcode / ZIP. */
  postcode?: string;
  /** With postcode: 5, 10, 25, 100, 200, 500, 1000 (miles on the English sites, as eBid offers them). */
  distance?: number;
  /** Only sellers with at least this feedback score. */
  min_feedback?: number;
  /** true: match the query in listing descriptions too. */
  search_descriptions?: boolean;
  [key: string]: unknown;
}

export interface EbidListingOptions {
  /** An eBid listing id (items[].listing_id). */
  id?: string | number;
  /** An ebid.net listing link, instead of id (any country site). */
  url?: string;
  /**
   * The eBid country site: uk, us, au, ca, ie, nz, in, hk, my, sg, za, eu, de, at, fr, es, it, nl, be, dk, se, no, pt,
   * br (uk is the default; eu is eBid's Europe hub). The site sets the language, the currency prices are estimated in
   * and the listings offered to that market.
   */
  country?: "uk" | "us" | "au" | "ca" | "ie" | "nz" | "in" | "hk" | "my" | "sg" | "za" | "eu" | "de" | "at" | "fr" | "es" | "it" | "nl" | "be" | "dk" | "se" | "no" | "pt" | "br";
  [key: string]: unknown;
}

export interface EbidCategoriesOptions {
  /**
   * A category path as the site's links give it (subcategories[].path, e.g. coins-banknotes/banknotes; paths follow
   * the site's language). Without it: the top-level tree.
   */
  path?: string;
  /**
   * The eBid country site: uk, us, au, ca, ie, nz, in, hk, my, sg, za, eu, de, at, fr, es, it, nl, be, dk, se, no, pt,
   * br (uk is the default; eu is eBid's Europe hub). The site sets the language, the currency prices are estimated in
   * and the listings offered to that market.
   */
  country?: "uk" | "us" | "au" | "ca" | "ie" | "nz" | "in" | "hk" | "my" | "sg" | "za" | "eu" | "de" | "at" | "fr" | "es" | "it" | "nl" | "be" | "dk" | "se" | "no" | "pt" | "br";
  [key: string]: unknown;
}

export interface EbidSellerOptions {
  /** An eBid username (items[].seller.username), or an ebid.net member link. */
  username: string;
  /**
   * The eBid country site: uk, us, au, ca, ie, nz, in, hk, my, sg, za, eu, de, at, fr, es, it, nl, be, dk, se, no, pt,
   * br (uk is the default; eu is eBid's Europe hub). The site sets the language, the currency prices are estimated in
   * and the listings offered to that market.
   */
  country?: "uk" | "us" | "au" | "ca" | "ie" | "nz" | "in" | "hk" | "my" | "sg" | "za" | "eu" | "de" | "at" | "fr" | "es" | "it" | "nl" | "be" | "dk" | "se" | "no" | "pt" | "br";
  [key: string]: unknown;
}

export interface EbidSellerFeedbackOptions {
  /** An eBid username (items[].seller.username), or an ebid.net member link. */
  username: string;
  /**
   * The eBid country site: uk, us, au, ca, ie, nz, in, hk, my, sg, za, eu, de, at, fr, es, it, nl, be, dk, se, no, pt,
   * br (uk is the default; eu is eBid's Europe hub). The site sets the language, the currency prices are estimated in
   * and the listings offered to that market.
   */
  country?: "uk" | "us" | "au" | "ca" | "ie" | "nz" | "in" | "hk" | "my" | "sg" | "za" | "eu" | "de" | "at" | "fr" | "es" | "it" | "nl" | "be" | "dk" | "se" | "no" | "pt" | "br";
  /** Page (1-500). */
  page?: number;
  [key: string]: unknown;
}

export interface EbidSellerListingsOptions {
  /** An eBid username (items[].seller.username), or an ebid.net member link. */
  username: string;
  /**
   * The eBid country site: uk, us, au, ca, ie, nz, in, hk, my, sg, za, eu, de, at, fr, es, it, nl, be, dk, se, no, pt,
   * br (uk is the default; eu is eBid's Europe hub). The site sets the language, the currency prices are estimated in
   * and the listings offered to that market.
   */
  country?: "uk" | "us" | "au" | "ca" | "ie" | "nz" | "in" | "hk" | "my" | "sg" | "za" | "eu" | "de" | "at" | "fr" | "es" | "it" | "nl" | "be" | "dk" | "se" | "no" | "pt" | "br";
  /** Page (1-500), 59 listings per page. */
  page?: number;
  /** Same sorts as search. */
  sort?: "ending_soonest" | "ending_latest" | "title_asc" | "title_desc" | "price_asc" | "price_desc" | "newest" | "used_first" | "new_first";
  [key: string]: unknown;
}

export interface EbidStoreOptions {
  /** An eBid store slug as in its link (stores[].slug, e.g. CoinOtter, Stevos-Coins), or an ebid.net store link. */
  store: string;
  /**
   * The eBid country site: uk, us, au, ca, ie, nz, in, hk, my, sg, za, eu, de, at, fr, es, it, nl, be, dk, se, no, pt,
   * br (uk is the default; eu is eBid's Europe hub). The site sets the language, the currency prices are estimated in
   * and the listings offered to that market.
   */
  country?: "uk" | "us" | "au" | "ca" | "ie" | "nz" | "in" | "hk" | "my" | "sg" | "za" | "eu" | "de" | "at" | "fr" | "es" | "it" | "nl" | "be" | "dk" | "se" | "no" | "pt" | "br";
  /** Page (1-500), 59 listings per page. */
  page?: number;
  [key: string]: unknown;
}

export interface EbidStoresOptions {
  /** Store name words (by title), or a username (by owner). Without it: the store directory. */
  query?: string;
  /** title (default): stores whose name matches; owner: the stores of one username. */
  by?: "title" | "owner";
  /** title_asc, title_desc, listings_asc or listings_desc (by title only). */
  sort?: "title_asc" | "title_desc" | "listings_asc" | "listings_desc";
  /**
   * The eBid country site: uk, us, au, ca, ie, nz, in, hk, my, sg, za, eu, de, at, fr, es, it, nl, be, dk, se, no, pt,
   * br (uk is the default; eu is eBid's Europe hub). The site sets the language, the currency prices are estimated in
   * and the listings offered to that market.
   */
  country?: "uk" | "us" | "au" | "ca" | "ie" | "nz" | "in" | "hk" | "my" | "sg" | "za" | "eu" | "de" | "at" | "fr" | "es" | "it" | "nl" | "be" | "dk" | "se" | "no" | "pt" | "br";
  /** Page (1-500), 20 stores per page (by title only). */
  page?: number;
  [key: string]: unknown;
}

export interface EbidHomeOptions {
  /**
   * The eBid country site: uk, us, au, ca, ie, nz, in, hk, my, sg, za, eu, de, at, fr, es, it, nl, be, dk, se, no, pt,
   * br (uk is the default; eu is eBid's Europe hub). The site sets the language, the currency prices are estimated in
   * and the listings offered to that market.
   */
  country?: "uk" | "us" | "au" | "ca" | "ie" | "nz" | "in" | "hk" | "my" | "sg" | "za" | "eu" | "de" | "at" | "fr" | "es" | "it" | "nl" | "be" | "dk" | "se" | "no" | "pt" | "br";
  [key: string]: unknown;
}

export class EbidNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, timeout = EBID_TIMEOUT): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/ebid/${path}`, options, undefined, timeout);
  }

  /** Search live eBid listings by keywords and / or category, with filters and 9 sorts, 59 a page. Costs 1 credit. */
  async search(options: EbidSearchOptions = {}): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * Ended eBid listings for a query and / or category (ended is not sold; a listing that ended with 0 bids did not
   * sell). Costs 1 credit.
   */
  async completed(options: EbidCompletedOptions = {}): Promise<Record<string, unknown>> {
    return this.post("completed", options);
  }

  /**
   * One eBid listing by id or link, live, ended or sold, with bid times and amounts and the sale outcome as shown.
   * Costs 1 credit.
   */
  async listing(options: EbidListingOptions = {}): Promise<Record<string, unknown>> {
    return this.post("listing", options);
  }

  /** The eBid category tree with live listing counts, or one category by path. Costs 1 credit. */
  async categories(options: EbidCategoriesOptions = {}): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }

  /** One eBid member's public profile (feedback, tier, member since, listings running, stores). Costs 1 credit. */
  async seller(options: EbidSellerOptions): Promise<Record<string, unknown>> {
    return this.post("seller", options);
  }

  /** One eBid member's feedback, newest first, 50 a page (the other party is never named). Costs 1 credit. */
  async sellerFeedback(options: EbidSellerFeedbackOptions): Promise<Record<string, unknown>> {
    return this.post("seller-feedback", options);
  }

  /** One eBid member's live listings offered to the site's market, with search's sorts. Costs 1 credit. */
  async sellerListings(options: EbidSellerListingsOptions): Promise<Record<string, unknown>> {
    return this.post("seller-listings", options);
  }

  /** One eBid store by slug or link, with its categories and listings. Costs 1 credit. */
  async store(options: EbidStoreOptions): Promise<Record<string, unknown>> {
    return this.post("store", options);
  }

  /** Find eBid stores by name or by owner, or read the store directory. Costs 1 credit. */
  async stores(options: EbidStoresOptions = {}): Promise<Record<string, unknown>> {
    return this.post("stores", options);
  }

  /**
   * The listings on an eBid site's home page: featured, closing soon, new and (uk and us) recently sold. Costs 1
   * credit.
   */
  async home(options: EbidHomeOptions = {}): Promise<Record<string, unknown>> {
    return this.post("home", options);
  }
}
