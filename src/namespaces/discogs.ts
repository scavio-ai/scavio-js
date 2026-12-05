import type { Scavio } from "../client.js";

// Discogs (discogs.com, the music database and record marketplace; one global site; visitor figures in USD as shown
// by Discogs): 10 endpoints. Every option and its doc mirrors the API's own request schema; Scavio fetches the
// public page on request. A release's Statistics box (last sold date, lowest / median / highest sold) is returned
// as shown by Discogs; the full sales history needs a Discogs login and is not returned. master returns the first
// 40 versions, artist and label the first 25 of the discography, marketplaceSearch the first 25 listings. Offers
// are in the seller's own currency. Buyer names are never returned. The server enforces the value rules, the
// query-or-filter rule of search and marketplaceSearch, and the id-or-url rule of release, master, releaseListings,
// listing, artist and label. Every call raises the request timeout to DISCOGS_TIMEOUT and never lowers a longer
// client timeout. Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every discogs call. */
export const DISCOGS_TIMEOUT = 180_000;

export interface DiscogsSearchOptions {
  /** Keywords, as typed in the Discogs search box (artist, title, label, catalogue number, barcode). */
  query?: string;
  /** all (default), release, master, artist or label. */
  type?: "all" | "release" | "master" | "artist" | "label";
  /** A format as Discogs lists it in facets (e.g. Vinyl, CD, Cassette). */
  format?: string;
  /** A genre as Discogs lists it (e.g. Rock, Electronic, Jazz). */
  genre?: string;
  /** A style as Discogs lists it (e.g. House, Grunge). */
  style?: string;
  /** A release country as Discogs lists it (e.g. UK, US, Germany). */
  country?: string;
  /** A release year. */
  year?: number;
  /** A decade's first year (e.g. 1990). */
  decade?: number;
  /**
   * relevance (default), title_asc, title_desc, year_asc, year_desc, have_desc (highest have count) or want_desc (most
   * wanted).
   */
  sort?: "relevance" | "title_asc" | "title_desc" | "year_asc" | "year_desc" | "have_desc" | "want_desc";
  /** Page (1-400). */
  page?: number;
  [key: string]: unknown;
}

export interface DiscogsReleaseOptions {
  /** A Discogs release id (e.g. 249504), or its discogs.com link. */
  release_id?: string | number;
  /** A discogs.com release link, instead of the id. */
  url?: string;
  [key: string]: unknown;
}

export interface DiscogsMasterOptions {
  /** A Discogs master release id (e.g. 96559), or its discogs.com link. */
  master_id?: string | number;
  /** A discogs.com master link, instead of the id. */
  url?: string;
  [key: string]: unknown;
}

export interface DiscogsReleaseListingsOptions {
  /** A Discogs release id (e.g. 249504), or its discogs.com link. */
  release_id?: string | number;
  /** A discogs.com release link, instead of the id. */
  url?: string;
  /**
   * listed_newest, listed_oldest, condition_best, condition_worst, seller_asc, seller_desc, price_asc or price_desc.
   * Without it: Discogs' default order.
   */
  sort?: "listed_newest" | "listed_oldest" | "condition_best" | "condition_worst" | "seller_asc" | "seller_desc" | "price_asc" | "price_desc";
  /** Page (1-2000). */
  page?: number;
  /** Rows per page: 25, 50, 100, 250 (default 25). */
  per_page?: number;
  /** A seller country as Discogs writes it (e.g. United Kingdom, Germany, United States). */
  ships_from?: string;
  /** A media grade: mint, near_mint, very_good_plus, very_good, good_plus, good, fair or poor. */
  condition?: "mint" | "near_mint" | "very_good_plus" | "very_good" | "good_plus" | "good" | "fair" | "poor";
  /** Only offers priced in this seller currency. */
  currency?: "USD" | "GBP" | "EUR" | "CAD" | "AUD" | "JPY" | "CHF" | "MXN" | "BRL" | "NZD" | "SEK" | "ZAR";
  [key: string]: unknown;
}

export interface DiscogsListingOptions {
  /** A Discogs marketplace listing id (e.g. 3528577817), or its discogs.com link. */
  listing_id?: string | number;
  /** A discogs.com marketplace listing (/sell/item/<id>) link, instead of the id. */
  url?: string;
  [key: string]: unknown;
}

export interface DiscogsMarketplaceSearchOptions {
  /** Keywords (artist, title, label, catalogue number). */
  query?: string;
  /** A format as Discogs lists it (e.g. Vinyl, CD, Cassette). */
  format?: string;
  /** A media grade: mint, near_mint, very_good_plus, very_good, good_plus, good, fair or poor. */
  condition?: "mint" | "near_mint" | "very_good_plus" | "very_good" | "good_plus" | "good" | "fair" | "poor";
  /** A seller country as Discogs writes it (e.g. United States). */
  ships_from?: string;
  /** A style as Discogs lists it (e.g. Techno). */
  style?: string;
  /** price_asc, price_desc, listed_newest or listed_oldest. Without it: newest listings first. */
  sort?: "price_asc" | "price_desc" | "listed_newest" | "listed_oldest";
  [key: string]: unknown;
}

