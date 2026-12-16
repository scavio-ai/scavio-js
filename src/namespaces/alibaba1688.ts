import type { Scavio } from "../client.js";

// 1688.com (Alibaba's China domestic wholesale marketplace, where factories sell in bulk in CNY): 3
// endpoints, 1 credit each (product 2 with premium), on client.alibaba1688 (an identifier cannot start with a digit; the API
// path stays /api/v1/1688/...). Every option and its doc mirrors the API's own request schema.
// search returns CNY for zh / zh-tw and the site's overseas language views in USD; product is in
// Chinese with CNY prices. productReviews returns the first page of reviews the offer shows (no star
// per review; the offer's average is in review_summary). When 1688.com asks for a verification step
// the call fails with a 502 and is not charged. Not covered: shop pages, full review history, Taobao
// and Tmall, search suggestions, the category tree. Every call raises the request timeout to
// ALIBABA1688_TIMEOUT and never lowers a longer client timeout. Failed calls and refused inputs are
// not charged; a not-found is charged.

/** Minimum request timeout (ms) for every alibaba1688 call. */
export const ALIBABA1688_TIMEOUT = 180_000;

/**
 * zh (default, the domestic site, CNY), zh-tw (Traditional Chinese, CNY), or the site's overseas
 * views with machine-translated titles and prices in USD.
 */
export type Alibaba1688Language =
  | "zh"
  | "zh-tw"
  | "en"
  | "ru"
  | "th"
  | "pt"
  | "es"
  | "tr"
  | "ja"
  | "ko"
  | "vi"
  | "km"
  | "id";

/** relevance (default), sales, sales_90_days, price_asc or price_desc. */
export type Alibaba1688Sort = "relevance" | "sales" | "sales_90_days" | "price_asc" | "price_desc";

export interface Alibaba1688SearchOptions {
  /** Search keyword, e.g. "保温杯". Chinese keywords match the domestic catalogue best. */
  query: string;
  /** Language view; the answer's currency field says which currency the prices are in. */
  language?: Alibaba1688Language;
  /** Page (60 offers a page). 1688.com lists up to 2000 offers per search (34 pages). */
  page?: number;
  sort?: Alibaba1688Sort;
  /** Lowest unit price, in the answer's currency. */
  price_min?: number;
  /** Highest unit price, in the answer's currency. */
  price_max?: number;
  /** Keeps offers whose minimum order quantity is at least this many units. */
  moq_min?: number;
  /** Supplier province as 1688.com writes it, in Chinese (e.g. "浙江", "广东"). */
  province?: string;
  /** Supplier city as 1688.com writes it, in Chinese with its 市 suffix (e.g. "义乌市"). */
  city?: string;
  [key: string]: unknown;
}

export interface Alibaba1688OfferOptions {
  /** 1688.com offer id (items[].product_id from search, 6 to 15 digits), e.g. "844959449618". Send offer_id or url. */
  offer_id?: string | number;
  /** Or a 1688.com offer link (https://detail.1688.com/offer/<id>.html). */
  url?: string;
  [key: string]: unknown;
}

export interface Alibaba1688ProductOptions extends Alibaba1688OfferOptions {
  /**
   * true: fetch the offer with higher reliability for 2 credits instead of 1 (default false). Use it
   * to resend a request that failed with a 502.
   */
  premium?: boolean;
}

export class Alibaba1688Namespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/1688/${path}`, options, undefined, ALIBABA1688_TIMEOUT);
  }

  /**
   * Search 1688.com by keyword, with paging, sort and the site's filters (price range, minimum
   * order quantity, supplier province / city): prices, MOQ, sales text, service tags and the
   * supplier's badges. Scavio fetches the public page on request. Costs 1 credit.
   */
  async search(options: Alibaba1688SearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One 1688.com offer by id or link, in Chinese with CNY prices: price breaks by order quantity,
   * MOQ, total stock, the SKU table with stock, pack sizes, shipping promise and the supplier's
   * business card. Costs 1 credit, or 2 with premium: true.
   */
  async product(options: Alibaba1688ProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * The reviews shown on one 1688.com offer page (usually 3 to 7), the offer's review summary and
   * the supplier's business card. No star per review and no reviewer names. Costs 1 credit.
   */
  async productReviews(options: Alibaba1688OfferOptions): Promise<Record<string, unknown>> {
    return this.post("product-reviews", options);
  }
}
