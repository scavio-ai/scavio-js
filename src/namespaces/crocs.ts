import type { Scavio } from "../client.js";

// Crocs (crocs.com and its country storefronts; 3 endpoints). Every option and its doc mirrors the API's own request
// schema; Scavio fetches the public page on request. country picks the store: us (default: crocs.com, USD), ca
// (crocs.ca, CAD; language en or fr), gb (GBP), de, fr, nl, fi and eu (the pan-European store in English) in EUR, jp
// (JPY), kr (KRW), au (AUD) and sg (SGD), each in its own currency and language, on search and product; category is
// US only. Prices are as shown by Crocs in the storefront's currency (the site's own sale, regular and list price
// fields and its own discount percentage); savings are never computed. search and category take the site's sorts,
// page (24 a page, up to 42: the site stops at 42 pages), filters: an object of facet ids (facets[].id: lifestyle,
// size, color, jibbitable, jibbitz) to one value or an array of values (facets[].options[].value, as returned), sent
// unchanged, and price_min / price_max. product gives every color and size with Crocs' own EXACT online units; a
// Jibbitz charm (a simple product) has no unit count, only orderable. The server enforces the value rules and the
// one-of rules (category path or url; product id or url). Every method keeps the client's own timeout. Credits: 1 per
// call on every endpoint and store. Failed calls and refused inputs are not charged; a not-found is charged.

/**
 * The storefront: us (default: crocs.com, USD), ca (crocs.ca, CAD; language en or fr), gb (crocs.co.uk, GBP), de
 * (crocs.de, EUR), fr (crocs.fr, EUR), nl (crocs.nl, EUR), fi (crocs.fi, EUR), eu (crocs.eu, the pan-European
 * storefront in English, EUR), jp (crocs.co.jp, JPY), kr (crocs.co.kr, KRW), au (crocs.com.au, AUD) or sg
 * (crocs.com.sg, SGD).
 */
export type CrocsCountry = "us" | "ca" | "gb" | "de" | "fr" | "nl" | "fi" | "eu" | "jp" | "kr" | "au" | "sg";

/** The storefront's own language (default); ca also fr (French). */
export type CrocsLanguage = "en" | "fr" | "de" | "nl" | "fi" | "ja" | "ko";

/**
 * recommended, price_asc, price_desc, newest, best_sellers or top_rated (default recommended: the site's own order).
 */
export type CrocsSort = "recommended" | "price_asc" | "price_desc" | "newest" | "best_sellers" | "top_rated";

/**
 * The site's own filters: facets[].id of an answer (lifestyle, size, color, jibbitable, jibbitz) -> one or more
 * facets[].options[].value, as returned (e.g. { color: ["black", "white"] }, { size: "W8" }, { jibbitz: "Food &
 * Drink" }). Several values of one facet match any of them.
 */
export type CrocsFilters = Record<string, string | number | boolean | Array<string | number | boolean>>;

/** Sorts, paging, filters and price range shared by search and category. */
export interface CrocsGridOptions {
  /** recommended, price_asc, price_desc, newest, best_sellers or top_rated (default recommended). */
  sort?: CrocsSort;
  /** Page number, 24 items per page (default 1, up to 42). */
  page?: number;
  /** The site's own filters: facets[].id to one facets[].options[].value or an array, as returned. */
  filters?: CrocsFilters;
  /** Lowest price, in the storefront's currency. */
  price_min?: number;
  /** Highest price, in the storefront's currency. */
  price_max?: number;
}

export interface CrocsSearchOptions extends CrocsGridOptions {
  /** Keywords, e.g. clog. */
  query: string;
  /** The storefront (default us). */
  country?: CrocsCountry;
  /** The storefront's own language (default); ca also fr (French). */
  language?: CrocsLanguage;
  [key: string]: unknown;
}

export interface CrocsCategoryOptions extends CrocsGridOptions {
  /** A category's path as the site links it (/c/<path>), e.g. women/footwear, footwear/clogs, sale, jibbitz or jibbitz-deal. */
  path?: string;
  /**
   * Or a category link, e.g. https://www.crocs.com/c/sale?sort=newest (its sort, page, filters and price range are
   * kept unless you send your own).
   */
  url?: string;
  /** us (default): crocs.com. */
  country?: "us";
  [key: string]: unknown;
}

export interface CrocsProductOptions {
  /**
   * A product id (10001), a color of it (10001-001) or one size (10001-001-M4W6: variants[].variant_id).
   * items[].product_id of search.
   */
  id?: string;
  /** Or a product link, e.g. https://www.crocs.com/p/classic-clog/10001.html (its ?cid= color is kept). */
  url?: string;
  /** One color (colors[].color_id, e.g. 001): variants lists that color's sizes only. */
  color?: string;
  /** The storefront (default us). */
  country?: CrocsCountry;
  /** The storefront's own language (default); ca also fr (French). */
  language?: CrocsLanguage;
  [key: string]: unknown;
}

export class CrocsNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/crocs/${path}`, options);
  }

  /**
   * Crocs keyword search, 24 items per page, with the site's sorts (recommended, price, newest, best sellers, top
   * rated), its filters (style, size, color, Jibbitz compatibility, Jibbitz theme) with counts in facets and a price
   * range, on any of the 12 storefronts in its own currency and language. Returns redirected_to (a keyword the site
   * answers with a category page) and per item the product_id, name, the price fields as shown by Crocs
   * (sale_price_low / sale_price_high, regular_price and the site's own discount_percent), rating_percent,
   * rating_count, badges and colors. The site stops at 42 pages; its facet counts are marked approximate
   * (facet_counts_exact false), and a sorted, filtered page can hold fewer items than its own total, as on the site.
   * Exact online units per color and size: product. Costs 1 credit.
   */
  async search(options: CrocsSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * The items of one category (/c/<path>: e.g. women/footwear, footwear/clogs, sale, jibbitz or jibbitz-deal) by path
   * or link, 24 per page with the same sorts, filters and price range as search, plus the title and breadcrumbs. US
   * storefront. Costs 1 credit.
   */
  async category(options: CrocsCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * One product as its page gives it, by id (a product, a color or one size) or link, on any of the 12 storefronts:
   * price, list_price and price_max as shown by Crocs, on_sale, rating and rating_count (the site has no review text),
   * badges, gender, silhouette, the Jibbitz flags, every color with its hex, every size, and every variant with its
   * UPC, price, list_price, Crocs' own EXACT online_units, orderable, the back-in-stock alert flag and any coming-soon
   * date. A Jibbitz charm (a simple product) has no unit count, only orderable. The site's own unit figures are the
   * same across the gb, de, fr, nl, fi and eu storefronts. An unknown id, color or size is a charged 404. Costs 1
   * credit.
   */
  async product(options: CrocsProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }
}
