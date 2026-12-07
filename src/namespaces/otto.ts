import type { Scavio } from "../client.js";

// OTTO (otto.de; Germany, EUR): 9 endpoints. Every option and its doc mirrors the API's own request schema; Scavio
// fetches the public page on request. Prices, the UVP and discount labels are returned as shown by OTTO; Scavio
// computes no saving. The server enforces the value rules and the one-of rules. Every call raises the request
// timeout to OTTO_TIMEOUT and never lowers a longer client timeout. Failed calls and refused inputs are not
// charged; a not-found is charged.

/** Minimum request timeout (ms) for every otto call. */
export const OTTO_TIMEOUT = 120_000;

export interface OttoSearchOptions {
  /** Search keywords (German works best). */
  query: string;
  /**
   * OTTO's own sort: topseller (default), preis-aufsteigend (price low to high), preis-absteigend (price high to low),
   * hoechste-reduzierung (largest reduction as shown), neuheiten (newest), bewertung (rating).
   */
  sort?: "topseller" | "preis-aufsteigend" | "preis-absteigend" | "hoechste-reduzierung" | "neuheiten" | "bewertung";
  /** Page (1-200), 120 rows per page as OTTO pages them (last_page in the answer). */
  page?: number;
  /**
   * Instead of page: the organic position to start at (0-based). The rows from that position carry full detail (about
   * 14 organic rows plus the sponsored rows OTTO places among them); next_offset in the answer continues from there.
   */
  offset?: number;
  /** Brand value(s) as the filters endpoint lists them (facet marke, e.g. samsung, de-longhi). */
  brand?: string | string[];
  /**
   * Category path value(s) as the filters endpoint lists them (facet kategorien, e.g. fernseher or
   * kaffeemaschinen>kaffeevollautomaten).
   */
  category?: string | string[];
  /** Seller value(s) as the filters endpoint lists them (facet verkaeufer, e.g. otto, vidaxl-de). */
  seller?: string | string[];
  /**
   * OTTO campaign value(s) (e.g. deal-des-tages, deal-der-woche, deal-des-monats, angebote-der-woche, top-deal,
   * topmarken-reduziert, unser-tipp, cashback, black-friday, super-brand-weeks).
   */
  deal?: string | string[];
  /** Products OTTO marks as reduced. */
  reduced?: boolean;
  /** Lowest price in whole euros. */
  price_min?: number;
  /** Highest price in whole euros. */
  price_max?: number;
  /**
   * Any other facet: facets[].name of the filters endpoint to value(s) (facets[].values[].value), at most 10 facets,
   * e.g. {"bildschirmgroesse": "55-59-zoll"}.
   */
  filters?: Record<string, string | string[]>;
  [key: string]: unknown;
}

export interface OttoFiltersOptions {
  /** Search keywords. One of query, rule, category, deal or reduced is required. */
  query?: string;
  /** A rule from categories[].rule (a category listing). */
  rule?: string;
  /**
   * OTTO's own sort: topseller (default), preis-aufsteigend (price low to high), preis-absteigend (price high to low),
   * hoechste-reduzierung (largest reduction as shown), neuheiten (newest), bewertung (rating).
   */
  sort?: "topseller" | "preis-aufsteigend" | "preis-absteigend" | "hoechste-reduzierung" | "neuheiten" | "bewertung";
  /** Brand value(s) as the filters endpoint lists them (facet marke, e.g. samsung, de-longhi). */
  brand?: string | string[];
  /**
   * Category path value(s) as the filters endpoint lists them (facet kategorien, e.g. fernseher or
   * kaffeemaschinen>kaffeevollautomaten).
   */
  category?: string | string[];
  /** Seller value(s) as the filters endpoint lists them (facet verkaeufer, e.g. otto, vidaxl-de). */
  seller?: string | string[];
  /**
   * OTTO campaign value(s) (e.g. deal-des-tages, deal-der-woche, deal-des-monats, angebote-der-woche, top-deal,
   * topmarken-reduziert, unser-tipp, cashback, black-friday, super-brand-weeks).
   */
  deal?: string | string[];
  /** Products OTTO marks as reduced. */
  reduced?: boolean;
  /** Lowest price in whole euros. */
  price_min?: number;
  /** Highest price in whole euros. */
  price_max?: number;
  /**
   * Any other facet: facets[].name of the filters endpoint to value(s) (facets[].values[].value), at most 10 facets,
   * e.g. {"bildschirmgroesse": "55-59-zoll"}.
   */
  filters?: Record<string, string | string[]>;
  [key: string]: unknown;
}

