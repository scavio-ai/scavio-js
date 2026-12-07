import type { Scavio } from "../client.js";

// SSENSE (ssense.com, luxury and designer fashion; 36 storefront countries, each with the currency SSENSE shows for
// it, and language where a country has two): 7 endpoints. Every option and its doc mirrors the API's own request
// schema; Scavio fetches the public page on request. Price, regular price, sale price, price_source and final_sale
// are returned as shown by SSENSE; Scavio computes no discount. The server enforces the value rules and the id-or-
// url rule of product. Every call raises the request timeout to SSENSE_TIMEOUT and never lowers a longer client
// timeout. Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every ssense call. */
export const SSENSE_TIMEOUT = 180_000;

export interface SsenseSearchOptions {
  /** Keywords, as typed in the SSENSE search box. */
  query: string;
  /** SSENSE department: men, women or everything-else (SSENSE's Everything Else department). */
  gender: "men" | "women" | "everything-else";
  /** Restrict to one designer (designers[].slug, e.g. rick-owens). */
  designer?: string;
  /** Restrict to one category (categories[].slug for the same country and language, e.g. sneakers). */
  category?: string;
  /** true: search the sale only. */
  sale?: boolean;
  /**
   * relevance, price_asc, price_desc, discount_desc, discount_asc, popularity (SSENSE's Trending) or newest (Latest
   * arrivals). Omit for SSENSE's default order.
   */
  sort?: "relevance" | "price_asc" | "price_desc" | "discount_desc" | "discount_asc" | "popularity" | "newest";
  /** Page (1-500), 120 products per page. */
  page?: number;
  /**
   * A colour as the storefront lists it (facets.colors[].key, e.g. black; French storefronts: noir; English names are
   * also taken on the French and Japanese storefronts). A colour SSENSE does not list for the listing is refused (400,
   * not charged).
   */
  color?: string;
  /**
   * A size as the listing's size filter shows it (facets.sizes[].key, e.g. 43, M, UNI). A size SSENSE does not list
   * for the listing is refused (400, not charged).
   */
  size?: string;
  /**
   * The SSENSE storefront country (default us): us, ca, gb, au, fr, de, it, es, nl, at, ch, dk, se, no, ie, jp, kr,
   * cn, hk, tw, sg, my, th, ph, vn, in, nz, ae, sa, bh, om, il, mx, ar, co, pr. It sets the currency and the prices
   * SSENSE shows.
   */
  country?: string;
  /**
   * Storefront language where a country has two: ca and ch en | fr, jp en | ja, kr en | ko, cn en | zh (default en;
   * France is fr only). Text comes back in that language.
   */
  language?: "en" | "fr" | "ja" | "ko" | "zh";
  [key: string]: unknown;
}

export interface SsenseProductOptions {
  /** An SSENSE product id (items[].id, e.g. 19660831). */
  id?: string | number;
  /** An ssense.com product link, instead of id. Its storefront (e.g. fr-ca) is used when country is not sent. */
  url?: string;
  /**
   * The SSENSE storefront country (default us): us, ca, gb, au, fr, de, it, es, nl, at, ch, dk, se, no, ie, jp, kr,
   * cn, hk, tw, sg, my, th, ph, vn, in, nz, ae, sa, bh, om, il, mx, ar, co, pr. It sets the currency and the prices
   * SSENSE shows.
   */
  country?: string;
  /**
   * Storefront language where a country has two: ca and ch en | fr, jp en | ja, kr en | ko, cn en | zh (default en;
   * France is fr only). Text comes back in that language.
   */
  language?: "en" | "fr" | "ja" | "ko" | "zh";
  [key: string]: unknown;
}

