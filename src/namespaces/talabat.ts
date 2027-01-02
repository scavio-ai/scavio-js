import type { Scavio } from "../client.js";

// Talabat, 3 endpoints, United Arab Emirates only, prices in AED. Every method raises the request timeout to
// TALABAT_TIMEOUT; a longer client timeout wins.
export const TALABAT_TIMEOUT = 100_000;

export type TalabatLanguage = "en" | "ar";

export interface TalabatAreasOptions {
  /** One of abu-dhabi, ajman, al-ain, dubai, fujairah, ras-al-khaima, sharjah, umm-al-quwain. Leave out for all. */
  city?: string;
  /** en (default) or ar: names, cuisines and menus in Arabic where Talabat has them. */
  language?: TalabatLanguage;
  [key: string]: unknown;
}

/** Send area_id or url, not both. */
export interface TalabatStoresOptions {
  /** Area from areas, such as 1207 for Al Quoz 1 in Dubai. Send area_id or url, not both. */
  area_id?: number | string;
  /** Instead of area_id: a Talabat UAE area link. */
  url?: string;
  /** One of cuisines in the answer, such as pizza, indian or burgers. With language ar, the Arabic value. */
  cuisine?: string;
  /** Page, from 1 to max_page in the answer. Defaults to 1. */
  page?: number;
  /** en (default) or ar: names, cuisines and menus in Arabic where Talabat has them. */
  language?: TalabatLanguage;
  [key: string]: unknown;
}

/** Send url or store_id, not both. */
export interface TalabatStoreOptions {
  /** Talabat UAE menu link with the store's number. Send url or store_id, not both. */
  url?: string;
  /** Instead of url: store_id from stores. */
  store_id?: string | number;
  /** en (default) or ar: names, cuisines and menus in Arabic where Talabat has them. */
  language?: TalabatLanguage;
  [key: string]: unknown;
}

export class TalabatNamespace {
  constructor(private client: Scavio) {}

  private post(endpoint: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/talabat/${endpoint}`, options, undefined, TALABAT_TIMEOUT);
  }

  /**
   * Every area Talabat delivers to in the United Arab Emirates, about 700, or those of one city: area_id, name, city,
   * coordinates and url. area_id is the input of stores. Usually 2 to 7 s; allow 100 s. 1 credit. Failed calls and
   * refused inputs are free.
   */
  async areas(options: TalabatAreasOptions = {}): Promise<Record<string, unknown>> {
    return this.post("areas", options);
  }

  /**
   * Restaurants and shops that deliver to one UAE area on Talabat, 15 a page, all or one cuisine. Each has store_id,
   * name, branch, brand_id, kind (restaurant or shop), cuisines, rating, rating_count, open_now, delivery_fee,
   * minimum_order, delivery_minutes and sponsored. total and max_page say how many there are; the order can change
   * between calls. delivery_fee, minimum_order (AED) and delivery_minutes are what Talabat's website shows for the area
   * without an address; an order can cost more. Talabat rounds rating_count down to 100, 500 or 1000 from 100 up.
   * Usually 3 to 15 s; allow 100 s. 1 credit. Failed calls, incomplete menus and refused inputs are free; an area or
   * cuisine Talabat does not have, and an empty page after the last, is charged.
   */
  async stores(options: TalabatStoresOptions): Promise<Record<string, unknown>> {
    return this.post("stores", options);
  }

  /**
   * The whole menu of one restaurant branch in the UAE on Talabat, or of a shop that has one, such as a florist or
   * bakery: sections and their items with name, description, price, regular_price, has_options and image. Also branch,
   * brand_id, rating, coordinates, accepts_cash and accepts_card. Prices are in AED before fees. regular_price is the
   * price before a discount, or null. price is null with priced_by_options true when it depends on the options.
   * item_count counts an item in two sections once. Delivery fee, minimum order and open_now are in stores. Usually 2
   * to 12 s; allow 100 s. 1 credit. Failed calls, incomplete menus and refused inputs are free; a store Talabat does
   * not have, and a supermarket, which has no menu here, is charged.
   */
  async store(options: TalabatStoreOptions): Promise<Record<string, unknown>> {
    return this.post("store", options);
  }
}
