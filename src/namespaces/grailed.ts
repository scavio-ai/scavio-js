import type { Scavio } from "../client.js";

// Grailed (grailed.com, the menswear and womenswear resale marketplace for designer, streetwear and vintage
// clothing): 10 endpoints. Every option and its doc mirrors the API's own request schema; Scavio fetches the public
// page on request. One global storefront: prices are US dollars as shown by Grailed, and sold prices (listing,
// sellerSales) are as shown by Grailed. Sellers are returned by id and username with their public stats; who left a
// rating, real names, avatars, addresses and payment details are never returned. search pages 6-10 cost 2 credits,
// 11-15 3, 16-20 4, 21-25 5; sellerListings by seller_id 2. The server enforces the value rules, the
// listing_id-or-url rule of listing and similar, and the seller_id, listing_id or url rule of seller and
// sellerListings. Every call raises the request timeout to GRAILED_TIMEOUT and never lowers a longer client
// timeout. Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every grailed call. */
export const GRAILED_TIMEOUT = 180_000;

export interface GrailedSearchOptions {
  /** Search keywords. Optional when a filter is sent. */
  query?: string;
  /**
   * most_relevant (default), latest_activity (recently bumped or updated), new (newly listed), heat (trending),
   * price_asc, price_desc.
   */
  sort?: "most_relevant" | "latest_activity" | "new" | "heat" | "price_asc" | "price_desc";
  /** Designer names as designers (or facets.designers) lists them, up to 20; listings by any of them. */
  designers?: string | string[];
  /**
   * Category paths from categories: a top-level path (footwear, womens_tops ...) is expanded to all its subcategories;
   * or subcategory paths (footwear.lowtop_sneakers).
   */
  category?: string | string[];
  /**
   * Sizes as <top-level category>.<size value> (size_charts[].size_filter of categories), e.g. tops.m, footwear.10,
   * bottoms.32.
   */
  size?: string | string[];
  /** Conditions: is_new, is_gently_used, is_used, is_worn, is_not_specified. */
  condition?: string | string[];
  /** menswear, womenswear. */
  department?: string | string[];
  /** Grailed's market sections: grailed, hype, sartorial, basic (grailed = Grails). */
  strata?: string | string[];
  /** Where the listing ships from: United States, Canada, United Kingdom, Europe, Asia, Australia/NZ, Other. */
  location?: string | string[];
  /** staff_pick, by_grailed (by_grailed = listed by Grailed). */
  badges?: string | string[];
  /** Lowest listing price, USD. */
  price_min?: number;
  /** Highest listing price, USD. */
  price_max?: number;
  /**
   * Page, 1-based, 40 listings each, up to 25 (1,000 results per query, as on Grailed). Deeper pages take longer and
   * cost more.
   */
  page?: number;
  [key: string]: unknown;
}

export interface GrailedListingOptions {
  /** Listing id (items[].id, the number in grailed.com/listings/<id>-...). */
  listing_id?: string | number;
  /** A grailed.com listing link (https://www.grailed.com/listings/<id>-<title>). */
  url?: string;
  [key: string]: unknown;
}

export interface GrailedSimilarOptions {
  /** Listing id (items[].id, the number in grailed.com/listings/<id>-...). */
  listing_id?: string | number;
  /** A grailed.com listing link (https://www.grailed.com/listings/<id>-<title>). */
  url?: string;
  [key: string]: unknown;
}

export interface GrailedSellerSalesOptions {
  /** Seller id (seller.id of listing, items[].seller.id). */
  seller_id: string | number;
  /** Page, 1-based, 25 rated sales each. */
  page?: number;
  [key: string]: unknown;
}

export interface GrailedSellerOptions {
  /** Seller id (seller.id of listing, items[].seller.id). */
  seller_id?: string | number;
  /** Listing id (items[].id, the number in grailed.com/listings/<id>-...). */
  listing_id?: string | number;
  /** A grailed.com listing link (https://www.grailed.com/listings/<id>-<title>). */
  url?: string;
  [key: string]: unknown;
}

