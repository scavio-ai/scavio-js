import type { Scavio } from "../client.js";

// Curtsy (curtsyapp.com, the US women's clothing resale app): 12 endpoints. Every option and its doc mirrors the
// API's own request schema; Scavio fetches the public page on request. US listings: prices are US dollars as shown
// by Curtsy, and price_with_fees is the price with Curtsy's buyer fee, as shown by Curtsy. Listings for sale only
// (no sold prices) and no totals (has_more). Sellers are private individuals and are returned by id with their
// public closet stats only; names, handles, photos, birthdays, bios, body measurements and who wrote a review or a
// comment are never returned. product with include_comments costs 2 credits (1 when the comments do not answer).
// The server enforces the value rules, the id-or-url rule of product and similar, and the id-and-slug-or-url rule
// of collection. Every call raises the request timeout to CURTSY_TIMEOUT and never lowers a longer client timeout.
// Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every curtsy call. */
export const CURTSY_TIMEOUT = 180_000;

export interface CurtsySearchOptions {
  /** Keywords, as typed in the Curtsy search box (a brand name opens that brand's listings). */
  query: string;
  /**
   * Restrict to a category: its path as the categories endpoint spells it (categories[].path, e.g. footwear or
   * "clothing > dresses, jumpsuits & sets > dress").
   */
  category?: string;
  /** Restrict to brands: up to 5 Curtsy brand ids (brands[].id). */
  brand_id?: string | string[];
  /** Page (1-100), 24 listings per page. */
  page?: number;
  /** featured (default), recent, popularity, price_asc or price_desc (Curtsy's own sorts). */
  sort?: "featured" | "recent" | "popularity" | "price_asc" | "price_desc";
  /**
   * Clothing size. On a footwear category it is sent as a shoe size and on bottoms (pants, jeans, skirts, shorts) as a
   * pant size, the way Curtsy filters them (Curtsy answers nothing for the wrong size filter). One value, a list or a
   * comma-separated string: XXS, XS, S, M, L, XL, XXL, 1X, 2X, 3X, 4X, 5X, XXS petite, XS petite, S petite, M petite,
   * L petite, XL petite.
   */
  size?: string | string[];
  /**
   * Shoe size (footwear). One value, a list or a comma-separated string: 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10,
   * 10.5, 11, 11.5, 12, 12.5, 13, 13.5.
   */
  shoe_size?: string | string[];
  /**
   * Pant size (bottoms). One value, a list or a comma-separated string: XS, S, M, L, XL, 23, 24, 25, 26, 27, 28, 29,
   * 30, 31, 32, 33, 34.
   */
  pant_size?: string | string[];
  /**
   * Color. One value, a list or a comma-separated string: black, gray, white, silver, gold, tan, brown, red, orange,
   * yellow, green, blue, purple, pink.
   */
  color?: string | string[];
  /** Lowest listing price, US dollars. */
  price_min?: number;
  /** Highest listing price, US dollars. */
  price_max?: number;
  /** true: new with tags only. */
  nwt?: boolean;
  /** true: listings with free shipping only. */
  free_shipping?: boolean;
  /**
   * Occasion. One value, a list or a comma-separated string: gameday, gala, prom, wedding, cocktail party, work /
   * interview, day party, vacation.
   */
  occasion?: string | string[];
  /** Formality. One value, a list or a comma-separated string: casual, semi-formal, business casual, very formal. */
  formality?: string | string[];
  /** Length. One value, a list or a comma-separated string: mini, knee, midi, maxi, hi-lo. */
  length?: string | string[];
  /**
   * Sleeves. One value, a list or a comma-separated string: strapless, spaghetti straps, sleeveless, short, 3/4, long.
   */
  sleeve?: string | string[];
  [key: string]: unknown;
}

export interface CurtsyProductOptions {
  /** A Curtsy listing id (items[].id, 10 letters and digits). */
  id?: string;
  /** A Curtsy listing link (https://curtsyapp.com/item/<title>/<id>), instead of id. */
  url?: string;
  /** true: add the listing's comments (text and date only; 2 credits). */
  include_comments?: boolean;
  [key: string]: unknown;
}

export interface CurtsySimilarOptions {
  /** A Curtsy listing id (items[].id, 10 letters and digits). */
  id?: string;
  /** A Curtsy listing link (https://curtsyapp.com/item/<title>/<id>), instead of id. */
  url?: string;
  [key: string]: unknown;
}

