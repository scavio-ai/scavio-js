import type { Scavio } from "../client.js";

// Whatnot (whatnot.com, the live-shopping marketplace: live auction shows and buy it now listings): 10 endpoints.
// Every option and its doc mirrors the API's own request schema; Scavio fetches the public page on request. Prices
// are in each listing's own currency, as shown by Whatnot. Every list is the first page only (Whatnot loads more by
// scrolling and has no page parameter). search and listing read the page as a visitor in the chosen country (us
// default; gb, ca, de, au, fr, nl, at cost 2 credits). Display name and bio are returned for business sellers only;
// bidder, buyer, reviewer and viewer names are never returned. The server enforces the value rules and the
// id-or-url rule of listing and show, and the username-or-url rule of seller, sellerShop and sellerReviews. Every
// call raises the request timeout to WHATNOT_TIMEOUT and never lowers a longer client timeout. Failed calls and
// refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every whatnot call. */
export const WHATNOT_TIMEOUT = 180_000;

export interface WhatnotSearchOptions {
  /** Search keywords, as typed in the Whatnot search box. */
  query: string;
  /**
   * Visitor market (default us): us, gb, ca, de, au, fr, nl, at. Whatnot sets the market from where the visitor is,
   * not from the link: us is read as a US visitor (1 credit); gb, ca, de, au, fr, nl and at as a visitor in that
   * country (2 credits).
   */
  country?: "us" | "gb" | "ca" | "de" | "au" | "fr" | "nl" | "at";
  /** relevance (Whatnot's Best Match, default), price_asc, price_desc or newest (Newly Listed). */
  sort?: "relevance" | "price_asc" | "price_desc" | "newest";
  /** buy_it_now or auction (items sold by live auction in a show). */
  buying_format?: "buy_it_now" | "auction";
  /**
   * Lowest price, whole units (decimals allowed). Whatnot compares it with each listing's own price in the listing's
   * own currency (no conversion): 20 matches 20 USD, 20 GBP and 20 EUR alike.
   */
  price_min?: number;
  /** Highest price, whole units (decimals allowed), compared the same way as price_min. */
  price_max?: number;
  /** Conditions as Whatnot writes them (facets.attributes.Condition, e.g. New, Used, Graded, Near Mint), up to 10. */
  condition?: string | string[];
  /** Category values from facets.categories[].value (e.g. pokemon_cards, sneakers), up to 10. */
  category?: string | string[];
  /** Two-letter countries the seller ships from (facets.ship_from[].value), up to 10. */
  ship_from?: string | string[];
  /** true: only Premier Shop sellers (Whatnot's own seller programme). */
  premier_shop?: boolean;
  [key: string]: unknown;
}

export interface WhatnotListingOptions {
  /** Listing id (items[].id) or its listing number (listing_number). */
  id?: string | number;
  /** A whatnot.com/listing/<id> link, instead of id. */
  url?: string;
  /**
   * Visitor market (default us): us, gb, ca, de, au, fr, nl, at. Whatnot sets the market from where the visitor is,
   * not from the link: us is read as a US visitor (1 credit); gb, ca, de, au, fr, nl and at as a visitor in that
   * country (2 credits).
   */
  country?: "us" | "gb" | "ca" | "de" | "au" | "fr" | "nl" | "at";
  [key: string]: unknown;
}

export interface WhatnotShowsOptions {
  /** Keywords matched against show titles, tags and categories. */
  query: string;
  /** live (on air now) or upcoming (scheduled). Default: both. */
  status?: "live" | "upcoming";
  /** recommended (default), viewers_desc or viewers_asc. */
  sort?: "recommended" | "viewers_desc" | "viewers_asc";
  /**
   * Category tag ids (categories[].tag_id, categories[].subcategories[].tag_id or facets.categories[].tag_id, e.g. 907
   * for Pokemon Cards), up to 10.
   */
  category?: string | number | Array<string | number>;
  [key: string]: unknown;
}

export interface WhatnotCategoryShowsOptions {
  /**
   * A category name (categories[].name, e.g. pokemon_cards, sneakers_streetwear, sports_cards) or a
   * whatnot.com/tag/<name> link.
   */
  category: string;
  [key: string]: unknown;
}

