import type { Scavio } from "../client.js";

// Reverb (reverb.com, the music gear marketplace for guitars, pedals, synths and pro audio; new, used and vintage):
// 15 endpoints. Every option and its doc mirrors the API's own request schema; Scavio fetches the public page on
// request. One global store priced for the buyer: currency, shipping_region and language set the market, and
// prices, shipping and totals are Reverb's own for it. Price Guide values are Reverb's estimated value, as shown by
// Reverb. Private shops are returned by shop id and storefront slug only; shop names, cities and descriptions of
// private shops, avatars, and who left feedback or a review are never returned. Credits: 1 per call; listing 2 (1
// for a sold or ended listing), shop and seller_feedback 2, product_reviews 2 by slug or url (1 by product_id). The
// server enforces the value rules and the one-of rules (listing id or url; product, product_listings, shop,
// shop_listings and seller_feedback slug or url; product_reviews product_id, slug or url). Every call raises the
// request timeout to REVERB_TIMEOUT and never lowers a longer client timeout. Failed calls and refused inputs are
// not charged; a not-found is charged.

/** Minimum request timeout (ms) for every reverb call. */
export const REVERB_TIMEOUT = 180_000;

export interface ReverbSearchOptions {
  /** Search keywords. Optional when a filter is sent. */
  query?: string;
  /** best_match (default), newest (recently listed), price_low, price_high. */
  sort?: "best_match" | "newest" | "price_low" | "price_high";
  /**
   * One condition: new, used, brand-new, mint-inventory, b-stock, mint, excellent, very-good, good, fair, poor, non-
   * functioning.
   */
  condition?: string;
  /** Brand slugs (brands[].slug), up to 5. */
  make?: string | string[];
  /** A root category slug (categories[].slug). */
  product_type?: string;
  /** A subcategory slug (categories[].subcategories[].slug), with its product_type. */
  category?: string;
  /** Lowest price, in currency. */
  price_min?: number;
  /** Highest price, in currency. */
  price_max?: number;
  /** Earliest model year. */
  year_min?: number;
  /** Latest model year. */
  year_max?: number;
  /** Seller location: a 2-letter country code (or US_CON). */
  item_region?: string;
  /** Where the item was made: a 2-letter country code. */
  country_of_origin?: string;
  /** Reverb's Deals and Steals. */
  deals?: boolean;
  /** Listings on sale (original_price and price_ribbon as shown). */
  on_sale?: boolean;
  /** Free shipping to the shipping region. */
  free_shipping?: boolean;
  /** Free expedited shipping. */
  free_expedited_shipping?: boolean;
  /** Listings that accept offers. */
  accepts_offers?: boolean;
  /** Local pickup offered. */
  local_pickup?: boolean;
  /** Reverb Preferred Sellers only. */
  preferred_seller?: boolean;
  /** Handmade items. */
  handmade?: boolean;
  /** Listings Reverb shows as sold (list price as shown, no sale date). */
  sold?: boolean;
  /** Filter tokens exactly as facets[].values[].filter gives them (e.g. trait_values=..., decades=...), up to 12. */
  filters?: string | string[];
  /** Page, 1-based, 60 listings each, up to 166 (about 9,960 results per search, as on Reverb). */
  page?: number;
  /** Display currency: USD, GBP, EUR, JPY, AUD, CAD (default USD). Reverb converts each price to it. */
  currency?: "USD" | "GBP" | "EUR" | "JPY" | "AUD" | "CAD";
  /**
   * The buyer's country as a 2-letter code (US, GB, DE, JP, AU, CA ...); default US_CON (Continental U.S.). Shipping
   * prices and totals are Reverb's for this country, and listings that do not ship there are left out. A multi-country
   * region is refused (400).
   */
  shipping_region?: string;
  /**
   * en, de, fr, es, it, ja (default en): translates Reverb's condition names and filter labels; listing titles stay as
   * the seller wrote them.
   */
  language?: "en" | "de" | "fr" | "es" | "it" | "ja";
  [key: string]: unknown;
}

