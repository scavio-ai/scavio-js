import type { Scavio } from "../client.js";

// El Corte Ingles (elcorteingles.es, Spain, and elcorteingles.pt, Portugal; EUR): 10 endpoints. Every option and
// its doc mirrors the API's own request schema; Scavio fetches the public page on request. The struck price is the
// PVPR, the supplier's recommended retail price, as shown by El Corte Ingles; store_stock gives flags (no unit
// counts); reviews are Spain only. The server enforces the value rules and the one-of rules. Every call raises the
// request timeout to ELCORTEINGLES_TIMEOUT and never lowers a longer client timeout. Failed calls and refused
// inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every elcorteingles call. */
export const ELCORTEINGLES_TIMEOUT = 180_000;

export interface ElCorteInglesSearchOptions {
  /** Keywords. */
  query: string;
  /** es (default: elcorteingles.es, Spain, Spanish) or pt (elcorteingles.pt, Portugal, Portuguese). Both EUR. */
  country?: "es" | "pt";
  /**
   * The site's sort options: recommended, best_sellers, price_asc, price_desc, newest, availability, name_asc,
   * name_desc, discount_desc, rating_desc. Without it: the site's own order.
   */
  sort?: "recommended" | "best_sellers" | "price_asc" | "price_desc" | "newest" | "availability" | "name_asc" | "name_desc" | "discount_desc" | "rating_desc";
  /** Page (1-300), 12 products per page. */
  page?: number;
  [key: string]: unknown;
}

export interface ElCorteInglesProductOptions {
  /** A product id (items[].id): A followed by digits, or MP_<seller>_<EAN> for a marketplace item. */
  id?: string;
  /**
   * A product link from elcorteingles.es or elcorteingles.pt, instead of id (the link decides the country and, when it
   * carries an EAN, the variant).
   */
  url?: string;
  /** A variant's EAN (variants[].ean) to pick one size or colour. */
  ean?: string;
  /** es (default: elcorteingles.es, Spain, Spanish) or pt (elcorteingles.pt, Portugal, Portuguese). Both EUR. */
  country?: "es" | "pt";
  [key: string]: unknown;
}

export interface ElCorteInglesStoreStockOptions {
  /** A product id (items[].id): A followed by digits, or MP_<seller>_<EAN> for a marketplace item. */
  id?: string;
  /**
   * A product link from elcorteingles.es or elcorteingles.pt, instead of id (the link decides the country and, when it
   * carries an EAN, the variant).
   */
  url?: string;
  /** A variant's EAN (variants[].ean) to pick one size or colour. */
  ean?: string;
  /** es (default: elcorteingles.es, Spain, Spanish) or pt (elcorteingles.pt, Portugal, Portuguese). Both EUR. */
  country?: "es" | "pt";
  /**
   * Spain: a 2-digit province code (stores[].address.province_code, e.g. 08 Barcelona, 28 Madrid). province or
   * store_ids is required in Spain; Portugal needs neither.
   */
  province?: string | number;
  /**
   * Store ids (stores[].id), at most 20, in at most 2 provinces per request; with province: those stores of the
   * province.
   */
  store_ids?: Array<string | number>;
  [key: string]: unknown;
}

export interface ElCorteInglesStoresOptions {
  /** es (default: elcorteingles.es, Spain, Spanish) or pt (elcorteingles.pt, Portugal, Portuguese). Both EUR. */
  country?: "es" | "pt";
  /** Only the stores of this province (2-digit code, provinces[].code). */
  province?: string | number;
  [key: string]: unknown;
}

export interface ElCorteInglesCategoriesOptions {
  /** es (default: elcorteingles.es, Spain, Spanish) or pt (elcorteingles.pt, Portugal, Portuguese). Both EUR. */
  country?: "es" | "pt";
  /** One branch of the tree (categories[].path). Without it: the whole tree from the top. */
  path?: string;
  /** How many levels to return (1-6, default 2). */
  depth?: number;
  [key: string]: unknown;
}

export interface ElCorteInglesCategoryOptions {
  /** A category path (categories[].path); a path that already carries facet segments (brand::LG/) is taken as is. */
  path: string;
  /** es (default: elcorteingles.es, Spain, Spanish) or pt (elcorteingles.pt, Portugal, Portuguese). Both EUR. */
  country?: "es" | "pt";
  /**
   * The site's facets as facet -> values (brand, price, discount, delivery_time, basic_colour, energy_classification,
   * rating, attr.<name>), e.g. { "brand": ["LG"], "discount": ["11->21"] }; at most 6 facets.
   */
  filters?: Record<string, string | string[]>;
  /**
   * The site's sort options: recommended, best_sellers, price_asc, price_desc, newest, availability, name_asc,
   * name_desc, discount_desc, rating_desc. Without it: the site's own order.
   */
  sort?: "recommended" | "best_sellers" | "price_asc" | "price_desc" | "newest" | "availability" | "name_asc" | "name_desc" | "discount_desc" | "rating_desc";
  /** Page (1-300), 12 products per page. */
  page?: number;
  [key: string]: unknown;
}

