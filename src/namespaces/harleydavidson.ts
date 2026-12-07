import type { Scavio } from "../client.js";

// Harley-Davidson's online store (parts, accessories, riding gear and clothing; 3 endpoints). Every option and its doc
// mirrors the API's own request schema; Scavio fetches the public page on request. Markets on every endpoint: country
// us (default, USD), ca (CAD, language en or fr) or de (EUR, German); each is that storefront's own products, prices and
// text. Prices are as shown by Harley-Davidson in the storefront's currency, with the higher price it shows next to a
// sale price (list_price, null when none is shown); savings are never computed. search and category take sort, page (48
// a page, up to 200) and filters: an object of facet ids (facets[].id) to one value or a list of values
// (facets[].options[].value, exactly as listed), up to 6. The server enforces the value rules and the one-of rules
// (category: category or url; product: product_id or url). Every method raises the request timeout to
// HARLEYDAVIDSON_TIMEOUT and never lowers a longer client timeout. Credits: 1 per call on every endpoint and market.
// Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every method (1 to 6 s is usual, up to about 120 s). */
export const HARLEYDAVIDSON_TIMEOUT = 120_000;

/** The storefront: us (default, USD), ca (CAD) or de (EUR, German). */
export type HarleydavidsonCountry = "us" | "ca" | "de";

/** Only Canada has a choice: en (default) or fr. us is in en, de in de. */
export type HarleydavidsonLanguage = "en" | "fr" | "de";

/** The site's sorts (default relevance). top_rated sorts by average rating alone, whatever the number of reviews. */
export type HarleydavidsonSort = "relevance" | "price_asc" | "price_desc" | "top_rated";

/**
 * The site's own filters: facets[].id of an answer -> one of its facets[].options[].value exactly as listed, or a list
 * of them, up to 10 (e.g. { priceRange: "$50 - $100" }, { sizeArray: ["M", "L"] }, { badges: "Sale" }). Up to 6
 * filters. Ids and values differ by storefront; one the storefront does not use gives an empty list, which is charged.
 */
export type HarleydavidsonFilters = Record<string, string | number | Array<string | number>>;

interface HarleydavidsonMarketOptions {
  /** The storefront (default us). */
  country?: HarleydavidsonCountry;
  /** Only Canada has a choice: en (default) or fr. */
  language?: HarleydavidsonLanguage;
}

interface HarleydavidsonListOptions extends HarleydavidsonMarketOptions {
  /** relevance (default), price_asc, price_desc or top_rated (average rating alone). */
  sort?: HarleydavidsonSort;
  /** Page number (48 items per page; default 1, up to 200). */
  page?: number;
  /** The site's own filters: facets[].id to one facets[].options[].value or a list of them; up to 6. */
  filters?: HarleydavidsonFilters;
}

export interface HarleydavidsonSearchOptions extends HarleydavidsonListOptions {
  /** Words typed into the site's search box, or a part number. */
  query: string;
  [key: string]: unknown;
}

export interface HarleydavidsonCategoryOptions extends HarleydavidsonListOptions {
  /**
   * A category code: categories[].code of a search, or a code in product breadcrumbs (e.g. mens-motorcycle-gloves,
   * passenger-seats, parts). The codes are the same in every language.
   */
  category?: string;
  /** Or a category link on the US, Canadian or German storefront (its storefront picks the market). */
  url?: string;
  [key: string]: unknown;
}

export interface HarleydavidsonProductOptions extends HarleydavidsonMarketOptions {
  /**
   * A product id: items[].product_id of search or category, or the id ending a product link (e.g. 97682-25VM or
   * 29400459). A variant's sku also works.
   */
  product_id?: string | number;
  /** Or a product link on the US, Canadian or German storefront (its storefront picks the market). */
  url?: string;
  [key: string]: unknown;
}

export class HarleydavidsonNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/harleydavidson/${path}`, options, undefined, HARLEYDAVIDSON_TIMEOUT);
  }

  /**
   * The product results for the words typed or a part number: 48 items per page with the site's product count, its
   * sorts, its own filters with counts (size, color, price range, features, collection, badges such as Sale) and up to
   * 60 category codes of the results. corrected_query is set when the site searched for other words than the ones sent.
   * An item shows one price: larger sizes can cost more, and product gives each variant's own price. Motorcycles are
   * not part of the list; factory service parts are, with url null (product reads them by product_id). Usually takes 1
   * to 6 s, up to about 120 s; a call that fails at the source is answered as an unbilled 502. Costs 1 credit.
   */
  async search(options: HarleydavidsonSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One category by its code (e.g. mens-motorcycle-gloves or passenger-seats) or link: 48 items per page with the
   * site's total, its sorts and its filters with counts, as in search. A category without products on the storefront is
   * a charged 404. Usually takes 1 to 6 s, up to about 120 s; a call that fails at the source is answered as an unbilled
   * 502. Costs 1 credit.
   */
  async category(options: HarleydavidsonCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * One product as its page gives it, by product_id or link: every size, fit and color (variants) with its own price
   * and the site's available quantity online (online_units), the shipping and dealer pickup estimates as written,
   * backorder and preorder flags, sale price, rating summary, materials and specs. online_units is null for a variant
   * offered for dealer pickup only, and a variant can show units while add_to_cart is false. Dealer stock, review text
   * and which motorcycles a part fits are not included. A product the storefront does not have is a charged 404.
   * Usually takes 1 to 6 s, up to about 120 s; a call that fails at the source is answered as an unbilled 502. Costs 1
   * credit.
   */
  async product(options: HarleydavidsonProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }
}
