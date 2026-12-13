import type { Scavio } from "../client.js";

// The Works (the UK books, toys, games, jigsaws, stationery and crafts store, 4 endpoints). Every option and its doc
// mirrors the API's own request schema; Scavio fetches the public page on request. The Works (www.theworks.co.uk, the
// UK books, toys, games, stationery and crafts store), prices in GBP. One market: the United Kingdom, prices in GBP,
// so no country option. The Works describes itself as an in-store retailer with 500+ stores in the UK and Ireland:
// theworks.co.uk shows the range and its prices, and its product pages ask shoppers to check stock with their local
// store. Prices are as shown on theworks.co.uk: the price and, where the site prints them, the RRP or the "Was" price
// and its "Save" line. Savings are never computed. Up to 100 items a page (20 by default) and 500 pages; total is the
// site's own count of matching items. Review texts and stock per store are not returned. Every method raises the
// request timeout to THEWORKS_TIMEOUT; a longer client timeout is never lowered.
// Credits: 1 per call. Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every theworks method (usually 1 to 8 s; allow 45 s). */
export const THEWORKS_TIMEOUT = 45_000;

/** default (the site's own order, the default), best_selling, new_arrivals, a_to_z, z_to_a, price_asc or price_desc. */
export type TheworksSort =
  | "default"
  | "best_selling"
  | "new_arrivals"
  | "a_to_z"
  | "z_to_a"
  | "price_asc"
  | "price_desc";

/** Miles: 15 (the default), 30, 50, 100 or 300, as the site's store finder offers. */
export type TheworksRadius = 15 | 30 | 50 | 100 | 300;

/** One filter value as facets[].values[].value gives it, or a list of them (several values of one key match any). */
export type TheworksFilterValue = string | number | Array<string | number>;

/** Paging, sort and the site's own filters, shared by search and category. */
export interface TheworksListingOptions {
  /** 1 (the default) to 500. */
  page?: number;
  /** Items a page, 1 to 100 (default 20). */
  per_page?: number;
  /**
   * default (the site's own order, the default), best_selling, new_arrivals, a_to_z, z_to_a, price_asc or
   * price_desc.
   */
  sort?: TheworksSort;
  /**
   * The site's own filters: a facets[].key (e.g. brand, numOfPieces, offer, format, genre, interestAge) to one
   * facets[].values[].value or a list of them, e.g. {"brand": "Corner Piece", "numOfPieces": ["1000", "500"]} or
   * {"offer": "2 for £16 Jigsaw Puzzles"}; several values of one key match any of them; up to 5 keys and 10 values a
   * key.
   */
  filters?: Record<string, TheworksFilterValue>;
  /**
   * Lowest price in pounds (GBP), as a Price filter range gives it (facets[].values[].min_price); 0 to 10000, at most
   * 2 decimals, below max_price.
   */
  min_price?: number;
  /**
   * Highest price in pounds (GBP), as a Price filter range gives it (facets[].values[].max_price); 0 to 10000, at most
   * 2 decimals, above min_price.
   */
  max_price?: number;
  [key: string]: unknown;
}

export interface TheworksSearchOptions extends TheworksListingOptions {
  /**
   * Keywords, as typed in the site's search box: a title, an author, a brand, a kind of item or an EAN / ISBN (e.g.
   * notebook; up to 150 characters).
   */
  query: string;
  /**
   * A category id as the Categories filter gives it (facets[].values[].value, e.g. art-paper, fiction-books): the
   * search within that category.
   */
  category_id?: string;
}

/** Send one of category, category_id or url. */
export interface TheworksCategoryOptions extends TheworksListingOptions {
  /**
   * A category path as the site's links name it (e.g. books, books/fiction-books, toys-and-games/jigsaws,
   * art-and-craft/art-supplies/art-paper); a product's breadcrumb gives them. Send one of category, category_id or url.
   */
  category?: string;
  /**
   * A category id as the Categories filter gives it (facets[].values[].value, e.g. fiction-books, jigsaws). Send one
   * of category, category_id or url.
   */
  category_id?: string;
  /**
   * A The Works category link, e.g. https://www.theworks.co.uk/c/toys-and-games/jigsaws. Send one of category,
   * category_id or url.
   */
  url?: string;
}