export interface ReverbListingOptions {
  /** Listing id (listings[].listing_id, the number in reverb.com/item/<id>-...). */
  id?: string | number;
  /** Or a reverb.com/item/ link. */
  url?: string;
  /** Display currency: USD, GBP, EUR, JPY, AUD, CAD (default USD). Reverb converts each price to it. */
  currency?: "USD" | "GBP" | "EUR" | "JPY" | "AUD" | "CAD";
  /**
   * The buyer's country as a 2-letter code (US, GB, DE, JP, AU, CA ...); default US_CON (Continental U.S.). Shipping
   * prices and totals are Reverb's for this country, and listings that do not ship there are left out. A multi-country
   * region is refused (400).
   */
  shipping_region?: string;
  /**
   * en, de, fr, es, it, ja (default en): translates Reverb's condition names and filter labels; listing titles stay as
   * the seller wrote them.
   */
  language?: "en" | "de" | "fr" | "es" | "it" | "ja";
  [key: string]: unknown;
}

export interface ReverbProductOptions {
  /** Product slug. */
  slug?: string;
  /** Or a reverb.com product link. */
  url?: string;
  [key: string]: unknown;
}

export interface ReverbProductListingsOptions {
  /** Product slug. */
  slug?: string;
  /** Or a reverb.com product link. */
  url?: string;
  /**
   * all (default), new, used (used and B-Stock), or one condition (mint, excellent, very-good, good, fair, poor,
   * b-stock ...).
   */
  condition?: string;
  /** default (Reverb's order), price_low, price_high. */
  sort?: "default" | "price_low" | "price_high";
  /** Page, 1-based, 30 listings each. */
  page?: number;
  /** Display currency: USD, GBP, EUR, JPY, AUD, CAD (default USD). Reverb converts each price to it. */
  currency?: "USD" | "GBP" | "EUR" | "JPY" | "AUD" | "CAD";
  /**
   * The buyer's country as a 2-letter code (US, GB, DE, JP, AU, CA ...); default US_CON (Continental U.S.). Shipping
   * prices and totals are Reverb's for this country, and listings that do not ship there are left out. A multi-country
   * region is refused (400).
   */
  shipping_region?: string;
  /**
   * en, de, fr, es, it, ja (default en): translates Reverb's condition names and filter labels; listing titles stay as
   * the seller wrote them.
   */
  language?: "en" | "de" | "fr" | "es" | "it" | "ja";
  [key: string]: unknown;
}

export interface ReverbPriceGuideSearchOptions {
  /** Product name or model. */
  query: string;
  /** Page, 1-based, page_size products each. */
  page?: number;
  /** Products per page, 1-24 (default 9). */
  page_size?: number;
  /** Seller country of the sales Reverb's Price Guide uses (default US, where nearly all of its sales are). */
  country?: string;
  /** Display currency: USD, GBP, EUR, JPY, AUD, CAD (default USD). Reverb converts each price to it. */
  currency?: "USD" | "GBP" | "EUR" | "JPY" | "AUD" | "CAD";
  /**
   * The buyer's country as a 2-letter code (US, GB, DE, JP, AU, CA ...); default US_CON (Continental U.S.). Shipping
   * prices and totals are Reverb's for this country, and listings that do not ship there are left out. A multi-country
   * region is refused (400).
   */
  shipping_region?: string;
  /**
   * en, de, fr, es, it, ja (default en): translates Reverb's condition names and filter labels; listing titles stay as
   * the seller wrote them.
   */
  language?: "en" | "de" | "fr" | "es" | "it" | "ja";
  [key: string]: unknown;
}

export interface ReverbPriceGuideOptions {
  /** Price Guide id (price_guide_ids[] of price_guide_search, product or listing; e.g. 881 = Boss DS-1). */
  price_guide_id: string | number;
  /**
   * Used conditions: mint, excellent, very-good, good, fair, poor (default mint, excellent, very-good, good, as
   * Reverb's Price Guide shows).
   */
  conditions?: Array<"mint" | "excellent" | "very-good" | "good" | "fair" | "poor">;
  /** Seller country of the sales Reverb's Price Guide uses (default US, where nearly all of its sales are). */
  country?: string;
  /** Display currency: USD, GBP, EUR, JPY, AUD, CAD (default USD). Reverb converts each price to it. */
  currency?: "USD" | "GBP" | "EUR" | "JPY" | "AUD" | "CAD";
  /**
   * The buyer's country as a 2-letter code (US, GB, DE, JP, AU, CA ...); default US_CON (Continental U.S.). Shipping
   * prices and totals are Reverb's for this country, and listings that do not ship there are left out. A multi-country
   * region is refused (400).
   */
  shipping_region?: string;
  /**
   * en, de, fr, es, it, ja (default en): translates Reverb's condition names and filter labels; listing titles stay as
   * the seller wrote them.
   */
  language?: "en" | "de" | "fr" | "es" | "it" | "ja";
  [key: string]: unknown;
}

