import type { Scavio } from "../client.js";

// Revolve (www.revolve.com, Revolve's own US shop, 3 endpoints). Every option and its doc mirrors the API's own request
// schema; Scavio fetches the public page on request. Revolve's own US shop (women's and men's clothing, dresses, shoes,
// bags, designer brands), prices in USD; country accepts us only (any other value is refused). Prices are as shown by
// Revolve: the price it asks now and the earlier price it shows struck through during a sale. Savings are never
// computed. Every method raises the request timeout to REVOLVE_TIMEOUT and never lowers a longer client timeout.
// Credits: 2 per call. Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every method (usually 5 to 25 s; allow 60 s). */
export const REVOLVE_TIMEOUT = 60_000;

/**
 * One of featured, newest, popular, price_asc, price_desc, designer (default featured, the site's own order); sale
 * listings add newest_markdowns.
 */
export type RevolveSort = "featured" | "newest" | "newest_markdowns" | "popular" | "price_asc" | "price_desc" | "designer";

/** us, the only market served (default), prices in USD. */
export type RevolveCountry = "us";

/** The sort, paging and market search and category share. */
export interface RevolveListingOptions {
  /**
   * One of featured, newest, popular, price_asc, price_desc, designer (default featured, the site's own order);
   * newest_markdowns on sale listings. Each listing offers its own set (sorts in an answer); a sort it does not offer
   * returns rows in the site's order with a note.
   */
  sort?: RevolveSort;
  /** Page number, 50 items a page, 1 to 200 (default 1). */
  page?: number;
  /** us, the only market served (default), prices in USD. */
  country?: RevolveCountry;
}

export interface RevolveSearchOptions extends RevolveListingOptions {
  /** Words to search Revolve for, as typed in its search box, e.g. maxi dress. */
  query: string;
  [key: string]: unknown;
}

/** Send url or path. */
export interface RevolveCategoryOptions extends RevolveListingOptions {
  /**
   * A Revolve listing link: a category, designer or sale page (its path ends in /br/ and a six-character id), e.g.
   * https://www.revolve.com/sale/all-sale-items/br/54cc7b/.
   */
  url?: string;
  /** The same listing as a path, e.g. dresses/br/a8e981, la-fuori/br/7a5c4c or sale/all-sale-items/br/54cc7b. */
  path?: string;
  [key: string]: unknown;
}

/** Send id or url. */
export interface RevolveProductOptions {
  /** Revolve's style number: items[].id of search or category, e.g. "LFUO-WD76". */
  id?: string;
  /** A Revolve product link, e.g. https://www.revolve.com/la-fuori-botanical-symphony-printed-bodycon-dress-in-printed/dp/LFUO-WD76/. */
  url?: string;
  /** us, the only market served (default), prices in USD. */
  country?: RevolveCountry;
  [key: string]: unknown;
}

export class RevolveNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/revolve/${path}`, options, undefined, REVOLVE_TIMEOUT);
  }

  /**
   * Search Revolve by keyword: 50 products a page in the site's order or sorted by newest, popularity, price or
   * designer, with the site's total and page count. Each row has the style number, name, brand, price and sale price,
   * other colors and image; color, category, the pre-order flag and the sizes in stock come for the first 25 rows of
   * the first page, when the page shows them (null elsewhere). No results is a charged empty answer.
   * Usually 5 to 25 s; allow 60 s. Costs 2 credits.
   */
  async search(options: RevolveSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One Revolve listing by its link or path: a designer page, a sale page or a top-level listing such as clothing,
   * dresses or sale. 50 products a page in the site's order or sorted by newest, popularity, price or designer (sale
   * listings add newest_markdowns), with the listing's title, the site's total and page count; rows as in search.
   * Some subcategory listings cannot be read: those answer an unbilled 502 (use search, a designer page or a sale
   * page). A listing Revolve does not have is a charged 404. Usually 5 to 25 s; allow 60 s. Costs 2 credits.
   */
  async category(options: RevolveCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * One Revolve product by its style number or link: name, brand, category, the price asked now and the earlier price
   * during a sale, in-stock, pre-order and final-sale flags, every size with its own price and the site's sold-out,
   * last-one, pre-order and final-sale flags, the style's colors, the delivery window shown, details, the size the
   * model wears, product measurements and images. No unit counts, ratings or reviews. A style number Revolve does not
   * have is a charged 404. Usually 5 to 25 s; allow 60 s. Costs 2 credits.
   */
  async product(options: RevolveProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }
}
