import type { Scavio } from "../client.js";

// Bonanza (bonanza.com, the US fixed-price marketplace; no auctions; prices in USD as shown by Bonanza, with
// Bonanza's own display conversion when another currency is asked): 10 endpoints. Every option and its doc mirrors
// the API's own request schema; Scavio fetches the public page on request. sold returns listings sold within the
// last year with no sale dates. ebay_price_stated_by_seller is the seller's own figure, not checked by Bonanza.
// Buyer and reviewer names are never returned. The server enforces the value rules, query-or-category_id on search,
// sold and filters, and the listing_id-or-url rule of listing. Every call raises the request timeout to
// BONANZA_TIMEOUT and never lowers a longer client timeout. Failed calls and refused inputs are not charged; a
// not-found is charged.

/** Minimum request timeout (ms) for every bonanza call. */
export const BONANZA_TIMEOUT = 180_000;

export interface BonanzaSearchOptions {
  /** Search keywords. Send query, category_id or both. */
  query?: string;
  /** Category id from categories (e.g. 1249 Video Games & Consoles). */
  category_id?: string;
  /** relevance (default), price_desc, price_asc, newest, seller_rating (Bonanza's five search sorts). */
  sort?: "relevance" | "price_desc" | "price_asc" | "newest" | "seller_rating";
  /**
   * Page, 1 to 167, 60 listings each. With min_price, max_price, free_shipping or traits only page 1 exists on Bonanza
   * (page 2+ answers 400 before anything is charged).
   */
  page?: number;
  /** Lowest price, USD. */
  min_price?: number;
  /** Highest price, USD. */
  max_price?: number;
  /** Only listings with free shipping. */
  free_shipping?: boolean;
  /** Item-specific filters from filters.traits (trait_id + value_id, or "trait_id:value_id"), up to 10. */
  traits?: Array<string | { trait_id: string; value_id: string }>;
  /**
   * Display currency (default USD): USD, CAD, GBP, EUR, MXN, AUD, BRL, INR. Bonanza lists in USD; another currency is
   * Bonanza's own display conversion at the rate it states (currency.rate_usd). Search cards then show only the
   * converted price (items[].converted_price, price null); listing returns both.
   */
  currency?: "USD" | "CAD" | "GBP" | "EUR" | "MXN" | "AUD" | "BRL" | "INR";
  [key: string]: unknown;
}

export interface BonanzaSoldOptions {
  /** Search keywords. Send query, category_id or both. */
  query?: string;
  /** Category id from categories (e.g. 1249 Video Games & Consoles). */
  category_id?: string;
  /** relevance (default), price_desc, price_asc, newest, seller_rating (Bonanza's five search sorts). */
  sort?: "relevance" | "price_desc" | "price_asc" | "newest" | "seller_rating";
  /**
   * Page, 1 to 167, 60 listings each. With min_price, max_price, free_shipping or traits only page 1 exists on Bonanza
   * (page 2+ answers 400 before anything is charged).
   */
  page?: number;
  /** Lowest price, USD. */
  min_price?: number;
  /** Highest price, USD. */
  max_price?: number;
  /** Only listings with free shipping. */
  free_shipping?: boolean;
  /** Item-specific filters from filters.traits (trait_id + value_id, or "trait_id:value_id"), up to 10. */
  traits?: Array<string | { trait_id: string; value_id: string }>;
  /**
   * Display currency (default USD): USD, CAD, GBP, EUR, MXN, AUD, BRL, INR. Bonanza lists in USD; another currency is
   * Bonanza's own display conversion at the rate it states (currency.rate_usd). Search cards then show only the
   * converted price (items[].converted_price, price null); listing returns both.
   */
  currency?: "USD" | "CAD" | "GBP" | "EUR" | "MXN" | "AUD" | "BRL" | "INR";
  [key: string]: unknown;
}