export interface ReverbPriceGuideTransactionsOptions {
  /** Price Guide id (price_guide_ids[] of price_guide_search, product or listing; e.g. 881 = Boss DS-1). */
  price_guide_id: string | number;
  /**
   * Used conditions: mint, excellent, very-good, good, fair, poor (default mint, excellent, very-good, good, as
   * Reverb's Price Guide shows).
   */
  conditions?: Array<"mint" | "excellent" | "very-good" | "good" | "fair" | "poor">;
  /** Seller country of the sales Reverb's Price Guide uses (default US, where nearly all of its sales are). */
  country?: string;
  /** Only sales from this date (YYYY-MM-DD). */
  since?: string;
  /** Page, 1-based, page_size sales each. */
  page?: number;
  /** Sales per page, 1-50 (default 20). */
  page_size?: number;
  /** Display currency: USD, GBP, EUR, JPY, AUD, CAD (default USD). Reverb converts each price to it. */
  currency?: "USD" | "GBP" | "EUR" | "JPY" | "AUD" | "CAD";
  /**
   * The buyer's country as a 2-letter code (US, GB, DE, JP, AU, CA ...); default US_CON (Continental U.S.). Shipping
   * prices and totals are Reverb's for this country, and listings that do not ship there are left out. A multi-country
   * region is refused (400).
   */
  shipping_region?: string;
  /**
   * en, de, fr, es, it, ja (default en): translates Reverb's condition names and filter labels; listing titles stay as
   * the seller wrote them.
   */
  language?: "en" | "de" | "fr" | "es" | "it" | "ja";
  [key: string]: unknown;
}

export interface ReverbPriceGuideHistoryOptions {
  /** Price Guide id (price_guide_ids[] of price_guide_search, product or listing; e.g. 881 = Boss DS-1). */
  price_guide_id: string | number;
  /**
   * Used conditions: mint, excellent, very-good, good, fair, poor (default mint, excellent, very-good, good, as
   * Reverb's Price Guide shows).
   */
  conditions?: Array<"mint" | "excellent" | "very-good" | "good" | "fair" | "poor">;
  /** Seller country of the sales Reverb's Price Guide uses (default US, where nearly all of its sales are). */
  country?: string;
  /** First month (YYYY-MM-DD; default the first day of the month two years ago). */
  since?: string;
  /** Display currency: USD, GBP, EUR, JPY, AUD, CAD (default USD). Reverb converts each price to it. */
  currency?: "USD" | "GBP" | "EUR" | "JPY" | "AUD" | "CAD";
  /**
   * The buyer's country as a 2-letter code (US, GB, DE, JP, AU, CA ...); default US_CON (Continental U.S.). Shipping
   * prices and totals are Reverb's for this country, and listings that do not ship there are left out. A multi-country
   * region is refused (400).
   */
  shipping_region?: string;
  /**
   * en, de, fr, es, it, ja (default en): translates Reverb's condition names and filter labels; listing titles stay as
   * the seller wrote them.
   */
  language?: "en" | "de" | "fr" | "es" | "it" | "ja";
  [key: string]: unknown;
}

export interface ReverbShopOptions {
  /** Shop slug. */
  slug?: string;
  /** Or a reverb.com shop link. */
  url?: string;
  /** Display currency: USD, GBP, EUR, JPY, AUD, CAD (default USD). Reverb converts each price to it. */
  currency?: "USD" | "GBP" | "EUR" | "JPY" | "AUD" | "CAD";
  /**
   * The buyer's country as a 2-letter code (US, GB, DE, JP, AU, CA ...); default US_CON (Continental U.S.). Shipping
   * prices and totals are Reverb's for this country, and listings that do not ship there are left out. A multi-country
   * region is refused (400).
   */
  shipping_region?: string;
  /**
   * en, de, fr, es, it, ja (default en): translates Reverb's condition names and filter labels; listing titles stay as
   * the seller wrote them.
   */
  language?: "en" | "de" | "fr" | "es" | "it" | "ja";
  [key: string]: unknown;
}

