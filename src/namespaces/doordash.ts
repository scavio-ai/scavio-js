import type { Scavio } from "../client.js";

// DoorDash, 2 endpoints, US restaurants only, prices in USD. Every method raises the request timeout to
// DOORDASH_TIMEOUT; a longer client timeout wins.
export const DOORDASH_TIMEOUT = 100_000;

export interface DoordashStoresOptions {
  /** US city with its two-letter state, such as Phoenix, AZ or phoenix-az, or a DoorDash city link. */
  city: string;
  /** A DoorDash cuisine, such as mexican, thai or bakery; cuisines in the answer lists some. Leave out for the city's main list. */
  cuisine?: string;
  [key: string]: unknown;
}

/** Send url or store_id, not both. */
export interface DoordashStoreOptions {
  /** DoorDash restaurant link. Send url or store_id, not both. */
  url?: string;
  /** Instead of url: store_id from stores. */
  store_id?: string | number;
  [key: string]: unknown;
}

export class DoordashNamespace {
  constructor(private client: Scavio) {}

  private post(endpoint: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/doordash/${endpoint}`, options, undefined, DOORDASH_TIMEOUT);
  }

  /**
   * Restaurants DoorDash lists for a US city, all cuisines or one: up to 50, with store_id, name, url, cuisine, rating,
   * review_count, price_range, address and image. No second page: ask for a cuisine to get others. DoorDash can answer
   * the same city with a different list on the next call. The list can include nearby cities and a few grocery or
   * convenience shops, which have no menu to read. cuisines lists the cuisine values the page links to. Usually 2 to 25
   * s; allow 100 s. 2 credits. Failed calls, incomplete menus and refused inputs are free; a city, cuisine or
   * restaurant DoorDash does not have, and a shop without a menu, is charged.
   */
  async stores(options: DoordashStoresOptions): Promise<Record<string, unknown>> {
    return this.post("stores", options);
  }

  /**
   * One US restaurant on DoorDash with its whole current menu: sections with their items, and for each item its name,
   * description, price, price_from, regular_price, offer, badge and image. Also rating, review_count, address,
   * coordinates, phone, hours, open_now, offers_delivery, offers_pickup and dashpass. An item can be in two sections,
   * such as Most Ordered and its own; item_count counts it once. Prices are DoorDash's menu prices in USD, before fees,
   * and can differ from the restaurant's own. price_from true marks a starting price, price null an item shown without
   * one, offer an offer on several at once. other_menus names the menus shown at other hours, without their items. A
   * few listed restaurants have no menu on DoorDash's website: those answer 502 and are free. Usually 2 to 25 s; allow
   * 100 s. 2 credits. Failed calls, incomplete menus and refused inputs are free; a city, cuisine or restaurant
   * DoorDash does not have, and a shop without a menu, is charged.
   */
  async store(options: DoordashStoreOptions): Promise<Record<string, unknown>> {
    return this.post("store", options);
  }
}
