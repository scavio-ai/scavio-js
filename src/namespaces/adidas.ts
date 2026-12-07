import type { Scavio } from "../client.js";

// adidas (adidas.com, the US store; prices in USD; 8 endpoints). Every option and its doc mirrors the API's own request
// schema; Scavio fetches the public page on request. Prices are as shown by adidas (price the standard price,
// sale_price the price today, sale_percentage the site's own text); savings are never computed; a member-only or
// app-only price is never returned as a price. search, category and deals take the site's sorts, page (48 a page) and
// filters: an object of facet option params (facets[].options[].param, e.g. searchcolor, division, v_size_en_us,
// price_max) to one value or an array of values (facets[].options[].value, as returned), sent unchanged. availability
// gives adidas' own online units per size, exact below 15; at the site's cap online_units is null, online_units_text
// "15+" and online_units_capped true. The server enforces the value rules and the one-of rules (category path or url;
// product and availability article or url; stores zip or latitude + longitude). Every method keeps the client's own
// timeout. Credits: 2 per call on every endpoint. Failed calls and refused inputs are not charged; a not-found is
// charged.

/** us (default): adidas.com, the US store, prices in USD. */
export type AdidasCountry = "us";

/**
 * relevance (default: the site's own order), price_asc, price_desc, newest or top_sellers (the site's four sorts).
 */
export type AdidasSort = "relevance" | "price_asc" | "price_desc" | "newest" | "top_sellers";

/** newest (default) or helpful. */
export type AdidasReviewSort = "newest" | "helpful";

/**
 * The site's own filters: facets[].options[].param of an answer -> one or more facets[].options[].value, as returned
 * (e.g. { searchcolor: "white" }, { division: "shoes" }, { price_max: "100" }). Several values of one facet match any
 * of them. Up to 10 facets and 20 values each.
 */
export type AdidasFilters = Record<string, string | number | Array<string | number>>;

/** Sorts, paging and filters shared by search, category and deals. */
export interface AdidasGridOptions {
  /** relevance (default: the site's own order), price_asc, price_desc, newest or top_sellers. */
  sort?: AdidasSort;
  /** Page number, 48 items per page (default 1), up to 100. */
  page?: number;
  /** The site's own filters: facets[].options[].param to one facets[].options[].value or an array, as returned. */
  filters?: AdidasFilters;
  /** us (default): adidas.com, the US store, prices in USD. */
  country?: AdidasCountry;
}

export interface AdidasSearchOptions extends AdidasGridOptions {
  /** Keywords, e.g. samba. */
  query: string;
  [key: string]: unknown;
}

export interface AdidasCategoryOptions extends AdidasGridOptions {
  /**
   * A category page's path as the site links it (/us/<path>): women-running-shoes, samba, boys-youth-shoes and the
   * like.
   */
  path?: string;
  /**
   * Or a category link, e.g. https://www.adidas.com/us/women-running-shoes (its sort, page and filters are kept unless
   * you send your own).
   */
  url?: string;
  [key: string]: unknown;
}

export interface AdidasDealsOptions extends AdidasGridOptions {
  [key: string]: unknown;
}

/** An article by article number or link (product and availability). */
export interface AdidasProductOptions {
  /** The article number (items[].product_id of search, e.g. B75806). */
  article?: string;
  /** Or a product link, e.g. https://www.adidas.com/us/samba-og-shoes/B75806.html. */
  url?: string;
  /** us (default): adidas.com, the US store, prices in USD. */
  country?: AdidasCountry;
  [key: string]: unknown;
}

export interface AdidasReviewsOptions {
  /** The model number: items[].model_id of search or model_number of product (e.g. SAMBAU2312). */
  model: string;
  /** newest (default) or helpful. */
  sort?: AdidasReviewSort;
  /** Reviews per call, 1 to 10 (default 10). */
  limit?: number;
  /** How many reviews to skip (default 0): the next page is offset + limit. */
  offset?: number;
  /** us (default): adidas.com, the US store, prices in USD. */
  country?: AdidasCountry;
  [key: string]: unknown;
}

