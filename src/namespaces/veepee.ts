import type { Scavio } from "../client.js";

// Veepee marketplace (veepee.fr's public marketplace catalogue: home, leisure and beauty products
// from partner sellers; France only, EUR): 4 endpoints, 1 credit each. Every option and its doc
// mirrors the API's own request schema. Prices are as a visitor who is not signed in sees them; the
// struck-through reference price comes back under the page's own label (lowest_price_30_days or
// comparison_price). Veepee's flash sales and keyword search are reserved for signed-in members and
// are not covered. The server enforces the value rules and the one-of rule (product takes item_id
// with category, or url). Every call raises the request timeout to VEEPEE_TIMEOUT and never lowers
// a longer client timeout. Failed upstream calls and refused inputs are not charged; a not-found is
// charged.

/** Minimum request timeout (ms) for every veepee call (usually 1-10 s). */
export const VEEPEE_TIMEOUT = 120_000;

/**
 * relevance (default), price_asc or price_desc (the page's 3 sorts). An item with a from-price is
 * placed by one of its variants' prices, so a price sort is not always strictly ordered.
 */
export type VeepeeSort = "relevance" | "price_asc" | "price_desc";

export interface VeepeeCategoriesOptions {
  /**
   * Optional. A category path (universe/category), e.g. "maison/petit-electromenager-11228", for
   * its name, its universe's name and its current subcategories. Leave it out for every universe
   * and category of the public catalogue.
   */
  category?: string;
  [key: string]: unknown;
}

export interface VeepeeCategoryOptions {
  /**
   * A category path: universe/category or universe/category/subcategory (categories[].path,
   * subcategories[].path, items[].category_path), e.g. "maison/petit-electromenager-11228". A
   * veepee.fr category link works too.
   */
  category: string;
  /** Results page, 1-200 (48 products a page). */
  page?: number;
  sort?: VeepeeSort;
  /** A brand as the category's brand filter lists it (filters Brand options[].value, e.g. "Bosch"). */
  brand?: string;
  /** A colour as the colour filter lists it (filters Color options[].value, e.g. "Noir"). */
  color?: string;
  /** "female" or "male" (filters Gender), where the category has that filter. */
  gender?: string;
  /** A product type (filters UnisexCategory options[].value), e.g. "#38:L3/3741/3759/3814/". */
  product_type?: string;
  /** Lowest price in EUR (any bound; the page's own bands are listed in filters). */
  price_min?: number;
  /** Highest price in EUR (any bound; the page's own bands are listed in filters). */
  price_max?: number;
  [key: string]: unknown;
}

export interface VeepeeProductOptions {
  /** A Veepee item id (items[].item_id), e.g. "bppf98101260", with category. */
  item_id?: string;
  /**
   * The item's universe/category (items[].category_path), e.g. "maison/art-de-la-table-11291", with
   * item_id: Veepee serves an item under its own category.
   */
  category?: string;
  /** Or a veepee.fr product link (/gr/p/...), instead of item_id and category. */
  url?: string;
  [key: string]: unknown;
}

export interface VeepeeBrandOptions {
  /** A brand slug as Veepee's brand pages write it (brand_slug on a product, e.g. "dyson"). */
  brand: string;
  /** Results page, 1-200 (24 products a page). */
  page?: number;
  sort?: VeepeeSort;
  [key: string]: unknown;
}

export class VeepeeNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/veepee/${path}`, options, undefined, VEEPEE_TIMEOUT);
  }

  /**
   * The Veepee marketplace category tree: every universe and category of the public catalogue, or
   * one category's name and current subcategories. Scavio fetches the public veepee.fr page on
   * request. Costs 1 credit.
   */
  async categories(options: VeepeeCategoriesOptions = {}): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }

  /**
   * One Veepee marketplace category's products, 48 a page, with prices, the 30-day low or
   * comparison price and the discount shown, filtered by brand, colour, gender, product type and
   * price. Costs 1 credit.
   */
  async category(options: VeepeeCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * One Veepee marketplace item by item_id with its category, or by link: variants with their
   * prices, seller with delivery and return terms, delivery estimate, eco-participation, specs and
   * related products. No reviews exist on the page. Costs 1 credit.
   */
  async product(options: VeepeeProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /** One brand's products on the Veepee marketplace, 24 a page, with its top categories and filter counts. Costs 1 credit. */
  async brand(options: VeepeeBrandOptions): Promise<Record<string, unknown>> {
    return this.post("brand", options);
  }
}
