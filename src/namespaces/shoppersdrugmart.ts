import type { Scavio } from "../client.js";

// Shoppers Drug Mart (the Canadian retail and drugstore chain, 3 endpoints). Every option and its doc mirrors the API's
// own request schema; Scavio fetches the public page on request. Shoppers Drug Mart (shoppersdrugmart.ca, the Canadian
// retail and drugstore chain): the English site, prices in Canadian dollars as shown on Shoppers Drug Mart, with no
// store chosen. One site, so there is no country, currency, language or store option. search takes query (words with
// a letter or digit); category takes a category id, a brand code or a /c/<code> link from shoppersdrugmart.ca; both
// take brand, deals, in_stock and filters (at most 8 facets, and at most 20 filter values per request with brand,
// deals and in_stock), sort and page (1 to 200 at 36 results a page). product takes code or url, not both. Prices are
// as shown on Shoppers Drug Mart: price, the price as written, was price and the set value written on gift sets;
// savings are never computed. Ratings and review counts are Shoppers Drug Mart's own figures; review text and reviewer
// details are never returned. Every method raises the request timeout to SHOPPERSDRUGMART_TIMEOUT; a longer client
// timeout is never lowered.
// Credits: 2 per call. Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every shoppersdrugmart method (usually 2 to 6 s; allow 90 s). */
export const SHOPPERSDRUGMART_TIMEOUT = 90_000;

/** relevance (default, Shoppers Drug Mart's own order), price_low_to_high, price_high_to_low, newest or top_rated. */
export type ShoppersdrugmartSort = "relevance" | "price_low_to_high" | "price_high_to_low" | "newest" | "top_rated";

/** Shoppers Drug Mart's Promotions filter values. */
export type ShoppersdrugmartDeal =
  | "sale"
  | "clearance"
  | "gift_with_purchase"
  | "purchase_with_purchase"
  | "pc_optimum_offer";

/** brand, deals, in_stock, filters, sort and page: the same on search and category. */
export interface ShoppersdrugmartListingOptions {
  /**
   * One brand or a list (any of them), with codes as facets brandName lists them, e.g. "SDM_NEUTROGENA" or
   * ["SDM_AVEENO", "SDM_LA,ROCHE,POSAY"] (a comma is part of a code, never a separator).
   */
  brand?: string | string[];
  /**
   * Shoppers Drug Mart's Promotions filter, one or a list (any of them): sale, clearance, gift_with_purchase,
   * purchase_with_purchase, pc_optimum_offer.
   */
  deals?: ShoppersdrugmartDeal | ShoppersdrugmartDeal[];
  /** true: Shoppers Drug Mart's Show In Stock filter (items in stock online). */
  in_stock?: boolean;
  /**
   * Facet filters: facet code -> one value or a list (any of them), with codes and values as facets lists them, e.g.
   * { price: "under25" }, { preferences: "SULFATE_FREE" } or { shopByCollection: "Thoughtful Choices" }; values with
   * spaces may be sent as plain text. Facets differ by page (brands, promotions, price bands, curated sets such as
   * Luxury or Thoughtful Choices, Shop Canadian, concern, skin and hair type, preferences, ratings, in stock). Several
   * facets narrow together; up to 8 facets, and at most 20 filter values per request (brand, deals, in_stock and
   * filters together).
   */
  filters?: Record<string, string | string[]>;
  /** One of the 5 sorts (ShoppersdrugmartSort; default relevance, Shoppers Drug Mart's own order). */
  sort?: ShoppersdrugmartSort;
  /** Page number, 1 to 200, 36 results a page. Default 1. */
  page?: number;
}

export interface ShoppersdrugmartSearchOptions extends ShoppersdrugmartListingOptions {
  /** Words typed into Shoppers Drug Mart's search box, e.g. shampoo or sunscreen. */
  query: string;
  [key: string]: unknown;
}

export interface ShoppersdrugmartCategoryOptions extends ShoppersdrugmartListingOptions {
  /**
   * A category id (e.g. 57129 Skin Care), a brand code (e.g. CERAVE) or a category, brand or curated list link from
   * shoppersdrugmart.ca ending in /c/<code> (e.g.
   * https://www.shoppersdrugmart.ca/shop/categories/beauty/skin-care/c/57129); a product answer's brand_url and a
   * category answer's subcategories[].url work too.
   */
  category: string | number;
  [key: string]: unknown;
}

/** Send code or url, not both. */
export interface ShoppersdrugmartProductOptions {
  /**
   * items[].code of search or category: the item code (the UPC or EAN on most items), e.g. "3606000638020". Send code
   * or url, not both.
   */
  code?: string;
  /**
   * A product link from shoppersdrugmart.ca (items[].url of search or category), e.g.
   * https://www.shoppersdrugmart.ca/cerave-gentle-hydrating-conditioner/p/BB_3606000638020?variantCode=3606000638020
   * (links with an older code keep their ?variantCode=). Send code or url, not both.
   */
  url?: string;
  [key: string]: unknown;
}

export class ShoppersdrugmartNamespace {
  constructor(private client: Scavio) {}

  private post(endpoint: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/shoppersdrugmart/${endpoint}`, options, undefined, SHOPPERSDRUGMART_TIMEOUT);
  }

  /**
   * Products on Shoppers Drug Mart for the words typed, with the page's filters (brands, promotions such as Sale,
   * Clearance, Gift with Purchase and PC Optimum Offer, price bands, curated sets, Shop Canadian, concern, skin and
   * hair type, preferences, ratings, in stock) and its sorts (relevance, price low to high, price high to low, newest,
   * top rated): 36 results a page with the result count as shown, the facets with their counts, and each item's
   * price, offer labels, PC Optimum offer text, badges, online availability and rating. Each row with its item code
   * (the code product takes), price, the price as written (a range on items with several sizes), was price and the
   * set value written on gift sets as shown, the offer label (deal), the PC Optimum text the item shows, its badge,
   * online availability with the page's own stock wording and Shoppers Drug Mart's own rating and review count.
   * headline is the result line the page shows; a few words are answered with one of Shoppers Drug Mart's own pages
   * instead of a product list (redirect, with a note). The search counts about 500 results at most: a total near 500
   * means at least that many. A page past the last answers an empty list with a note. Usually 2 to 6 s; allow 90 s.
   * Costs 2 credits.
   */
  async search(options: ShoppersdrugmartSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * The products of one Shoppers Drug Mart category, brand or curated list page (e.g. Skin Care, CeraVe, Luxury Skin
   * Care) with the same filters, sorts and paging as search, plus the page's name, breadcrumbs, parent and
   * sub-categories (send one's category or url back as category). A category Shoppers Drug Mart does not have is a
   * charged 404. Usually 2 to 6 s; allow 90 s. Costs 2 credits.
   */
  async category(options: ShoppersdrugmartCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * One Shoppers Drug Mart product by its item code or link: name, brand, item code and UPC, price, regular price, was
   * price, sale price with its end date as shown, tax note, online availability and online stock level, the most one
   * order can hold, badges as shown (e.g. Prepared in Canada, Luxury), PC Optimum base and bonus points with the offers
   * and their dates as shown, rating and review count, size, description, features, ingredients and images. Product
   * names, descriptions, features and ingredients are as Shoppers Drug Mart gives them. A product Shoppers Drug Mart
   * does not have is a charged 404. Usually 2 to 6 s; allow 90 s. Costs 2 credits.
   */
  async product(options: ShoppersdrugmartProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }
}