export interface CurtsyBrandOptions {
  /**
   * A Curtsy brand route (brands[].route, e.g. free-people), a brand name (Free People) or a brand link
   * (https://curtsyapp.com/b/<route>).
   */
  brand: string;
  /** Restrict to a category: its route (categories[].route, e.g. /jeans-and-denim or /footwear/boots). */
  category?: string;
  /** Page (1-100), 24 listings per page. */
  page?: number;
  /** featured (default), recent, popularity, price_asc or price_desc (Curtsy's own sorts). */
  sort?: "featured" | "recent" | "popularity" | "price_asc" | "price_desc";
  /**
   * Clothing size. On a footwear category it is sent as a shoe size and on bottoms (pants, jeans, skirts, shorts) as a
   * pant size, the way Curtsy filters them (Curtsy answers nothing for the wrong size filter). One value, a list or a
   * comma-separated string: XXS, XS, S, M, L, XL, XXL, 1X, 2X, 3X, 4X, 5X, XXS petite, XS petite, S petite, M petite,
   * L petite, XL petite.
   */
  size?: string | string[];
  /**
   * Shoe size (footwear). One value, a list or a comma-separated string: 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10,
   * 10.5, 11, 11.5, 12, 12.5, 13, 13.5.
   */
  shoe_size?: string | string[];
  /**
   * Pant size (bottoms). One value, a list or a comma-separated string: XS, S, M, L, XL, 23, 24, 25, 26, 27, 28, 29,
   * 30, 31, 32, 33, 34.
   */
  pant_size?: string | string[];
  /**
   * Color. One value, a list or a comma-separated string: black, gray, white, silver, gold, tan, brown, red, orange,
   * yellow, green, blue, purple, pink.
   */
  color?: string | string[];
  /** Lowest listing price, US dollars. */
  price_min?: number;
  /** Highest listing price, US dollars. */
  price_max?: number;
  /** true: new with tags only. */
  nwt?: boolean;
  /** true: listings with free shipping only. */
  free_shipping?: boolean;
  /**
   * Occasion. One value, a list or a comma-separated string: gameday, gala, prom, wedding, cocktail party, work /
   * interview, day party, vacation.
   */
  occasion?: string | string[];
  /** Formality. One value, a list or a comma-separated string: casual, semi-formal, business casual, very formal. */
  formality?: string | string[];
  /** Length. One value, a list or a comma-separated string: mini, knee, midi, maxi, hi-lo. */
  length?: string | string[];
  /**
   * Sleeves. One value, a list or a comma-separated string: strapless, spaghetti straps, sleeveless, short, 3/4, long.
   */
  sleeve?: string | string[];
  [key: string]: unknown;
}

export interface CurtsyCategoryOptions {
  /**
   * A Curtsy category route (categories[].route, e.g. /footwear or /activewear/activewear-tops/sports-bras), its path
   * ("activewear > activewear tops > sports bras") or a category link.
   */
  category: string;
  /** Page (1-100), 24 listings per page. */
  page?: number;
  /** featured (default), recent, popularity, price_asc or price_desc (Curtsy's own sorts). */
  sort?: "featured" | "recent" | "popularity" | "price_asc" | "price_desc";
  /**
   * Clothing size. On a footwear category it is sent as a shoe size and on bottoms (pants, jeans, skirts, shorts) as a
   * pant size, the way Curtsy filters them (Curtsy answers nothing for the wrong size filter). One value, a list or a
   * comma-separated string: XXS, XS, S, M, L, XL, XXL, 1X, 2X, 3X, 4X, 5X, XXS petite, XS petite, S petite, M petite,
   * L petite, XL petite.
   */
  size?: string | string[];
  /**
   * Shoe size (footwear). One value, a list or a comma-separated string: 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10,
   * 10.5, 11, 11.5, 12, 12.5, 13, 13.5.
   */
  shoe_size?: string | string[];
  /**
   * Pant size (bottoms). One value, a list or a comma-separated string: XS, S, M, L, XL, 23, 24, 25, 26, 27, 28, 29,
   * 30, 31, 32, 33, 34.
   */
  pant_size?: string | string[];
  /**
   * Color. One value, a list or a comma-separated string: black, gray, white, silver, gold, tan, brown, red, orange,
   * yellow, green, blue, purple, pink.
   */
  color?: string | string[];
  /** Lowest listing price, US dollars. */
  price_min?: number;
  /** Highest listing price, US dollars. */
  price_max?: number;
  /** true: new with tags only. */
  nwt?: boolean;
  /** true: listings with free shipping only. */
  free_shipping?: boolean;
  /**
   * Occasion. One value, a list or a comma-separated string: gameday, gala, prom, wedding, cocktail party, work /
   * interview, day party, vacation.
   */
  occasion?: string | string[];
  /** Formality. One value, a list or a comma-separated string: casual, semi-formal, business casual, very formal. */
  formality?: string | string[];
  /** Length. One value, a list or a comma-separated string: mini, knee, midi, maxi, hi-lo. */
  length?: string | string[];
  /**
   * Sleeves. One value, a list or a comma-separated string: strapless, spaghetti straps, sleeveless, short, 3/4, long.
   */
  sleeve?: string | string[];
  [key: string]: unknown;
}

