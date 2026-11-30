import type { Scavio } from "../client.js";

// Ankorstore (ankorstore.com, the European wholesale marketplace where independent shops buy from
// brands; storefronts in English, French, German, Spanish and Italian): 5 endpoints. search and
// category cost 5 credits, product, brand and categories 1. Every option and its doc mirrors the
// API's own request schema. This is the public view a visitor without an account sees: the retail
// price (MSRP), Ankorstore's retail-to-wholesale margin band, the pack multiple and a stock flag.
// Wholesale prices are not returned (wholesale_price is always null: Ankorstore shows them to
// signed-in retailers only). The server enforces the value rules and the one-of rules (product
// takes url or brand + product; brand takes brand or url). Listings typically take 20-45 s and
// raise the request timeout to ANKORSTORE_LISTING_TIMEOUT, the other calls to ANKORSTORE_TIMEOUT;
// neither lowers a longer client timeout. Failed upstream calls and refused inputs are not
// charged; a not-found is charged.

/** Minimum request timeout (ms) for product, brand and categories. */
export const ANKORSTORE_TIMEOUT = 120_000;
/** Minimum request timeout (ms) for search and category (20-45 s typical). */
export const ANKORSTORE_LISTING_TIMEOUT = 180_000;

/** Storefront language. Names, descriptions, tags and category names follow it when the brand provides them. */
export type AnkorstoreLanguage = "en" | "fr" | "de" | "es" | "it";

/**
 * Visitor country the listing is shown for (default: the language's home market, GB for en).
 * Prices follow it (GBP for GB, EUR for FR, DE, ES and IT) and only brands that ship there are listed.
 */
export type AnkorstoreCountry = "GB" | "FR" | "DE" | "ES" | "IT";

export interface AnkorstoreSearchOptions {
  /** Keywords, as typed in Ankorstore's search box, e.g. "candle". */
  query: string;
  /** Storefront language: en (default), fr, de, es or it. */
  language?: AnkorstoreLanguage;
  country?: AnkorstoreCountry;
  /** Page (1-100, default 1): up to 100 products a page, at most 10,000 results. */
  page?: number;
  [key: string]: unknown;
}

export interface AnkorstoreProductOptions {
  /**
   * An Ankorstore product link (www, fr, de, es or it), e.g.
   * "https://www.ankorstore.com/brand/small-foot-12652/wasserspielzeug-aufzieh-wal-1010892". Or
   * send brand + product.
   */
  url?: string;
  /** The brand's slug-id, as in /brand/<brand>/<product>, e.g. "small-foot-12652" (with product). */
  brand?: string;
  /** The product's slug-id, as in /brand/<brand>/<product> (products[].url in search), with brand. */
  product?: string;
  /** Storefront language (default: the link's language, else en). */
  language?: AnkorstoreLanguage;
  [key: string]: unknown;
}

export interface AnkorstoreBrandOptions {
  /** The brand's slug-id (products[].brand.url ends with it), e.g. "small-foot-12652", or its Ankorstore link. */
  brand?: string;
  /** An Ankorstore brand link, instead of brand. */
  url?: string;
  /** Storefront language (default: the link's language, else en). */
  language?: AnkorstoreLanguage;
  [key: string]: unknown;
}

export interface AnkorstoreCategoriesOptions {
  /** Storefront language: en (default), fr, de, es or it. Category slugs are localized. */
  language?: AnkorstoreLanguage;
  [key: string]: unknown;
}

export interface AnkorstoreCategoryOptions {
  /**
   * A category path from categories() in the same language (slugs are localized), e.g.
   * "beauty-wellness-1279/fragrance-1281", a /shop/... path or an Ankorstore /shop link.
   */
  category: string;
  /** Storefront language (default: the link's language, else en). Use the path categories() gives for it. */
  language?: AnkorstoreLanguage;
  country?: AnkorstoreCountry;
  /** Page (1-100, default 1): 99 products a page plus sponsored tiles. */
  page?: number;
  [key: string]: unknown;
}

export class AnkorstoreNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, timeout: number): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/ankorstore/${path}`, options, undefined, timeout);
  }

  /**
   * Search Ankorstore products in one storefront language for one visitor country, 100 a page:
   * retail price (MSRP), margin band, pack multiple, stock flag, variants and the brand's lead
   * time, rating and shipping countries. Wholesale prices are not returned. Scavio fetches the
   * public Ankorstore page on request. Costs 5 credits.
   */
  async search(options: AnkorstoreSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options, ANKORSTORE_LISTING_TIMEOUT);
  }

  /**
   * One Ankorstore product by link or brand + product slug-id: retail price, 'Sold by' line, pack
   * multiple, availability, attributes, tags and the brand's minimum order and lead time. Costs 1
   * credit.
   */
  async product(options: AnkorstoreProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options, ANKORSTORE_TIMEOUT);
  }

  /**
   * One Ankorstore brand's public profile by slug-id or link: minimum first order and reorder,
   * lead time, location, shipping countries, product count and story. Costs 1 credit.
   */
  async brand(options: AnkorstoreBrandOptions): Promise<Record<string, unknown>> {
    return this.post("brand", options, ANKORSTORE_TIMEOUT);
  }

  /** The Ankorstore shop tree in one storefront language, up to 3 levels, with the paths category() takes. Costs 1 credit. */
  async categories(options: AnkorstoreCategoriesOptions = {}): Promise<Record<string, unknown>> {
    return this.post("categories", options, ANKORSTORE_TIMEOUT);
  }

  /**
   * The products of one Ankorstore category for one visitor country, 99 a page plus sponsored
   * tiles, in the same shape as search. Costs 5 credits.
   */
  async category(options: AnkorstoreCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options, ANKORSTORE_LISTING_TIMEOUT);
  }
}
