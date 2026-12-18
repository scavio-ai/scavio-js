import type { Scavio } from "../client.js";

// London Drugs (the Canadian retail and drugstore chain, 4 endpoints). Every option and its doc mirrors the API's own
// request schema; Scavio fetches the public page on request. London Drugs (londondrugs.com, the Canadian retail and
// drugstore chain): the English site, prices in Canadian dollars as shown on London Drugs. One site, so there is no
// country, currency or language option; the stores are in British Columbia, Alberta, Saskatchewan and Manitoba. search
// takes query or category, not both; filters takes at most 10 facets of up to 20 values, and filters.price (a range as
// facets lists it) is not sent with min_price / max_price; min_price must not be above max_price; page is 1 to 250 and
// page_size 16, 32 or 48 (anything else is refused with a 400). product takes product_code or url, not both. stores
// takes latitude and longitude together, or province, not both, or nothing for every store. Prices are as shown on
// London Drugs: price, sale_price while a sale price is shown and list_price, the regular price; savings are never
// computed. Ratings and review counts are London Drugs' own figures; review text and reviewer details are never
// returned. Store phones are the stores' published business numbers. Every method raises the request timeout to
// LONDONDRUGS_TIMEOUT; a longer client timeout is never lowered.
// Credits: 1 per call. Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every londondrugs method (usually 2 to 20 s; allow 90 s). */
export const LONDONDRUGS_TIMEOUT = 90_000;

/**
 * recommended (default, London Drugs' own order), price_low_to_high, price_high_to_low, highest_rated (its Highest Rated
 * order), name_a_z or name_z_a (by product name).
 */
export type LondondrugsSort =
  | "recommended"
  | "price_low_to_high"
  | "price_high_to_low"
  | "highest_rated"
  | "name_a_z"
  | "name_z_a";

/** Send query or category, not both. */
export interface LondondrugsSearchOptions {
  /**
   * Words typed into London Drugs' search box, e.g. toothpaste. Send query or category, not both. London Drugs shows a
   * category page for many words (e.g. headphones): the answer then says so (redirected true) and carries that category.
   */
  query?: string;
  /**
   * A category code from categories or a search answer's category.subcategories (e.g. 451 Headphones, 855 Shampoo), or
   * a category link from londondrugs.com (e.g. https://www.londondrugs.com/category/headphones/c/451). Send query or
   * category, not both.
   */
  category?: string | number;
  /** One brand or a list (any of them), as facets brand lists them, e.g. "apple" or ["audio technica", "beats"]. */
  brand?: string | string[];
  /**
   * Facet filters: facet id -> one value or a list (any of them), with ids and values as facets lists them, e.g.
   * { department: "noise_cancelling", colour: "black" } or { price: "[20 TO 50]" }. Facets differ by page (brand,
   * department, sub_department, colour, scent, proudly_canadian, vegan or fragrance-free attributes, price ranges).
   * Several facets narrow together; up to 10 facets of up to 20 values. filters.price is not sent with min_price /
   * max_price.
   */
  filters?: Record<string, string | string[]>;
  /** Lowest price in Canadian dollars, up to 2 decimals (London Drugs' price filter, any range). */
  min_price?: number;
  /** Highest price in Canadian dollars, up to 2 decimals; not below min_price. */
  max_price?: number;
  /** true for London Drugs' Proudly Canadian filter (Canadian Made, Canadian Designed and Product of Canada items). */
  proudly_canadian?: boolean;
  /** One of the 6 sorts (LondondrugsSort; default recommended, London Drugs' own order). */
  sort?: LondondrugsSort;
  /** Page number, 1 to 250. Default 1. */
  page?: number;
  /** Results per page: 16 (default, as London Drugs shows them), 32 or 48. */
  page_size?: 16 | 32 | 48;
  [key: string]: unknown;
}

