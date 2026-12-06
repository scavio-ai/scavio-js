import type { Scavio } from "../client.js";

// Journeys and Journeys Kidz (journeys.com, the US store; 9 endpoints). Prices in USD: country takes "us" only. Every
// option and its doc mirrors the API's own request schema; Scavio fetches the public page on request. price is the
// price as shown by Journeys and list_price the list price it shows next to it; on_sale is the site's own flag and
// Scavio computes no saving from them. quantity (the style's stock quantity) and times_bought (its popularity figure)
// are the site's own figures exactly as given, never derived or totalled. Credits: 1 per call. The server enforces the
// value rules and the one-of rules (category path or url; brand brand or url; product, store-stock and reviews handle
// or url; store slug or url). filters is an object of facet names (facets[].attribute, e.g. brand, product-type) to
// one plain-text value or an array of values, sent unchanged (a value may not contain a comma: send an array).
// search, category, brand, storeStock, suggestions and reviews raise the request timeout to JOURNEYS_TIMEOUT and never
// lower a longer client timeout; product, stores and store keep the client's own timeout. Failed calls and refused
// inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for search, category, brand, storeStock, suggestions and reviews (a page can take 20 seconds or more). */
export const JOURNEYS_TIMEOUT = 180_000;

/** us (default): the Journeys US store (journeys.com), prices in USD. */
export type JourneysCountry = "us";

/** relevance (default), newest, best_sellers, price_desc or price_asc (the site's five sorts). */
export type JourneysSort = "relevance" | "newest" | "best_sellers" | "price_desc" | "price_asc";

/**
 * The grid's own refinements: facets[].attribute of an answer (e.g. brand, gender, womens-sizes, product-type) to one
 * options[].value or an array of values (several values of one facet match any of them; up to 8 facets, up to 10
 * values each), e.g. { price: "$50 - $75", "product-type": ["casual shoes", "sneakers"] }. Values are plain text as
 * options[].value gives it (e.g. big kid 3.5, $25 - $50); a URL-encoded value is accepted too and case is ignored. A
 * value may not contain a comma: send several values as an array. The same value works on search, category and brand.
 */
export type JourneysFilters = Record<string, string | string[]>;

/** Sorts, paging and filters shared by search, category and brand. */
export interface JourneysGridOptions {
  /** relevance (default), newest, best_sellers, price_desc or price_asc (the site's five sorts). */
  sort?: JourneysSort;
  /** Page, from 1 (up to 100; 48 items a page, the site's fixed page size). */
  page?: number;
  /** Always 48 (the site's fixed page size); any other value is refused. */
  page_size?: 48;
  /**
   * The grid's own refinements: facets[].attribute to one options[].value or an array of values. Plain text, sent
   * unchanged (a value may not contain a comma: send an array).
   */
  filters?: JourneysFilters;
  /** us (default): the Journeys US store (journeys.com), prices in USD. */
  country?: JourneysCountry;
}

export interface JourneysSearchOptions extends JourneysGridOptions {
  /** Keywords, e.g. dr martens. */
  query: string;
  /** true: the Journeys Kidz section of the site. */
  kidz?: boolean;
  [key: string]: unknown;
}

export interface JourneysCategoryOptions extends JourneysGridOptions {
  /**
   * A category path as the site links it: /products/<slug>, /collections/<slug>, /women/<slug>, /men/<slug>, or the
   * Kidz section's /kidz/products|collections|girls|boys/<slug> (e.g. /products/mens-sale-shoes).
   */
  path?: string;
  /** Or a category link (its own filters, page and sort are kept unless you send your own). */
  url?: string;
  [key: string]: unknown;
}

export interface JourneysBrandOptions extends JourneysGridOptions {
  /** The brand page's slug as the site links it (vans, dr-martens, new-balance). */
  brand?: string;
  /** Or a brand link, e.g. https://www.journeys.com/brand/vans or https://www.journeys.com/kidz/brand/nike. */
  url?: string;
  /** true: the Journeys Kidz section of the site. */
  kidz?: boolean;
  [key: string]: unknown;
}

/** A product by handle or link. */
export interface JourneysProductOptions {
  /**
   * The product's handle as the site links it: its slug and style id (items[].handle of search, category or brand,
   * e.g. vans-old-skool-skate-shoe-black-498066). The style id alone does not open a product page.
   */
  handle?: string;
  /** Or a product link, e.g. https://www.journeys.com/product/vans-old-skool-skate-shoe-black-498066 (a /kidz/product/ link too). */
  url?: string;
  /** true: the Journeys Kidz section of the site. */
  kidz?: boolean;
  /** us (default): the Journeys US store (journeys.com), prices in USD. */
  country?: JourneysCountry;
  [key: string]: unknown;
}