/** Send ean or url. */
export interface TheworksProductOptions {
  /**
   * An EAN-13 or ISBN-13 as items[].ean gives it (e.g. 5052089426665 or 9780241810309), an 8-digit EAN, an ISBN-10
   * (hyphens and spaces allowed) or the item number WKS_<EAN>. Send ean or url.
   */
  ean?: string | number;
  /**
   * A The Works product link as items[].url gives it, e.g.
   * https://www.theworks.co.uk/p/jigsaws/teatime-trouble-1000-piece-jigsaw-puzzle/5052089426665.html. Send ean or
   * url.
   */
  url?: string;
  [key: string]: unknown;
}

/** A point (coordinates only: a postcode is not accepted) and a radius. */
export interface TheworksStoresOptions {
  /** Latitude of the point to search from, 49 to 61 (the UK and Ireland), e.g. 53.7997 for Leeds. */
  latitude: number;
  /** Longitude of the point to search from, -11 to 2.5, e.g. -1.5492 for Leeds. */
  longitude: number;
  /** Miles: 15 (the default), 30, 50, 100 or 300, as the site's store finder offers. */
  radius?: TheworksRadius;
  [key: string]: unknown;
}

export class TheworksNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/theworks/${path}`, options, undefined, THEWORKS_TIMEOUT);
  }

  /**
   * Search The Works by keywords (a title, author, brand, kind of item or EAN / ISBN): every item the results page
   * lists with its EAN, name, price and the RRP or was price as shown, the site's in-stock flag, stars and review
   * count, plus the site's filters with their counts (facets), sorted by best selling, new arrivals, name or price,
   * and narrowed by category, price range or the site's other filters (brand, offer, format, age, pieces); page_type,
   * total, pages and has_next_page. Where the site opens one of its categories for a keyword (e.g. jigsaw), the answer
   * is that category's list, with page_type category. A search that matches nothing is an empty answer (charged); a
   * page past the last is a charged 404. Usually 1 to 8 s; allow 45 s. Costs 1 credit.
   */
  async search(options: TheworksSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One The Works category (e.g. Books, Fiction Books, Jigsaw Puzzles, Art Paper) by its path, id or link: the items
   * it lists with the same fields as search and the site's filters with their counts (sub-categories, brand,
   * multi-buy offer, format, genre, age, pieces, price), sorted by best selling, new arrivals, name or price. An
   * unknown category, or a page past the last, is a charged 404. Usually 1 to 8 s; allow 45 s. Costs 1 credit.
   */
  async category(options: TheworksCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * One The Works item by EAN / ISBN or link: name, item number, format and authors for a book, brand, the price, RRP
   * or was price and "Save" line as shown, the multi-buy offers the page names (e.g. 2 for £16 Jigsaw Puzzles), the
   * site's in-stock flag, product status and the stock line shown beside it, stars and review count, the Product
   * Information list (details: ISBN, publisher, format, pieces, sizes), features, the category trail (breadcrumb) and
   * images. An unknown EAN is a charged 404. Usually 1 to 8 s; allow 45 s. Costs 1 credit.
   */
  async product(options: TheworksProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * The Works stores near a point (latitude and longitude, within 15 to 300 miles), in order of distance: each
   * store's id, name, address, coordinates, the distance the store finder shows (distance_label, and distance_miles
   * where it is a figure), its published phone number, the week's opening hours and the site's lines for holiday
   * dates (special_hours). Coordinates only: a postcode is not accepted. Stock per store is not returned. A point with
   * no store in range is an empty answer (charged). Usually 1 to 8 s; allow 45 s. Costs 1 credit.
   */
  async stores(options: TheworksStoresOptions): Promise<Record<string, unknown>> {
    return this.post("stores", options);
  }
}
