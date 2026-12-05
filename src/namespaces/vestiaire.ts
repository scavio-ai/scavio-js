import type { Scavio } from "../client.js";

// Vestiaire Collective (vestiairecollective.com, the pre-owned luxury fashion marketplace; one catalogue, with the
// buyer country, currency and language chosen per call and echoed as market): 10 endpoints. Every option and its
// doc mirrors the API's own request schema; Scavio fetches the public page on request. Prices are returned as shown
// by Vestiaire Collective; original_price is the seller's own earlier price, never a retail price. Private sellers
// are returned without name, username or picture. The server enforces the value rules and the id-or-url rule of
// product. Every call raises the request timeout to VESTIAIRE_TIMEOUT and never lowers a longer client timeout.
// Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every vestiaire call. */
export const VESTIAIRE_TIMEOUT = 120_000;

export interface VestiaireSearchOptions {
  /** Keywords, as typed in the search box. Required unless a filter or feed is set. */
  query?: string;
  /** relevance (default), newest (listing date), price_asc or price_desc. */
  sort?: "relevance" | "newest" | "price_asc" | "price_desc";
  /** for_sale (default), sold or all. */
  availability?: "for_sale" | "sold" | "all";
  /** Page (1-based). (page - 1) x limit must be at most 1000: Vestiaire Collective serves results up to offset 1000. */
  page?: number;
  /** Results per page (1-60, default 48). */
  limit?: number;
  /**
   * The buyer country (US, GB, FR, DE, IT, ES, NL, SE, DK, CH, KR, HK, JP, SG, AU, CA; default US). Item page prices
   * depend on it; listings rank local items first.
   */
  country?: string;
  /** Price currency (USD, EUR, GBP, HKD, KRW, CHF, SEK, AUD, JPY, CAD, SGD, DKK); default: the buyer country's. */
  currency?: string;
  /**
   * Language of names, conditions and categories (en, us, fr, de, es, it, nl, sv, ko, zh-HK; us = English for the
   * United States, en = English elsewhere); default: the buyer country's.
   */
  language?: string;
  /** Designer ids (brands[].id, e.g. 50 Chanel), up to 10. */
  brand_id?: string | number | Array<string | number>;
  /** Model ids (items[].model.id, e.g. 7597), up to 10. */
  model_id?: string | number | Array<string | number>;
  /** women, men, kids (or 1, 2, 3). */
  universe?: string | number;
  /** Top category ids (categories: top_category_id, e.g. 5 women's bags). */
  top_category_id?: string | number | Array<string | number>;
  /** Category ids (categories: category_id, e.g. 59 handbags). */
  category_id?: string | number | Array<string | number>;
  /** Subcategory ids (categories: subcategory_id, e.g. 203 crossbody bags). */
  subcategory_id?: string | number | Array<string | number>;
  /** never_worn_with_tag, never_worn, very_good, good, fair (Vestiaire Collective's own condition grades). */
  condition?: string | string[];
  /** Color ids (facets: color_id, e.g. 14 black). */
  color_id?: string | number | Array<string | number>;
  /** Material ids (facets: material_id, e.g. 3 leather). */
  material_id?: string | number | Array<string | number>;
  /** Seller ids (items[].seller.id). */
  seller_id?: string | number | Array<string | number>;
  /** Size values from the size facets, "<group>:<id>" (e.g. "size3:6#33"). */
  size?: string | string[];
  /** Where the item is located (2-letter codes, e.g. FR). */
  item_country?: string | string[];
  /** trusted, expert (the site's seller badges). */
  seller_badge?: string | string[];
  /** true: items Vestiaire Collective marks as vintage. */
  vintage?: boolean;
  /** true: items eligible for direct shipping from the seller. */
  direct_shipping?: boolean;
  /**
   * The site's price buckets in the market currency: 0-100, 100-500, 500+ (an exact minimum / maximum is not offered:
   * Vestiaire Collective ignores it).
   */
  price_range?: string | string[];
  /**
   * 20, 30, 40, 50: the price is at least this % below the seller's own original price (the site's price-drop filter).
   */
  price_drop_min?: number;
  /** A curated feed the home page lists: vintage, we_love, new_items_for_you, trendy_items. */
  feed?: string;
  [key: string]: unknown;
}

