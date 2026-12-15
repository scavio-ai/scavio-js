import type { Scavio } from "../client.js";

/**
 * The Amazon API changed in 2026-07 and now returns a normalized shape
 * instead of the old raw payload. Nine options were removed: language, currency, device, sort_by, pages,
 * category_id, merchant_id, zip_code and autoselect_variant. They are removed
 * rather than kept as no-ops - notably `sort_by`, which the marketplace was
 * verified to ignore entirely (every sort value returned the same unordered
 * set). Sending a retired option anyway still returns 200, with a top-level
 * `warnings` array naming what was ignored.
 *
 * `country` is the canonical marketplace selector; `domain` and `start_page`
 * remain as deprecated aliases because published SDK versions send them.
 */
export interface AmazonSearchOptions {
  /** Product search query (1-500 characters). */
  query: string;
  /** Marketplace country code (ISO 3166-1 alpha-2, e.g. 'us', 'gb', 'de'). Defaults to 'us'. */
  country?: string;
  /** @deprecated Amazon domain suffix ('com', 'co.uk'). Use `country` instead. */
  domain?: string;
  /** Results page, 1-based. One page per call, 1 credit each. */
  page?: number;
  /** @deprecated Alias for `page`. */
  start_page?: number;
  /**
   * Keep only results priced at or above this (>= 0), in the marketplace
   * currency. Filters the page Amazon returned: same 1 credit, the page can
   * come back shorter, and `data.removed_by_filters` says by how many. Results
   * with no price are dropped when a price filter is set.
   */
  min_price?: number;
  /**
   * Keep only results priced at or below this (>= 0), in the marketplace
   * currency. Same page filtering as `min_price`, which must not exceed it.
   */
  max_price?: number;
  [key: string]: unknown;
}

export interface AmazonProductOptions {
  /** Amazon ASIN (e.g. 'B09XS7JWHH'). Sent to the API as 'query'. */
  asin: string;
  /** Marketplace country code (ISO 3166-1 alpha-2, e.g. 'us', 'gb', 'de'). Defaults to 'us'. */
  country?: string;
  /** @deprecated Amazon domain suffix ('com', 'co.uk'). Use `country` instead. */
  domain?: string;
  [key: string]: unknown;
}

export interface AmazonOffersOptions {
  /** Amazon ASIN (e.g. 'B09XS7JWHH'). Sent to the API as 'query'. */
  asin: string;
  /** Marketplace country code (ISO 3166-1 alpha-2, e.g. 'us', 'gb', 'de'). Defaults to 'us'. */
  country?: string;
  /** @deprecated Amazon domain suffix ('com', 'co.uk'). Use `country` instead. */
  domain?: string;
  /**
   * Keep only one seller's offers (1-100 characters). "amazon" keeps offers
   * sold by Amazon itself (Amazon.com, Amazon.ca, ...; not Amazon Resale); any
   * other value keeps the seller with that exact `seller_name` or `seller_id`,
   * case ignored. Filters the offers Amazon returned: same 1 credit, the list
   * can come back shorter, and `data.removed_by_filters` says by how many.
   */
  seller?: string;
  /**
   * Keep only offers priced at or above this (>= 0), in the marketplace
   * currency. Offers with no price are dropped when a price filter is set.
   */
  min_price?: number;
  /**
   * Keep only offers priced at or below this (>= 0), in the marketplace
   * currency. `min_price` must not exceed it.
   */
  max_price?: number;
  [key: string]: unknown;
}

export class AmazonNamespace {
  constructor(private client: Scavio) {}

  /** One page of Amazon search results. `min_price` / `max_price` filter that
   *  page; `data.removed_by_filters` is then present. */
  async search(
    options: AmazonSearchOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v1/amazon/search", options);
  }

  async product(
    options: AmazonProductOptions,
  ): Promise<Record<string, unknown>> {
    const { asin, ...rest } = options;
    return this.client._post("/api/v1/amazon/product", {
      query: asin,
      ...rest,
    });
  }

  /** Every seller offer for one ASIN: price, seller, condition, shipping, and
   *  which offer holds the buy box. Page 1 only. `seller`, `min_price` and
   *  `max_price` filter that list; `data.removed_by_filters` is then present. */
  async offers(options: AmazonOffersOptions): Promise<Record<string, unknown>> {
    const { asin, ...rest } = options;
    return this.client._post("/api/v1/amazon/offers", {
      query: asin,
      ...rest,
    });
  }

  /** Supported Amazon marketplaces, as `domains` and `countries`. `languages`
   *  and `currencies` remain in the payload but are always empty: neither is a
   *  request parameter any more. */
  async options(): Promise<Record<string, unknown>> {
    return this.client._get("/api/v1/amazon/options");
  }
}
