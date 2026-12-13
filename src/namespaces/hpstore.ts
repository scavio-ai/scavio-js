import type { Scavio } from "../client.js";

// HP Store (HP's own US online store: laptops, desktops, printers, ink and toner, monitors and accessories, 2
// endpoints). Every option and its doc mirrors the API's own request schema; Scavio fetches the public page on
// request. The HP Store in the United States (www.hp.com/us-en/shop), prices in USD. Keyword search is not offered:
// browse with category. Prices are as shown on the HP Store, before tax: the price shown, the struck price shown next
// to it and the store's own instant-savings line. Savings are never computed. Member, employee and rewards prices are
// never returned: the price is the public price shown to any visitor.
// Every endpoint raises the request timeout to HPSTORE_TIMEOUT; a longer client timeout is never lowered.
// Credits: 1 per call. Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every endpoint (usually 5 to 45 s; allow 180 s). */
export const HPSTORE_TIMEOUT = 180_000;

/**
 * One of recommended, best_selling, price_asc, price_desc, newest, rating, best_deals, name: the sorts of the store's
 * own sort menu (each category shows some of them; sorts in the answer lists them). Leave it out for the category's
 * own default order.
 */
export type HpstoreSort =
  | "recommended"
  | "best_selling"
  | "price_asc"
  | "price_desc"
  | "newest"
  | "rating"
  | "best_deals"
  | "name";

export interface HpstoreCategoryOptions {
  /**
   * A category as the store's category links name it (laptops, desktops, printers, monitors, accessories, ink,
   * business-solutions, gaming, or a narrower one such as 17-inch-laptops or printers-on-sale) or an HP Store category
   * link such as https://www.hp.com/us-en/shop/vwa/laptops/segm=Home (its filters, sort and page are read from the
   * link). monitors is the accessories category with the filter subcat=Monitors.
   */
  category: string;
  /** Page number (default 1, up to 100); 48 products a page. */
  page?: number;
  /**
   * One of recommended, best_selling, price_asc, price_desc, newest, rating, best_deals, name: the sorts of the
   * store's own sort menu (each category shows some of them; sorts in the answer lists them). Leave it out for the
   * category's own default order.
   */
  sort?: HpstoreSort;
  /**
   * Up to 8 filter ids as facets[].values[].id gives them (a list, or joined with &): e.g. segm=Home,
   * proc=Intel-Core-i7, scrs=17-, Deal=Sale, availability=In-Stock or subcat=Monitors (in accessories). One item can
   * join several values of one filter with a comma (e.g. segm=Home,Business). Several values of one filter match any
   * of them; different filters must all match.
   */
  filters?: string[] | string;
  [key: string]: unknown;
}

/** Send slug or url. */
export interface HpstoreProductOptions {
  /**
   * An HP Store product page name as items[].slug gives it (the part of the link after /pdp/, e.g.
   * hp-officejet-pro-8125-all-in-one-printer). Send slug or url.
   */
  slug?: string;
  /**
   * An HP Store product link as items[].url gives it, e.g.
   * https://www.hp.com/us-en/shop/pdp/hp-officejet-pro-8125-all-in-one-printer. Send slug or url.
   */
  url?: string;
  [key: string]: unknown;
}

export class HpstoreNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/hpstore/${path}`, options, undefined, HPSTORE_TIMEOUT);
  }

  /**
   * One page of an HP Store category (laptops, desktops, printers, ink and toner, accessories including monitors,
   * business and gaming, or a narrower category such as 17-inch-laptops) by its name or link, 48 products a page in
   * the category's own order or by best selling, price, newest, rating, best deals or name, narrowed by the store's
   * own filters (use, processor, memory, screen size, sale, availability and more), with the store's total, page
   * count, has_next_page and every filter with its counts. Each product has its SKU, name, slug, link, price, the
   * struck price, the instant-savings line, the store's stock line (stock_message, low_stock, coming_soon, backorder,
   * available_date and units_left where the store gives a figure), product_type (ready_to_ship, customizable,
   * bundle or third_party), badges, rating, review count, UPC, GTIN and key points. A category with no products for
   * these filters answers total 0 with no items. An unknown category, or a page past the last, is a charged 404.
   * Usually 5 to 45 s; allow 180 s. Costs 1 credit.
   */
  async category(options: HpstoreCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * One HP Store product page by its link or slug: SKU, item id, name, brand, price, the struck price, the store's
   * instant-savings line, the out-of-stock flag and the store's stock line (with units left where the store gives a
   * figure), ready-to-ship or customizable, badges, rating and review count, UPC, GTIN, category, series, model, key
   * points, the store's offers (title and text), ship date, delivery estimate, warranty, country of origin and the
   * category path. Full tech specs, reviews and images are not returned. An unknown product is a charged 404.
   * Usually 5 to 45 s; allow 180 s. Costs 1 credit.
   */
  async product(options: HpstoreProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }
}
