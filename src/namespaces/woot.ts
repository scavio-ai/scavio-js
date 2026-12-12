import type { Scavio } from "../client.js";

// Woot (www.woot.com, the US daily deals shop, 5 endpoints). Every option and its doc mirrors the API's own request
// schema; Scavio fetches the public page on request. Woot sells in the US only: prices in USD; there is no country
// option. Keyword search does not exist on Woot: browse with category, events and event. Prices are as shown by Woot:
// the price asked now and the price Woot labels "Reference Price", which Woot says may not be the prevailing market
// price. Savings are never computed. offer, event and clearance raise the request timeout to WOOT_TIMEOUT; category
// and events raise it to WOOT_LISTING_TIMEOUT; a longer client timeout is never lowered. Credits: 1 per call. Failed
// calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for offer, event and clearance (usually 2 to 18 s; allow 60 s). */
export const WOOT_TIMEOUT = 60_000;

/** Minimum request timeout (ms) for category and events (usually 8 to 40 s; allow 150 s). */
export const WOOT_LISTING_TIMEOUT = 150_000;

/** One of home, electronics, computers, tools, sport, grocery (Clearance has its own endpoint, clearance). */
export type WootCategory = "home" | "electronics" | "computers" | "tools" | "sport" | "grocery";

/** One of bestselling, discount, newest, price_asc, price_desc (default bestselling, the site's Bestselling). */
export type WootSort = "bestselling" | "discount" | "newest" | "price_asc" | "price_desc";

/** Send slug or url. */
export interface WootOfferOptions {
  /**
   * The last part of an offer link: items[].slug of category, event or clearance, e.g.
   * "thrustmaster-sol-r1-flight-joystick-10".
   */
  slug?: string;
  /** An offer link, e.g. https://electronics.woot.com/offers/thrustmaster-sol-r1-flight-joystick-10. */
  url?: string;
  [key: string]: unknown;
}

/** Send slug or url. */
export interface WootEventOptions {
  /** The last part of an event link: events[].slug of events, or event.slug of an offer, e.g. "best-of-woot-22". */
  slug?: string;
  /** An event link, e.g. https://sport.woot.com/plus/smartwool-socks-apparel. */
  url?: string;
  [key: string]: unknown;
}

/** clearance takes no options; any key given is sent as is. */
export interface WootClearanceOptions {
  [key: string]: unknown;
}

export interface WootCategoryOptions {
  /** One of home, electronics, computers, tools, sport, grocery. */
  category: WootCategory;
  /**
   * A subcategory slug as category or events lists it (subcategories[].slug), e.g. headphones; all (the default) is
   * the whole category.
   */
  subcategory?: string;
  /** One of bestselling, discount, newest, price_asc, price_desc (default bestselling). */
  sort?: WootSort;
  /** Page of 12 offers, 1 to 500 (default 1). */
  page?: number;
  [key: string]: unknown;
}

export interface WootEventsOptions {
  /** One of home, electronics, computers, tools, sport, grocery. */
  category: WootCategory;
  [key: string]: unknown;
}

export class WootNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, minTimeout: number): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/woot/${path}`, options, undefined, minTimeout);
  }

  /**
   * One offer of Woot (woot.com, the daily deals shop) by its slug or link (shirt.woot.com included): title, the
   * sale's name, the price asked now and the reference price with the site's discount text, every item of the offer
   * (color, size or model) with its ASIN, SKU, price, quantity figure and Amazon rating summary, the per-customer
   * limit, condition, sold-out state, time left, shipping methods with the estimated delivery, features, specs and
   * images. available_quantity and items[].quantity are the site's own quantity figures, never above the purchase limit
   * when checked, so they are not stock counts. An offer Woot does not have is a charged 404. Usually 2 to 18 s;
   * allow 60 s. Costs 1 credit.
   */
  async offer(options: WootOfferOptions): Promise<Record<string, unknown>> {
    return this.post("offer", options, WOOT_TIMEOUT);
  }

  /**
   * One sale (event) of Woot by its slug or link, such as a brand sale or a holiday sale: its title, teaser and end
   * text, and every offer in it with its price or price range, reference price, discount text and sold-out flag. A
   * tile that is a sale of its own has event_slug instead of slug and no price: send it to event. An event Woot does
   * not have is a charged 404. Usually 2 to 18 s; allow 60 s. Costs 1 credit.
   */
  async event(options: WootEventOptions): Promise<Record<string, unknown>> {
    return this.post("event", options, WOOT_TIMEOUT);
  }

  /**
   * Woot Clearance: the first 24 clearance offers the page shows, in the site's order, with the site's total, each
   * with its price, Amazon rating summary, condition text and the Fulfilled by Amazon label, plus the featured deal of
   * the day. Clearance takes no page: later items are not offered. Takes no options. Usually 2 to 18 s; allow 60 s.
   * Costs 1 credit.
   */
  async clearance(options: WootClearanceOptions = {}): Promise<Record<string, unknown>> {
    return this.post("clearance", options, WOOT_TIMEOUT);
  }

  /**
   * One page of a Woot category or subcategory listing (12 offers) in one of the site's five sorts (Bestselling,
   * Discount %, Newest First, price low to high or high to low) with the site's total: each offer's price and price
   * range, reference price, conditions, variant count, sold-out flag, end time and sale. A subcategory the category
   * does not list is a charged 404 naming the ones it does. Usually 8 to 40 s; allow 150 s. Costs 1 credit.
   */
  async category(options: WootCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options, WOOT_LISTING_TIMEOUT);
  }

  /**
   * The sales (events) running now in one Woot category with their end times, the category's featured deal of the
   * day, and its subcategories. Usually 8 to 40 s; allow 150 s. Costs 1 credit.
   */
  async events(options: WootEventsOptions): Promise<Record<string, unknown>> {
    return this.post("events", options, WOOT_LISTING_TIMEOUT);
  }
}