export interface ReverbShopListingsOptions {
  /** Shop slug. */
  slug?: string;
  /** Or a reverb.com shop link. */
  url?: string;
  /**
   * live (default), sold (sold and ended) or all (live, sold and ended, as the shop page lists them with sold shown).
   */
  status?: "live" | "sold" | "all";
  /** Page, 1-based, 45 listings each. */
  page?: number;
  /** Display currency: USD, GBP, EUR, JPY, AUD, CAD (default USD). Reverb converts each price to it. */
  currency?: "USD" | "GBP" | "EUR" | "JPY" | "AUD" | "CAD";
  /**
   * The buyer's country as a 2-letter code (US, GB, DE, JP, AU, CA ...); default US_CON (Continental U.S.). Shipping
   * prices and totals are Reverb's for this country, and listings that do not ship there are left out. A multi-country
   * region is refused (400).
   */
  shipping_region?: string;
  /**
   * en, de, fr, es, it, ja (default en): translates Reverb's condition names and filter labels; listing titles stay as
   * the seller wrote them.
   */
  language?: "en" | "de" | "fr" | "es" | "it" | "ja";
  [key: string]: unknown;
}

export interface ReverbSellerFeedbackOptions {
  /** Shop slug. */
  slug?: string;
  /** Or a reverb.com shop link. */
  url?: string;
  /** all (default), as_seller or as_buyer: feedback the shop's owner received in that role. */
  type?: "all" | "as_seller" | "as_buyer";
  /** Page, 1-based, page_size entries each. */
  page?: number;
  /** Entries per page, 1-50 (default 10). */
  page_size?: number;
  [key: string]: unknown;
}

export interface ReverbProductReviewsOptions {
  /** Product id (product.product_id, listings[].product.product_id; e.g. 61 = Boss DS-1). */
  product_id?: string | number;
  /** Product slug. */
  slug?: string;
  /** Or a reverb.com product link. */
  url?: string;
  /** Page, 1-based, 5 reviews each. */
  page?: number;
  /** Only reviews Reverb marks as purchased on Reverb. */
  verified_only?: boolean;
  [key: string]: unknown;
}

export interface ReverbSuggestionsOptions {
  /** The start of a search. */
  query: string;
  /** Display currency: USD, GBP, EUR, JPY, AUD, CAD (default USD). Reverb converts each price to it. */
  currency?: "USD" | "GBP" | "EUR" | "JPY" | "AUD" | "CAD";
  /**
   * The buyer's country as a 2-letter code (US, GB, DE, JP, AU, CA ...); default US_CON (Continental U.S.). Shipping
   * prices and totals are Reverb's for this country, and listings that do not ship there are left out. A multi-country
   * region is refused (400).
   */
  shipping_region?: string;
  /**
   * en, de, fr, es, it, ja (default en): translates Reverb's condition names and filter labels; listing titles stay as
   * the seller wrote them.
   */
  language?: "en" | "de" | "fr" | "es" | "it" | "ja";
  [key: string]: unknown;
}

export interface ReverbBrandsOptions {
  /** Brands whose name or slug contains this text. */
  query?: string;
  [key: string]: unknown;
}

export interface ReverbCategoriesOptions {
  /** Display currency: USD, GBP, EUR, JPY, AUD, CAD (default USD). Reverb converts each price to it. */
  currency?: "USD" | "GBP" | "EUR" | "JPY" | "AUD" | "CAD";
  /**
   * The buyer's country as a 2-letter code (US, GB, DE, JP, AU, CA ...); default US_CON (Continental U.S.). Shipping
   * prices and totals are Reverb's for this country, and listings that do not ship there are left out. A multi-country
   * region is refused (400).
   */
  shipping_region?: string;
  /**
   * en, de, fr, es, it, ja (default en): translates Reverb's condition names and filter labels; listing titles stay as
   * the seller wrote them.
   */
  language?: "en" | "de" | "fr" | "es" | "it" | "ja";
  [key: string]: unknown;
}