export interface BonanzaFiltersOptions {
  /** Search keywords. Send query, category_id or both. */
  query?: string;
  /** Category id from categories (e.g. 1249 Video Games & Consoles). */
  category_id?: string;
  [key: string]: unknown;
}

export interface BonanzaListingOptions {
  /** Bonanza item number (items[].listing_id). */
  listing_id?: string;
  /** A bonanza.com listing link. */
  url?: string;
  /** Also read the seller's description as plain text (one more page: 2 credits). */
  include_description?: boolean;
  /**
   * Display currency (default USD): USD, CAD, GBP, EUR, MXN, AUD, BRL, INR. Bonanza lists in USD; another currency is
   * Bonanza's own display conversion at the rate it states (currency.rate_usd). Search cards then show only the
   * converted price (items[].converted_price, price null); listing returns both.
   */
  currency?: "USD" | "CAD" | "GBP" | "EUR" | "MXN" | "AUD" | "BRL" | "INR";
  [key: string]: unknown;
}

export interface BonanzaCategoriesOptions {
  [key: string]: unknown;
}

export interface BonanzaCategoryOptions {
  /** Category id from categories. */
  category_id: string;
  /** relevance (default), price_desc, price_asc, newest, seller_rating (Bonanza's five search sorts). */
  sort?: "relevance" | "price_desc" | "price_asc" | "newest" | "seller_rating";
  /** Page, 1 to 167, 60 listings each. */
  page?: number;
  /**
   * Display currency (default USD): USD, CAD, GBP, EUR, MXN, AUD, BRL, INR. Bonanza lists in USD; another currency is
   * Bonanza's own display conversion at the rate it states (currency.rate_usd). Search cards then show only the
   * converted price (items[].converted_price, price null); listing returns both.
   */
  currency?: "USD" | "CAD" | "GBP" | "EUR" | "MXN" | "AUD" | "BRL" | "INR";
  [key: string]: unknown;
}

export interface BonanzaBoothOptions {
  /** Booth name as in bonanza.com/booths/<booth> (seller.booth), or that link. */
  booth: string;
  /** popularity (default), price_desc, price_asc, newest, title, sku (the booth's own sorts). */
  sort?: "popularity" | "price_desc" | "price_asc" | "newest" | "title" | "sku";
  /** Search inside the booth. */
  query?: string;
  /** Only this category inside the booth (categories[].id of the booth answer). */
  category_id?: string;
  /** Page, 24 listings each. */
  page?: number;
  /** Also read the seller's profile: joined, last active, badges, about text (one more page: 2 credits). */
  include_profile?: boolean;
  /**
   * Display currency (default USD): USD, CAD, GBP, EUR, MXN, AUD, BRL, INR. Bonanza lists in USD; another currency is
   * Bonanza's own display conversion at the rate it states (currency.rate_usd). Search cards then show only the
   * converted price (items[].converted_price, price null); listing returns both.
   */
  currency?: "USD" | "CAD" | "GBP" | "EUR" | "MXN" | "AUD" | "BRL" | "INR";
  [key: string]: unknown;
}

export interface BonanzaSellerFeedbackOptions {
  /** Bonanza user id (seller.user_id of listing, user_id of booth). */
  user_id: string;
  /** Page (about 20 rows each). */
  page?: number;
  /** Only rows with this many stars. */
  rating?: number;
  /** all (default), as_seller (feedback received from buyers), as_buyer (received from sellers). */
  role?: "all" | "as_seller" | "as_buyer";
  [key: string]: unknown;
}

export interface BonanzaSuggestionsOptions {
  /** What the shopper has typed so far. */
  term: string;
  [key: string]: unknown;
}

