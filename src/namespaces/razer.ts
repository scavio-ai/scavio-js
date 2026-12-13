import type { Scavio } from "../client.js";

// Razer Store (Razer's own online store: gaming mice, keyboards, headsets, laptops, chairs and accessories, 1
// endpoint). Every option and its doc mirrors the API's own request schema; Scavio fetches the public page on request.
// Razer Store (www.razer.com, Razer's own online store: gaming mice, keyboards, headsets, laptops, chairs and
// accessories). Storefronts: us (USD, the default), ca (CAD), gb (GBP), eu (EUR), au (AUD), sg (SGD), ap
// (Asia-Pacific, NZD) and hk (HKD), all in English, each with its own prices and SKUs. Keyword search and category
// listings are not available: use a product link. Prices are as shown on razer.com; a sale price comes with the
// store's regular price as was_price. Savings are never computed. The method raises the request timeout to
// RAZER_TIMEOUT; a longer client timeout is never lowered.
// Credits: 1 per call. Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for product (usually 2 to 10 s; allow 45 s). */
export const RAZER_TIMEOUT = 45_000;

/**
 * The storefront: us (USD, the default), ca (CAD), gb (GBP), eu (EUR), au (AUD), sg (SGD), ap (Asia-Pacific, NZD) or
 * hk (HKD), all in English.
 */
export type RazerCountry = "us" | "ca" | "gb" | "eu" | "au" | "sg" | "ap" | "hk";

export interface RazerProductOptions {
  /**
   * A Razer Store product link (e.g. https://www.razer.com/gaming-mice/razer-viper-v3-pro or
   * https://www.razer.com/gb-en/gaming-laptops/razer-blade-16), a variant's own link ending in its SKU (e.g.
   * https://www.razer.com/gaming-mice/razer-viper-v3-pro/RZ01-05120200-R3U1), or its path (e.g.
   * gaming-mice/razer-viper-v3-pro). variants[].url gives each variant's own link.
   */
  url: string;
  /**
   * Optional: one of the variants the page lists, as variants[].sku gives it (e.g. another colour, edition,
   * configuration or bundle). Without it the answer is the variant the link names, else the one the store opens the
   * page with. SKUs differ by storefront.
   */
  sku?: string;
  /**
   * The storefront: us (USD, the default), ca (CAD), gb (GBP), eu (EUR), au (AUD), sg (SGD), ap (Asia-Pacific, NZD)
   * or hk (HKD), all in English. A link from one of these storefronts (e.g. /gb-en/...) sets it by itself.
   */
  country?: RazerCountry;
  [key: string]: unknown;
}

export class RazerNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/razer/${path}`, options, undefined, RAZER_TIMEOUT);
  }

  /**
   * One product on the Razer Store by its link: the product's code and name, and for the variant the link or sku names
   * its SKU, name, price as shown, regular price shown next to a sale price (was_price), the store's low and high
   * price for the product (price_range), stock status (in stock, low stock, out of stock or pre-order with the ship
   * date as shown), the store's badge and offer line, option values, category, summary, image, key features,
   * specifications, delivery options as listed and rating value, plus every variant the page lists (variants: colour,
   * edition, configuration or bundle, each with its own SKU, link, options, price, regular price, stock status and
   * rating). Storefronts: us (USD, the default), ca (CAD), gb (GBP), eu (EUR), au (AUD), sg (SGD), ap (Asia-Pacific,
   * NZD) and hk (HKD), all in English. Prices shown to members are never returned as a price: vip_only flags them.
   * Stock units, review counts and review texts are not returned. An unknown product, or a sku the page does not
   * list, is a charged 404. Usually 2 to 10 s; allow 45 s. Costs 1 credit.
   */
  async product(options: RazerProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }
}
