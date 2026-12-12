import type { Scavio } from "../client.js";

// ASUS (ASUS's own online store, 2 endpoints). Every option and its doc mirrors the API's own request schema; Scavio
// fetches the public page on request. Markets: us (USD), ca (CAD), gb (GBP), au (AUD) and de (EUR, German store), each
// in its own currency. Keyword search is not offered: browse with category. Prices are as shown by ASUS: the price
// asked now and, when ASUS shows one, the higher regular price with the site's own discount wording. Savings are never
// computed. category raises the request timeout to ASUS_LISTING_TIMEOUT and product to ASUS_TIMEOUT; a longer client
// timeout is never lowered. Credits: 1 per call. Failed calls and refused inputs are not charged; a not-found is
// charged.

/** Minimum request timeout (ms) for product (usually 3 to 12 s; allow 60 s). */
export const ASUS_TIMEOUT = 60_000;

/** Minimum request timeout (ms) for category (usually 12 to 40 s; allow 180 s). */
export const ASUS_LISTING_TIMEOUT = 180_000;

/** One of us, ca, gb, au, de (default us). uk is accepted for gb. */
export type AsusCountry = "us" | "ca" | "gb" | "uk" | "au" | "de";

/**
 * One of newest, in_stock, price_asc, price_desc: the store's own default (newest in us, ca and au; in_stock, the
 * store's In Stock order, in gb and de) or a price sort (price_asc, price_desc; not in gb, where only the store's
 * default is offered).
 */
export type AsusSort = "newest" | "in_stock" | "price_asc" | "price_desc";

export interface AsusCategoryOptions {
  /**
   * A store category slug as categories[].slug lists it: laptops, displays-desktops, mobile-handhelds,
   * motherboards-components, networking-iot-servers or accessories in the US store.
   */
  category: string;
  /** A subcategory slug as subcategories[].slug lists it (e.g. for-gaming under laptops); all (the default) is the whole category. */
  subcategory?: string;
  /**
   * One of newest, in_stock, price_asc, price_desc: the store's own default (newest in us, ca and au; in_stock, the
   * store's In Stock order, in gb and de) or a price sort (price_asc, price_desc; not in gb, where only the store's
   * default is offered). The store orders by its own price key, which can differ from the price shown.
   */
  sort?: AsusSort;
  /** Page of 12 items, 1 to 5 (default 1). */
  page?: number;
  /** One of us, ca, gb, au, de (default us). uk is accepted for gb. */
  country?: AsusCountry;
  [key: string]: unknown;
}

/** Send url or slug. */
export interface AsusProductOptions {
  /**
   * A product page of the ASUS store: items[].buy_url of category, e.g.
   * https://eshop.asus.com/us/90nr0k11-m000y0-asus-tuf-gaming-f16-2026.html. The market is read from the link.
   */
  url?: string;
  /** The page name of a store product link without .html, with country, e.g. 90nr0k11-m000y0-asus-tuf-gaming-f16-2026. */
  slug?: string;
  /** One of us, ca, gb, au, de (default us). uk is accepted for gb. */
  country?: AsusCountry;
  [key: string]: unknown;
}

export class AsusNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, minTimeout: number): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/asus/${path}`, options, undefined, minTimeout);
  }

  /**
   * One page of an ASUS store category (ASUS's own eShop: laptops, displays and desktops, handhelds, motherboards and
   * components, networking, accessories) or one of its subcategories (12 items) in the store's default order or by
   * price, with the store's total: each item's name, model link, store link, price, regular price, stock state,
   * colors, spec bullets and New / Deal flags, plus the category's subcategories with counts and the store's
   * categories. Send an item's buy_url to product; an item without buy_url has no single store page. Some items
   * appear twice in a listing, once per configuration (part_number differs). A category or subcategory the store does
   * not list is a charged 404. Usually 12 to 40 s; allow 180 s. Costs 1 credit.
   */
  async category(options: AsusCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options, ASUS_LISTING_TIMEOUT);
  }

  /**
   * One product page of the ASUS store by its link (items[].buy_url of category): name, brand, SKU, price, regular
   * price, stock state and, for configurable products, every configuration with its SKU, options (such as processor,
   * memory, storage and color), price, regular price and whether the store offers it now. A link that names one
   * configuration (?config=) echoes its SKU as requested_sku and its row as selected_variant. A page the store does
   * not have is a charged 404. Usually 3 to 12 s; allow 60 s. Costs 1 credit.
   */
  async product(options: AsusProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options, ASUS_TIMEOUT);
  }
}
