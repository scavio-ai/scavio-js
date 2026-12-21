import type { Scavio } from "../client.js";

// eBay is 1 credit per call, except sold: true (3 credits per 20 results, free when none).
//
// `seller` (the method) is a PROFILE endpoint - it returns the storefront card
// and cannot enumerate a catalogue. To page a seller's inventory, call
// search() with the `seller` option set and no `query` at all.
//
// `sold: true` searches completed sales, the price-research surface. It takes only
// query, days, min_price, site, limit and page_token.

export interface EbaySearchOptions {
  /**
   * Search keywords (1-500 characters). Optional, but either `query` or
   * `seller` must be present or the request is rejected.
   */
  query?: string;
  /**
   * Scope results to one seller's username. Usable with NO `query` to page
   * that seller's whole catalogue - this, not seller(), is how you enumerate
   * inventory.
   */
  seller?: string;
  /** Result page, 1-indexed. */
  page?: number;
  /** Result sort order (default "best_match"). */
  sort_by?:
    | "best_match"
    | "ending_soonest"
    | "newly_listed"
    | "price_low"
    | "price_high";
  /** Minimum price filter. */
  min_price?: number;
  /** Maximum price filter. */
  max_price?: number;
  /**
   * Item condition. "refurbished" is eBay's parent condition, not one of its
   * three graded tiers.
   */
  condition?: "new" | "open_box" | "refurbished" | "used" | "for_parts";
  /** Listing format filter. */
  buying_format?: "auction" | "buy_it_now" | "best_offer";
  /** Free-shipping listings only. */
  free_shipping?: boolean;
  /**
   * Search completed sales rather than live listings. Needs `query`; takes only
   * `days`, `min_price`, `site`, `limit` and `page_token`, any other filter is a
   * free 400.
   */
  sold?: boolean;
  /** With `sold`: how many days back to look, 1 to 90. Defaults to 30. */
  days?: number;
  /**
   * With `sold`: the eBay site to search, prices in its currency. Defaults to
   * "ebay.com". "ebay.co.uk" gives no sale dates.
   */
  site?:
    | "ebay.com"
    | "ebay.co.uk"
    | "ebay.de"
    | "ebay.fr"
    | "ebay.it"
    | "ebay.es"
    | "ebay.ca"
    | "ebay.com.au";
  /** With `sold`: most listings to return, 1 to 200. Defaults to 20. */
  limit?: number;
  /** With `sold`: `next_page_token` from the last response, with the same options. */
  page_token?: string;
  /**
   * eBay category id. Must be numeric: an unrecognised id is not an error,
   * it silently returns the UNFILTERED set under a 200.
   */
  category_id?: string;
  /**
   * Results per page. eBay accepts only 60, 120 or 240 and silently falls
   * back to 60 for anything else. Defaults to 60.
   */
  per_page?: 60 | 120 | 240;
  [key: string]: unknown;
}

export interface EbayProductOptions {
  /**
   * eBay item number, or a full ebay.com/itm/... URL. Tracking params on a
   * pasted URL are discarded.
   */
  item_id: string;
  [key: string]: unknown;
}

export interface EbaySellerOptions {
  /** eBay username as it appears in ebay.com/usr/<name>. */
  seller: string;
  [key: string]: unknown;
}

export interface EbaySellerFeedbackOptions {
  /** eBay username as it appears in ebay.com/usr/<name>. */
  seller: string;
  /** Received as a seller (default), received as a buyer, or all received. */
  role?: "seller" | "buyer" | "all";
  /** relevant (default, eBay's order) or recent (newest first). */
  sort?: "relevant" | "recent";
  /** Only feedback left in the last 1, 6 or 12 months. Defaults to all. */
  period?: "all" | "1m" | "6m" | "12m";
  /** Include eBay's automated positive feedback. Defaults to true. */
  include_automated?: boolean;
  /** Results page, 1-based. */
  page?: number;
  /** Feedback per page: 25 (default), 50, 100 or 200. */
  limit?: 25 | 50 | 100 | 200;
  [key: string]: unknown;
}

export class EbayNamespace {
  constructor(private client: Scavio) {}

  /**
   * Structured eBay listing results: price, condition, bids, shipping, seller,
   * feedback, plus `count` and `total_results`.
   *
   * Either `query` or `seller` is required. Set `sold: true` to search
   * completed sales: each row carries the sold price and `sold_date`, and the
   * response a `next_page_token`.
   *
   * Live search is paged with `page`; `per_page` accepts only 60, 120 or 240 and
   * silently falls back to 60 for any other value.
   *
   * Costs 1 credit; with `sold: true`, 3 credits per 20 results and free when
   * nothing is found.
   */
  async search(
    options: EbaySearchOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v1/ebay/search", options);
  }

  /**
   * One eBay listing in full: price, condition, images, item specifics,
   * shipping, returns, auction state and seller.
   *
   * Costs 1 credit. Single response, no pagination.
   */
  async product(
    options: EbayProductOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v1/ebay/product", options);
  }

  /**
   * A seller's profile card: store name, feedback score and percentage, items
   * sold, followers, location and categories.
   *
   * PROFILE ONLY - it cannot list what the seller is selling. For inventory,
   * call search({ seller }) with no query and page through it.
   *
   * Costs 1 credit. Single response, no pagination.
   */
  async seller(
    options: EbaySellerOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v1/ebay/seller", options);
  }

  /**
   * A member's feedback profile, a page at a time: feedback score, 12-month
   * positive percentage, positive / neutral / negative counts for 1, 6 and 12
   * months, detailed seller ratings, and each feedback with its rating,
   * comment, item, price, masked buyer and verified-purchase flag.
   *
   * Page with `page`; `total_pages` and `has_next_page` say how far it goes at
   * the `limit` asked for.
   *
   * Costs 1 credit per page.
   */
  async sellerFeedback(
    options: EbaySellerFeedbackOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v1/ebay/seller-feedback", options);
  }
}