export interface SsenseDesignerOptions {
  /** A designer slug (designers[].slug, e.g. acne-studios) or an ssense.com designer link. */
  designer: string;
  /** SSENSE department: men, women or everything-else (SSENSE's Everything Else department). */
  gender: "men" | "women" | "everything-else";
  /** true: the designer's sale products only. */
  sale?: boolean;
  /** Restrict to one category (categories[].slug). */
  category?: string;
  /** Keywords within the designer's products. */
  query?: string;
  /**
   * relevance, price_asc, price_desc, discount_desc, discount_asc, popularity (SSENSE's Trending) or newest (Latest
   * arrivals). Omit for SSENSE's default order.
   */
  sort?: "relevance" | "price_asc" | "price_desc" | "discount_desc" | "discount_asc" | "popularity" | "newest";
  /** Page (1-500), 120 products per page. */
  page?: number;
  /**
   * A colour as the storefront lists it (facets.colors[].key, e.g. black; French storefronts: noir; English names are
   * also taken on the French and Japanese storefronts). A colour SSENSE does not list for the listing is refused (400,
   * not charged).
   */
  color?: string;
  /**
   * A size as the listing's size filter shows it (facets.sizes[].key, e.g. 43, M, UNI). A size SSENSE does not list
   * for the listing is refused (400, not charged).
   */
  size?: string;
  /**
   * The SSENSE storefront country (default us): us, ca, gb, au, fr, de, it, es, nl, at, ch, dk, se, no, ie, jp, kr,
   * cn, hk, tw, sg, my, th, ph, vn, in, nz, ae, sa, bh, om, il, mx, ar, co, pr. It sets the currency and the prices
   * SSENSE shows.
   */
  country?: string;
  /**
   * Storefront language where a country has two: ca and ch en | fr, jp en | ja, kr en | ko, cn en | zh (default en;
   * France is fr only). Text comes back in that language.
   */
  language?: "en" | "fr" | "ja" | "ko" | "zh";
  [key: string]: unknown;
}

export interface SsenseCategoryOptions {
  /**
   * A category slug for the same country and language (categories[].slug at any level, e.g. sneakers, bags, hoodies-
   * zipups; French storefronts: French slugs such as sacs).
   */
  category: string;
  /** SSENSE department: men, women or everything-else (SSENSE's Everything Else department). */
  gender: "men" | "women" | "everything-else";
  /** Keywords within the category. */
  query?: string;
  /**
   * relevance, price_asc, price_desc, discount_desc, discount_asc, popularity (SSENSE's Trending) or newest (Latest
   * arrivals). Omit for SSENSE's default order.
   */
  sort?: "relevance" | "price_asc" | "price_desc" | "discount_desc" | "discount_asc" | "popularity" | "newest";
  /** Page (1-500), 120 products per page. */
  page?: number;
  /**
   * A colour as the storefront lists it (facets.colors[].key, e.g. black; French storefronts: noir; English names are
   * also taken on the French and Japanese storefronts). A colour SSENSE does not list for the listing is refused (400,
   * not charged).
   */
  color?: string;
  /**
   * A size as the listing's size filter shows it (facets.sizes[].key, e.g. 43, M, UNI). A size SSENSE does not list
   * for the listing is refused (400, not charged).
   */
  size?: string;
  /**
   * The SSENSE storefront country (default us): us, ca, gb, au, fr, de, it, es, nl, at, ch, dk, se, no, ie, jp, kr,
   * cn, hk, tw, sg, my, th, ph, vn, in, nz, ae, sa, bh, om, il, mx, ar, co, pr. It sets the currency and the prices
   * SSENSE shows.
   */
  country?: string;
  /**
   * Storefront language where a country has two: ca and ch en | fr, jp en | ja, kr en | ko, cn en | zh (default en;
   * France is fr only). Text comes back in that language.
   */
  language?: "en" | "fr" | "ja" | "ko" | "zh";
  [key: string]: unknown;
}