export interface OttoCategoryOptions {
  /** A category's rule (categories[].rule of the categories endpoint). rule or category is required. */
  rule?: string;
  /** Keywords within the category. */
  query?: string;
  /**
   * OTTO's own sort: topseller (default), preis-aufsteigend (price low to high), preis-absteigend (price high to low),
   * hoechste-reduzierung (largest reduction as shown), neuheiten (newest), bewertung (rating).
   */
  sort?: "topseller" | "preis-aufsteigend" | "preis-absteigend" | "hoechste-reduzierung" | "neuheiten" | "bewertung";
  /** Page (1-200), 120 rows per page as OTTO pages them (last_page in the answer). */
  page?: number;
  /**
   * Instead of page: the organic position to start at (0-based). The rows from that position carry full detail (about
   * 14 organic rows plus the sponsored rows OTTO places among them); next_offset in the answer continues from there.
   */
  offset?: number;
  /** Brand value(s) as the filters endpoint lists them (facet marke, e.g. samsung, de-longhi). */
  brand?: string | string[];
  /**
   * Category path value(s) as the filters endpoint lists them (facet kategorien, e.g. fernseher or
   * kaffeemaschinen>kaffeevollautomaten).
   */
  category?: string | string[];
  /** Seller value(s) as the filters endpoint lists them (facet verkaeufer, e.g. otto, vidaxl-de). */
  seller?: string | string[];
  /**
   * OTTO campaign value(s) (e.g. deal-des-tages, deal-der-woche, deal-des-monats, angebote-der-woche, top-deal,
   * topmarken-reduziert, unser-tipp, cashback, black-friday, super-brand-weeks).
   */
  deal?: string | string[];
  /** Products OTTO marks as reduced. */
  reduced?: boolean;
  /** Lowest price in whole euros. */
  price_min?: number;
  /** Highest price in whole euros. */
  price_max?: number;
  /**
   * Any other facet: facets[].name of the filters endpoint to value(s) (facets[].values[].value), at most 10 facets,
   * e.g. {"bildschirmgroesse": "55-59-zoll"}.
   */
  filters?: Record<string, string | string[]>;
  [key: string]: unknown;
}

export interface OttoCategoriesOptions {
  /** categories[].menu_path of an earlier answer: opens that entry one level down. Without it: the top-level menu. */
  menu_path?: string;
  [key: string]: unknown;
}

export interface OttoDealsOptions {
  /**
   * OTTO campaign value(s): deal-des-tages, deal-der-woche, deal-des-monats, angebote-der-woche, top-deal, topmarken-
   * reduziert, unser-tipp, cashback, black-friday, super-brand-weeks. deal or reduced is required.
   */
  deal?: string | string[];
  /** Keywords within the deals. */
  query?: string;
  /**
   * OTTO's own sort: topseller (default), preis-aufsteigend (price low to high), preis-absteigend (price high to low),
   * hoechste-reduzierung (largest reduction as shown), neuheiten (newest), bewertung (rating).
   */
  sort?: "topseller" | "preis-aufsteigend" | "preis-absteigend" | "hoechste-reduzierung" | "neuheiten" | "bewertung";
  /** Page (1-200), 120 rows per page as OTTO pages them (last_page in the answer). */
  page?: number;
  /**
   * Instead of page: the organic position to start at (0-based). The rows from that position carry full detail (about
   * 14 organic rows plus the sponsored rows OTTO places among them); next_offset in the answer continues from there.
   */
  offset?: number;
  /** Brand value(s) as the filters endpoint lists them (facet marke, e.g. samsung, de-longhi). */
  brand?: string | string[];
  /**
   * Category path value(s) as the filters endpoint lists them (facet kategorien, e.g. fernseher or
   * kaffeemaschinen>kaffeevollautomaten).
   */
  category?: string | string[];
  /** Seller value(s) as the filters endpoint lists them (facet verkaeufer, e.g. otto, vidaxl-de). */
  seller?: string | string[];
  /** Products OTTO marks as reduced. */
  reduced?: boolean;
  /** Lowest price in whole euros. */
  price_min?: number;
  /** Highest price in whole euros. */
  price_max?: number;
  /**
   * Any other facet: facets[].name of the filters endpoint to value(s) (facets[].values[].value), at most 10 facets,
   * e.g. {"bildschirmgroesse": "55-59-zoll"}.
   */
  filters?: Record<string, string | string[]>;
  [key: string]: unknown;
}