export class ReverbNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, timeout = REVERB_TIMEOUT): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/reverb/${path}`, options, undefined, timeout);
  }

  /**
   * Search Reverb listings by keywords or filters: 60 a page up to page 166 (about 9,960 results per search), with
   * facets; prices, shipping and totals as shown by Reverb for the buyer's currency and shipping region; sold true
   * lists listings Reverb shows as sold (list price as shown, no sale date). Costs 1 credit.
   */
  async search(options: ReverbSearchOptions = {}): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One Reverb listing by id or link: price in the buyer currency, condition, specs, shipping, views, watchers, the
   * seller's description and the shop; a sold or ended listing answers live false. Costs 2 credits; 1 for a sold or
   * ended listing (live false, no price).
   */
  async listing(options: ReverbListingOptions = {}): Promise<Record<string, unknown>> {
    return this.post("listing", options);
  }

  /**
   * One catalog product (Reverb's product page) by slug or link, with its Price Guide ids and review summary. Costs 1
   * credit.
   */
  async product(options: ReverbProductOptions = {}): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * Live listings of one catalog product by slug or link (30 a page), by condition, sorted in Reverb's own order or by
   * price. Costs 1 credit.
   */
  async productListings(options: ReverbProductListingsOptions = {}): Promise<Record<string, unknown>> {
    return this.post("product-listings", options);
  }

  /**
   * Find catalog products by name in Reverb's Price Guide, with Reverb's estimated value as shown by Reverb. Costs 1
   * credit.
   */
  async priceGuideSearch(options: ReverbPriceGuideSearchOptions): Promise<Record<string, unknown>> {
    return this.post("price-guide-search", options);
  }

  /**
   * Reverb's estimated value (low, middle, high, now and 30 days ago) per used condition for one Price Guide id, as
   * shown by Reverb. Costs 1 credit.
   */
  async priceGuide(options: ReverbPriceGuideOptions): Promise<Record<string, unknown>> {
    return this.post("price-guide", options);
  }

  /**
   * Completed sales in Reverb's Price Guide for one Price Guide id, newest first: date, condition and price as shown
   * by Reverb (no buyer or seller). Costs 1 credit.
   */
  async priceGuideTransactions(options: ReverbPriceGuideTransactionsOptions): Promise<Record<string, unknown>> {
    return this.post("price-guide-transactions", options);
  }

  /**
   * Monthly sales and average prices of one Price Guide id, as Reverb's Price Guide chart shows them. Costs 1 credit.
   */
  async priceGuideHistory(options: ReverbPriceGuideHistoryOptions): Promise<Record<string, unknown>> {
    return this.post("price-guide-history", options);
  }

  /**
   * One Reverb shop by storefront slug or link: badges, feedback count, rating, return policy and live listings;
   * business shops also name, city, region and description. Costs 2 credits.
   */
  async shop(options: ReverbShopOptions = {}): Promise<Record<string, unknown>> {
    return this.post("shop", options);
  }

  /**
   * A shop's listings by slug or link: live (default), sold (sold and ended together, as the shop page mixes them) or
   * all, 45 a page; sold rows carry the list price as shown and no sale date. Costs 1 credit.
   */
  async shopListings(options: ReverbShopListingsOptions = {}): Promise<Record<string, unknown>> {
    return this.post("shop-listings", options);
  }

  /**
   * Feedback a shop's owner received on Reverb, newest first: rating, message, date, item title and role (never who
   * left it). Costs 2 credits.
   */
  async sellerFeedback(options: ReverbSellerFeedbackOptions = {}): Promise<Record<string, unknown>> {
    return this.post("seller-feedback", options);
  }

  /**
   * Reviews of one catalog product by product_id, slug or link, 5 a page: title, text, rating, date, helpful votes,
   * verified purchase (never the reviewer). Costs 1 credit by product_id, 2 by slug or url (the product page is read
   * first).
   */
  async productReviews(options: ReverbProductReviewsOptions = {}): Promise<Record<string, unknown>> {
    return this.post("product-reviews", options);
  }

  /** The search suggestions Reverb shows for the start of a search. Costs 1 credit. */
  async suggestions(options: ReverbSuggestionsOptions): Promise<Record<string, unknown>> {
    return this.post("suggestions", options);
  }

  /**
   * Reverb's brand directory, A to Z (about 995 makes), optionally filtered; slug is the make filter of search. Costs
   * 1 credit.
   */
  async brands(options: ReverbBrandsOptions = {}): Promise<Record<string, unknown>> {
    return this.post("brands", options);
  }

  /**
   * Reverb's category tree with live listing counts for the shipping region; slug is the product_type or category of
   * search. Costs 1 credit.
   */
  async categories(options: ReverbCategoriesOptions = {}): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }
}