export interface CurtsyCollectionOptions {
  /** A Curtsy collection id (10 letters and digits), with its slug. */
  id?: string;
  /** The collection's slug, as in its link. */
  slug?: string;
  /** A Curtsy collection link (https://curtsyapp.com/collection/<slug>/<id>), instead of id and slug. */
  url?: string;
  /** Page (1-100), 24 listings per page. */
  page?: number;
  /** featured (default), recent, popularity, price_asc or price_desc (Curtsy's own sorts). */
  sort?: "featured" | "recent" | "popularity" | "price_asc" | "price_desc";
  [key: string]: unknown;
}

export interface CurtsyClosetOptions {
  /**
   * A Curtsy seller id (items[].seller_id, 10 letters and digits) or a closet link
   * (https://curtsyapp.com/closet/<id>).
   */
  seller_id: string;
  /** Page of the closet (1-50). */
  page?: number;
  [key: string]: unknown;
}

export interface CurtsySellerReviewsOptions {
  /**
   * A Curtsy seller id (items[].seller_id, 10 letters and digits) or a closet link
   * (https://curtsyapp.com/closet/<id>).
   */
  seller_id: string;
  [key: string]: unknown;
}

export interface CurtsyBrandsOptions {
  /** Only brands under this letter (a-z, or # for digits and symbols). Without it: all of them. */
  letter?: string;
  [key: string]: unknown;
}

export interface CurtsyCategoriesOptions {
  [key: string]: unknown;
}

export interface CurtsySuggestionsOptions {
  /** The start of a search, as typed. */
  query: string;
  [key: string]: unknown;
}

export interface CurtsyTrendingOptions {
  [key: string]: unknown;
}

export class CurtsyNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, timeout = CURTSY_TIMEOUT): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/curtsy/${path}`, options, undefined, timeout);
  }

  /**
   * Search Curtsy listings for sale by keywords: 24 a page up to page 100, with sort and filters, optionally within a
   * category or brands; prices in US dollars as shown by Curtsy. Costs 1 credit.
   */
  async search(options: CurtsySearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One Curtsy listing by id or link: price, price_with_fees (the price with Curtsy's buyer fee, as shown by Curtsy),
   * retail price as entered on the listing, shipping, condition, size, badges and the seller's public stats;
   * include_comments adds the comments (text and date only). Costs 1 credit; 2 with include_comments (the comments are
   * one more read; when they do not answer, the listing comes back without them, comments_read false, at 1 credit).
   */
  async product(options: CurtsyProductOptions = {}): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /** Up to 50 listings Curtsy shows as similar to one listing (by id or link). Costs 1 credit. */
  async similar(options: CurtsySimilarOptions = {}): Promise<Record<string, unknown>> {
    return this.post("similar", options);
  }

  /**
   * One brand's listings on Curtsy by route or name, optionally within a category, with sort, page and filters (24 a
   * page). Costs 1 credit.
   */
  async brand(options: CurtsyBrandOptions): Promise<Record<string, unknown>> {
    return this.post("brand", options);
  }

  /**
   * One Curtsy category's listings by route or path, with sort, page and filters (24 a page); size is sent as a shoe
   * or pant size where the category takes one. Costs 1 credit.
   */
  async category(options: CurtsyCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /** One of Curtsy's editorial collections by id and slug or link, with sort and page (24 a page). Costs 1 credit. */
  async collection(options: CurtsyCollectionOptions = {}): Promise<Record<string, unknown>> {
    return this.post("collection", options);
  }

  /**
   * One seller's closet by seller id: listings for sale (50 a page) and the seller's public stats only. Costs 1
   * credit.
   */
  async closet(options: CurtsyClosetOptions): Promise<Record<string, unknown>> {
    return this.post("closet", options);
  }

  /**
   * All the reviews Curtsy shows for one seller, in one answer: rating, label, text, date and shipped label (private
   * reviews dropped; never the reviewer). Costs 1 credit.
   */
  async sellerReviews(options: CurtsySellerReviewsOptions): Promise<Record<string, unknown>> {
    return this.post("seller-reviews", options);
  }

  /** Curtsy's brand directory (about 5,000 brands), optionally one letter. Costs 1 credit. */
  async brands(options: CurtsyBrandsOptions = {}): Promise<Record<string, unknown>> {
    return this.post("brands", options);
  }

  /** Curtsy's category tree, 3 levels: the category inputs of search, brand and category. Costs 1 credit. */
  async categories(options: CurtsyCategoriesOptions = {}): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }

  /** The suggestions Curtsy's search box shows for the start of a search. Costs 1 credit. */
  async suggestions(options: CurtsySuggestionsOptions): Promise<Record<string, unknown>> {
    return this.post("suggestions", options);
  }

  /** The searches Curtsy shows as trending. Costs 1 credit. */
  async trending(options: CurtsyTrendingOptions = {}): Promise<Record<string, unknown>> {
    return this.post("trending", options);
  }
}
