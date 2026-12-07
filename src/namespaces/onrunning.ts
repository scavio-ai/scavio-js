import type { Scavio } from "../client.js";

// On (www.on.com, the On running brand's own store; 4 endpoints). Every option and its doc mirrors the API's own request
// schema; Scavio fetches the public page on request. product answers on seven stores, each in its own currency and
// language: us (default, USD), de (EUR), jp (JPY), gb (GBP), ca (Canada in French, CAD), kr (KRW) and au (AUD); color
// and style names stay in English in every market, as the site shows them. search, category and stores take country
// "us" only. Prices are as shown by On in the store's currency (the site's own price, base price where it shows a
// discount, and its own discount percentage); savings are never computed. Members-only items keep the price the site
// shows 'for members' and no other price field; early-access and app-only items return no price. search is the site's
// search box (top 6 products, its total count and up to 8 suggested searches; no paging, sort or filters). category
// takes the site's four sorts, page (up to 18) and filters: an object of facet ids (facets[].id) to ONE value
// (facets[].options[].value, as returned), sent unchanged. The server enforces the value rules and the one-of rules
// (category path or url, or neither for the whole shop; product path or url). search and category raise the request
// timeout to ONRUNNING_TIMEOUT and never lower a longer client timeout; product and stores keep the client's own
// timeout. Credits: 1 per call on every endpoint and market. Failed calls and refused inputs are not charged; a
// not-found is charged.

/** Minimum request timeout (ms) for search and category (15 to 80 seconds is usual). */
export const ONRUNNING_TIMEOUT = 180_000;

/**
 * The store: us (default: www.on.com/en-us, USD), de (de-de, EUR), jp (ja-jp, JPY), gb (en-gb, GBP), ca (fr-ca: Canada
 * in French, CAD), kr (ko-kr, KRW) or au (en-au, AUD).
 */
export type OnrunningCountry = "us" | "de" | "jp" | "gb" | "ca" | "kr" | "au";

/** The store's own language (the default); sent only to confirm it. */
export type OnrunningLanguage = "en" | "de" | "ja" | "fr" | "ko";

/** featured, price_asc, price_desc or newest (default featured: the site's own order). */
export type OnrunningSort = "featured" | "price_asc" | "price_desc" | "newest";

/**
 * The site's own filters: facets[].id of an answer -> ONE of its facets[].options[].value, as returned (e.g.
 * { colorCodes: "black" }, { cushioning: "mid" }, { sizesShoesWomen: "womens-size-8.5" }). One value per filter, as the
 * site's own links carry them.
 */
export type OnrunningFilters = Record<string, string | number | [string | number]>;

export interface OnrunningSearchOptions {
  /** Words typed into the site's search box, e.g. cloudsurfer. */
  query: string;
  /** us (default): the US store. */
  country?: "us";
  [key: string]: unknown;
}

export interface OnrunningCategoryOptions {
  /**
   * A listing's path as the site links it (/shop/<path>): shoes, apparel, accessories, trail-running,
   * shoes/cloudmonster, mens/shoes. Omit for the whole shop.
   */
  path?: string;
  /**
   * Or a listing link, e.g. https://www.on.com/en-us/shop/trail-running?sortBy=price_asc (its sort and page are kept
   * unless you send your own).
   */
  url?: string;
  /** featured, price_asc, price_desc or newest (default featured: the site's own order). */
  sort?: OnrunningSort;
  /** Page number (default 1, up to 18). */
  page?: number;
  /** The site's own filters: facets[].id to ONE facets[].options[].value, as returned. */
  filters?: OnrunningFilters;
  /** us (default): the US store. */
  country?: "us";
  [key: string]: unknown;
}

export interface OnrunningProductOptions {
  /**
   * A product's path as the site links it: items[].product_path of category or search, or colors[].product_path of
   * product, e.g. /products/cloudmonster-3-hyper-ls-u-3ug1001/unisex/white-cherrywood-shoes-3UG10016459.
   * /products/<style>/<gender> alone answers the style's default color.
   */
  path?: string;
  /**
   * Or a product link, e.g. https://www.on.com/de-de/products/cloud-6-m-3mf1007/mens/black-black-shoes-3MF10071043 (its
   * locale picks the market).
   */
  url?: string;
  /** The store (default us). */
  country?: OnrunningCountry;
  /** The store's own language (the default); sent only to confirm it. */
  language?: OnrunningLanguage;
  [key: string]: unknown;
}

export interface OnrunningStoresOptions {
  /** One of regions[] of an answer: Asia, Europe, North America, Oceania, South America. */
  region?: string;
  /** A city, e.g. New York (matched in the page's city groups and addresses). */
  city?: string;
  /** Words matched in store names, cities and addresses. */
  query?: string;
  /** us (default): the US store. */
  country?: "us";
  [key: string]: unknown;
}

export class OnrunningNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, minTimeout?: number): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/onrunning/${path}`, options, undefined, minTimeout);
  }

  /**
   * What the site's search box shows for the words typed: its top 6 products, the site's total count of matching
   * styles and up to 8 suggested searches. On has no search results page, so there is no paging, sort or filter here:
   * for a full listing use category. US store. Each item carries product_id, style_id, name, color, gender, the price
   * fields as shown by On (price, was_price, discount_percent), members_only and its colors. Usually takes 15 to 80 s;
   * a call that fails at the source is answered as an unbilled 502. Costs 1 credit.
   */
  async search(options: OnrunningSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options, ONRUNNING_TIMEOUT);
  }

  /**
   * The items of one listing (/shop/<path>, by path or link, or the whole shop) in the site's sorts (featured,
   * price_asc, price_desc, newest), with the site's own filter boxes in facets (value and label, no counts: the page
   * shows none), one value per filter. The site lists 24 or 55 items per page and loads further pages below the first,
   * so a deeper page takes longer. US store. Usually takes 15 to 80 s; a call that fails at the source is answered as
   * an unbilled 502. Costs 1 credit.
   */
  async category(options: OnrunningCategoryOptions = {}): Promise<Record<string, unknown>> {
    return this.post("category", options, ONRUNNING_TIMEOUT);
  }

  /**
   * One product color as its page gives it, by path or link, on any of the 7 stores: price, was_price and
   * discount_percent as shown by On, the site's flags (members_only, early_access, app_only, retail_only, coming_soon,
   * last_season, subscription), facts, scales, materials, technologies, every color with its price and availability,
   * and every size (variants) with its variant_sku, EAN, price and On's own EXACT online_units. A product or color the
   * site does not offer is a charged 404. Costs 1 credit.
   */
  async product(options: OnrunningProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * On's own stores worldwide as the site's stores page lists them (On-owned stores only, not other retailers that sell
   * On): region, city, name, store page url, address and opening hours as the page writes them, and its map link,
   * narrowed by region, city or query. No phone numbers are listed. Costs 1 credit.
   */
  async stores(options: OnrunningStoresOptions = {}): Promise<Record<string, unknown>> {
    return this.post("stores", options);
  }
}