/** zip, or latitude with longitude. */
export interface AdidasStoresOptions {
  /** A US ZIP code: stores nearest its center, e.g. 90012. */
  zip?: string;
  /** Or a point: latitude (with longitude). */
  latitude?: number;
  /** Longitude (with latitude). */
  longitude?: number;
  /** us (default): adidas.com, the US store, prices in USD. */
  country?: AdidasCountry;
  [key: string]: unknown;
}

export interface AdidasStoreStockOptions {
  /** An adidas store id (stores[].store_id of stores, e.g. 9990004026). */
  store_id: string;
  /** One size's SKU (sizes[].sku of availability or variants[].sku of product, e.g. B75806_590). */
  sku: string;
  /** us (default): adidas.com, the US store, prices in USD. */
  country?: AdidasCountry;
  [key: string]: unknown;
}

export class AdidasNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/adidas/${path}`, options);
  }

  /**
   * adidas keyword search, 48 items per page, with the site's four sorts and its default order and its filters (gender,
   * size, color, product type, sport, collection, model, price and more) with counts in facets. Returns search_term and
   * search_pass (the keyword the site searched and its own match pass) and per item the article number (product_id),
   * model number (model_id), price and sale_price as shown, the site's own sale_percentage, badge, rating,
   * rating_count, colors and available sizes. Online units per size: availability. Costs 2 credits.
   */
  async search(options: AdidasSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * The items of one category page (/us/<path>, e.g. women-running-shoes or samba) by path or link, with the same 48
   * per page, sorts and filters as search. Costs 2 credits.
   */
  async category(options: AdidasCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * The site's own Sale page: every item on sale with its standard price, sale price and sale percentage as shown, with
   * the same 48 per page, sorts and filters as search (e.g. division, sale percentage, color). Costs 2 credits.
   */
  async deals(options: AdidasDealsOptions = {}): Promise<Record<string, unknown>> {
    return this.post("deals", options);
  }

  /**
   * One article as the site gives it, by article number or link: model number, name, color, category, sport,
   * materials, current and standard price as shown, on_sale, outlet, badges, promo callouts as shown, orderable, max
   * order quantity, the site's launch flags (flash sale, waiting room, special launch), every size with its SKU and
   * GTIN (variants), the other colors, images and highlights. A member-only or app-only price is never returned as a
   * price (the site's own member flags and promo notes are). An unknown article is a charged 404. Costs 2 credits.
   */
  async product(options: AdidasProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * Online stock per size of one article: the site's status and adidas' own online_units, exact below 15; the site
   * caps the figure at 15, so a size at the cap is returned as online_units_text "15+" with online_units_capped true
   * (never as an exact number). An unknown article is a charged 404. Costs 2 credits.
   */
  async availability(options: AdidasProductOptions): Promise<Record<string, unknown>> {
    return this.post("availability", options);
  }

  /**
   * A model's reviews, up to 10 per call with offset paging, newest or most helpful first: rating, title, text, date,
   * recommended, verified purchaser, incentivized flag and helpful votes, with the site's own total. Reviewer names and
   * the site's review summary are never returned. Costs 2 credits.
   */
  async reviews(options: AdidasReviewsOptions): Promise<Record<string, unknown>> {
    return this.post("reviews", options);
  }

  /**
   * adidas stores nearest a US ZIP code or a point, up to 20, nearest first: store id, name, address, the store's
   * published phone, map point, the site's own distance_km, features and weekly hours. Send store_id to storeStock.
   * Costs 2 credits.
   */
  async stores(options: AdidasStoresOptions): Promise<Record<string, unknown>> {
    return this.post("stores", options);
  }

  /**
   * adidas' own status and EXACT units of one size at one store, as the site gives them, never derived. Store ids:
   * stores; SKUs: availability or product. A store or SKU without a stock record is a charged 404. Costs 2 credits.
   */
  async storeStock(options: AdidasStoreStockOptions): Promise<Record<string, unknown>> {
    return this.post("store-stock", options);
  }
}
