import type { Scavio } from "../client.js";

// Verizon (Verizon's own US online device shop: phones, smartwatches, tablets, hotspots and accessories, 2 endpoints).
// Every option and its doc mirrors the API's own request schema; Scavio fetches the public page on request. Verizon's
// online shop in the United States (www.verizon.com), prices in USD. Keyword search, sorting and the shop's other
// filters are not offered: browse with category and brand. Prices are as shown by Verizon, before tax: the full retail
// price (original and, where shown, discounted), the monthly device-payment price with its term, and Verizon's own
// promotion lines as written with the buying paths they apply to (new customer, add a line, upgrade) and their line and
// plan conditions. Savings are never computed and a plan price is never part of a device price.
// Every endpoint raises the request timeout to VERIZON_TIMEOUT; a longer client timeout is never lowered.
// Credits: 1 per call. Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every endpoint (usually 3 to 25 s; allow 90 s). */
export const VERIZON_TIMEOUT = 90_000;

export interface VerizonCategoryOptions {
  /**
   * A category as the shop's links name it (smartphones, basic-phones, connected-smartwatches, tablets,
   * internet-devices, certified-pre-owned, accessories, or an accessory category such as phone-cases, audio, chargers
   * or screen-protectors) or a Verizon category link such as https://www.verizon.com/smartphones/apple/ (its brand and
   * page are read from the link).
   */
  category: string;
  /**
   * One brand as facets.brands[].value gives it (e.g. apple, samsung, google, motorola, otterbox). Leave it out for
   * every brand. Not with a category link that already names a brand.
   */
  brand?: string;
  /** Page number (default 1, up to 100); 24 products a page. */
  page?: number;
  [key: string]: unknown;
}

/** Send slug or url. */
export interface VerizonProductOptions {
  /**
   * A Verizon product as items[].slug gives it: its category and name (e.g. smartphones/apple-iphone-18-pro,
   * tablets/apple-ipad-a16 or products/apple-airpods-5). Send slug or url.
   */
  slug?: string;
  /**
   * A Verizon product link as items[].url gives it, e.g. https://www.verizon.com/smartphones/apple-iphone-18-pro/.
   * Send slug or url.
   */
  url?: string;
  [key: string]: unknown;
}

export class VerizonNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/verizon/${path}`, options, undefined, VERIZON_TIMEOUT);
  }

  /**
   * One page of a Verizon shop category (smartphones, basic phones, smartwatches, tablets, hotspots, certified
   * pre-owned phones or an accessory category) by its name or link, optionally for one brand, 24 products a page in
   * the shop's featured order, with Verizon's total, page count, has_next_page and the category's brands with their
   * counts (facets.brands). Each product has its product id, name, brand, slug, link, default SKU and model, storage,
   * colors with the shop's out-of-stock flags, the certified pre-owned flag, rating, review count, full_retail_price
   * (original_price, discounted_price), monthly_price (the monthly device-payment price with term_months and
   * down_payment; accessories show none), Verizon's promotion lines (text, type and the buying paths they apply to)
   * and the release date. A category with no products answers total 0 with no items. An unknown category or brand,
   * or a page past the last, is a charged 404. Usually 3 to 25 s; allow 90 s. Costs 1 credit.
   */
  async category(options: VerizonCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * One Verizon device or accessory by its link or slug: operating system, certified pre-owned, coming-soon and
   * out-of-stock flags, rating, review count, release date, conditions, Verizon's promotions (text, type, the buying
   * paths they apply to and the line and plan requirement as written) and every SKU (color, capacity, condition)
   * with its UPC, full retail price, device-payment terms (monthly price per term, down payment, the offer monthly
   * price with the offer it needs and its buying paths, and terms_text, Verizon's own payment disclosure as written),
   * the shop's in-stock flag, units_available (the shop's own available quantity for online orders where it shows the
   * SKU in stock, null otherwise), back-order and pre-order flags, ship date and store-pickup flag; box contents,
   * specs and the category path. Review texts and images are not returned. An unknown product is a charged 404.
   * Usually 3 to 25 s; allow 90 s. Costs 1 credit.
   */
  async product(options: VerizonProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }
}
