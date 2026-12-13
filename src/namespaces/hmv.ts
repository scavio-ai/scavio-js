import type { Scavio } from "../client.js";

// HMV (the UK music, film and pop-culture retailer, 3 endpoints). Every option and its doc mirrors the API's own
// request schema; Scavio fetches the public page on request. HMV (hmv.com, the UK music, film and pop-culture
// retailer), prices in GBP. One market: the United Kingdom, prices in GBP, so no country option. Prices are as shown
// on hmv.com: the price, the offer badge the site prints and the "Was" price where the badge shows one. Savings are
// never computed. 24 items a page and up to 500 pages; total is the site's own count of matching items. No filters.
// Review texts are not returned. Every method raises the request timeout to HMV_TIMEOUT; a longer client timeout is
// never lowered.
// Credits: 1 per call. Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every hmv method (usually 3 to 9 s; allow 45 s). */
export const HMV_TIMEOUT = 45_000;

/** One of relevance, price_asc, price_desc, release_date, best_sellers (default relevance, the site's own order). */
export type HmvSort = "relevance" | "price_asc" | "price_desc" | "release_date" | "best_sellers";

/** Paging and sort, shared by search and category. */
export interface HmvListingOptions {
  /** 1 (the default) to 500; 24 items a page. */
  page?: number;
  /** One of relevance, price_asc, price_desc, release_date, best_sellers (default relevance, the site's own order). */
  sort?: HmvSort;
  [key: string]: unknown;
}

export interface HmvSearchOptions extends HmvListingOptions {
  /**
   * Keywords, as typed in the site's search box: a title, an artist, a film or a kind of item (e.g. star wars; up to
   * 150 characters).
   */
  query: string;
}

/** Send category or url. */
export interface HmvCategoryOptions extends HmvListingOptions {
  /**
   * A listing path as the site's links name it after /store/ (e.g. artists/taylor-swift, music/all-music-pre-orders,
   * promotions/colouredvinyl). Send category or url.
   */
  category?: string;
  /**
   * An HMV listing link (an artist page, a pre-orders or promotion list), e.g. https://hmv.com/store/artists/oasis.
   * Send category or url.
   */
  url?: string;
}

/** Send url or path. */
export interface HmvProductOptions {
  /**
   * An HMV product link as items[].url gives it, e.g. https://hmv.com/store/music/vinyl/knebworth-1996. Send url or
   * path.
   */
  url?: string;
  /**
   * The product link's path after /store/ (department, format, name), e.g. music/vinyl/knebworth-1996. Send url or
   * path.
   */
  path?: string;
  [key: string]: unknown;
}

export class HmvNamespace {
  constructor(private client: Scavio) {}

  private post(endpoint: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/hmv/${endpoint}`, options, undefined, HMV_TIMEOUT);
  }

  /**
   * Search HMV by keywords (a title, an artist, a film or a kind of item): every item the results page lists (24 a
   * page) with its name, artist, format (vinyl, CD, 4K Ultra HD Blu-ray, merchandise), price, availability, release
   * date where the card shows one, the countries it ships to (ships_to) and the offer badge as shown (promotion,
   * was_price), sorted by relevance, price, release date or best sellers; page_type, total, pages and has_next_page.
   * Where the site opens an artist page for a keyword, the answer is that page's list, with page_type artist. A
   * search that matches nothing is an empty answer (charged); a page past the last is a charged 404. Usually 3 to 9
   * s; allow 45 s. Costs 1 credit.
   */
  async search(options: HmvSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One HMV listing page by its path or link (an artist page such as artists/oasis, the music pre-orders list, a
   * promotion list): the items it lists with the same fields as search, sorted by relevance, price, release date or
   * best sellers. A path without a product list, or a page past the last, is a charged 404. Usually 3 to 9 s; allow
   * 45 s. Costs 1 credit.
   */
  async category(options: HmvCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * One HMV item by link or path: name, artist, format, the price and offer badge as shown, availability and release
   * date (pre-orders included), the countries it ships to, barcode, the Details list (category, studio or label,
   * certification, region, duration, extras), the alternative formats with their prices (alternative_formats), the
   * track listing by disc (track_listing), and images. An unknown item is a charged 404. Usually 3 to 9 s; allow 45
   * s. Costs 1 credit.
   */
  async product(options: HmvProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }
}
