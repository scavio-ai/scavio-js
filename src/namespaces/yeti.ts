import type { Scavio } from "../client.js";

// YETI (www.yeti.com and www.yeti.ca, the brand's own store; 7 endpoints). Every option and its doc mirrors the API's
// own request schema; Scavio fetches the public page on request. search, category, product, variant and suggestions
// answer on two stores, each in its own currency and language: country us (default: www.yeti.com, USD) in language en
// (default) or es, or country ca (www.yeti.ca, CAD) in language en or fr; reviews and stores take country "us" and
// language "en" only. Prices are as shown by YETI in the store's currency: the price it sells at today and the struck
// list price it shows next to it, with the site's promotion callouts and badges as written; savings are never computed.
// YETI shows no unit counts. search and category take the site's five sorts, page (32 a page, up to 60), filters: an
// object of facet ids (facets[].id) to one value or a list of values (facets[].options[].value, as returned), up to 6,
// and min_price / max_price. The server enforces the value rules and the one-of rules (category path or url; product
// and reviews pid or url; variant variant_id, or master_id with color and / or size; stores store_id or url, or
// neither). search, category and reviews raise the request timeout to YETI_TIMEOUT and never lower a longer client
// timeout; product, variant, suggestions and stores keep the client's own timeout. Credits: 1 per call on every
// endpoint and market. Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for search and category (2 to 25 s is usual) and reviews (20 to 75 s is usual). */
export const YETI_TIMEOUT = 180_000;

/** The store: us (default, www.yeti.com, USD) or ca (www.yeti.ca, CAD). */
export type YetiCountry = "us" | "ca";

/** en (default); es on us, fr on ca. */
export type YetiLanguage = "en" | "es" | "fr";

/** One of the site's sorts (omit for the site's own default order). */
export type YetiSort = "best_matches" | "price_asc" | "price_desc" | "best_selling" | "newest";

/**
 * The site's own filters: facets[].id of an answer -> one of its facets[].options[].value as returned, or a list of
 * them (e.g. { productType: "Gift Sets" }, { color: ["Navy", "Black"] }). Up to 6 filters.
 */
export type YetiFilters = Record<string, string | number | Array<string | number>>;

interface YetiMarketOptions {
  /** The store (default us). */
  country?: YetiCountry;
  /** en (default); es on us, fr on ca. */
  language?: YetiLanguage;
}

interface YetiGridOptions extends YetiMarketOptions {
  /** best_matches, price_asc, price_desc, best_selling or newest (omit for the site's own default order). */
  sort?: YetiSort;
  /** Page number (32 items per page, the site's own page size; default 1, up to 60). */
  page?: number;
  /** The site's own filters: facets[].id to one facets[].options[].value or a list of them; up to 6. */
  filters?: YetiFilters;
  /** Lowest price (the price facet's options carry min_price / max_price). */
  min_price?: number;
  /** Highest price. */
  max_price?: number;
}

export interface YetiSearchOptions extends YetiGridOptions {
  /** Words typed into the site's search box, e.g. tumbler. */
  query: string;
  [key: string]: unknown;
}

export interface YetiCategoryOptions extends YetiGridOptions {
  /** A category path as breadcrumbs and the site's menu link it (e.g. /drinkware/tumblers, /fr/glacieres). */
  path?: string;
  /** Or a category link on www.yeti.com or www.yeti.ca. */
  url?: string;
  [key: string]: unknown;
}

export interface YetiProductOptions extends YetiMarketOptions {
  /**
   * A product id: items[].pid of search (the number in a product link, e.g. 21071503813) or a style id the site
   * uses (e.g. rambler-30oz).
   */
  pid?: string | number;
  /** Or a product link on www.yeti.com or www.yeti.ca (its store and language pick the market). */
  url?: string;
  [key: string]: unknown;
}

export interface YetiVariantOptions extends YetiMarketOptions {
  /** A variant number: pid of product, or items[].pid of search (e.g. 21071503808). */
  variant_id?: string | number;
  /** Or the master id product gives (master_id, e.g. rambler), with color and / or size. */
  master_id?: string;
  /** A color as product options list it (options[].values[].value, e.g. black). With master_id only. */
  color?: string;
  /** A size as product options list it (options[].values[].value, e.g. 30-oz). With master_id only. */
  size?: string;
  [key: string]: unknown;
}

export interface YetiSuggestionsOptions extends YetiMarketOptions {
  /** Words typed into the search box so far, e.g. rambler. */
  query: string;
  [key: string]: unknown;
}

