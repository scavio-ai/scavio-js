import type { Scavio } from "../client.js";

// Brother USA Store (Brother International's own US online store: printers, ink and toner, label makers, sewing and
// crafting machines and refurbished items, 2 endpoints). Every option and its doc mirrors the API's own request
// schema; Scavio fetches the public page on request. The Brother USA Store (www.brother-usa.com, Brother
// International's own US online store), prices in USD. Keyword search is not available: use a category path. Prices
// are as shown on the Brother USA store, before tax and shipping: the promotional price where the store shows one,
// with the list price it replaces as regular_price, else the list price. Items listed without an online price have
// no price and sellable false. Savings are never computed.
// Every endpoint raises the request timeout to BROTHER_TIMEOUT; a longer client timeout is never lowered.
// Credits: 1 per call. Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every endpoint (usually 2 to 15 s; allow 60 s). */
export const BROTHER_TIMEOUT = 60_000;

/** us (the default and the one market: the Brother USA Store, prices in USD). */
export type BrotherCountry = "us";

/** One of recommended, price_asc, price_desc (default recommended, the store's own order). */
export type BrotherSort = "recommended" | "price_asc" | "price_desc";

export interface BrotherCategoryOptions {
  /**
   * A category path as the store's links name it after /c/ (e.g. shop/printers/laser-printers,
   * shop/printers/inkjet-printers, shop/ink-toner/toner, shop/ink-toner/ink,
   * shop/label-makers-printers/office-home-label-makers, shop/sewing-embroidery/sewing,
   * shop/cutting-crafting/cutting-machines, shop/deals/weekly-deals, shop/deals/refurbished or outlet) or a Brother
   * USA Store category link such as https://www.brother-usa.com/c/shop/printers/laser-printers (its page, sort and
   * filters are read from the link). subcategories[].category gives the paths below a category.
   */
  category: string;
  /** Page number (default 1, up to 300); 15 products a page. */
  page?: number;
  /** One of recommended, price_asc, price_desc (default recommended, the store's own order). */
  sort?: BrotherSort;
  /**
   * Filter ids as facets[].values[].id gives them (e.g. c_productCondition=Refurbished or c_productSeries=Workgroup;
   * several values of one filter as c_productSeries=Laser|Workgroup), as a list or one comma-separated string; up to
   * 8 values. Values whose id is null are listed for information only and cannot be used as filters.
   */
  filters?: string[] | string;
  /** us (the default and the one market: the Brother USA Store, prices in USD). */
  country?: BrotherCountry;
  [key: string]: unknown;
}

/** Send url or product_id. */
export interface BrotherProductOptions {
  /**
   * The store's product id as items[].product_id gives it (e.g. HLL2405W, TN229BK, RHLL2405W for the refurbished
   * option; printer ids leave out the dash of the model name: HL-L2405W is HLL2405W). Send url or product_id.
   */
  product_id?: string;
  /**
   * A Brother USA Store product link as items[].url gives it, e.g.
   * https://www.brother-usa.com/p/laser-printers/HLL2405W. Send url or product_id.
   */
  url?: string;
  /** us (the default and the one market: the Brother USA Store, prices in USD). */
  country?: BrotherCountry;
  [key: string]: unknown;
}

export class BrotherNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/brother/${path}`, options, undefined, BROTHER_TIMEOUT);
  }

  /**
   * One page of a Brother USA Store category (printers, ink and toner, label makers and label printers, scanners,
   * sewing and embroidery machines, cutting and crafting, supplies, deals, certified refurbished, outlet) by its path
   * or link, in the store's recommended order or sorted by price, optionally narrowed by the store's own filters
   * (condition, series, features and more), with the store's total, page count, has_next_page, the applied sort and
   * filters, every facet with its values and counts, subcategories and the category path. Each product has its
   * product id, name, link, condition, the price as shown, the list price a promotional price replaces
   * (regular_price), sellable, the store's orderable flag, tier prices, promotion lines as written and its options
   * (variants, e.g. New or Refurbished) with their prices. A category with no products (or none for the filters)
   * answers total 0 with no items. An unknown category or a page past the last is a charged 404. Usually 2 to 15 s;
   * allow 60 s. Costs 1 credit.
   */
  async category(options: BrotherCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * One Brother USA Store product by its link or product id: brand, condition, the price as shown, the list price a
   * promotional price replaces, sellable, orderable, backorderable and preorderable flags, stock_level and
   * available_to_sell (the store's own stock figures for the item, exact units as its data holds them), minimum and
   * step order quantity, tier prices, promotion lines, option attributes and every option of the item (variants:
   * product id, options such as condition or color and yield, list price, sellable, orderable; ask for an option's
   * product id for its own price and units); plus highlights, spec table (group, name, value), box contents and
   * launch date. Ratings and review texts are not returned. An unknown product is a charged 404. Usually 2 to 15 s;
   * allow 60 s. Costs 1 credit.
   */
  async product(options: BrotherProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }
}