export interface BonanzaDealsOptions {
  /** Search keywords. Send query, category_id or both. */
  query?: string;
  /** Category id from categories (e.g. 1249 Video Games & Consoles). */
  category_id?: string;
  /** relevance (default), price_desc, price_asc, newest, seller_rating (Bonanza's five search sorts). */
  sort?: "relevance" | "price_desc" | "price_asc" | "newest" | "seller_rating";
  /**
   * Page, 1 to 167, 60 listings each. With min_price, max_price, free_shipping or traits only page 1 exists on Bonanza
   * (page 2+ answers 400 before anything is charged).
   */
  page?: number;
  /** Lowest price, USD. */
  min_price?: number;
  /** Highest price, USD. */
  max_price?: number;
  /** Only listings with free shipping. */
  free_shipping?: boolean;
  /** Item-specific filters from filters.traits (trait_id + value_id, or "trait_id:value_id"), up to 10. */
  traits?: Array<string | { trait_id: string; value_id: string }>;
  /**
   * Display currency (default USD): USD, CAD, GBP, EUR, MXN, AUD, BRL, INR. Bonanza lists in USD; another currency is
   * Bonanza's own display conversion at the rate it states (currency.rate_usd). Search cards then show only the
   * converted price (items[].converted_price, price null); listing returns both.
   */
  currency?: "USD" | "CAD" | "GBP" | "EUR" | "MXN" | "AUD" | "BRL" | "INR";
  [key: string]: unknown;
}

export class BonanzaNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, timeout = BONANZA_TIMEOUT): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/bonanza/${path}`, options, undefined, timeout);
  }

  /**
   * Search Bonanza listings by keyword and / or category, 60 a page plus Featured rows, with price, free-shipping and
   * item-specific filters and 5 sorts. Costs 1 credit.
   */
  async search(options: BonanzaSearchOptions = {}): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * Bonanza listings sold within the last year, with the price shown on the sold listing (Bonanza shows no sale date,
   * so none is returned). Costs 1 credit.
   */
  async sold(options: BonanzaSoldOptions = {}): Promise<Record<string, unknown>> {
    return this.post("sold", options);
  }

  /**
   * The refinements Bonanza shows for a keyword and / or category: categories, item specifics (the traits filter) and
   * price ranges, with counts. Costs 1 credit.
   */
  async filters(options: BonanzaFiltersOptions = {}): Promise<Record<string, unknown>> {
    return this.post("filters", options);
  }

  /**
   * One Bonanza listing by item number or link, with condition, stock, item specifics, shipping, variations, the
   * seller's booth and optionally the description. Costs 1 credit; 2 with include_description (the seller's
   * description is one more page; a failed description read is not charged).
   */
  async listing(options: BonanzaListingOptions = {}): Promise<Record<string, unknown>> {
    return this.post("listing", options);
  }

  /** Bonanza's category list (top-level categories and their children). Costs 1 credit. */
  async categories(options: BonanzaCategoriesOptions = {}): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }

  /** Listings in one Bonanza category, 60 a page, with sort and paging. Costs 1 credit. */
  async category(options: BonanzaCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * A Bonanza seller's booth (store) and its listings, 24 a page, searchable, optionally with the seller's profile.
   * Costs 1 credit; 2 with include_profile (the seller's profile is one more page; a failed profile read is not
   * charged).
   */
  async booth(options: BonanzaBoothOptions): Promise<Record<string, unknown>> {
    return this.post("booth", options);
  }

  /**
   * A Bonanza user's feedback: star counts and dated rows with the item (buyer and reviewer names are never returned).
   * Costs 1 credit.
   */
  async sellerFeedback(options: BonanzaSellerFeedbackOptions): Promise<Record<string, unknown>> {
    return this.post("seller-feedback", options);
  }

  /** What Bonanza's search box suggests for a partial term: search terms and listings. Costs 1 credit. */
  async suggestions(options: BonanzaSuggestionsOptions): Promise<Record<string, unknown>> {
    return this.post("suggestions", options);
  }

  /**
   * Bonanza coupons: the coupons page, or with query and / or category_id the listings that carry a seller coupon.
   * Costs 1 credit.
   */
  async deals(options: BonanzaDealsOptions = {}): Promise<Record<string, unknown>> {
    return this.post("deals", options);
  }
}