export interface YetiReviewsOptions {
  /**
   * A product id: items[].pid of search (the number in a product link, e.g. 21071503813) or a style id the site
   * uses (e.g. rambler-30oz).
   */
  pid?: string | number;
  /** Or a product link on www.yeti.com. */
  url?: string;
  /** us (default): the US store. */
  country?: "us";
  /** en (default). */
  language?: "en";
  [key: string]: unknown;
}

export interface YetiStoresOptions {
  /**
   * Omit for the store list; send one stores[].store_id (e.g. houston-store) for that store's address, phone and
   * hours.
   */
  store_id?: string;
  /** Or a store page link, e.g. https://www.yeti.com/houston-store.html (not with store_id). */
  url?: string;
  /** us (default): the US store. */
  country?: "us";
  /** en (default). */
  language?: "en";
  [key: string]: unknown;
}

export class YetiNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, minTimeout?: number): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/yeti/${path}`, options, undefined, minTimeout);
  }

  /**
   * The results of the site's search box for the words typed: 32 items per page with the site's total, its own
   * filters with counts (facets: product type, product family, price band, size, color, features, collections, and
   * more) and its sorts, in the US (English or Spanish, USD) or Canada (English or French, CAD). Each item carries
   * pid, name, subline, the price and list price as shown by YETI, a price the site writes as text as written,
   * badges, promotions and its color swatches. A filter value the site does not have answers an empty list. Usually
   * takes 2 to 25 s, up to about 95 s; a call that fails at the source is answered as an unbilled 502. Costs 1
   * credit.
   */
  async search(options: YetiSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options, YETI_TIMEOUT);
  }

  /**
   * One category page by its path (e.g. /coolers/hard-coolers, as breadcrumbs link it; a /es or /fr prefix sets the
   * language) or link: 32 items per page with the site's total, its filters with counts and its sorts, as in search.
   * A path the site does not have is a charged 404. Usually takes 2 to 25 s, up to about 95 s; a call that fails at
   * the source is answered as an unbilled 502. Costs 1 credit.
   */
  async category(options: YetiCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options, YETI_TIMEOUT);
  }

  /**
   * One product as its page gives it, by pid or link: the variant shown with its price, list price and UPC (null on
   * www.yeti.ca), badges, promotions, breadcrumbs, features, and every color and size the product comes in (options,
   * with the site's selectable flag and note, and combinations). For another color or size, call variant. YETI shows
   * no unit counts. A product the site does not offer is a charged 404. Costs 1 credit.
   */
  async product(options: YetiProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * One color and size of a product as its page shows it when that color and size are picked, by variant_id or by
   * master_id with color and / or size: price, list price, UPC, the site's own stock status and message (e.g. In
   * Stock, Out of Stock, Custom Only), notify-me and the order quantity limits. YETI shows no unit counts. An item
   * sold to signed-in members only carries no price. A selection the site does not offer is a charged 404. Costs 1
   * credit.
   */
  async variant(options: YetiVariantOptions): Promise<Record<string, unknown>> {
    return this.post("variant", options);
  }

  /**
   * What the site's search box suggests for the words typed so far: related searches, the number of results it shows
   * and its top products with their ids. Suggested products carry no price on YETI. Costs 1 credit.
   */
  async suggestions(options: YetiSuggestionsOptions): Promise<Record<string, unknown>> {
    return this.post("suggestions", options);
  }

  /**
   * The newest reviews of a product, up to 8 (the first page its product page shows), by pid or link, with the site's
   * own totals: total ratings, listed reviews, average, rating distribution, recommendation counts and question and
   * answer counts. Older reviews are not available. Each review names the item it was written for. Reviewer names,
   * nicknames, ids and locations are never returned. US store. Usually takes 20 to 75 s, up to about 180 s; a call
   * that fails at the source is answered as an unbilled 502. Costs 1 credit.
   */
  async reviews(options: YetiReviewsOptions): Promise<Record<string, unknown>> {
    return this.post("reviews", options, YETI_TIMEOUT);
  }

  /**
   * YETI's own retail stores: without store_id, the store list as www.yeti.com shows it (US stores and its
   * international store); with store_id or a store link, one store's address, published phone, weekly hours as
   * written, parking note and coordinates. Independent dealers that also sell YETI are not listed, and store stock is
   * not available. Costs 1 credit.
   */
  async stores(options: YetiStoresOptions = {}): Promise<Record<string, unknown>> {
    return this.post("stores", options);
  }
}
