import type { Scavio } from "../client.js";
import { SOCIAL_TIMEOUT } from "./social.js";

/** Marketplace regions served by suggestions and product. Reviews and shop products take the same list without GB. */
export type TikTokShopRegion =
  | "US"
  | "GB"
  | "SG"
  | "MY"
  | "PH"
  | "TH"
  | "VN"
  | "ID";

/** Marketplace regions served by category listings. */
export type TikTokShopListingRegion = "US";

/** Review ordering: 'relevant' is text-complete and image-heavy, 'recent' is fresher but text-sparse. */
export type TikTokShopReviewSort = "relevant" | "recent";

export interface TikTokShopSearchOptions {
  /** Search query (1-200 characters). US catalog only. */
  search: string;
  /**
   * Opaque cursor from a previous response's next_cursor. Works for 24 hours, and only with the same
   * parameters.
   */
  cursor?: string;
  [key: string]: unknown;
}

export interface TikTokShopSuggestionsOptions {
  /** Partial query to expand (1-100 characters). */
  search: string;
  /** Marketplace region (default 'US'). */
  region?: TikTokShopRegion;
  [key: string]: unknown;
}

export interface TikTokShopProductOptions {
  /** TikTok Shop product id (6-25 digits). */
  product_id: string;
  /** Marketplace region (default 'US'). */
  region?: TikTokShopRegion;
  [key: string]: unknown;
}

export interface TikTokShopProductReviewsOptions {
  /** TikTok Shop product id (6-25 digits). */
  product_id: string;
  /** 1-based page number, 1 to 5: the first 100 reviews can be read. */
  page?: number;
  /**
   * Requested reviews per page. Reviews come in fixed pages of 20, so `count` reports how many this page
   * holds.
   */
  page_size?: number;
  /**
   * relevant or recent. The two can come back in the same order; sort by created_at when order matters.
   */
  sort?: "relevant" | "recent";
  /** Only reviews with this star rating. */
  rating?: number;
  /** Marketplace region: US, SG, MY, PH, TH, VN, ID (e.g. "US"). */
  region?: "US" | "SG" | "MY" | "PH" | "TH" | "VN" | "ID";
  [key: string]: unknown;
}

export interface TikTokShopCategoryProductsOptions {
  /** From /tiktok-shop/categories; any level works (e.g. "601450"). */
  category_id: string;
  /**
   * Opaque cursor from a previous response's next_cursor. Works for 24 hours, and only with the same
   * parameters.
   */
  cursor?: string;
  /** Marketplace region: US (e.g. "US"). */
  region?: "US";
  [key: string]: unknown;
}

export interface TikTokShopShopProductsOptions {
  /** A TikTok Shop seller id (e.g. "7495517293169510422"). */
  shop_id: string;
  /**
   * Opaque cursor from a previous response's next_cursor. Works for 24 hours, and only with the same
   * parameters.
   */
  cursor?: string;
  /** Marketplace region: US, SG, MY, PH, TH, VN, ID (e.g. "US"). */
  region?: "US" | "SG" | "MY" | "PH" | "TH" | "VN" | "ID";
  [key: string]: unknown;
}

export interface TikTokShopResolveOptions {
  /** A TikTok Shop product or store URL, affiliate share link, or vt.tiktok.com short link. */
  url: string;
  [key: string]: unknown;
}

export class TikTokShopNamespace {
  constructor(private client: Scavio) {}

  /**
   * Search TikTok Shop products by keyword (US catalog). Up to 20 products per page with price, rating,
   * units sold and shop. Paginate with next_cursor; dedupe by product_id across pages. degraded is true
   * when part of a page could not be read: the page is short and next_cursor resumes where it stopped. 1
   * credit (2 from January 31, 2027). Nothing found, an empty page, refused inputs and failed calls are
   * free.
   */
  async search(
    options: TikTokShopSearchOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/tiktok-shop/search", options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * Keyword autocomplete and expansion for a partial query, across 8 marketplace
   * regions. Suggestions are not guaranteed prefix matches: a misspelling returns
   * typo corrections, and results can include brand and shop names.
   */
  async searchSuggestions(
    options: TikTokShopSuggestionsOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v1/tiktok-shop/search/suggestions", options);
  }

  /**
   * Full product detail: description, images, variants with stock, shipping, shop
   * profile, category path, and top reviews.
   *
   * Two limits worth knowing before you build on this:
   *
   * 1. It resolves only about 44% of the product ids returned by tiktokShop.search().
   *    The source site has no detail data for the rest, so an HTTP 404 is a normal outcome,
   *    not an error. Skip the item rather than retrying - retries do not help and no
   *    other region carries it. Search to product is not a reliable pipeline.
   *
   *    This method throws `NotFoundError` on that 404 (there is no `data` field in
   *    the response body to test), so a loop over search ids must catch it or it
   *    dies on the first miss:
   *
   *    ```ts
   *    import { NotFoundError } from "scavio";
   *
   *    for (const productId of productIds) {
   *      try {
   *        const detail = await client.tiktokShop.product({ product_id: productId });
   *      } catch (e) {
   *        if (e instanceof NotFoundError) continue; // no detail on the source site; skip
   *        throw e;
   *      }
   *    }
   *    ```
   *
   *    tiktokShop.productReviews() often works for ids product() cannot resolve: of
   *    8 such ids tested, 8 returned HTTP 200 and 7 carried at least one review, so
   *    it is a useful fallback source of product detail.
   * 2. It does NOT return a price. The source site masks the price on the product page.
   *    Exact prices come from tiktokShop.search(), tiktokShop.shopProducts(), and
   *    tiktokShop.categoryProducts().
   */
  async product(
    options: TikTokShopProductOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v1/tiktok-shop/product", options);
  }

  /**
   * Product reviews, 20 per page, with text, stars, images, variant bought and verified-purchase flags.
   * Page with has_more, up to page 5. 1 credit. Nothing found, an empty page, refused inputs and failed
   * calls are free.
   */
  async productReviews(
    options: TikTokShopProductReviewsOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/tiktok-shop/product/reviews", options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * The TikTok Shop category tree: about 240 categories with id, name, slug, level and image, nested
   * under their parents. Category ids work in every region. 1 credit. Nothing found, an empty page,
   * refused inputs and failed calls are free.
   */
  async categories(): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/tiktok-shop/categories", {}, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * Products listed under a category id from /tiktok-shop/categories. Page size varies (about 15 to 20),
   * so paginate with next_cursor. 1 credit. Nothing found, an empty page, refused inputs and failed
   * calls are free.
   */
  async categoryProducts(
    options: TikTokShopCategoryProductsOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/tiktok-shop/category/products", options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * A shop's product catalog, 30 per page, up to 90 products (3 pages). 1 credit. Nothing found, an
   * empty page, refused inputs and failed calls are free.
   */
  async shopProducts(
    options: TikTokShopShopProductsOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/tiktok-shop/shop/products", options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * Resolve a TikTok Shop URL or short link to a product_id or shop_id, ready to pass to the other
   * endpoints. Accepts shop.tiktok.com product and store pages, tiktok.com/view and
   * tiktok.com/shop/store links, and vt.tiktok.com / vm.tiktok.com / tiktok.com/t short links to a shop.
   * 1 credit. Nothing found, an empty page, refused inputs and failed calls are free.
   */
  async resolve(
    options: TikTokShopResolveOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/tiktok-shop/resolve", options, undefined, SOCIAL_TIMEOUT);
  }
}
