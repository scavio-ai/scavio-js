import type { Scavio } from "../client.js";

// CanaKit (CanaKit's own online store: Raspberry Pi kits and boards, Arduino, electronic kits and parts, 2 endpoints).
// Every option and its doc mirrors the API's own request schema; Scavio fetches the public page on request. CanaKit
// (www.canakit.com, CanaKit's own online store: Raspberry Pi kits and boards, Arduino, electronic kits and parts).
// Category prices are in USD; product prices are in USD, or in CAD with country ca. Keyword search is not available:
// use a category path. Prices are as shown on canakit.com, before tax and shipping. Savings are never computed.
// Every endpoint raises the request timeout to CANAKIT_TIMEOUT; a longer client timeout is never lowered.
// Credits: 1 per call. Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every endpoint (usually 1 to 5 s; allow 30 s). */
export const CANAKIT_TIMEOUT = 30_000;

/** us (the default): category prices are in USD. */
export type CanakitCategoryCountry = "us";

/** us (the default, prices in USD) or ca (prices in CAD, as canakit.com shows them for Canada). */
export type CanakitCountry = "us" | "ca";

export interface CanakitCategoryOptions {
  /**
   * A category path as the store's links name it (e.g. raspberry-pi-5, raspberry-pi/pi-pico, raspberry-pi/pi-4-kits,
   * raspberry-pi/pi-500, arduino/boards, arduino/arduino-kits, accessories/cables, accessories/breadboards,
   * electronic-kits/color-organs; raspberry-pi, arduino, electronic-kits, accessories or categories list
   * subcategories) or a CanaKit category link such as https://www.canakit.com/raspberry-pi-5 (without a query).
   * subcategories[].category gives the paths below a category.
   */
  category: string;
  /** us (the default): category prices are in USD. */
  country?: CanakitCategoryCountry;
  [key: string]: unknown;
}

/** Send slug or url. */
export interface CanakitProductOptions {
  /**
   * The product page name as items[].slug gives it (the link without https://www.canakit.com/ and .html, e.g.
   * raspberry-pi-5-8gb). Send slug or url.
   */
  slug?: string;
  /** A CanaKit product link as items[].url gives it, e.g. https://www.canakit.com/raspberry-pi-5-8gb.html. Send slug or url. */
  url?: string;
  /** us (the default, prices in USD) or ca (prices in CAD, as canakit.com shows them for Canada). */
  country?: CanakitCountry;
  [key: string]: unknown;
}

export class CanakitNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/canakit/${path}`, options, undefined, CANAKIT_TIMEOUT);
  }

  /**
   * A CanaKit category (Raspberry Pi 5, Pi Pico, Pi 4 kits, Pi 500, boards and accessories, Arduino boards and kits,
   * electronic kits, cables, breadboards, power supplies and other parts) by its path or link: every product the
   * category shows, in the store's order, with its page name (slug), name, page link, the store's badge and the price
   * as shown (price_is_from flags a "From" price; price is null where the tile shows none), or for a parent category
   * its subcategories; plus the category's name, link, count and breadcrumb. Prices in USD. The store shows no pages,
   * sorting, filters or stock on a category: the whole category is answered at once. An unknown category is a
   * charged 404. Usually 1 to 5 s; allow 30 s. Costs 1 credit.
   */
  async category(options: CanakitCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * One CanaKit product by its link or page name: name, brand, SKU, the price as shown, the store's stock label (e.g.
   * In Stock), whether an order option is shown (orderable), every option the page lists (variants, e.g. memory size
   * or kit contents: name, SKU, its own page where the store links one, price, orderable and the store's label where
   * it shows one instead, e.g. Sold Out), the option selector linking sibling pages (option_groups), bullet features,
   * breadcrumb and related items. Prices in USD, or in CAD with country ca. Stock units, ratings and review texts are
   * not shown by the store. An unknown product is a charged 404. Usually 1 to 5 s; allow 30 s. Costs 1 credit.
   */
  async product(options: CanakitProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }
}
