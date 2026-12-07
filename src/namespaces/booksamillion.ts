import type { Scavio } from "../client.js";

// Books-A-Million (booksamillion.com, the US bookstore chain; 7 endpoints). US only, prices in USD. Every option and
// its doc mirrors the API's own request schema; Scavio fetches the public Books-A-Million pages on request. Prices are
// Books-A-Million's own as its site shows them (online, in-store, Millionaire's Club and retail, with the site's own
// savings); online and in-store prices can differ, and Scavio computes nothing from them. Credits: 1 per call. The
// server enforces the value rules and the one-of rules (product, storeStock and reviews id, isbn or url; lists list or
// url). filters are {facet, value} objects sent unchanged, as an array (a value can contain a comma). Every call
// raises the request timeout to BOOKSAMILLION_TIMEOUT and never lowers a longer client timeout. Failed calls and
// refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every booksamillion call (search and reviews can take about 15-35 seconds). */
export const BOOKSAMILLION_TIMEOUT = 180_000;

/** Listing order: the site's sort menu. */
export type BooksamillionSort = "relevance" | "bestseller" | "release_date" | "price_asc" | "price_desc";

/** One filter exactly as an earlier answer gives it in facets[].values[].filter. */
export interface BooksamillionFilter {
  /**
   * The facet key, e.g. product_type, bisac_descriptions, authors, binding, series, our_price, age_range,
   * content_lang or new_releases.
   */
  facet: string;
  /** The value as given, e.g. "Books", "Frost, Mark" or "10-25". Sent unchanged (it can contain a comma). */
  value: string;
}

/** Sort, filters and paging shared by search and deals. */
export interface BooksamillionListOptions {
  /** Page (1-500), 20 items a page. */
  page?: number;
  /** relevance, bestseller, release_date, price_asc or price_desc: the site's sort menu. */
  sort?: BooksamillionSort;
  /**
   * Up to 6 filters, one value per facet, exactly as an earlier answer gives them in facets[].values[].filter
   * (product_type, bisac_descriptions, authors, binding, series, our_price, age_range, content_lang, new_releases and
   * others), e.g. [{ facet: "product_type", value: "Books" }]. Sent unchanged.
   */
  filters?: BooksamillionFilter[];
  /** true: items the site marks as available in its stores (its "Available In Stores" switch). */
  in_stores_only?: boolean;
}

export interface BooksamillionSearchOptions extends BooksamillionListOptions {
  /** Keywords, a title, an author or an ISBN, e.g. dune. */
  query: string;
  [key: string]: unknown;
}

export interface BooksamillionDealsOptions extends BooksamillionListOptions {
  /** Keywords within the bargain books (default "Bargains", as the site's own bargain links search). */
  query?: string;
  [key: string]: unknown;
}

export interface BooksamillionItemOptions {
  /**
   * A Books-A-Million product id: an ISBN-13 or ISBN-10 for books, or the id in a product link (items[].id, e.g.
   * K9337369057699 for a movie), e.g. 9780441172719.
   */
  id?: string;
  /** Same as id (an ISBN-13 or ISBN-10). */
  isbn?: string;
  /** A booksamillion.com product link (items[].url) instead of id. */
  url?: string;
  [key: string]: unknown;
}

export interface BooksamillionStoreStockOptions extends BooksamillionItemOptions {
  /** A 5-digit US ZIP code, e.g. 35203. */
  zip: string;
}

export interface BooksamillionStoresOptions {
  /** A 5-digit US ZIP code, e.g. 35203. */
  zip: string;
  [key: string]: unknown;
}

export interface BooksamillionListsOptions {
  /**
   * A Books-A-Million list name as its links write it (features?cat=<list>): e.g. "bestfiction", "bestnonfiction",
   * "bestkids", "bestteen", "upcoming-kids", "upcoming-teen", "manga-boxed".
   */
  list?: string;
  /** A booksamillion.com list link (https://www.booksamillion.com/features?cat=<list>) instead of list. */
  url?: string;
  [key: string]: unknown;
}

export interface BooksamillionReviewsOptions extends BooksamillionItemOptions {
  /** Review page (1-200), 10 reviews a page (default 1). */
  page?: number;
}

export class BooksamillionNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, timeout = BOOKSAMILLION_TIMEOUT): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/booksamillion/${path}`, options, undefined, timeout);
  }

  /**
   * Books-A-Million's keyword search, sorted (relevance, bestselling, release date, price), filtered (product type,
   * subject, author, format, series, price range, age range, language, new releases, available in stores) and paged
   * (20 a page), with the total (the site counts at most 10,000: total_capped), facets with their counts and items
   * with the price, struck-through retail price and online availability as shown. Costs 1 credit.
   */
  async search(options: BooksamillionSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * Books-A-Million's bargain books: the site's search filtered to its Bargains product type (the same as search with
   * the filter product_type = Bargains; a product_type filter is refused here), bestselling first, with the retail
   * price struck through as shown. Sorted, filtered and paged like search. Costs 1 credit.
   */
  async deals(options: BooksamillionDealsOptions = {}): Promise<Record<string, unknown>> {
    return this.post("deals", options);
  }

  /**
   * One product by id (ISBN-13, ISBN-10 or the site's id), isbn or link: the price shown, the online, in-store,
   * Millionaire's Club and retail prices with the site's own savings as shown (online and in-store prices can
   * differ), ISBN-13, ISBN-10, UPC, format, publisher, dates, dimensions, page count, other formats, subject paths,
   * online availability, promotions and notices. An unknown product is a charged 404. Costs 1 credit.
   */
  async product(options: BooksamillionItemOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * Copies on hand (units_on_hand, exactly as the site gives it; null when it shows no unit counts, as for some
   * non-book items) at the Books-A-Million stores within 50 miles of a US ZIP for one product, with each store's
   * status line, address, phone, hours and distance. total_results is the site's own count; its store locator lists at
   * most 5 stores (count) even when it counts more. An unknown product or ZIP is a charged 404. Costs 1 credit.
   */
  async storeStock(options: BooksamillionStoreStockOptions): Promise<Record<string, unknown>> {
    return this.post("store-stock", options);
  }

  /**
   * Books-A-Million stores within 50 miles of a US ZIP, nearest first, with address, phone, hours and distance.
   * total_results is the site's own count; its store locator lists at most 5 stores (count) even when it counts more.
   * An unknown ZIP is a charged 404. Costs 1 credit.
   */
  async stores(options: BooksamillionStoresOptions): Promise<Record<string, unknown>> {
    return this.post("stores", options);
  }

  /**
   * One curated list (bestsellers, coming soon, staff and seasonal picks) by name or link, every item in the site's
   * order with its price and saving line as shown. An unknown list is a charged 404. Costs 1 credit.
   */
  async lists(options: BooksamillionListsOptions): Promise<Record<string, unknown>> {
    return this.post("lists", options);
  }

  /**
   * Customer reviews of one product, 10 a page, newest first, with the review summary (average, counts, star
   * histogram, share who recommend it, tags). No reviewer names or places. An unknown product is a charged 404. Costs 1
   * credit.
   */
  async reviews(options: BooksamillionReviewsOptions): Promise<Record<string, unknown>> {
    return this.post("reviews", options);
  }
}
