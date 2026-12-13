import type { Scavio } from "../client.js";

// Overstock (the online furniture, rugs and home store, 2 endpoints). Every option and its doc mirrors the API's own
// request schema; Scavio fetches the public page on request. Overstock (overstock.com, the online furniture, rugs and
// home store): United States, prices in USD. One market, so there is no country option. There is no keyword search:
// category takes a category link (or its path) and answers page 1 only, up to 69 items in the site's own order, with
// the page count the site states; there is no page or sort option. Prices are as shown on Overstock: the price and,
// where the page prints one, the struck-through reference price with its type (e.g. MSRP) and the saving as printed.
// Savings are never computed. Review texts are not returned. Every method raises the request timeout to
// OVERSTOCK_TIMEOUT; a longer client timeout is never lowered.
// Credits: 1 per call. Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every overstock method (usually 3 to 12 s; allow 60 s). */
export const OVERSTOCK_TIMEOUT = 60_000;

/** Send url or path. */
export interface OverstockCategoryOptions {
  /**
   * An Overstock category link (/c/<name>?t=<number>), as the site's menus and the product's categories[].url give
   * it, e.g. https://www.overstock.com/c/rugs?t=17602. Send url or path.
   */
  url?: string;
  /** The category link's path with its t number, e.g. /c/lighting?t=31087. Send url or path. */
  path?: string;
  [key: string]: unknown;
}

export interface OverstockProductOptions {
  /**
   * An Overstock product link, as items[].url gives it (/<department>/<name>/<number>/product.html), e.g.
   * https://www.overstock.com/Home-Garden/Alexander-Home-Charlotte-Modern-Ombre-Area-Rug/33416090/product.html.
   */
  url: string;
  [key: string]: unknown;
}

export class OverstockNamespace {
  constructor(private client: Scavio) {}

  private post(endpoint: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/overstock/${endpoint}`, options, undefined, OVERSTOCK_TIMEOUT);
  }

  /**
   * One Overstock category page (rugs, lighting, sofas, outdoor furniture ...) by link: the items on page 1 (up to
   * 69) with its product id, name, link, price as shown, rating, review count and image, plus the category name, the
   * page count the site states and the site's order (sort). Keyword search and later pages are not available. A link
   * without an item list is a charged 404. Usually 3 to 12 s; allow 60 s. Costs 1 credit.
   */
  async category(options: OverstockCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * One Overstock item by link: name, brand, sku, the price as shown, the reference price (e.g. MSRP) with the saving
   * as printed, the sale flag, availability, rating and review count, every option (size, colour, set) with its own
   * price, reference price, status and units available as the site gives them, the specifications, the category path
   * and the images. Review texts are not returned. An unknown item is a charged 404. Usually 3 to 12 s; allow 60 s.
   * Costs 1 credit.
   */
  async product(options: OverstockProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }
}
