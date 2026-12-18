import type { Scavio } from "../client.js";

// DHgate (the cross-border wholesale and retail marketplace, 3 endpoints). Every option and its doc mirrors the API's own
// request schema; Scavio fetches the public page on request. DHgate (dhgate.com, the cross-border wholesale and retail
// marketplace): the English site, prices in US dollars as shown on DHgate for the ship_to country (us by default). One
// site, so there is no country, currency or language option; ship_to (on search and product) picks the destination from
// DHgate's ship-to list of 192 countries and regions. search takes query, category_id or both; min_price must not be
// above max_price; a page above 75 is refused with a 400 naming the cap of 3,000 results per search. product takes
// item_code or url, not both; store takes store_id or url, not both. Prices are as shown on DHgate; savings are never
// computed. A new-buyer price (for an account's opening order) is returned as new_buyer_price and a price for members as
// member_price, never as price. An item sold in lots comes back with order_unit lot and lot_size: tier prices, min_order
// and max_order then count lots and are never divided. Sellers are business storefronts: the store name, id and link are
// returned as DHgate shows them. Reviewer names, ids, avatars and countries are never returned, and review photos are
// counted (photo_count), not returned. Coupon codes, visitor ids and internal hashes are never returned. Every method
// raises the request timeout to DHGATE_TIMEOUT; a longer client timeout is never lowered.
// Credits: 1 per call. Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every dhgate method (usually 2 to 20 s; allow 90 s). */
export const DHGATE_TIMEOUT = 90_000;

/**
 * best_match (default, DHgate's own order), bestselling (Bestselling), price_asc, price_desc, newest (Recently Listed)
 * or top_rated (Customer Review).
 */
export type DhgateSort = "best_match" | "bestselling" | "price_asc" | "price_desc" | "newest" | "top_rated";

/** Send query, category_id or both. */
export interface DhgateSearchOptions {
  /** Words typed into DHgate's search box, e.g. led strip lights. Send query, category_id or both. */
  query?: string;
  /**
   * A DHgate category id as facets.categories lists it (3, 6 or 9 digits with leading zeros, e.g. 117 Lights & Lighting,
   * 130001 Hair Wigs, 105005019). Default: all categories. Send query, category_id or both.
   */
  category_id?: string | number;
  /**
   * Ship-to country, a two-letter code from DHgate's ship-to list of 192 countries and regions (us default; uk is the
   * United Kingdom, gb is accepted). Prices and shipping are as DHgate shows them for that destination, in US dollars.
   */
  ship_to?: string;
  /** Lowest price in US dollars, up to 2 decimals (DHgate's price filter). */
  min_price?: number;
  /** Highest price in US dollars, up to 2 decimals; not below min_price. */
  max_price?: number;
  /** true for Free Shipping items only. */
  free_shipping?: boolean;
  /** true for items rated 4 stars and up (DHgate's 4 & Up filter). */
  rating_4_up?: boolean;
  /** true for DHgate's Buyers' Picks filter. */
  buyers_picks?: boolean;
  /** true for DHgate's Free Samples filter. */
  free_samples?: boolean;
  /** true for DHgate's Customizable filter. */
  customizable?: boolean;
  /**
   * DHgate's Ship From filter, the warehouse country: e.g. us (United States) or cn (China) for US orders, de (Germany)
   * for German orders. facets.ship_from lists what the page offers for a search and ship_to. Default: every warehouse.
   */
  ship_from?: string;
  /** Items whose minimum order is at most this many units (DHgate's Min. Order filter). */
  max_min_order?: number;
  /** One of the 6 sorts (DhgateSort; default best_match, DHgate's own order). */
  sort?: DhgateSort;
  /** Page number, 40 results per page, 1 to 75 (DHgate pages through at most 3,000 results per search). Default 1. */
  page?: number;
  [key: string]: unknown;
}

/** Send item_code or url, not both. */
export interface DhgateProductOptions {
  /** items[].item_code of search: the number in a DHgate product link, e.g. "1044406541". Send item_code or url, not both. */
  item_code?: string | number;
  /**
   * A product link on dhgate.com (items[].url of search), e.g.
   * https://www.dhgate.com/product/brazilian-water-wave-13x6-lace-front-wigs/1044406541.html. Send item_code or url, not
   * both.
   */
  url?: string;
  /**
   * Ship-to country, a two-letter code from DHgate's ship-to list of 192 countries and regions (us default; uk is the
   * United Kingdom, gb is accepted). Prices and shipping are as DHgate shows them for that destination, in US dollars.
   */
  ship_to?: string;
  [key: string]: unknown;
}

/** Send store_id or url, not both. */
export interface DhgateStoreOptions {
  /** store.id of search or product, e.g. "21866484". Send store_id or url, not both. */
  store_id?: string | number;
  /**
   * A store link on dhgate.com (store.url of search or product), e.g. https://www.dhgate.com/store/21866484. Send
   * store_id or url, not both.
   */
  url?: string;
  /** Page number, 24 items per page, 1 to 500. Default 1. */
  page?: number;
  [key: string]: unknown;
}

export class DhgateNamespace {
  constructor(private client: Scavio) {}

  private post(endpoint: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/dhgate/${endpoint}`, options, undefined, DHGATE_TIMEOUT);
  }

  /**
   * Items on DHgate for the words typed and the category chosen, shipped to the country chosen, with the page's filters
   * (price range, Free Shipping, 4 & Up, Buyers' Picks, Free Samples, Customizable, Ship From, minimum order) and its 6
   * sorts (best match, bestselling, price up or down, recently listed, customer review): 40 results per page plus the
   * ads the page mixes in (flagged), up to page 75, with the result count the page shows and the category, brand,
   * attribute, related keyword and ship-from facets. Each row with its item code, the price range per unit the card
   * shows, the pre-discount range, discount and promotion window only as shown, the minimum order, free shipping,
   * rating, review count, feedback percent, the sold figure and the store's name, id and link. A row with
   * new_buyer_price has price null. A sold figure the card abbreviates (e.g. 1.4K+) comes back as shown in
   * recently_sold_text with recently_sold null. DHgate pages through at most 3,000 results (total_reachable); a page
   * above 75 is refused with a 400. Usually 2 to 20 s; allow 90 s. Costs 1 credit.
   */
  async search(options: DhgateSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One DHgate item by its item code or link, priced and shipped for the ship_to country: the item code and the item
   * DHgate's canonical link names, title, category path, availability, unit and lot size, minimum and maximum order,
   * sold count, the price range across options and tiers, the quantity price tiers with the pre-discount and
   * tax-included figures where shown, the promotion and its window, the options with their values and images, every
   * specification, the shipping line (method, cost, free shipping, delivery days and dates as shown), the return
   * window, images, the store with its feedback and transactions, the rating with its breakdown and the reviews the
   * page carries (up to 20). price_tiers are the tiers of the option the page loads (tiers_option); a lot item's tiers,
   * min_order and max_order count lots and are never divided. An item DHgate does not have is a charged 404. Usually 2
   * to 20 s; allow 90 s. Costs 1 credit.
   */
  async product(options: DhgateProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * One DHgate store by its id or link: the store's name, positive feedback, transactions, location, the date it opened
   * and DHgate's service scores, with its Top Selling list (24 items per page, paged) as shown for the United States:
   * item code, link, title, image, discount, price range per unit and the sold figure. A page the store does not have
   * answers an empty list with a note. A store DHgate does not have is a charged 404. Usually 2 to 20 s; allow 90 s.
   * Costs 1 credit.
   */
  async store(options: DhgateStoreOptions): Promise<Record<string, unknown>> {
    return this.post("store", options);
  }
}