export interface GrailedSellerListingsOptions {
  /** Seller id (seller.id of listing, items[].seller.id). */
  seller_id?: string | number;
  /** Listing id (items[].id, the number in grailed.com/listings/<id>-...). */
  listing_id?: string | number;
  /** A grailed.com listing link (https://www.grailed.com/listings/<id>-<title>). */
  url?: string;
  [key: string]: unknown;
}

export interface GrailedDesignerOptions {
  /** Designer slug (designers[].slug), e.g. rick-owens, maison-margiela, supreme. */
  slug: string;
  /** menswear or womenswear: the designer's department page. */
  department?: "menswear" | "womenswear";
  /**
   * A category slug from categories (footwear, tops, low-top-sneakers, boots ...): the designer's page for that
   * category.
   */
  category?: string;
  [key: string]: unknown;
}

export interface GrailedCategoryOptions {
  /** Category slug from categories (top-level or subcategory slug), e.g. low-top-sneakers, tops, boots. */
  slug: string;
  /** menswear (default) or womenswear (for womens_* categories). */
  department?: "menswear" | "womenswear";
  [key: string]: unknown;
}

export interface GrailedDesignersOptions {
  /** Designers whose name contains this text. */
  query?: string;
  [key: string]: unknown;
}

export interface GrailedCategoriesOptions {
  [key: string]: unknown;
}

export class GrailedNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, timeout = GRAILED_TIMEOUT): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/grailed/${path}`, options, undefined, timeout);
  }

  /**
   * Search Grailed listings for sale: 40 a page up to page 25, with Grailed's total, facets and price range, prices in
   * US dollars as shown by Grailed. Costs 1 credit for pages 1-5, 2 for pages 6-10, 3 for 11-15, 4 for 16-20 and 5 for
   * 21-25 (deeper pages take longer).
   */
  async search(options: GrailedSearchOptions = {}): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One Grailed listing by listing_id or link: price, earlier prices, size, condition, designers, shipping per buyer
   * region, the seller's public stats and, on a sold listing, the sold price and shipping as shown by Grailed. Costs 1
   * credit.
   */
  async listing(options: GrailedListingOptions = {}): Promise<Record<string, unknown>> {
    return this.post("listing", options);
  }

  /**
   * Up to 30 listings Grailed shows as similar to one listing (by listing_id or link; sold listings too). Costs 1
   * credit.
   */
  async similar(options: GrailedSimilarOptions = {}): Promise<Record<string, unknown>> {
    return this.post("similar", options);
  }

  /**
   * A Grailed seller's rated sales, newest first, 25 a page: rating, note, tags, date and the listing with its sold
   * price as the feed shows it (never who left the rating). Costs 1 credit.
   */
  async sellerSales(options: GrailedSellerSalesOptions): Promise<Record<string, unknown>> {
    return this.post("seller-sales", options);
  }

  /**
   * A Grailed seller's public stats by seller_id, listing_id or listing link: location, sold count, rating average and
   * count, badges and listings for sale. Costs 1 credit.
   */
  async seller(options: GrailedSellerOptions = {}): Promise<Record<string, unknown>> {
    return this.post("seller", options);
  }

  /**
   * The first 30 of a Grailed seller's listings for sale and the total, by seller_id, listing_id or listing link (no
   * next page). Costs 1 credit by listing_id or url, 2 by seller_id.
   */
  async sellerListings(options: GrailedSellerListingsOptions = {}): Promise<Record<string, unknown>> {
    return this.post("seller-listings", options);
  }

  /**
   * A designer's page on Grailed by slug: bio, followers, total and the first 40 listings in Grailed's default order
   * (designer pages ignore sort). Costs 1 credit.
   */
  async designer(options: GrailedDesignerOptions): Promise<Record<string, unknown>> {
    return this.post("designer", options);
  }

  /**
   * A category page on Grailed by slug: total and the first 40 listings in Grailed's default order, with facets and
   * price range. Costs 1 credit.
   */
  async category(options: GrailedCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * Grailed's designer directory (about 7,300 designers) with listing counts, optionally filtered by name. Costs 1
   * credit.
   */
  async designers(options: GrailedDesignersOptions = {}): Promise<Record<string, unknown>> {
    return this.post("designers", options);
  }

  /** Grailed's category tree and size charts: the category and size filters of search. Costs 1 credit. */
  async categories(options: GrailedCategoriesOptions = {}): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }
}
