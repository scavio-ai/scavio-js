import type { Scavio } from "../client.js";

// Alibaba.com (the global B2B marketplace where buyers source from manufacturers and wholesale
// suppliers): 7 endpoints, 1 credit each. Every option and its doc mirrors the API's own request
// schema. Prices are wholesale quotes by suppliers (unit prices, FOB unless stated), set in USD and
// shown in the display currency; every *_usd field keeps the supplier's USD price. category is shown
// in USD only. Not covered: review text, top-ranking and deals pages, image search. The server
// enforces the value rules and the one-of rule (product takes product_id or url). Every call raises
// the request timeout to ALIBABA_TIMEOUT and never lowers a longer client timeout. Failed calls and
// refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every alibaba call. */
export const ALIBABA_TIMEOUT = 180_000;

/** Display language (default en): the same listings, translated by Alibaba.com (titles, spec names, units). */
export type AlibabaLanguage =
  | "en"
  | "es"
  | "fr"
  | "de"
  | "pt"
  | "it"
  | "ru"
  | "ja"
  | "ko"
  | "ar"
  | "tr"
  | "vi"
  | "th"
  | "id"
  | "he"
  | "nl";

/** Display currency (default USD). Suppliers set prices in USD; the site converts them for display. */
export type AlibabaCurrency = "USD" | "EUR" | "GBP" | "CAD" | "AUD" | "BRL" | "INR" | "JPY" | "KRW" | "MXN";

/** relevance (default), orders (most ordered in the last 180 days) or response_rate (the supplier's response rate). */
export type AlibabaSort = "relevance" | "orders" | "response_rate";

export interface AlibabaSearchOptions {
  /** Search words (letters, digits, spaces and - ' & + .), e.g. "led strip lights". */
  query: string;
  language?: AlibabaLanguage;
  currency?: AlibabaCurrency;
  /** Page (1 to 100); total_pages says how deep the list goes. 48 products a page. */
  page?: number;
  sort?: AlibabaSort;
  /** Supplier location, a two-letter country code (CN, IN, VN, US, ...; facets.supplier_countries lists them). */
  supplier_country?: string;
  /** true: limit to suppliers offering Trade Assurance. */
  trade_assurance?: boolean;
  /** true: limit to Verified Suppliers (credentials inspected by a third-party company). */
  verified_supplier?: boolean;
  /** Lowest unit price, in the display currency. */
  price_min?: number;
  /** Highest unit price, in the display currency. */
  price_max?: number;
  /** Highest minimum order quantity. */
  moq_max?: number;
  /** Limit to a category (facets.categories[].id or a category's category_id). */
  category_id?: string | number;
  /** Lowest supplier store rating: 4, 4.5 or 5. */
  min_review_score?: 4 | 4.5 | 5;
  /** true: limit to products offered as a sample order (paid samples). */
  sample_available?: boolean;
  /** Guaranteed delivery by a date: an id from facets.delivery_by (the day of the month in its label). */
  delivery_by?: number;
  [key: string]: unknown;
}

export interface AlibabaProductOptions {
  /** The product's numeric id (items[].product_id), e.g. "1601315292887". Send product_id or url. */
  product_id?: string | number;
  /** Or a product link on alibaba.com (any language host). */
  url?: string;
  language?: AlibabaLanguage;
  currency?: AlibabaCurrency;
  [key: string]: unknown;
}

export interface AlibabaSuppliersOptions {
  /** Search words (letters, digits, spaces and - ' & + .). */
  query: string;
  /** Page (1 to 100), 20 suppliers a page. */
  page?: number;
  /** Supplier location, a two-letter country code (CN, IN, VN, US, ...). */
  supplier_country?: string;
  [key: string]: unknown;
}

export interface AlibabaSupplierOptions {
  /**
   * The supplier's shop: its shop_host (supplier.shop_host from search, product, category or
   * suppliers, e.g. "chishuo.en.alibaba.com"), its shop name (supplier.subdomain, e.g. "chishuo")
   * or a link on the shop.
   */
  supplier: string;
  [key: string]: unknown;
}

export interface AlibabaSupplierProductsOptions extends AlibabaSupplierOptions {
  /** Page (1 to 100), 16 products a page. */
  page?: number;
}

export interface AlibabaCategoryOptions {
  /**
   * A category: its slug_id ("Lights-Lighting_39", as subcategories[].category and
   * breadcrumb[].category give it), its numeric id (39), or a category link.
   */
  category: string | number;
  /** Page (1 to 100), 40 products a page. */
  page?: number;
  [key: string]: unknown;
}

export interface AlibabaSuggestionsOptions {
  /** The start of a search (a word or two), e.g. "led str". */
  query: string;
  [key: string]: unknown;
}

export class AlibabaNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/alibaba/${path}`, options, undefined, ALIBABA_TIMEOUT);
  }

  /**
   * Search products on Alibaba.com: price or range, MOQ, sold count, certifications and the
   * supplier's badges and rating, with category, supplier-country and delivery facets. Scavio
   * fetches the public page on request. Costs 1 credit.
   */
  async search(options: AlibabaSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One Alibaba.com product in full, by id or link: quantity price tiers, MOQ and order multiple,
   * lead time per quantity band, sample price, variants with stock per ships-from location, specs,
   * certifications and the supplier's business metrics. Costs 1 credit.
   */
  async product(options: AlibabaProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /** Search Alibaba.com suppliers (manufacturers and trading companies), with a few of each one's products. Costs 1 credit. */
  async suppliers(options: AlibabaSuppliersOptions): Promise<Record<string, unknown>> {
    return this.post("suppliers", options);
  }

  /**
   * One Alibaba.com supplier's company profile: business type, years, verification, rating, main
   * markets, capabilities, certifications and the last 12 months against the industry average.
   * Business data; no contact person is returned. Costs 1 credit.
   */
  async supplier(options: AlibabaSupplierOptions): Promise<Record<string, unknown>> {
    return this.post("supplier", options);
  }

  /** One Alibaba.com supplier's product list (most recently updated first) and its product groups. Costs 1 credit. */
  async supplierProducts(options: AlibabaSupplierProductsOptions): Promise<Record<string, unknown>> {
    return this.post("supplier-products", options);
  }

  /** One Alibaba.com category's products (in USD), with its subcategories and breadcrumb. Costs 1 credit. */
  async category(options: AlibabaCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /** Alibaba.com's search suggestions for the start of a query (up to 10 phrases). Costs 1 credit. */
  async suggestions(options: AlibabaSuggestionsOptions): Promise<Record<string, unknown>> {
    return this.post("suggestions", options);
  }
}