export interface VestiaireSoldOptions {
  /** Keywords. Required unless a filter is set. */
  query?: string;
  /** relevance (default), newest (listing date), price_asc or price_desc. */
  sort?: "relevance" | "newest" | "price_asc" | "price_desc";
  /** Page (1-based). (page - 1) x limit must be at most 1000: Vestiaire Collective serves results up to offset 1000. */
  page?: number;
  /** Results per page (1-60, default 48). */
  limit?: number;
  /**
   * The buyer country (US, GB, FR, DE, IT, ES, NL, SE, DK, CH, KR, HK, JP, SG, AU, CA; default US). Item page prices
   * depend on it; listings rank local items first.
   */
  country?: string;
  /** Price currency (USD, EUR, GBP, HKD, KRW, CHF, SEK, AUD, JPY, CAD, SGD, DKK); default: the buyer country's. */
  currency?: string;
  /**
   * Language of names, conditions and categories (en, us, fr, de, es, it, nl, sv, ko, zh-HK; us = English for the
   * United States, en = English elsewhere); default: the buyer country's.
   */
  language?: string;
  /** Designer ids (brands[].id, e.g. 50 Chanel), up to 10. */
  brand_id?: string | number | Array<string | number>;
  /** Model ids (items[].model.id, e.g. 7597), up to 10. */
  model_id?: string | number | Array<string | number>;
  /** women, men, kids (or 1, 2, 3). */
  universe?: string | number;
  /** Top category ids (categories: top_category_id, e.g. 5 women's bags). */
  top_category_id?: string | number | Array<string | number>;
  /** Category ids (categories: category_id, e.g. 59 handbags). */
  category_id?: string | number | Array<string | number>;
  /** Subcategory ids (categories: subcategory_id, e.g. 203 crossbody bags). */
  subcategory_id?: string | number | Array<string | number>;
  /** never_worn_with_tag, never_worn, very_good, good, fair (Vestiaire Collective's own condition grades). */
  condition?: string | string[];
  /** Color ids (facets: color_id, e.g. 14 black). */
  color_id?: string | number | Array<string | number>;
  /** Material ids (facets: material_id, e.g. 3 leather). */
  material_id?: string | number | Array<string | number>;
  /** Seller ids (items[].seller.id). */
  seller_id?: string | number | Array<string | number>;
  /** Size values from the size facets, "<group>:<id>" (e.g. "size3:6#33"). */
  size?: string | string[];
  /** Where the item is located (2-letter codes, e.g. FR). */
  item_country?: string | string[];
  /** trusted, expert (the site's seller badges). */
  seller_badge?: string | string[];
  /** true: items Vestiaire Collective marks as vintage. */
  vintage?: boolean;
  /** true: items eligible for direct shipping from the seller. */
  direct_shipping?: boolean;
  /**
   * The site's price buckets in the market currency: 0-100, 100-500, 500+ (an exact minimum / maximum is not offered:
   * Vestiaire Collective ignores it).
   */
  price_range?: string | string[];
  /**
   * 20, 30, 40, 50: the price is at least this % below the seller's own original price (the site's price-drop filter).
   */
  price_drop_min?: number;
  /** A curated feed the home page lists: vintage, we_love, new_items_for_you, trendy_items. */
  feed?: string;
  [key: string]: unknown;
}

export interface VestiaireProductOptions {
  /** A Vestiaire Collective item id (items[].id). */
  id?: string | number;
  /** An item link (https://<language>.vestiairecollective.com/.../<name>-<id>.shtml), instead of id. */
  url?: string;
  /**
   * The buyer country (US, GB, FR, DE, IT, ES, NL, SE, DK, CH, KR, HK, JP, SG, AU, CA; default US). Item page prices
   * depend on it; listings rank local items first.
   */
  country?: string;
  /** Price currency (USD, EUR, GBP, HKD, KRW, CHF, SEK, AUD, JPY, CAD, SGD, DKK); default: the buyer country's. */
  currency?: string;
  /**
   * Language of names, conditions and categories (en, us, fr, de, es, it, nl, sv, ko, zh-HK; us = English for the
   * United States, en = English elsewhere); default: the buyer country's.
   */
  language?: string;
  [key: string]: unknown;
}

