import type { Scavio } from "../client.js";

// Samsung US Store (Samsung's own US online store: phones, tablets, watches, TVs, monitors, appliances, 1 endpoint).
// Every option and its doc mirrors the API's own request schema; Scavio fetches the public page on request. Samsung US
// Store (www.samsung.com/us, Samsung's own US online store: phones, tablets, watches, TVs, monitors, appliances).
// Prices in USD. Keyword search and category listings are not available: use a product link. Prices are as shown on
// samsung.com/us, before tax and trade-in. Savings are never computed. The method raises the request timeout to
// SAMSUNG_TIMEOUT; a longer client timeout is never lowered.
// Credits: 1 per call. Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for product (usually 2 to 10 s; allow 45 s). */
export const SAMSUNG_TIMEOUT = 45_000;

/** us (the default; no other market is offered): prices are in USD. */
export type SamsungCountry = "us";

export interface SamsungProductOptions {
  /**
   * A Samsung US product link: a buy page (e.g. https://www.samsung.com/us/smartphones/galaxy-s26-ultra/buy/ or
   * https://www.samsung.com/us/watches/galaxy-watch8/buy/galaxy-watch8-44mm-graphite-lte-sku-sm-l335udaaxaa/) or a
   * model page (e.g. https://www.samsung.com/us/tvs/qled-tv/65-inch-neo-qled-4k-qn90h-sku-qn65qn90hafxza/), or its
   * path after /us/ (e.g. smartphones/galaxy-s26-ultra/buy). variants[].url gives each model's own link.
   */
  url: string;
  /**
   * Optional: one of the models the page lists, as variants[].model_code gives it (e.g. another colour, storage or
   * size). Without it the answer is the model the link names.
   */
  model_code?: string;
  /** us (the default; no other market is offered): prices are in USD. */
  country?: SamsungCountry;
  [key: string]: unknown;
}

export class SamsungNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/samsung/${path}`, options, undefined, SAMSUNG_TIMEOUT);
  }

  /**
   * One product on the Samsung US Store by its link: the model's code, name, current price and MSRP as listed, the
   * store's stock flag (in_stock), availability and price-valid-until date, delivery estimate text, the store's badge,
   * key features, rating value and review count, the store's public sales banners shown today (offer text as shown,
   * with dates), breadcrumb, options, and every model the page lists (variants: colour, storage, carrier, size and
   * other options, each with its own code, link, price, MSRP, stock flag and delivery text). Prices in USD. Trade-in
   * and financing appear as the store's own banner text, never as the device price. Stock units and review texts are
   * not returned. A link Samsung now sends to a newer model answers that model with redirected true. An unknown
   * product, or a model_code the page does not list, is a charged 404. Usually 2 to 10 s; allow 45 s. Costs 1 credit.
   */
  async product(options: SamsungProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }
}
