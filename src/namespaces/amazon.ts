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

/** Marketplace for the pages below: every Amazon marketplace except "cn"
 *  (suggestions also not "in"; seller is "us" only). Defaults to "us". */
type AmazonPageCountry = string;

export interface AmazonBestsellersOptions {
  /** Department slug ("electronics") or node id ("502394"), as returned in
   *  `subcategories[].category`. Omit for the top level. */
  category?: string;
  /** "bestsellers" (default) or "new_releases". */
  list?: "bestsellers" | "new_releases";
  /** 1 (ranks 1-50, default) or 2 (ranks 51-100). */
  page?: 1 | 2;
  country?: AmazonPageCountry;
}

export interface AmazonCategoriesOptions {
  /** Department slug or node id. Omit for the department list. */
  category?: string;
  country?: AmazonPageCountry;
}

export interface AmazonCategoryOptions {
  /** Browse node id, e.g. "502394", from `categories()`. */
  node_id: string;
  /** Results page, 1-based, up to 400. */
  page?: number;
  country?: AmazonPageCountry;
}

export interface AmazonSellerOptions {
  /** Amazon seller id, e.g. "A17MC6HOH9AVE6". */
  seller_id: string;
  /** "us" only. */
  country?: "us";
}

export interface AmazonSellerProductsOptions {
  /** Amazon seller id, e.g. "A17MC6HOH9AVE6". */
  seller_id: string;
  /** Results page, 1-based, up to 400. */
  page?: number;
  country?: AmazonPageCountry;
}

export interface AmazonSuggestionsOptions {
  /** What a shopper has typed so far, 1-100 characters. */
  query: string;
  country?: AmazonPageCountry;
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

  /** Best Sellers or New Releases for a category: 50 ranks a page, 2 pages.
   *  Ranks 31-50 of a page carry asin and rank only (Amazon renders them as you
   *  scroll). Without a category: the top-level sections and the departments. */
  async bestsellers(
    options: AmazonBestsellersOptions = {},
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v1/amazon/bestsellers", options);
  }

  /** One level of the category tree, with node ids for `category()` and
   *  `bestsellers()`. */
  async categories(
    options: AmazonCategoriesOptions = {},
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v1/amazon/categories", options);
  }

  /** Products in a browse node, a page at a time. */
  async category(
    options: AmazonCategoryOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v1/amazon/category", options);
  }

  /** A marketplace seller's profile: ratings for 30 days, 90 days, 12 months
   *  and lifetime, the star breakdown and the latest 5 feedback entries.
   *  amazon.com only. */
  async seller(options: AmazonSellerOptions): Promise<Record<string, unknown>> {
    return this.client._post("/api/v1/amazon/seller", options);
  }

  /** A seller's storefront, a page at a time. */
  async sellerProducts(
    options: AmazonSellerProductsOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v1/amazon/seller-products", options);
  }

  /** The completions Amazon's search box offers for a partial term. */
  async suggestions(
    options: AmazonSuggestionsOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v1/amazon/suggestions", options);
  }

  /** Supported Amazon marketplaces, as `domains` and `countries`. `languages`
   *  and `currencies` remain in the payload but are always empty: neither is a
   *  request parameter any more. */
  async options(): Promise<Record<string, unknown>> {
    return this.client._get("/api/v1/amazon/options");
  }
}