export interface OttoProductOptions {
  /** items[].product_id of a listing answer (e.g. 2094820830 or C1701057556). */
  product_id?: string;
  /** An otto.de product link (its variationId is used when present). url or product_id is required. */
  url?: string;
  /** One variation (colour / size): items[].variation_id or variations[].variation_id of a product answer. */
  variation_id?: string;
  [key: string]: unknown;
}

export interface OttoReviewsOptions {
  /** items[].product_id of a listing answer or product_id of a product answer. product_id or url is required. */
  product_id?: string;
  /** An otto.de product link instead of product_id. */
  url?: string;
  /** default (OTTO's own order), newest, most_helpful, highest_rating, lowest_rating. */
  sort?: "default" | "newest" | "most_helpful" | "highest_rating" | "lowest_rating";
  /** Reviews with this many stars. */
  stars?: number;
  /** Page, 30 reviews per page (total_pages in the answer). */
  page?: number;
  [key: string]: unknown;
}

export interface OttoSuggestionsOptions {
  /** What a visitor has typed in the search box. */
  query: string;
  [key: string]: unknown;
}

export interface OttoSellerOptions {
  /** seller.id of a product answer. seller_id or variation_id is required. */
  seller_id?: string;
  /** A variation id: its seller (two page reads, still 1 credit). */
  variation_id?: string;
  [key: string]: unknown;
}

export class OttoNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, timeout = OTTO_TIMEOUT): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/otto/${path}`, options, undefined, timeout);
  }

  /** Search OTTO (otto.de, Germany; prices in EUR, content in German). Costs 1 credit. */
  async search(options: OttoSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /** The filter panel of an OTTO search or category listing. Costs 1 credit. */
  async filters(options: OttoFiltersOptions = {}): Promise<Record<string, unknown>> {
    return this.post("filters", options);
  }

  /** The products of one OTTO category on OTTO (otto.de, Germany; prices in EUR, content in German). Costs 1 credit. */
  async category(options: OttoCategoryOptions = {}): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /** OTTO's category menu on OTTO (otto.de, Germany; prices in EUR, content in German). Costs 1 credit. */
  async categories(options: OttoCategoriesOptions = {}): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }

  /** Products in an OTTO campaign. Costs 1 credit. */
  async deals(options: OttoDealsOptions = {}): Promise<Record<string, unknown>> {
    return this.post("deals", options);
  }

  /** One OTTO product (one variation) on OTTO (otto.de, Germany; prices in EUR, content in German). Costs 2 credits. */
  async product(options: OttoProductOptions = {}): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * Customer reviews of one OTTO product on OTTO (otto.de, Germany; prices in EUR, content in German). Costs 1 credit.
   */
  async reviews(options: OttoReviewsOptions = {}): Promise<Record<string, unknown>> {
    return this.post("reviews", options);
  }

  /** The search box suggestions on OTTO (otto.de, Germany; prices in EUR, content in German). Costs 1 credit. */
  async suggestions(options: OttoSuggestionsOptions): Promise<Record<string, unknown>> {
    return this.post("suggestions", options);
  }

  /**
   * An OTTO marketplace seller (or OTTO itself, id 1000000) on OTTO (otto.de, Germany; prices in EUR, content in
   * German). Costs 1 credit.
   */
  async seller(options: OttoSellerOptions = {}): Promise<Record<string, unknown>> {
    return this.post("seller", options);
  }
}
