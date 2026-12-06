import type { Scavio } from "../client.js";

// Quill (quill.com, the US online office supply retailer; 6 endpoints). US only, prices in USD, online only (no
// stores). Every option and its doc mirrors the API's own request schema; Scavio fetches the public page on request.
// Prices are Quill's online prices as its site shows them to a visitor who is not signed in; was_price and
// percent_off_text are as shown by Quill. Rewards+ member and business account prices are not covered. deals is the
// first page of Quill's Hot Deals, with the deal price as shown on that page (it can differ from the item's own page).
// Credits: 1 per call. The server enforces the value rules and the one-of rules (category category or url; product
// and reviews sku or url). filters tokens are sent exactly as given (they can hold spaces and commas). Every call
// raises the request timeout to QUILL_TIMEOUT and never lowers a longer client timeout. Failed calls and refused
// inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every quill call (Quill can take up to about 60 s). */
export const QUILL_TIMEOUT = 180_000;

/** Listing order: Quill's sort menu. */
export type QuillSort = "best_match" | "price_asc" | "price_desc" | "rating" | "on_sale";

/** Review order: the review list's sort menu. */
export type QuillReviewSort = "newest" | "helpful" | "rating_desc" | "rating_asc";

/** Sort, refinements and paging shared by search and category. */
export interface QuillListOptions {
  /** Page (1-100), 24 items per page. */
  page?: number;
  /** best_match (default), price_asc, price_desc, rating (highest rated) or on_sale: Quill's sort menu. */
  sort?: QuillSort;
  /**
   * Up to 5 refinements exactly as an earlier answer gives them in facets[].values[].filter (brand, category,
   * delivery speed, price range, rating, product attributes), e.g. Brand_Hammermill. Sent as is: a token can hold
   * spaces and commas (e.g. "Number of Reams_8,400-Ream").
   */
  filters?: string[];
}

export interface QuillSearchOptions extends QuillListOptions {
  /** Keywords, an item number or a model number, e.g. copy paper. */
  query: string;
  [key: string]: unknown;
}

export interface QuillCategoryOptions extends QuillListOptions {
  /**
   * A Quill category as its links write it: "<slug>/<type>/<id>" (e.g. "copy-paper/cbc/228",
   * "colored-copy-paper/cbk/120754", "office-supplies/cbu/2") or "<type>/<id>"; type is cbc, cbk, cbl, cbd (category
   * listings) or cbu (a department page). Paths come from categories[].path, a product's breadcrumbs or
   * redirected_to_category.
   */
  category?: string;
  /** A quill.com category link (https://www.quill.com/<slug>/<type>/<id>.html) instead of category. */
  url?: string;
  [key: string]: unknown;
}

export interface QuillItemOptions {
  /** A Quill SKU (items[].sku: digits, the number before .html in a product link; keep leading zeros), e.g. 200885. */
  sku?: string | number;
  /** A quill.com product link (items[].url) instead of sku. */
  url?: string;
  [key: string]: unknown;
}

export interface QuillReviewsOptions extends QuillItemOptions {
  /** Page, 10 reviews per page. */
  page?: number;
  /** newest (default), helpful, rating_desc or rating_asc: the review list's sort menu. */
  sort?: QuillReviewSort;
}

export interface QuillSuggestionsOptions {
  /** The text typed into the search box, e.g. toner. */
  query: string;
  [key: string]: unknown;
}

export class QuillNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, timeout = QUILL_TIMEOUT): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/quill/${path}`, options, undefined, timeout);
  }

  /**
   * Quill's search: keywords, an item number or a model number, sorted (best match, price, rating, on sale), refined
   * (brand, category, delivery speed, price range, product attributes) and paged (24 a page, pages 1-100), with the
   * total, facets and items with price, was price and percent-off text as shown, unit price, quantity price tiers,
   * delivery text, availability and rating. A search Quill answers with one product or category page says so
   * (redirected_to_product, redirected_to_category); no results is an empty answer. Costs 1 credit.
   */
  async search(options: QuillSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One category listing (cbc, cbk, cbl, cbd) or department page (cbu) by path or link, sorted, refined and paged
   * like search; a brand within a category is a filter. Returns the category, breadcrumbs, items, facets and the
   * page's own category links. An unknown category is a charged 404. Costs 1 credit.
   */
  async category(options: QuillCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * Quill's Hot Deals page, the first page only: up to 48 deals in the page's own order with the deal price as shown
   * on that page (it can differ from the item's own page), was price and percent-off text as shown. Quill changes the
   * selection and the total from one answer to the next. No input. Costs 1 credit.
   */
  async deals(options: Record<string, unknown> = {}): Promise<Record<string, unknown>> {
    return this.post("deals", options);
  }

  /**
   * One item by SKU or link: price, was price and percent-off text as shown, the selling unit and per-unit price,
   * quantity price tiers, the subscribe + save offer, availability, delivery estimate, free shipping and returns
   * terms, rating, key and full specifications, description bullets, compatible printers (ink and toner) and
   * breadcrumbs. An unknown item is a charged 404. Costs 1 credit.
   */
  async product(options: QuillItemOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * The reviews of one item, 10 per page, sorted newest, helpful, rating_desc or rating_asc (sort_shown is the order
   * Quill applied): the rating distribution and each review's rating, date, title, text, verified buyer flag, helpful
   * votes and photos. No reviewer names. An unknown item is a charged 404. Costs 1 credit.
   */
  async reviews(options: QuillReviewsOptions): Promise<Record<string, unknown>> {
    return this.post("reviews", options);
  }

  /**
   * What Quill's search box suggests for a text: keywords (send one to search) and top products with the price and
   * was price as shown. Costs 1 credit.
   */
  async suggestions(options: QuillSuggestionsOptions): Promise<Record<string, unknown>> {
    return this.post("suggestions", options);
  }
}