export interface DiscogsArtistOptions {
  /** A Discogs artist id (e.g. 72872), or its discogs.com link. */
  artist_id?: string | number;
  /** A discogs.com artist link, instead of the id. */
  url?: string;
  [key: string]: unknown;
}

export interface DiscogsLabelOptions {
  /** A Discogs label id (e.g. 895), or its discogs.com link. */
  label_id?: string | number;
  /** A discogs.com label link, instead of the id. */
  url?: string;
  [key: string]: unknown;
}

export interface DiscogsSellerOptions {
  /** A Discogs seller username (offers' seller.username), or the seller's discogs.com link. */
  username: string;
  /**
   * listed_newest, listed_oldest, condition_best, condition_worst, artist_asc, artist_desc, title_asc, title_desc,
   * label_asc, label_desc, seller_asc, seller_desc, price_asc or price_desc.
   */
  sort?: "listed_newest" | "listed_oldest" | "condition_best" | "condition_worst" | "seller_asc" | "seller_desc" | "price_asc" | "price_desc" | "artist_asc" | "artist_desc" | "title_asc" | "title_desc" | "label_asc" | "label_desc";
  /** Page (1-2000). */
  page?: number;
  /** Rows per page: 25, 50, 100, 250 (default 25). */
  per_page?: number;
  /** A format from the storefront's facets (e.g. Vinyl, CD). */
  format?: string;
  /** A genre from the storefront's facets (e.g. Electronic). */
  genre?: string;
  /** A style from the storefront's facets (e.g. House). */
  style?: string;
  [key: string]: unknown;
}

export interface DiscogsSellerFeedbackOptions {
  /** A Discogs seller username (offers' seller.username), or the seller's discogs.com link. */
  username: string;
  /** positive, neutral or negative. Without it: all feedback. */
  rating?: "positive" | "neutral" | "negative";
  /** Page (1-2000). */
  page?: number;
  [key: string]: unknown;
}

export class DiscogsNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, timeout = DISCOGS_TIMEOUT): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/discogs/${path}`, options, undefined, timeout);
  }

  /**
   * Search the Discogs database by keywords and / or filters (type, format, genre, style, country, year, decade), 25 a
   * page; search rows carry no prices. Costs 1 credit.
   */
  async search(options: DiscogsSearchOptions = {}): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One Discogs release by id or link, with tracklist, formats, labels, identifiers, credits, have / want, rating and
   * the release page's Statistics box as shown by Discogs. Costs 1 credit.
   */
  async release(options: DiscogsReleaseOptions = {}): Promise<Record<string, unknown>> {
    return this.post("release", options);
  }

  /**
   * One Discogs master release by id or link, with the first 40 of its versions (versions_total gives the full count).
   * Costs 1 credit.
   */
  async master(options: DiscogsMasterOptions = {}): Promise<Record<string, unknown>> {
    return this.post("master", options);
  }

  /**
   * The marketplace offers for one Discogs release, each in the seller's own currency with the USD figure Discogs
   * shows, 25 to 250 a page. Costs 1 credit.
   */
  async releaseListings(options: DiscogsReleaseListingsOptions = {}): Promise<Record<string, unknown>> {
    return this.post("release-listings", options);
  }

  /**
   * One Discogs marketplace listing by id or link, with the price in the seller's currency, shipping, conditions, the
   * seller and the release. Costs 1 credit.
   */
  async listing(options: DiscogsListingOptions = {}): Promise<Record<string, unknown>> {
    return this.post("listing", options);
  }

  /**
   * Search the Discogs marketplace across every seller: the first 25 listings only, with the total, facets and price
   * buckets. Costs 1 credit.
   */
  async marketplaceSearch(options: DiscogsMarketplaceSearchOptions = {}): Promise<Record<string, unknown>> {
    return this.post("marketplace-search", options);
  }

  /**
   * One Discogs artist by id or link, with the profile and the first 25 of the discography (discography_total gives
   * the full count). Costs 1 credit.
   */
  async artist(options: DiscogsArtistOptions = {}): Promise<Record<string, unknown>> {
    return this.post("artist", options);
  }

  /**
   * One Discogs label by id or link, with the profile, business contacts and the first 25 releases by catalogue
   * number. Costs 1 credit.
   */
  async label(options: DiscogsLabelOptions = {}): Promise<Record<string, unknown>> {
    return this.post("label", options);
  }

  /**
   * A Discogs seller's storefront by username: rating, payment methods, ships-from country, business seller block and
   * listings. Costs 1 credit.
   */
  async seller(options: DiscogsSellerOptions): Promise<Record<string, unknown>> {
    return this.post("seller", options);
  }

  /**
   * A Discogs seller's feedback by username, 50 a page: counts, 3 / 6 / 12-month table and dated rows (buyer names are
   * never returned). Costs 1 credit.
   */
  async sellerFeedback(options: DiscogsSellerFeedbackOptions): Promise<Record<string, unknown>> {
    return this.post("seller-feedback", options);
  }
}