export interface WhatnotShowOptions {
  /** Show id (shows[].id). */
  id?: string;
  /** A whatnot.com/live/<id> link, instead of id. */
  url?: string;
  [key: string]: unknown;
}

export interface WhatnotCategoriesOptions {
  [key: string]: unknown;
}

export interface WhatnotSellerOptions {
  /** Seller username (seller.username). */
  username?: string;
  /** A whatnot.com/user/<username> link, instead of username. */
  url?: string;
  [key: string]: unknown;
}

export interface WhatnotSellerShopOptions {
  /** Seller username (seller.username). */
  username?: string;
  /** A whatnot.com/user/<username> link, instead of username. */
  url?: string;
  [key: string]: unknown;
}

export interface WhatnotSellerReviewsOptions {
  /** Seller username (seller.username). */
  username?: string;
  /** A whatnot.com/user/<username> link, instead of username. */
  url?: string;
  [key: string]: unknown;
}

export interface WhatnotSellerSearchOptions {
  /** Part of a seller username. */
  query: string;
  [key: string]: unknown;
}

export class WhatnotNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, timeout = WHATNOT_TIMEOUT): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/whatnot/${path}`, options, undefined, timeout);
  }

  /**
   * Search Whatnot listings (buy it now and auction items) by keyword: the first 24 with Whatnot's total and facets,
   * prices in each listing's own currency as shown by Whatnot. Costs 1 credit as a US visitor; 2 with country set to
   * another market (gb, ca, de, au, fr, nl or at).
   */
  async search(options: WhatnotSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One Whatnot listing by id or link: price, price type, format, condition, attributes, the show it is sold in, the
   * seller and more of the seller's listings. Costs 1 credit as a US visitor; 2 with country set to another market
   * (gb, ca, de, au, fr, nl or at).
   */
  async listing(options: WhatnotListingOptions = {}): Promise<Record<string, unknown>> {
    return this.post("listing", options);
  }

  /**
   * Search Whatnot live shows by keyword, live now or upcoming, with Whatnot's live and upcoming counts (first page
   * only). Costs 1 credit.
   */
  async shows(options: WhatnotShowsOptions): Promise<Record<string, unknown>> {
    return this.post("shows", options);
  }

  /**
   * The shows of one Whatnot category as its category page lists them: live first, then upcoming (first page only).
   * Costs 1 credit.
   */
  async categoryShows(options: WhatnotCategoryShowsOptions): Promise<Record<string, unknown>> {
    return this.post("category-shows", options);
  }

  /**
   * One Whatnot show by id or link: title, status, start time, viewers, tags and the first items of its shop with
   * flash-sale and giveaway counts. Costs 1 credit.
   */
  async show(options: WhatnotShowOptions = {}): Promise<Record<string, unknown>> {
    return this.post("show", options);
  }

  /** Whatnot's top-level categories with their subcategories, tag ids and show counts. Costs 1 credit. */
  async categories(options: WhatnotCategoriesOptions = {}): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }

  /**
   * A Whatnot seller profile by username or link: rating, review count, followers, sold count, badges; display name
   * and bio for business sellers only. Costs 1 credit.
   */
  async seller(options: WhatnotSellerOptions = {}): Promise<Record<string, unknown>> {
    return this.post("seller", options);
  }

  /** The first 20 listings in a Whatnot seller's shop, with Whatnot's total and facets. Costs 1 credit. */
  async sellerShop(options: WhatnotSellerShopOptions = {}): Promise<Record<string, unknown>> {
    return this.post("seller-shop", options);
  }

  /**
   * The latest reviews of a Whatnot seller: ratings, text, seller response and date (reviewers are never returned).
   * Costs 1 credit.
   */
  async sellerReviews(options: WhatnotSellerReviewsOptions = {}): Promise<Record<string, unknown>> {
    return this.post("seller-reviews", options);
  }

  /**
   * Whatnot sellers whose username matches a query; accounts without sales are left out (first page only). Costs 1
   * credit.
   */
  async sellerSearch(options: WhatnotSellerSearchOptions): Promise<Record<string, unknown>> {
    return this.post("seller-search", options);
  }
}