export interface SsenseSaleOptions {
  /** SSENSE department: men, women or everything-else (SSENSE's Everything Else department). */
  gender: "men" | "women" | "everything-else";
  /** Restrict the sale to one category (categories[].slug). */
  category?: string;
  /** Keywords within the sale. */
  query?: string;
  /**
   * relevance, price_asc, price_desc, discount_desc, discount_asc, popularity (SSENSE's Trending) or newest (Latest
   * arrivals). Omit for SSENSE's default order.
   */
  sort?: "relevance" | "price_asc" | "price_desc" | "discount_desc" | "discount_asc" | "popularity" | "newest";
  /** Page (1-500), 120 products per page. */
  page?: number;
  /**
   * A colour as the storefront lists it (facets.colors[].key, e.g. black; French storefronts: noir; English names are
   * also taken on the French and Japanese storefronts). A colour SSENSE does not list for the listing is refused (400,
   * not charged).
   */
  color?: string;
  /**
   * A size as the listing's size filter shows it (facets.sizes[].key, e.g. 43, M, UNI). A size SSENSE does not list
   * for the listing is refused (400, not charged).
   */
  size?: string;
  /**
   * The SSENSE storefront country (default us): us, ca, gb, au, fr, de, it, es, nl, at, ch, dk, se, no, ie, jp, kr,
   * cn, hk, tw, sg, my, th, ph, vn, in, nz, ae, sa, bh, om, il, mx, ar, co, pr. It sets the currency and the prices
   * SSENSE shows.
   */
  country?: string;
  /**
   * Storefront language where a country has two: ca and ch en | fr, jp en | ja, kr en | ko, cn en | zh (default en;
   * France is fr only). Text comes back in that language.
   */
  language?: "en" | "fr" | "ja" | "ko" | "zh";
  [key: string]: unknown;
}

export interface SsenseDesignersOptions {
  /** SSENSE department: men, women or everything-else (SSENSE's Everything Else department). */
  gender: "men" | "women" | "everything-else";
  /**
   * The SSENSE storefront country (default us): us, ca, gb, au, fr, de, it, es, nl, at, ch, dk, se, no, ie, jp, kr,
   * cn, hk, tw, sg, my, th, ph, vn, in, nz, ae, sa, bh, om, il, mx, ar, co, pr. It sets the currency and the prices
   * SSENSE shows.
   */
  country?: string;
  /**
   * Storefront language where a country has two: ca and ch en | fr, jp en | ja, kr en | ko, cn en | zh (default en;
   * France is fr only). Text comes back in that language.
   */
  language?: "en" | "fr" | "ja" | "ko" | "zh";
  [key: string]: unknown;
}

export interface SsenseCategoriesOptions {
  /** SSENSE department: men, women or everything-else (SSENSE's Everything Else department). */
  gender: "men" | "women" | "everything-else";
  /**
   * The SSENSE storefront country (default us): us, ca, gb, au, fr, de, it, es, nl, at, ch, dk, se, no, ie, jp, kr,
   * cn, hk, tw, sg, my, th, ph, vn, in, nz, ae, sa, bh, om, il, mx, ar, co, pr. It sets the currency and the prices
   * SSENSE shows.
   */
  country?: string;
  /**
   * Storefront language where a country has two: ca and ch en | fr, jp en | ja, kr en | ko, cn en | zh (default en;
   * France is fr only). Text comes back in that language.
   */
  language?: "en" | "fr" | "ja" | "ko" | "zh";
  [key: string]: unknown;
}

export class SsenseNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, timeout = SSENSE_TIMEOUT): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/ssense/${path}`, options, undefined, timeout);
  }

  /**
   * Search SSENSE by keywords within a department, optionally within one designer, one category or the sale. Costs 1
   * credit.
   */
  async search(options: SsenseSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /** One SSENSE product by id or link, for the chosen country, with stock per size. Costs 1 credit. */
  async product(options: SsenseProductOptions = {}): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /** One designer's products at SSENSE, by designer slug and department. Costs 1 credit. */
  async designer(options: SsenseDesignerOptions): Promise<Record<string, unknown>> {
    return this.post("designer", options);
  }

  /** One category's products at SSENSE, by category slug and department. Costs 1 credit. */
  async category(options: SsenseCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /** The sale of one SSENSE department; sale prices and labels as shown by SSENSE. Costs 1 credit. */
  async sale(options: SsenseSaleOptions): Promise<Record<string, unknown>> {
    return this.post("sale", options);
  }

  /** Every designer in SSENSE's designer filter for one department and country. Costs 1 credit. */
  async designers(options: SsenseDesignersOptions): Promise<Record<string, unknown>> {
    return this.post("designers", options);
  }

  /**
   * SSENSE's category tree for one department and country, with the product count SSENSE shows for each. Costs 1
   * credit.
   */
  async categories(options: SsenseCategoriesOptions): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }
}