/** Send product_code or url, not both. */
export interface LondondrugsProductOptions {
  /**
   * items[].product_code of search: an L or M followed by 7 digits (M codes are items with options such as colour; L
   * codes are one item or one variant), e.g. "M0011787" or "L2677794". Send product_code or url, not both.
   */
  product_code?: string;
  /**
   * A product link from londondrugs.com (items[].url of search), e.g.
   * https://www.londondrugs.com/products/jbl-endurance-peak-3-true-wireless-earbuds/p/M0011787. Send product_code or
   * url, not both.
   */
  url?: string;
  [key: string]: unknown;
}

/** Takes no input. */
export interface LondondrugsCategoriesOptions {
  [key: string]: unknown;
}

/** Send latitude and longitude together, or province, not both; nothing for every store. */
export interface LondondrugsStoresOptions {
  /**
   * Latitude of a point in Canada, e.g. 49.2827: the stores near it, by distance, with hours, services and department
   * phones. Send with longitude.
   */
  latitude?: number;
  /** Longitude of the point (negative, west), e.g. -123.1207. Send with latitude. */
  longitude?: number;
  /**
   * Without a point: the store directory for one province, bc, ab, sk or mb (or the name, e.g. Alberta). Default every
   * store. Send province or latitude / longitude, not both.
   */
  province?: string;
  [key: string]: unknown;
}

export class LondondrugsNamespace {
  constructor(private client: Scavio) {}

  private post(endpoint: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/londondrugs/${endpoint}`, options, undefined, LONDONDRUGS_TIMEOUT);
  }

  /**
   * Products on London Drugs for the words typed or the category chosen, with the page's filters (brand, department,
   * colour, price range, Proudly Canadian and the other facets it shows) and its sorts (recommended, price low to high,
   * price high to low, highest rated, name A-Z, name Z-A): 16, 32 or 48 results per page, with the total and page count
   * as shown, the facets with their counts and, on a category, its sub-categories with counts. London Drugs shows a
   * category page for many words (e.g. headphones): the answer then says so (redirected true, page_type category and a
   * note) and carries that category's products. Each row with its product code (an L or M followed by 7 digits; an M
   * code is an item with options, listed with every variant's L code), price, sale_price and list_price as shown,
   * availability, exact online stock units where the page gives them, the ship to home and in-store pickup flags,
   * badges and London Drugs' own rating and review count. A page past page_count answers an empty list with a note.
   * Usually 2 to 20 s; allow 90 s. Costs 1 credit.
   */
  async search(options: LondondrugsSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One London Drugs product by its product code or link: name, brand, UPC, model, price, sale price and list price as
   * shown with the sale label, the price range across options, the quantity price tiers with their end dates where
   * given, availability, exact online stock units, the most one order can hold, the ship to home, in-store pickup,
   * same-day delivery and special order flags, badges, rating and review count, description, specifications, images,
   * the category and its path, the options with every variant's product code, the selected variant with its own UPC,
   * prices and stock, and the protection plans offered with their prices. A variant's L code returns its item with
   * that variant as selected_variant. Product names and descriptions are as London Drugs gives them. A product London
   * Drugs does not have is a charged 404. Usually 2 to 20 s; allow 90 s. Costs 1 credit.
   */
  async product(options: LondondrugsProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * London Drugs' category menu as the site shows it: every category with its code, name, link and sub-categories (four
   * levels), the codes search takes as category; count is every category in the tree and top_level the top categories.
   * Usually 2 to 20 s; allow 90 s. Costs 1 credit.
   */
  async categories(options: LondondrugsCategoriesOptions = {}): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }

  /**
   * London Drugs stores: every store of the store directory (or one province's) with its code, name, link, address,
   * city, province, postal code and phone, or, for a latitude and longitude, the stores near that point as London Drugs'
   * store locator lists them, with distance, weekly hours, store, post office and insurance hours as shown, services,
   * department phone numbers, fulfilment types and the same-day delivery flag. Store phones are the stores' published
   * business numbers. A point with no store nearby answers an empty list with a note. Usually 2 to 20 s; allow 90 s.
   * Costs 1 credit.
   */
  async stores(options: LondondrugsStoresOptions = {}): Promise<Record<string, unknown>> {
    return this.post("stores", options);
  }
}
