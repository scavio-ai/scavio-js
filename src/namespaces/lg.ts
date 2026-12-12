import type { Scavio } from "../client.js";

// LG (www.lg.com/us, LG's own US shop, 3 endpoints). Every option and its doc mirrors the API's own request schema;
// Scavio fetches the public page on request. TVs, monitors, laptops, home appliances, audio. Market: the US shop
// (www.lg.com/us), prices in USD; there is no country option. Keyword search is not offered: browse with categories
// and category. Prices are as shown by LG in USD: the price it asks now, its MSRP figure and the discount it shows.
// Savings are never computed. Every method raises the request timeout to LG_TIMEOUT and never lowers a longer client
// timeout. Credits: 1 per call. Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every method (usually 2 to 11 s; allow 60 s). */
export const LG_TIMEOUT = 60_000;

/** Send path or url. */
export interface LgProductOptions {
  /**
   * A product's path as category gives it (items[].path, options[].path): the part of the link after /us/, in two
   * parts, e.g. "tvs/lg-oled48c6pua-oled-4k-tv". A bare SKU is not a path.
   */
  path?: string;
  /** A product link of LG's US shop, e.g. https://www.lg.com/us/monitors/lg-39gx950b-b-gaming-monitor. */
  url?: string;
  [key: string]: unknown;
}

/** Send path or url. */
export interface LgCategoryOptions {
  /** A listing's path as categories gives it (one part, e.g. monitors, laptops, refrigerators, washers, oled-tvs). */
  path?: string;
  /** A listing link of LG's US shop, e.g. https://www.lg.com/us/refrigerators. */
  url?: string;
  [key: string]: unknown;
}

/** categories takes no options; any key given is sent as is. */
export interface LgCategoriesOptions {
  [key: string]: unknown;
}

export class LgNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/lg/${path}`, options, undefined, LG_TIMEOUT);
  }

  /**
   * One product of LG's own US shop (www.lg.com/us: TVs, monitors, laptops, home appliances, audio) by its path or
   * link: name, SKU, UPC, the price asked now, MSRP and discount as shown, LG's own stock code (shown without a ZIP
   * code) with its backorder and in-transit flags, whether LG sells it itself or another seller on its site does,
   * whether LG shows a price or points to retailers (price is null then), the model's other sizes or colors with their
   * prices, the add-on services LG offers with it (extended protection, installation, haul-away, TV setup) with their
   * prices, the outlet price when shown, the products inside a package or set, rating summary, key features, specs and
   * images. A page LG does not have is a charged 404. Usually 2 to 11 s; allow 60 s. Costs 1 credit.
   */
  async product(options: LgProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * One product listing of LG's US shop by its path or link, such as monitors, laptops, OLED TVs, refrigerators or
   * washers: the listing's first 48 items in LG's own order with name, SKU, brand, price as shown, availability and
   * image, plus its sub-listings and breadcrumbs. LG's listings take no page, sort or filter here. A listing's
   * availability is its own summary and can differ from the product page: product has LG's own stock code. A path that
   * is not a product listing is a charged 404. Usually 2 to 11 s; allow 60 s. Costs 1 credit.
   */
  async category(options: LgCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * LG's main product menu for its US shop: sections (Appliances, TV & Audio, Monitors & Laptops, Smart Home), their
   * groups and every listing under them with the path to send to category. Takes no options. Usually 2 to 11 s; allow
   * 60 s. Costs 1 credit.
   */
  async categories(options: LgCategoriesOptions = {}): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }
}
