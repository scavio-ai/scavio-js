import type { Scavio } from "../client.js";

// Waterstones (the UK bookseller, 5 endpoints). Every option and its doc mirrors the API's own request schema; Scavio
// fetches the public page on request. Waterstones (www.waterstones.com, the UK bookseller: books, stationery, games
// and gifts), prices in GBP. One market: the United Kingdom, prices in GBP, so no country option. Prices are as shown
// on waterstones.com: the price and, where the site prints them, the RRP and its "Save" line. Savings are never
// computed. Up to 24 items a page and 100 pages: where the site shows "2400 items", total is null and total_label
// carries the text as shown (the most the site lists for one listing, not a count). A collection shows no total.
// Review texts and stock per shop are not returned. Every method raises the request timeout to WATERSTONES_TIMEOUT;
// a longer client timeout is never lowered.
// Credits: 1 per call. Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every waterstones method (usually 3 to 20 s; allow 60 s). */
export const WATERSTONES_TIMEOUT = 60_000;

/**
 * relevance (the default on search), bestselling (the default on category), price_asc, price_desc, rating,
 * pub_date_asc (oldest first) or pub_date_desc (newest first).
 */
export type WaterstonesSort =
  | "relevance"
  | "bestselling"
  | "price_asc"
  | "price_desc"
  | "rating"
  | "pub_date_asc"
  | "pub_date_desc";

/** The category sorts: every search sort but relevance (default bestselling). */
export type WaterstonesCategorySort = Exclude<WaterstonesSort, "relevance">;

/** 1 to 5: items rated that many stars and up, as the site's Review ratings filter. */
export type WaterstonesMinRating = 1 | 2 | 3 | 4 | 5;

/** Paging and the site's own filters, shared by search and category. */
export interface WaterstonesListingOptions {
  /** 1 (the default) to 100: 24 items a page. */
  page?: number;
  /**
   * paperback, hardback, board_book, spiral_bound, game, vinyl, calendar, cards, or a format id as the Format filter
   * gives it (facets[].values[].value).
   */
  format?: string | number;
  /**
   * Filter ids as facets[].values[].value gives them for the site's other filters (e.g. 732 Signed Edition and 733
   * Exclusive Edition under Edition type, 352 French under Language, 499 Ages 9-12 under Interest age / level), as a
   * list; up to 5.
   */
  facets?: string[];
  /** Lowest price in whole pounds (GBP), 0 to 5000. */
  min_price?: number;
  /** Highest price in whole pounds (GBP), 0 to 5000; not below min_price. */
  max_price?: number;
  /** 1 to 5: items rated that many stars and up, as the site's Review ratings filter. */
  min_rating?: WaterstonesMinRating;
  [key: string]: unknown;
}

export interface WaterstonesSearchOptions extends WaterstonesListingOptions {
  /**
   * Keywords, as typed in the site's search box: a title, an author, a subject or an ISBN (e.g. dune or
   * 9780340960196; up to 150 characters and 15 words).
   */
  query: string;
  /**
   * relevance (the default), bestselling, price_asc, price_desc, rating, pub_date_asc (oldest first) or pub_date_desc
   * (newest first).
   */
  sort?: WaterstonesSort;
  /**
   * A category id as the Category filter gives it (facets[].values[].value, e.g. 4899 Fiction, 4972 Non-Fiction, 2602
   * Children's).
   */
  category_id?: string | number;
  /** A publisher id as the Publisher filter gives it (facets[].values[].value). */
  publisher_id?: string | number;
}

/** Send one of category, collection or url. */
export interface WaterstonesCategoryOptions extends WaterstonesListingOptions {
  /**
   * A category path as the site's category links name it (e.g. fiction/science-fiction-fantasy-horror/science-fiction,
   * fiction/crime-thrillers-mystery, non-fiction/food-drink, childrens-teenage-education); a product's category_paths
   * and a category's subcategories give them. Send one of category, collection or url.
   */
  category?: string;
  /**
   * A collection as its link names it (e.g. special-editions for Signed & Special Editions, great-book-deals). Send one
   * of category, collection or url.
   */
  collection?: string;
  /**
   * A Waterstones category or collection link, e.g. https://www.waterstones.com/category/fiction/crime-thrillers-mystery
   * or https://www.waterstones.com/campaign/special-editions. Send one of category, collection or url.
   */
  url?: string;
  /**
   * bestselling (the default), price_asc, price_desc, rating, pub_date_asc (oldest first) or pub_date_desc (newest
   * first).
   */
  sort?: WaterstonesCategorySort;
  /** For a collection only: a category id as the Category filter gives it (facets[].values[].value). */
  category_id?: string | number;
  /** For a collection only: a publisher id as the Publisher filter gives it (facets[].values[].value). */
  publisher_id?: string | number;
}

