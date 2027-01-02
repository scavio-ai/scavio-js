import type { Scavio } from "../client.js";

// Uber Eats, 2 endpoints, US restaurants only, prices in USD. Every method raises the request timeout to
// UBEREATS_TIMEOUT; a longer client timeout wins.
export const UBEREATS_TIMEOUT = 100_000;

export interface UbereatsStoresOptions {
  /** US city with its two-letter state, such as Phoenix, AZ or phoenix-az, or an Uber Eats US city link. */
  city: string;
  /** One of cuisines in the answer, such as mexican, pizza or thai. Leave out for the city's main list. */
  cuisine?: string;
  /** Page of a city's main list, 1 to 5. Defaults to 1. Not with cuisine. */
  page?: number;
  [key: string]: unknown;
}

/** Send url or store_id, not both. */
export interface UbereatsStoreOptions {
  /** Uber Eats US restaurant link. Send url or store_id, not both. */
  url?: string;
  /** Instead of url: store_id from stores. */
  store_id?: string;
  [key: string]: unknown;
}

export class UbereatsNamespace {
  constructor(private client: Scavio) {}

  private post(endpoint: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/ubereats/${endpoint}`, options, undefined, UBEREATS_TIMEOUT);
  }

  /**
   * Restaurants Uber Eats lists for a US city, 20 a page and 5 pages, or one page of about 20 for a cuisine. Each has
   * store_id, name and url; cuisines and address come with the first page of a city only, and image and offer are not
   * on every page. No rating here: store has it. Grocery, convenience and liquor shops, which have no menu to read, and
   * places in nearby cities can be in the list, and it can change between calls. cuisines names the cuisine values this
   * city has. Usually 2 to 20 s; allow 100 s. 1 credit. Failed calls, incomplete menus and refused inputs are free; a
   * city, cuisine or restaurant Uber Eats does not have, and a shop without a menu, is charged.
   */
  async stores(options: UbereatsStoresOptions): Promise<Record<string, unknown>> {
    return this.post("stores", options);
  }

  /**
   * All menus of one US restaurant on Uber Eats in one answer, such as Breakfast and Lunch/Dinner, also those of other
   * hours: menus, their sections, and items with name, description, price, calories, offer, badge, sold_out and
   * has_options. Also rating, review_count as shown (7000+), address, zip, coordinates, phone, chain, open_now and
   * hours per menu. item_count counts an item once, even when it is in two sections or two menus. price is in USD
   * before fees and can differ from the restaurant's own price; it is null with priced_by_options true when the options
   * set it, and 0 for free items. has_options says that an item has options, not which. Usually 2 to 20 s; allow 100 s.
   * 1 credit. Failed calls, incomplete menus and refused inputs are free; a city, cuisine or restaurant Uber Eats does
   * not have, and a shop without a menu, is charged.
   */
  async store(options: UbereatsStoreOptions): Promise<Record<string, unknown>> {
    return this.post("store", options);
  }
}
