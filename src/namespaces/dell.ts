import type { Scavio } from "../client.js";

// Dell (Dell's own online store, 3 endpoints). Every option and its doc mirrors the API's own request schema; Scavio
// fetches the public page on request. Markets: us (USD), ca (CAD), gb (GBP), de (EUR, German store), fr (EUR, French
// store), au (AUD) and jp (JPY, Japanese store), each in its own currency and language; deals is offered for the us
// store only. Prices are as shown by Dell: the price asked now and, when Dell shows one, the struck-through compare
// price with Dell's own label for it (Estimated Value in the US store) and the saving Dell shows. Savings are never
// computed. Every endpoint raises the request timeout to DELL_TIMEOUT; a longer client timeout is never lowered.
// Credits: 1 per call. Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every endpoint (usually 4 to 15 s; allow 60 s). */
export const DELL_TIMEOUT = 60_000;

/** One of us, ca, gb, de, fr, au, jp (default us). uk is accepted for gb. */
export type DellCountry = "us" | "ca" | "gb" | "uk" | "de" | "fr" | "au" | "jp";

/** One of relevance, price_asc, price_desc (default relevance): the sorts of Dell's own Sort By menu. */
export type DellSort = "relevance" | "price_asc" | "price_desc";

/**
 * One of all, laptop-deals, desktop-deals, gaming-pc-deals, monitor-deals, pc-accessories-deals, business-deals
 * (default all, Dell's deals home): the pages of Dell's own deals menu.
 */
export type DellDealCategory =
  | "all"
  | "laptop-deals"
  | "desktop-deals"
  | "gaming-pc-deals"
  | "monitor-deals"
  | "pc-accessories-deals"
  | "business-deals";

export interface DellSearchOptions {
  /** Search words, as typed in Dell's own store search (e.g. laptop, monitor, docking station). */
  query: string;
  /** One of relevance, price_asc, price_desc (default relevance): the sorts of Dell's own Sort By menu. */
  sort?: DellSort;
  /**
   * Up to 10 refinement ids as facets[].values[].id lists them (a list or comma-separated), e.g. xps-product-line,
   * 16-gb-memory, 1001-3000-price.
   */
  filters?: string[] | string;
  /** Page of 12 items, 1 to 50 (default 1). */
  page?: number;
  /** One of us, ca, gb, de, fr, au, jp (default us). uk is accepted for gb. */
  country?: DellCountry;
  [key: string]: unknown;
}

export interface DellProductOptions {
  /**
   * A Dell product page link as items[].url of search or deals gives it: a computer configuration
   * (.../spd/<model>/<configuration>) or an accessory, monitor or other-brand item (.../apd/<name>/<id>/...). The
   * market is read from the link.
   */
  url: string;
  /** One of us, ca, gb, de, fr, au, jp (default us). uk is accepted for gb. A country other than the link's is refused. */
  country?: DellCountry;
  [key: string]: unknown;
}

export interface DellDealsOptions {
  /**
   * One of all, laptop-deals, desktop-deals, gaming-pc-deals, monitor-deals, pc-accessories-deals, business-deals
   * (default all, Dell's deals home): the pages of Dell's own deals menu.
   */
  category?: DellDealCategory;
  /** us (the only market offered for deals). */
  country?: "us";
  [key: string]: unknown;
}

export class DellNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/dell/${path}`, options, undefined, DELL_TIMEOUT);
  }

  /**
   * One page of Dell's own store search (12 items): Dell computers, monitors, accessories and the other brands Dell
   * sells, in Dell's relevance order or by price, narrowed by Dell's own filters, with Dell's total and every filter
   * of the page with its count. Each item has its price, compare price with Dell's own label, the saving Dell shows,
   * stock state, deal flag, rating, key specs and promo text; price is null when Dell shows no price. Words Dell
   * matches nothing for answer no_match true with no items. total is Dell's own figure for the words and filters and
   * can differ from one page to the next. Systems appear once per configuration; send an item's url to product.
   * Usually 4 to 15 s; allow 60 s. Costs 1 credit.
   */
  async search(options: DellSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One Dell product page by its link (items[].url of search or deals): a computer configuration with the
   * configurations the page shows (price, compare price, savings, spec lines) and the number of configurations Dell
   * offers for the model, or an accessory, monitor or other-brand item with GTIN and manufacturer part number; plus
   * price, stock state, tech specs, rating and the newest reviews the page carries (up to 10, no reviewer names). A
   * configuration Dell no longer offers, or an item it does not list, is a charged 404. Usually 4 to 15 s; allow
   * 60 s. Costs 1 credit.
   */
  async product(options: DellProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * The items of one of Dell's own deals pages (the deals home or laptop, desktop, gaming PC, monitor, PC accessory
   * or business deals; up to 36) in Dell's order, with the same item fields as search and Dell's total for the page.
   * US store only: any other country is refused. Usually 4 to 15 s; allow 60 s. Costs 1 credit.
   */
  async deals(options: DellDealsOptions = {}): Promise<Record<string, unknown>> {
    return this.post("deals", options);
  }
}