export interface VestiaireSellerOptions {
  /** A seller id (items[].seller.id) or a vestiairecollective.com/profile/<id>/ link. */
  seller_id: string | number;
  /**
   * The buyer country (US, GB, FR, DE, IT, ES, NL, SE, DK, CH, KR, HK, JP, SG, AU, CA; default US). Item page prices
   * depend on it; listings rank local items first.
   */
  country?: string;
  /** Price currency (USD, EUR, GBP, HKD, KRW, CHF, SEK, AUD, JPY, CAD, SGD, DKK); default: the buyer country's. */
  currency?: string;
  /**
   * Language of names, conditions and categories (en, us, fr, de, es, it, nl, sv, ko, zh-HK; us = English for the
   * United States, en = English elsewhere); default: the buyer country's.
   */
  language?: string;
  [key: string]: unknown;
}

export interface VestiaireSellerListingsOptions {
  /** A seller id (items[].seller.id) or a vestiairecollective.com/profile/<id>/ link. */
  seller_id: string | number;
  /** for_sale (default) or sold. */
  status?: "for_sale" | "sold";
  /** relevance (default), newest (listing date), price_asc or price_desc. */
  sort?: "relevance" | "newest" | "price_asc" | "price_desc";
  /** Page (1-based). (page - 1) x limit must be at most 1000: Vestiaire Collective serves results up to offset 1000. */
  page?: number;
  /** Results per page (1-60, default 48). */
  limit?: number;
  /**
   * The buyer country (US, GB, FR, DE, IT, ES, NL, SE, DK, CH, KR, HK, JP, SG, AU, CA; default US). Item page prices
   * depend on it; listings rank local items first.
   */
  country?: string;
  /** Price currency (USD, EUR, GBP, HKD, KRW, CHF, SEK, AUD, JPY, CAD, SGD, DKK); default: the buyer country's. */
  currency?: string;
  /**
   * Language of names, conditions and categories (en, us, fr, de, es, it, nl, sv, ko, zh-HK; us = English for the
   * United States, en = English elsewhere); default: the buyer country's.
   */
  language?: string;
  /** Designer ids (brands[].id, e.g. 50 Chanel), up to 10. */
  brand_id?: string | number | Array<string | number>;
  /** Model ids (items[].model.id, e.g. 7597), up to 10. */
  model_id?: string | number | Array<string | number>;
  /** women, men, kids (or 1, 2, 3). */
  universe?: string | number;
  /** Top category ids (categories: top_category_id, e.g. 5 women's bags). */
  top_category_id?: string | number | Array<string | number>;
  /** Category ids (categories: category_id, e.g. 59 handbags). */
  category_id?: string | number | Array<string | number>;
  /** Subcategory ids (categories: subcategory_id, e.g. 203 crossbody bags). */
  subcategory_id?: string | number | Array<string | number>;
  /** never_worn_with_tag, never_worn, very_good, good, fair (Vestiaire Collective's own condition grades). */
  condition?: string | string[];
  /** Color ids (facets: color_id, e.g. 14 black). */
  color_id?: string | number | Array<string | number>;
  /** Material ids (facets: material_id, e.g. 3 leather). */
  material_id?: string | number | Array<string | number>;
  /** Size values from the size facets, "<group>:<id>" (e.g. "size3:6#33"). */
  size?: string | string[];
  /** Where the item is located (2-letter codes, e.g. FR). */
  item_country?: string | string[];
  /** trusted, expert (the site's seller badges). */
  seller_badge?: string | string[];
  /** true: items Vestiaire Collective marks as vintage. */
  vintage?: boolean;
  /** true: items eligible for direct shipping from the seller. */
  direct_shipping?: boolean;
  /**
   * The site's price buckets in the market currency: 0-100, 100-500, 500+ (an exact minimum / maximum is not offered:
   * Vestiaire Collective ignores it).
   */
  price_range?: string | string[];
  /**
   * 20, 30, 40, 50: the price is at least this % below the seller's own original price (the site's price-drop filter).
   */
  price_drop_min?: number;
  /** A curated feed the home page lists: vintage, we_love, new_items_for_you, trendy_items. */
  feed?: string;
  [key: string]: unknown;
}