export interface JourneysStoreStockOptions extends JourneysProductOptions {
  /**
   * The size as the product's size picker shows it (sizes[].size of product, e.g. Mens 8/Womens 9.5 or Womens 7), its
   * short value, or its size id (sizes[].sku_id).
   */
  size: string;
  /** A US ZIP code, e.g. 90210: the stores near it. */
  zip: string;
}

export interface JourneysStoresOptions {
  /** A two-letter code the site's store directory lists (the 50 states without DC, plus PR), e.g. tn. */
  state: string;
  /** us (default): the Journeys US store (journeys.com), prices in USD. */
  country?: JourneysCountry;
  [key: string]: unknown;
}

export interface JourneysStoreOptions {
  /** A store's slug (stores[].slug of stores), e.g. journeys-tanger-outlets-nashville. */
  slug?: string;
  /** Or a store link, e.g. https://www.journeys.com/store/journeys-tanger-outlets-nashville. */
  url?: string;
  /** us (default): the Journeys US store (journeys.com), prices in USD. */
  country?: JourneysCountry;
  [key: string]: unknown;
}

export interface JourneysSuggestionsOptions {
  /** What has been typed so far, e.g. nik. */
  query: string;
  /** true: the Journeys Kidz section of the site. */
  kidz?: boolean;
  /** us (default): the Journeys US store (journeys.com), prices in USD. */
  country?: JourneysCountry;
  [key: string]: unknown;
}

export type JourneysReviewsOptions = JourneysProductOptions;

export class JourneysNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, minTimeout?: number): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/journeys/${path}`, options, undefined, minTimeout);
  }

  /**
   * Journeys keyword search, 48 items a page, with the site's five sorts and filters in the grid's own shape: total,
   * total_pages, has_more, facets with the site's counts, applied_filters (the site's own echo of what it applied) and
   * items with the price and list price as shown, the site's on_sale flag and its own quantity and times_bought
   * figures. kidz searches the Journeys Kidz section. Costs 1 credit.
   */
  async search(options: JourneysSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options, JOURNEYS_TIMEOUT);
  }

  /**
   * The items of one category page (products, collections, women, men, or the Kidz section's pages) by path or link,
   * with the same filters, sorts and paging as search. A path that is not a category page is a charged 404. Costs 1
   * credit.
   */
  async category(options: JourneysCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options, JOURNEYS_TIMEOUT);
  }

  /**
   * The items of one brand page by slug or link, with the same filters, sorts and paging as search. A brand without a
   * page is a charged 404. Costs 1 credit.
   */
  async brand(options: JourneysBrandOptions): Promise<Record<string, unknown>> {
    return this.post("brand", options, JOURNEYS_TIMEOUT);
  }

  /**
   * One product by handle or link: price, list price, min and max price, promo text, badges, rating, attributes,
   * bullets, images, related colors and every size with its SKU, size id, UPC, price and the site's own
   * in_stock_units, warehouse_units and on_order_units figures, backorder date and availability. A dead handle is a
   * charged 404. Costs 1 credit.
   */
  async product(options: JourneysProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * The exact units of one size at the nearby stores the site's own pickup check shows for a US ZIP code, nearest
   * first, with each store's pickup and ship-to-store flags, published phone and hours. The site leaves out stores in
   * Puerto Rico, Hawaii and Alaska from this check. The check can take 15 to 45 seconds, and the site sometimes
   * refuses its own store check: that call fails and is not charged. A size the product does not offer is a charged
   * 404 that lists its sizes. Costs 1 credit.
   */
  async storeStock(options: JourneysStoreStockOptions): Promise<Record<string, unknown>> {
    return this.post("store-stock", options, JOURNEYS_TIMEOUT);
  }

  /**
   * Every store the site's directory lists for a state (Journeys, Journeys Kidz, SHI and Underground stores) with its
   * slug, address, published phone and map point. Costs 1 credit.
   */
  async stores(options: JourneysStoresOptions): Promise<Record<string, unknown>> {
    return this.post("stores", options);
  }

  /**
   * One store as its page shows it by slug or link: address, published phone, map point and weekly hours as shown. A
   * dead slug is a charged 404. Costs 1 credit.
   */
  async store(options: JourneysStoreOptions): Promise<Record<string, unknown>> {
    return this.post("store", options);
  }

  /**
   * The search box's own suggestions: terms (send one to search) and products (send handle to product) with the price
   * and list price as shown. Costs 1 credit.
   */
  async suggestions(options: JourneysSuggestionsOptions): Promise<Record<string, unknown>> {
    return this.post("suggestions", options, JOURNEYS_TIMEOUT);
  }

  /**
   * A product's review rollup (average, counts, star histogram, recommended ratio and the site's fit, comfort and
   * quality figures where shown) and its 5 newest reviews (the first page only; later pages are not offered).
   * Reviewer names and locations are never returned. Costs 1 credit.
   */
  async reviews(options: JourneysReviewsOptions): Promise<Record<string, unknown>> {
    return this.post("reviews", options, JOURNEYS_TIMEOUT);
  }
}
