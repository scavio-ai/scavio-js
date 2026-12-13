import type { Scavio } from "../client.js";

// ANTOnline (a US online electronics store: graphics cards, consoles, computers, monitors, networking, 2 endpoints).
// Every option and its doc mirrors the API's own request schema; Scavio fetches the public page on request. ANTOnline
// (www.antonline.com, a US online electronics store), prices in USD. Prices are as shown on ANTOnline, before tax and
// shipping: the price, the struck MSRP and the "Save" amount where the store prints them. Savings are never computed.
// search raises the request timeout to ANTONLINE_SEARCH_TIMEOUT and product to ANTONLINE_PRODUCT_TIMEOUT; a longer
// client timeout is never lowered.
// Credits: 1 per call. Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for antonline.search() (usually 3 to 35 s; allow 180 s). */
export const ANTONLINE_SEARCH_TIMEOUT = 180_000;

/** Minimum request timeout (ms) for antonline.product() (usually 3 to 10 s; allow 60 s). */
export const ANTONLINE_PRODUCT_TIMEOUT = 60_000;

/** us (the default and the one market: ANTOnline, prices in USD). */
export type AntonlineCountry = "us";

/** One of relevance, price_asc, price_desc (default relevance, the store's own order). */
export type AntonlineSort = "relevance" | "price_asc" | "price_desc";

/** Products a page: 20, 40, 60, 80 (default 20). */
export type AntonlinePerPage = 20 | 40 | 60 | 80;

/** Send one of query, category or url. */
export interface AntonlineSearchOptions {
  /**
   * Keywords, as typed in the store's search box (e.g. rtx 5070, nintendo switch 2, laptop; up to 8 words). Send one
   * of query, category or url.
   */
  query?: string;
  /**
   * A category path as the store's links name it (e.g. Computers/Computer_Displays/Monitors,
   * Computers/Computer_Systems/Notebooks, Electronics/Gaming_Devices, Audio_Electronics/Headphones+Earphones). Send
   * one of query, category or url.
   */
  category?: string;
  /**
   * An ANTOnline listing link, such as facets[].values[].url, subcategories[].url or breadcrumb[].url give it, e.g.
   * https://www.antonline.com/rtx/5070/Product_Type=Notebook (without ?parameters: use page, sort and per_page). Send
   * one of query, category or url.
   */
  url?: string;
  /** A brand as the Brand filter's facets[].values[].value gives it (e.g. Lenovo). */
  brand?: string;
  /**
   * Filter values as facets[].values[].value gives them for every filter except Brand (e.g. Product Type=Notebook,
   * Operating System=Windows 11 Pro, or a category value such as Computer Systems), as a list; up to 6. Several
   * filters narrow the list together.
   */
  filters?: string[];
  /** Page number (default 1, up to 100). */
  page?: number;
  /** Products a page: 20, 40, 60, 80 (default 20). */
  per_page?: AntonlinePerPage;
  /** One of relevance, price_asc, price_desc (default relevance, the store's own order). */
  sort?: AntonlineSort;
  /** us (the default and the one market: ANTOnline, prices in USD). */
  country?: AntonlineCountry;
  [key: string]: unknown;
}

/** Send url, or product_id with brand. */
export interface AntonlineProductOptions {
  /**
   * An ANTOnline product link as items[].url gives it, e.g. https://www.antonline.com/Asus/Miscellaneous/1584969.
   * Send url, or product_id with brand.
   */
  url?: string;
  /**
   * The store's inventory id as items[].product_id gives it (1584969 in /Asus/Miscellaneous/1584969). Send url, or
   * product_id with brand.
   */
  product_id?: string | number;
  /**
   * The brand the store files the product under, as items[].brand gives it (Asus in /Asus/Miscellaneous/1584969);
   * required with product_id.
   */
  brand?: string;
  /** us (the default and the one market: ANTOnline, prices in USD). */
  country?: AntonlineCountry;
  [key: string]: unknown;
}

export class AntonlineNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, timeout: number): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/antonline/${path}`, options, undefined, timeout);
  }

  /**
   * One page of ANTOnline products for keywords, a category path or a listing link, in the store's own order or
   * sorted by price, optionally narrowed by brand and the store's own filters, with the store's total, page count,
   * has_next_page, the filter panel (facets, each value with its link and its count where the store prints one),
   * subcategories and breadcrumb. Each product has its id, name, brand, link, image, the price, MSRP and "Save" amount
   * as shown, available and the store's availability label, bullet points (highlights) and badges. The store sends some keywords on to one of its
   * own pages: page_type says what came back (results; landing_page, a curated page with its products but no total,
   * sort or further pages; product; no_results) and name, url and redirected say where the listing landed. A page
   * past the last, or an unknown category or link, is a charged 404. Usually 3 to 35 s; allow 180 s. Costs 1 credit.
   */
  async search(options: AntonlineSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options, ANTONLINE_SEARCH_TIMEOUT);
  }

  /**
   * One ANTOnline product by its link, or by its inventory id with its brand: the price, MSRP and "Save" amount as
   * shown, the page's price date, availability and condition, stock and shipping labels, the most one order can hold
   * and the store's limit line, badges, bullet points, MPN, GTIN, UPC, the spec table by group, images and category
   * path. An item the store shows as not available has no price fields. Ratings and reviews are not shown on
   * ANTOnline product pages. An unknown product is a charged 404. Usually 3 to 10 s; allow 60 s. Costs 1 credit.
   */
  async product(options: AntonlineProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options, ANTONLINE_PRODUCT_TIMEOUT);
  }
}
