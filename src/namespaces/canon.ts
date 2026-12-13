import type { Scavio } from "../client.js";

// Canon USA Store (Canon U.S.A.'s own online store: cameras, lenses, printers, ink and paper, scanners and refurbished
// items, 2 endpoints). Every option and its doc mirrors the API's own request schema; Scavio fetches the public page
// on request. The Canon USA Store (www.usa.canon.com, Canon U.S.A.'s own online store), prices in USD. Keyword search
// is not available: use a category path. Prices are as shown on the Canon USA store, before tax and shipping: the
// price with its own label ("Special Price", or "As low as" for items with options) and the struck regular price
// where shown. Offers are the store's own offer lines as written. Savings are never computed. sellable is false for
// items the store lists without an online price (no price is returned for them).
// Every endpoint raises the request timeout to CANON_TIMEOUT; a longer client timeout is never lowered.
// Credits: 1 per call. Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every endpoint (usually 5 to 60 s; allow 180 s). */
export const CANON_TIMEOUT = 180_000;

/** us (the default and the one market: the Canon USA Store, prices in USD). */
export type CanonCountry = "us";

/** Products a page: 12, 24 (default) or 36. */
export type CanonPerPage = 12 | 24 | 36;

/** One of recommended, price_asc, price_desc, rating (default recommended, the store's own order). */
export type CanonSort = "recommended" | "price_asc" | "price_desc" | "rating";

export interface CanonCategoryOptions {
  /**
   * A category path as the store's links name it (e.g. digital-cameras/mirrorless-cameras,
   * camera-lenses/mirrorless-lenses, printers/megatank-printers, ink-toner/ink, printer-paper/photo-paper,
   * office/scanners, digital-cameras/refurbished-cameras, deals/lens-deals or printers) or a Canon USA Store category
   * link such as https://www.usa.canon.com/shop/printers/megatank-printers (its page, sort and filters are read from
   * the link).
   */
  category: string;
  /** Page number (default 1, up to 100). */
  page?: number;
  /** Products a page: 12, 24 (default) or 36. */
  per_page?: CanonPerPage;
  /** One of recommended, price_asc, price_desc, rating (default recommended, the store's own order). */
  sort?: CanonSort;
  /**
   * Filter ids as facets[].values[].id gives them (e.g. facet_ink_color=924, current_deals=1000 or a price range
   * price=500-1000), as a list or one comma-separated string; up to 8 ids. Several ids of one filter match any of
   * them. One price range at most, and at most 2 different filters of one facet_printer, facet_lens or facet_cameras
   * family.
   */
  filters?: string[] | string;
  /** true to list the items the store shows as in stock. */
  in_stock_only?: boolean;
  /** us (the default and the one market: the Canon USA Store, prices in USD). */
  country?: CanonCountry;
  [key: string]: unknown;
}

/** Send url, slug or product_id. */
export interface CanonProductOptions {
  /** A product as items[].slug gives it (the name in its link, e.g. eos-r6-mark-iii). Send url, slug or product_id. */
  slug?: string;
  /**
   * A Canon USA Store product link as items[].url gives it, e.g. https://www.usa.canon.com/shop/p/megatank-gx7120.
   * Send url, slug or product_id.
   */
  url?: string;
  /** The store's product id as items[].product_id gives it, e.g. 201473. Send url, slug or product_id. */
  product_id?: number | string;
  /** us (the default and the one market: the Canon USA Store, prices in USD). */
  country?: CanonCountry;
  [key: string]: unknown;
}

export class CanonNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/canon/${path}`, options, undefined, CANON_TIMEOUT);
  }

  /**
   * One page of a Canon USA Store category (cameras, lenses, printers, ink and toner, paper, scanners, refurbished
   * items, deals) by its path or link, in the store's recommended order or sorted by price or rating, optionally
   * narrowed by the store's own filters (offers, product attributes, price range, in stock), with the store's total,
   * page count, has_next_page, the applied sort and filters, every facet with its values and counts, the in-stock
   * count and the category path. Each product has its product id, item code, name, slug, link, price with its label
   * (price_label), struck regular price (regular_price, where shown), sellable, the store's in-stock flag and stock
   * label and its offer lines as written. A category with no products (or none for the filters) answers total 0
   * with no items. An unknown category or a page past the last is a charged 404. Usually 5 to 60 s; allow 180 s.
   * Costs 1 credit.
   */
  async category(options: CanonCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * One Canon USA Store product by its link, slug or product id: SKU, item code, has_options, the price as shown
   * with its label, struck regular price, sellable, stock flag and label, rating and review count, the store's offer
   * blocks with their terms as written, and every option of the item (variants: options such as merchandise type new
   * or refurbished and color, item code, UPC, price, struck regular price, tier prices, stock flag and label,
   * units_in_stock, discontinued and free-shipping flags, per-order limit and the offers that apply); plus overview,
   * spec table (group, name, value), box contents and category path. units_in_stock is the store's own stock
   * quantity for the option where the store shows it in stock (null otherwise and for items without options).
   * Review texts are not returned. An unknown product is a charged 404. Usually 5 to 60 s; allow 180 s. Costs 1
   * credit.
   */
  async product(options: CanonProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }
}
