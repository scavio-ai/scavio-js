import type { Scavio } from "../client.js";

// OnBuy (a UK online marketplace where business sellers list their products, 4 endpoints). Every option and its doc
// mirrors the API's own request schema; Scavio fetches the public page on request. OnBuy (www.onbuy.com, a UK online
// marketplace where business sellers list their products). Storefronts: gb (the default) and ie. Prices are as shown
// on onbuy.com, in GBP (or EUR with country ie). Was prices and saving labels are returned as the site shows them;
// savings are never computed. Up to 60 items a page and 10 pages: where the site shows "600+" results, total is null
// and total_label carries the text as shown (the most the site lists for one request, not a count). Sellers are
// business stores; a store name that reads like a private person's name is not returned. Review texts are not
// returned. Every method raises the request timeout to ONBUY_TIMEOUT; a longer client timeout is never lowered.
// Credits: 1 per call. Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every onbuy method (usually 1 to 5 s; allow 30 s). */
export const ONBUY_TIMEOUT = 30_000;

/**
 * gb (the United Kingdom storefront, prices in GBP, the default) or ie (the Ireland storefront, prices in EUR, with its
 * own listings).
 */
export type OnbuyCountry = "gb" | "ie";

/** relevance (the default), price_asc or price_desc. */
export type OnbuySort = "relevance" | "price_asc" | "price_desc";

/** new or refurbished. */
export type OnbuyCondition = "new" | "refurbished";

/** 2 to 5: products rated that many stars and up. */
export type OnbuyMinRating = 2 | 3 | 4 | 5;

/** 1 (next day), 3 (within 3 days) or 5 (within 5 days). */
export type OnbuyDeliveryDays = 1 | 3 | 5;

/** Paging, sort and the site's own filters, shared by search, category and brand. */
export interface OnbuyListingOptions {
  /**
   * gb (the United Kingdom storefront, prices in GBP, the default) or ie (the Ireland storefront, prices in EUR, with
   * its own listings).
   */
  country?: OnbuyCountry;
  /** 1 (the default) to 10: 60 items a page, at most 600 results. */
  page?: number;
  /** relevance (the default), price_asc or price_desc. */
  sort?: OnbuySort;
  /** new or refurbished. */
  condition?: OnbuyCondition;
  /** Lowest price in the storefront's currency. */
  min_price?: number;
  /** Highest price in the storefront's currency. */
  max_price?: number;
  /** 2 to 5: products rated that many stars and up. */
  min_rating?: OnbuyMinRating;
  /** 1 (next day), 3 (within 3 days) or 5 (within 5 days). */
  delivery_days?: OnbuyDeliveryDays;
  /** true: products the site tags Hot. */
  hot?: boolean;
  /**
   * Feature values as a feature facet gives them (facets[].values[].value, e.g. 1-122 for the colour Black), as a
   * list; up to 10. Several are combined.
   */
  features?: string[];
  [key: string]: unknown;
}

export interface OnbuySearchOptions extends OnbuyListingOptions {
  /** Keywords, as typed in the site's search box (e.g. kettle; up to 150 characters and 15 words). */
  query: string;
  /** Brand ids as the Brand facet gives them (facets[].values[].value, e.g. 4032 for Tefal), as a list; up to 10. */
  brand_ids?: string[];
  /** A category id as the Category facet gives it (facets[].values[].value, e.g. 2584 for Kettles). */
  category_id?: string | number;
}

export interface OnbuyCategoryOptions extends OnbuyListingOptions {
  /**
   * A category as the site names it (slug~c<id>, e.g. kettles~c2584 or headphones~c3241), its id (e.g. 2584), or an
   * OnBuy category link such as https://www.onbuy.com/gb/kettles~c2584/. A product's breadcrumb gives them. An OnBuy
   * link sets the storefront by itself (/gb/ or /ie/).
   */
  category: string | number;
  /** Brand ids as the Brand facet gives them (facets[].values[].value, e.g. 4032 for Tefal), as a list; up to 10. */
  brand_ids?: string[];
}

export interface OnbuyBrandOptions extends OnbuyListingOptions {
  /**
   * A brand page name as the site's brand links give it (e.g. sony, russell-hobbs, lego) or an OnBuy brand link such
   * as https://www.onbuy.com/gb/brands/sony/. A product's brand_page gives it. An OnBuy link sets the storefront by
   * itself (/gb/ or /ie/).
   */
  brand: string;
  /** A category id as the Category facet gives it (facets[].values[].value, e.g. 2584 for Kettles). */
  category_id?: string | number;
}

/** Send url or product_id. */
export interface OnbuyProductOptions {
  /**
   * An OnBuy product link as items[].url gives it; the link's storefront (/gb/ or /ie/) is used. E.g.
   * https://www.onbuy.com/gb/p/sony-dualsense-midnight-black-wireless-controller-ps5~p42511267/. Send url or
   * product_id.
   */
  url?: string;
  /** The product id as items[].product_id gives it (e.g. 42511267). Send url or product_id. */
  product_id?: string | number;
  /** new (the default) or refurbished: the sellers of that condition. */
  condition?: OnbuyCondition;
  /**
   * gb (the United Kingdom storefront, prices in GBP, the default) or ie (the Ireland storefront, prices in EUR, with
   * its own listings). An OnBuy link sets it by itself (/gb/ or /ie/).
   */
  country?: OnbuyCountry;
  [key: string]: unknown;
}

export class OnbuyNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/onbuy/${path}`, options, undefined, ONBUY_TIMEOUT);
  }

  /**
   * Search OnBuy by keywords: every product the results page shows with its id, OnBuy product code, name, brand, link,
   * image, the price, was price and saving label as shown, condition, delivery label, stars and badges, plus the
   * site's filters with their counts (facets) and its own price span, sorted by relevance or price; total and
   * total_label as the site shows them, pages and has_next_page. Filters are the site's own: condition, price, stars,
   * delivery time, Hot, brand, category and features, each sent back from facets. A search that matches nothing with
   * the chosen filters is an empty page (charged). Usually 1 to 5 s; allow 30 s. Costs 1 credit.
   */
  async search(options: OnbuySearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One OnBuy category (e.g. Kettles, Headphones, Toy Building Sets) by its id, name or link: the products the
   * category page shows with the same fields as search, the site's filters with counts, sorted by relevance or price,
   * with the category's name and breadcrumb. An unknown category is a charged 404. Usually 1 to 5 s; allow 30 s.
   * Costs 1 credit.
   */
  async category(options: OnbuyCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * One brand's page on OnBuy (e.g. Sony, LEGO, Russell Hobbs) by its name or link: the products the brand page shows
   * with the same fields as search, the site's filters with counts, sorted by relevance or price. An unknown brand
   * page is a charged 404. Usually 1 to 5 s; allow 30 s. Costs 1 credit.
   */
  async brand(options: OnbuyBrandOptions): Promise<Record<string, unknown>> {
    return this.post("brand", options);
  }

  /**
   * One OnBuy product by its id or link: name, OnBuy product code, brand, GTIN, category path, the buy box
   * (condition, stock label, price, was price and saving label as shown, delivery, cashback label, the selling store
   * with its orders figure), the option selectors, the condition tabs with their "from" figures, every seller the site
   * lists for the condition with price, delivery, estimated delivery, total, returns, warranty, dispatch country and
   * the store's stars, the rating breakdown, features and details. An unknown product is a charged 404. Usually 1 to
   * 5 s; allow 30 s. Costs 1 credit.
   */
  async product(options: OnbuyProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }
}
