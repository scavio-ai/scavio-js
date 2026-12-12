import type { Scavio } from "../client.js";

// UGG (www.ugg.com, the US shop, 3 endpoints). Every option and its doc mirrors the API's own request schema; Scavio
// fetches the public page on request. UGG's US shop (boots, slippers, sandals, clothing), prices in USD; country
// accepts us only (any other value is refused). Prices are as shown by UGG: the price it shows now and the higher
// price it shows struck through during a sale, with its own discount label. Savings are never computed. Every method
// raises the request timeout to UGG_TIMEOUT and never lowers a longer client timeout. Credits: 2 per call. Failed
// calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every method (usually 5 to 15 s; allow 60 s). */
export const UGG_TIMEOUT = 60_000;

/** One of recommended, price_asc, price_desc, top_rated (default recommended, the site's own order). */
export type UggSort = "recommended" | "price_asc" | "price_desc" | "top_rated";

/** us, the only shop served (default). */
export type UggCountry = "us";

/** The sort, paging and market search and category share. */
export interface UggListingOptions {
  /** One of recommended, price_asc, price_desc, top_rated (default recommended, the site's own order). */
  sort?: UggSort;
  /** Page number, 36 items a page, 1 to 50 (default 1). */
  page?: number;
  /** us, the only shop served (default). */
  country?: UggCountry;
}

export interface UggSearchOptions extends UggListingOptions {
  /** Keywords, as typed in the shop's search box, e.g. classic mini. */
  query: string;
  [key: string]: unknown;
}

/** Send id or url. */
export interface UggCategoryOptions extends UggListingOptions {
  /** A category id: the first part of a listing link, e.g. "women-slippers" for https://www.ugg.com/women-slippers/. */
  id?: string;
  /** A listing link on www.ugg.com (the US shop), e.g. https://www.ugg.com/men-markdowns/. */
  url?: string;
  [key: string]: unknown;
}

/** Send id or url. */
export interface UggProductOptions {
  /** UGG's product id: items[].id of search or category, or the number before .html in a product link, e.g. "1101110". */
  id?: string;
  /**
   * A product link on www.ugg.com (the US shop), e.g. https://www.ugg.com/women-slippers/elea-slip-on/1171390.html;
   * its color selection is kept.
   */
  url?: string;
  /** A color code: colors[].code of a product answer or items[].color of a listing, e.g. "BLK". Default: the color the page shows first. */
  color?: string;
  /** us, the only shop served (default). */
  country?: UggCountry;
  [key: string]: unknown;
}

export class UggNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/ugg/${path}`, options, undefined, UGG_TIMEOUT);
  }

  /**
   * Search UGG's shop by keyword: 36 items a page in the site's order or sorted by price or rating, with the site's
   * total. Each item has its name, group (Women's, Men's, Kids'), price, the struck-through price and discount label
   * during a sale, the site's label (bestseller, new markdown, member exclusive), colors and image. Some keywords lead
   * straight to one product or a listing: redirect says where (a product redirect comes with no rows).
   * Usually 5 to 15 s; allow 60 s. Costs 2 credits.
   */
  async search(options: UggSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One listing of UGG's shop by its id or link, such as women's slippers, men's sale or kids' boots: 36 items a page
   * (one per color of a style) in the site's order or sorted by price or rating, with the site's total and the
   * listing's name. A listing the shop does not have is a charged 404. Usually 5 to 15 s; allow 60 s. Costs 2 credits.
   */
  async category(options: UggCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * One UGG product by its id or link, in one color: name, group, price, the struck-through price and discount label
   * during a sale, availability, the site's label, the colors with their availability, every size of the color with
   * its status as shown (in stock, selling fast, backorder with the estimated shipping text, out of stock), widths,
   * description, features, details, fit and images. No unit counts, ratings or reviews. An old id the site answers
   * with its replacement product says so in notes. A product the shop does not have is a charged 404.
   * Usually 5 to 15 s; allow 60 s. Costs 2 credits.
   */
  async product(options: UggProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }
}