export interface VestiaireBrandsOptions {
  /** Optional: keep designers whose name contains this text (any case). */
  query?: string;
  /**
   * The buyer country (US, GB, FR, DE, IT, ES, NL, SE, DK, CH, KR, HK, JP, SG, AU, CA; default US). Item page prices
   * depend on it; listings rank local items first.
   */
  country?: string;
  /** Price currency (USD, EUR, GBP, HKD, KRW, CHF, SEK, AUD, JPY, CAD, SGD, DKK); default: the buyer country's. */
  currency?: string;
  /**
   * Language of names, conditions and categories (en, us, fr, de, es, it, nl, sv, ko, zh-HK; us = English for the
   * United States, en = English elsewhere); default: the buyer country's.
   */
  language?: string;
  [key: string]: unknown;
}

export interface VestiaireBrandOptions {
  /** One designer id (brands[].id, e.g. 50 Chanel). */
  brand_id: string | number;
  /** relevance (default), newest (listing date), price_asc or price_desc. */
  sort?: "relevance" | "newest" | "price_asc" | "price_desc";
  /** for_sale (default), sold or all. */
  availability?: "for_sale" | "sold" | "all";
  /** Page (1-based). (page - 1) x limit must be at most 1000: Vestiaire Collective serves results up to offset 1000. */
  page?: number;
  /** Results per page (1-60, default 48). */
  limit?: number;
  /**
   * The buyer country (US, GB, FR, DE, IT, ES, NL, SE, DK, CH, KR, HK, JP, SG, AU, CA; default US). Item page prices
   * depend on it; listings rank local items first.
   */
  country?: string;
  /** Price currency (USD, EUR, GBP, HKD, KRW, CHF, SEK, AUD, JPY, CAD, SGD, DKK); default: the buyer country's. */
  currency?: string;
  /**
   * Language of names, conditions and categories (en, us, fr, de, es, it, nl, sv, ko, zh-HK; us = English for the
   * United States, en = English elsewhere); default: the buyer country's.
   */
  language?: string;
  /** Model ids (items[].model.id, e.g. 7597), up to 10. */
  model_id?: string | number | Array<string | number>;
  /** women, men, kids (or 1, 2, 3). */
  universe?: string | number;
  /** Top category ids (categories: top_category_id, e.g. 5 women's bags). */
  top_category_id?: string | number | Array<string | number>;
  /** Category ids (categories: category_id, e.g. 59 handbags). */
  category_id?: string | number | Array<string | number>;
  /** Subcategory ids (categories: subcategory_id, e.g. 203 crossbody bags). */
  subcategory_id?: string | number | Array<string | number>;
  /** never_worn_with_tag, never_worn, very_good, good, fair (Vestiaire Collective's own condition grades). */
  condition?: string | string[];
  /** Color ids (facets: color_id, e.g. 14 black). */
  color_id?: string | number | Array<string | number>;
  /** Material ids (facets: material_id, e.g. 3 leather). */
  material_id?: string | number | Array<string | number>;
  /** Seller ids (items[].seller.id). */
  seller_id?: string | number | Array<string | number>;
  /** Size values from the size facets, "<group>:<id>" (e.g. "size3:6#33"). */
  size?: string | string[];
  /** Where the item is located (2-letter codes, e.g. FR). */
  item_country?: string | string[];
  /** trusted, expert (the site's seller badges). */
  seller_badge?: string | string[];
  /** true: items Vestiaire Collective marks as vintage. */
  vintage?: boolean;
  /** true: items eligible for direct shipping from the seller. */
  direct_shipping?: boolean;
  /**
   * The site's price buckets in the market currency: 0-100, 100-500, 500+ (an exact minimum / maximum is not offered:
   * Vestiaire Collective ignores it).
   */
  price_range?: string | string[];
  /**
   * 20, 30, 40, 50: the price is at least this % below the seller's own original price (the site's price-drop filter).
   */
  price_drop_min?: number;
  /** A curated feed the home page lists: vintage, we_love, new_items_for_you, trendy_items. */
  feed?: string;
  [key: string]: unknown;
}