export interface ElCorteInglesBrandOptions {
  /** A brand slug (items[].brand.slug, e.g. lg, nike, el-corte-ingles) or a /marcas/<brand>/ link. */
  brand: string;
  /** A category path within the brand (e.g. electronica or /electronica/tv/). */
  category?: string;
  /** es (default: elcorteingles.es, Spain, Spanish) or pt (elcorteingles.pt, Portugal, Portuguese). Both EUR. */
  country?: "es" | "pt";
  /**
   * The site's facets as facet -> values (brand, price, discount, delivery_time, basic_colour, energy_classification,
   * rating, attr.<name>), e.g. { "brand": ["LG"], "discount": ["11->21"] }; at most 6 facets.
   */
  filters?: Record<string, string | string[]>;
  /**
   * The site's sort options: recommended, best_sellers, price_asc, price_desc, newest, availability, name_asc,
   * name_desc, discount_desc, rating_desc. Without it: the site's own order.
   */
  sort?: "recommended" | "best_sellers" | "price_asc" | "price_desc" | "newest" | "availability" | "name_asc" | "name_desc" | "discount_desc" | "rating_desc";
  /** Page (1-300), 12 products per page. */
  page?: number;
  [key: string]: unknown;
}

export interface ElCorteInglesDealsOptions {
  /** A category path (e.g. electronica, hogar, /electronica/tv/). */
  category: string;
  /** es (default: elcorteingles.es, Spain, Spanish) or pt (elcorteingles.pt, Portugal, Portuguese). Both EUR. */
  country?: "es" | "pt";
  /**
   * The site's sort options: recommended, best_sellers, price_asc, price_desc, newest, availability, name_asc,
   * name_desc, discount_desc, rating_desc. Without it: the site's own order.
   */
  sort?: "recommended" | "best_sellers" | "price_asc" | "price_desc" | "newest" | "availability" | "name_asc" | "name_desc" | "discount_desc" | "rating_desc";
  /** Page (1-300), 12 products per page. */
  page?: number;
  [key: string]: unknown;
}

export interface ElCorteInglesSuggestionsOptions {
  /** What a visitor has typed in the search box. */
  term: string;
  /** es (default: elcorteingles.es, Spain, Spanish) or pt (elcorteingles.pt, Portugal, Portuguese). Both EUR. */
  country?: "es" | "pt";
  [key: string]: unknown;
}

export interface ElCorteInglesReviewsOptions {
  /** An El Corte Inglés product id (items[].id, A followed by digits). */
  id?: string;
  /** An elcorteingles.es product link, instead of id. */
  url?: string;
  /** Page: 1 has the 8 newest reviews, every later page 30. */
  page?: number;
  /** es (the Portuguese site publishes no review pages). */
  country?: "es";
  [key: string]: unknown;
}

export class ElCorteInglesNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, timeout = ELCORTEINGLES_TIMEOUT): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/elcorteingles/${path}`, options, undefined, timeout);
  }

  /** Search products on El Corte Inglés. Costs 1 credit. */
  async search(options: ElCorteInglesSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /** One product on El Corte Inglés. Costs 1 credit. */
  async product(options: ElCorteInglesProductOptions = {}): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /** Store-by-store availability of one product. Costs 1 credit. */
  async storeStock(options: ElCorteInglesStoreStockOptions = {}): Promise<Record<string, unknown>> {
    return this.post("store-stock", options);
  }

  /** The pickup centres of El Corte Inglés. Costs 1 credit. */
  async stores(options: ElCorteInglesStoresOptions = {}): Promise<Record<string, unknown>> {
    return this.post("stores", options);
  }

  /** The menu tree of El Corte Inglés. Costs 1 credit. */
  async categories(options: ElCorteInglesCategoriesOptions = {}): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }

  /** A category's product listing on El Corte Inglés. Costs 1 credit. */
  async category(options: ElCorteInglesCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /** A brand's product listing on El Corte Inglés. Costs 1 credit. */
  async brand(options: ElCorteInglesBrandOptions): Promise<Record<string, unknown>> {
    return this.post("brand", options);
  }

  /** The discounts page of a category on El Corte Inglés. Costs 1 credit. */
  async deals(options: ElCorteInglesDealsOptions): Promise<Record<string, unknown>> {
    return this.post("deals", options);
  }

  /** The search box's suggestions on El Corte Inglés. Costs 1 credit. */
  async suggestions(options: ElCorteInglesSuggestionsOptions): Promise<Record<string, unknown>> {
    return this.post("suggestions", options);
  }

  /**
   * Customer reviews of a product on elcorteingles.es (Spain; the Portuguese site publishes no review pages). Costs 1
   * credit.
   */
  async reviews(options: ElCorteInglesReviewsOptions = {}): Promise<Record<string, unknown>> {
    return this.post("reviews", options);
  }
}