/** Send isbn or url. */
export interface WaterstonesProductOptions {
  /**
   * An ISBN-13 or EAN-13 as items[].isbn gives it (hyphens allowed, e.g. 9780340960196), or an ISBN-10. Send isbn or
   * url.
   */
  isbn?: string | number;
  /**
   * A Waterstones product link as items[].url gives it, e.g.
   * https://www.waterstones.com/book/dune/frank-herbert/9780340960196. Send isbn or url.
   */
  url?: string;
  [key: string]: unknown;
}

/** A location (the 10 nearest shops) or, without one, the A-Z directory by page. */
export interface WaterstonesBookshopsOptions {
  /**
   * A town, city or postcode (e.g. Leeds, Piccadilly or EH2 2AN): the shops nearest it. Leave it out for the A-Z
   * directory.
   */
  location?: string;
  /**
   * For the A-Z directory only (no location): the page, 1 (the default) to 30. Sending page with a location is
   * refused.
   */
  page?: number;
  [key: string]: unknown;
}

/** Send shop or url. */
export interface WaterstonesBookshopOptions {
  /** A shop as shops[].shop gives it (e.g. leeds-93 or edinburgh-west-end). Send shop or url. */
  shop?: string;
  /** A Waterstones bookshop link, e.g. https://www.waterstones.com/bookshops/leeds-93. Send shop or url. */
  url?: string;
  [key: string]: unknown;
}

export class WaterstonesNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/waterstones/${path}`, options, undefined, WATERSTONES_TIMEOUT);
  }

  /**
   * Search Waterstones by keywords (a title, author, subject or ISBN): every item the results page shows with its
   * ISBN, title, authors, format, price and RRP as shown, the card's stock label and stars, plus the site's filters
   * (facets), sorted by relevance, bestselling, price, rating or publication date, and narrowed by format, category,
   * publisher, price, rating or the site's other filters (age, language, edition type); page_type, total and
   * total_label as the site shows them, pages and has_next_page. An ISBN or an exact title can open one item's page:
   * page_type is product and items holds that one item. A search that matches nothing is an empty answer with
   * page_type no_results (charged); a page past the last is a charged 404. Usually 3 to 20 s; allow 60 s. Costs 1
   * credit.
   */
  async search(options: WaterstonesSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One Waterstones item by ISBN / EAN or link: title, format, contributors with their roles, publisher, publication
   * date, pages, language, dimensions and weight, the price, RRP and "Save" line as shown, availability with the stock
   * and dispatch labels shown, the stars and review count shown, the site's subject categories and category paths,
   * images and the search for its other formats and editions (other_formats_query). An unknown ISBN is a charged 404.
   * Usually 3 to 20 s; allow 60 s. Costs 1 credit.
   */
  async product(options: WaterstonesProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * One Waterstones category (e.g. Science Fiction, Food and Drink, Children's) or collection (e.g. Signed & Special
   * Editions, Great Book Deals) by its path, name or link: the items it lists with the same fields as search, the
   * site's filters and, for a category, its sub-categories, sorted by bestselling, price, rating or publication date. A
   * collection shows no total. A category page filters by format, facets, price and rating; a collection also by
   * category_id and publisher_id. An unknown category or collection, or a page past the last, is a charged 404.
   * Usually 3 to 20 s; allow 60 s. Costs 1 credit.
   */
  async category(options: WaterstonesCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * Waterstones shops near a town, city or postcode (the 10 nearest, with the distance in miles), or the A-Z shop
   * directory a page at a time: each shop's name, address, opening line for today or tomorrow and facilities (café,
   * step-free access, Wi-Fi, toilets). Send shops[].shop to bookshop for opening times, coordinates and the shop's
   * phone. Usually 3 to 20 s; allow 60 s. Costs 1 credit.
   */
  async bookshops(options: WaterstonesBookshopsOptions = {}): Promise<Record<string, unknown>> {
    return this.post("bookshops", options);
  }

  /**
   * One Waterstones shop by its name or link: address, coordinates, facilities, the opening times the shop page lists
   * for the coming days with the site's notes for special days, and the shop's published phone number. An unknown
   * shop is a charged 404. Usually 3 to 20 s; allow 60 s. Costs 1 credit.
   */
  async bookshop(options: WaterstonesBookshopOptions): Promise<Record<string, unknown>> {
    return this.post("bookshop", options);
  }
}