export interface VestiaireCategoriesOptions {
  /** Optional: women, men or kids. */
  universe?: string;
  /**
   * The buyer country (US, GB, FR, DE, IT, ES, NL, SE, DK, CH, KR, HK, JP, SG, AU, CA; default US). Item page prices
   * depend on it; listings rank local items first.
   */
  country?: string;
  /** Price currency (USD, EUR, GBP, HKD, KRW, CHF, SEK, AUD, JPY, CAD, SGD, DKK); default: the buyer country's. */
  currency?: string;
  /**
   * Language of names, conditions and categories (en, us, fr, de, es, it, nl, sv, ko, zh-HK; us = English for the
   * United States, en = English elsewhere); default: the buyer country's.
   */
  language?: string;
  [key: string]: unknown;
}

export interface VestiaireCategoryOptions {
  /**
   * A catalog page path or link (category and / or designer pages, e.g. /women-bags/chanel/, /men-shoes/), instead of
   * ids: 2 credits.
   */
  path?: string;
  /** relevance (default), newest (listing date), price_asc or price_desc. */
  sort?: "relevance" | "newest" | "price_asc" | "price_desc";
  /** for_sale (default), sold or all. */
  availability?: "for_sale" | "sold" | "all";
  /** Page (1-based). (page - 1) x limit must be at most 1000: Vestiaire Collective serves results up to offset 1000. */
  page?: number;
  /** Results per page (1-60, default 48). */
  limit?: number;
  /**
   * The buyer country (US, GB, FR, DE, IT, ES, NL, SE, DK, CH, KR, HK, JP, SG, AU, CA; default US). Item page prices
   * depend on it; listings rank local items first.
   */
  country?: string;
  /** Price currency (USD, EUR, GBP, HKD, KRW, CHF, SEK, AUD, JPY, CAD, SGD, DKK); default: the buyer country's. */
  currency?: string;
  /**
   * Language of names, conditions and categories (en, us, fr, de, es, it, nl, sv, ko, zh-HK; us = English for the
   * United States, en = English elsewhere); default: the buyer country's.
   */
  language?: string;
  /** Designer ids (brands[].id, e.g. 50 Chanel), up to 10. */
  brand_id?: string | number | Array<string | number>;
  /** Model ids (items[].model.id, e.g. 7597), up to 10. */
  model_id?: string | number | Array<string | number>;
  /** women, men, kids (or 1, 2, 3). */
  universe?: string | number;
  /** Top category ids (categories: top_category_id, e.g. 5 women's bags). */
  top_category_id?: string | number | Array<string | number>;
  /** Category ids (categories: category_id, e.g. 59 handbags). */
  category_id?: string | number | Array<string | number>;
  /** Subcategory ids (categories: subcategory_id, e.g. 203 crossbody bags). */
  subcategory_id?: string | number | Array<string | number>;
  /** never_worn_with_tag, never_worn, very_good, good, fair (Vestiaire Collective's own condition grades). */
  condition?: string | string[];
  /** Color ids (facets: color_id, e.g. 14 black). */
  color_id?: string | number | Array<string | number>;
  /** Material ids (facets: material_id, e.g. 3 leather). */
  material_id?: string | number | Array<string | number>;
  /** Seller ids (items[].seller.id). */
  seller_id?: string | number | Array<string | number>;
  /** Size values from the size facets, "<group>:<id>" (e.g. "size3:6#33"). */
  size?: string | string[];
  /** Where the item is located (2-letter codes, e.g. FR). */
  item_country?: string | string[];
  /** trusted, expert (the site's seller badges). */
  seller_badge?: string | string[];
  /** true: items Vestiaire Collective marks as vintage. */
  vintage?: boolean;
  /** true: items eligible for direct shipping from the seller. */
  direct_shipping?: boolean;
  /**
   * The site's price buckets in the market currency: 0-100, 100-500, 500+ (an exact minimum / maximum is not offered:
   * Vestiaire Collective ignores it).
   */
  price_range?: string | string[];
  /**
   * 20, 30, 40, 50: the price is at least this % below the seller's own original price (the site's price-drop filter).
   */
  price_drop_min?: number;
  /** A curated feed the home page lists: vintage, we_love, new_items_for_you, trendy_items. */
  feed?: string;
  [key: string]: unknown;
}

export interface VestiaireSuggestionsOptions {
  /** The start of a search, as typed. */
  query: string;
  /** women (default), men or kids. */
  universe?: string;
  /**
   * The buyer country (US, GB, FR, DE, IT, ES, NL, SE, DK, CH, KR, HK, JP, SG, AU, CA; default US). Item page prices
   * depend on it; listings rank local items first.
   */
  country?: string;
  /** Price currency (USD, EUR, GBP, HKD, KRW, CHF, SEK, AUD, JPY, CAD, SGD, DKK); default: the buyer country's. */
  currency?: string;
  /**
   * Language of names, conditions and categories (en, us, fr, de, es, it, nl, sv, ko, zh-HK; us = English for the
   * United States, en = English elsewhere); default: the buyer country's.
   */
  language?: string;
  [key: string]: unknown;
}

export class VestiaireNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object, timeout = VESTIAIRE_TIMEOUT): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/vestiaire/${path}`, options, undefined, timeout);
  }

  /** Search Vestiaire Collective listings by keywords and / or filters, for sale, sold or both. Costs 1 credit. */
  async search(options: VestiaireSearchOptions = {}): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /** Sold listings Vestiaire Collective still shows for a query and / or filters (a partial record). Costs 1 credit. */
  async sold(options: VestiaireSoldOptions = {}): Promise<Record<string, unknown>> {
    return this.post("sold", options);
  }

  /** One Vestiaire Collective item by id or link, priced for the buyer country. Costs 1 credit. */
  async product(options: VestiaireProductOptions = {}): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * A Vestiaire Collective seller's public profile (no name, username or picture for private sellers). Costs 1 credit.
   */
  async seller(options: VestiaireSellerOptions): Promise<Record<string, unknown>> {
    return this.post("seller", options);
  }

  /** A Vestiaire Collective seller's listings, for sale (default) or sold. Costs 1 credit. */
  async sellerListings(options: VestiaireSellerListingsOptions): Promise<Record<string, unknown>> {
    return this.post("seller-listings", options);
  }

  /** The Vestiaire Collective designer directory, optionally filtered by name. Costs 1 credit. */
  async brands(options: VestiaireBrandsOptions = {}): Promise<Record<string, unknown>> {
    return this.post("brands", options);
  }

  /** One designer's Vestiaire Collective listings by brand_id. Costs 1 credit. */
  async brand(options: VestiaireBrandOptions): Promise<Record<string, unknown>> {
    return this.post("brand", options);
  }

  /** The Vestiaire Collective category tree in the market language. Costs 1 credit. */
  async categories(options: VestiaireCategoriesOptions = {}): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }

  /**
   * One category's Vestiaire Collective listings by category ids or by catalog page path. Costs 1 credit by
   * top_category_id, category_id or subcategory_id; 2 with path (the catalog page is read first for the ids it stands
   * for, then its listings; 1 when the page is not found).
   */
  async category(options: VestiaireCategoryOptions = {}): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /** The search suggestions Vestiaire Collective shows for the start of a search. Costs 1 credit. */
  async suggestions(options: VestiaireSuggestionsOptions): Promise<Record<string, unknown>> {
    return this.post("suggestions", options);
  }
}
