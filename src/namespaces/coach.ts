import type { Scavio } from "../client.js";

// Coach (brand coach, the default: coach.com) and Kate Spade Outlet (brand katespadeoutlet: katespadeoutlet.com, the
// outlet store), 9 endpoints. Every option and its doc mirrors the API's own request schema; Scavio fetches the public
// page on request. brand coach answers the US store on every endpoint, plus Canada (country ca, CAD, language en or fr)
// and Australia (country au, AUD) on search, product and inventory only; category, categories, storeStock, stores,
// reviews and suggestions are US only; brand katespadeoutlet is US only. Prices are as shown by the brand's site (price
// the price today, list_price the comparable price it shows, discount_percent its own percentage); savings are never
// computed; a hidden comparable price leaves list_price and discount_percent null (comparable_price_hidden true); a
// member-only or early-access price is never returned as a price (member_flags carries the site's flags). search and
// category take the site's sorts, page and filters: an object of facet ids (facets[].id, e.g. colorVal, fabrication,
// familyCollection, filterCategory) to one value or an array of values (facets[].options[].value, as returned), sent
// unchanged. The server enforces the value rules and the one-of rules (category path or url; product id or url;
// storeStock start or page). Every method keeps the client's own timeout. Credits: 1 per call with brand coach (the
// default), 2 per call with brand katespadeoutlet, on every endpoint. Failed calls and refused inputs are not charged;
// a not-found is charged.

/**
 * coach (default): coach.com, 1 credit per request. katespadeoutlet: katespadeoutlet.com (US), 2 credits per request.
 */
export type CoachBrand = "coach" | "katespadeoutlet";

/**
 * us (default, USD). coach only: ca (Canada, CAD; language en or fr) or au (Australia, AUD), for search, product and
 * inventory.
 */
export type CoachCountry = "us" | "ca" | "au";

/** en (default) or fr (coach, country ca only). */
export type CoachLanguage = "en" | "fr";

/** relevance (default: the site's own order), price_desc, price_asc or top_rated. */
export type CoachSearchSort = "relevance" | "price_desc" | "price_asc" | "top_rated";

/**
 * relevance (default: the page's own order), price_asc or price_desc; katespadeoutlet also best_sellers, top_rated,
 * almost_gone and newest.
 */
export type CoachCategorySort =
  | "relevance"
  | "price_asc"
  | "price_desc"
  | "best_sellers"
  | "top_rated"
  | "almost_gone"
  | "newest";

/** newest (default), highest_rating or lowest_rating. */
export type CoachReviewSort = "newest" | "highest_rating" | "lowest_rating";

/** Miles: 10, 20, 50, 100, 250 (default 100), the site's own choices. */
export type CoachStoreRadius = 10 | 20 | 50 | 100 | 250;

/**
 * The site's own filters: facets[].id of an answer -> one or more facets[].options[].value, as returned (e.g.
 * { colorVal: "Black" }, { familyCollection: "New York" }, { filterCategory: ["Bags", "Wallets and Wristlets"] }).
 * Several values of one facet match any of them; a value sent as its label is matched to the site's own.
 */
export type CoachFilters = Record<string, string | number | Array<string | number>>;

/** brand, country and language: the market of search, product and inventory. */
export interface CoachMarketOptions {
  /**
   * coach (default): coach.com, 1 credit per request. katespadeoutlet: katespadeoutlet.com (US), 2 credits per
   * request.
   */
  brand?: CoachBrand;
  /**
   * us (default, USD). coach only: ca (Canada, CAD; language en or fr) or au (Australia, AUD), for search, product and
   * inventory.
   */
  country?: CoachCountry;
  /** en (default) or fr (coach, country ca only). */
  language?: CoachLanguage;
}

/** brand and country of the US-only endpoints. */
export interface CoachUsOptions {
  /**
   * coach (default): coach.com, 1 credit per request. katespadeoutlet: katespadeoutlet.com (US), 2 credits per
   * request.
   */
  brand?: CoachBrand;
  /** us (default): the US storefront. */
  country?: "us";
}

export interface CoachSearchOptions extends CoachMarketOptions {
  /** Keywords, e.g. tabby. */
  query: string;
  /** relevance (default: the site's own order), price_desc, price_asc or top_rated. */
  sort?: CoachSearchSort;
  /** Page number (default 1), up to 100. */
  page?: number;
  /** The site's own filters: facets[].id to one facets[].options[].value or an array, as returned. */
  filters?: CoachFilters;
  [key: string]: unknown;
}

export interface CoachCategoryOptions extends CoachUsOptions {
  /**
   * A category's path as the site links it (/shop/<path>), e.g. women/handbags/shoulder-bags-hobos or sale/view-all
   * (coach), deals/clearance or deals/todays-deal (katespadeoutlet). categories lists them all.
   */
  path?: string;
  /**
   * Or a category link, e.g. https://www.coach.com/shop/sale/view-all (its sort, page and filters are kept unless you
   * send your own).
   */
  url?: string;
  /**
   * relevance (default: the page's own order), price_asc or price_desc; katespadeoutlet also best_sellers, top_rated,
   * almost_gone and newest.
   */
  sort?: CoachCategorySort;
  /** Page number (default 1), up to 100. */
  page?: number;
  /** Items per page, 1 to 48 (default 48). */
  page_size?: number;
  /** The site's own filters: facets[].id to one facets[].options[].value or an array, as returned. */
  filters?: CoachFilters;
  [key: string]: unknown;
}

export interface CoachCategoriesOptions extends CoachUsOptions {
  [key: string]: unknown;
}

export interface CoachProductOptions extends CoachMarketOptions {
  /**
   * A product id as the site gives it: a color (CCX04-B4BAT; katespadeoutlet KP075-001 or KQ335 RUH), a style (CCX04)
   * or a size's variant id (CGT55 BRB  7   D). items[].vg_id or items[].product_id of search.
   */
  id?: string;
  /** Or a product link, e.g. https://www.coach.com/products/tabby-shoulder-bag-26/CCX04-B4BAT.html. */
  url?: string;
  [key: string]: unknown;
}

export interface CoachInventoryOptions extends CoachMarketOptions {
  /** A color's id STYLE-COLOR: items[].vg_id of search or colors[].vg_id of product (katespadeoutlet: KJ773-201). */
  vg_id: string;
  [key: string]: unknown;
}

export interface CoachStoreStockOptions extends CoachUsOptions {
  /**
   * One variant: items[].product_id of search, or a size's variant_id (inventory sizes[] or product variants[]), e.g.
   * CCX04 B4BAT or KP075 BLK.
   */
  product_id: string;
  /** A US ZIP code: stores nearest it. */
  zip: string;
  /** Stores to skip, a multiple of 5 (default 0): send next_start for the next five. */
  start?: number;
  /** Or a page of five stores (1 = the nearest five). */
  page?: number;
  [key: string]: unknown;
}

export interface CoachStoresOptions extends CoachUsOptions {
  /** A US ZIP code, e.g. 77056. */
  zip: string;
  /** Miles: 10, 20, 50, 100, 250 (default 100), the site's own choices. */
  radius?: CoachStoreRadius;
  [key: string]: unknown;
}

export interface CoachReviewsOptions extends CoachUsOptions {
  /** A UPC of the style: upc or variants[].upc of product, e.g. 198685389098. */
  upc: string;
  /** newest (default), highest_rating or lowest_rating. */
  sort?: CoachReviewSort;
  /** Reviews per call, 1 to 100 (default 20). */
  limit?: number;
  /** How many reviews to skip (default 0): the next page is offset + limit. */
  offset?: number;
  [key: string]: unknown;
}

export interface CoachSuggestionsOptions extends CoachUsOptions {
  /** What a shopper has typed so far, e.g. wallet. */
  query: string;
  [key: string]: unknown;
}

export class CoachNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/coach/${path}`, options);
  }

  /**
   * Keyword search on Coach or Kate Spade Outlet, 16 items per page, the site's sorts (relevance, price, top rated) and
   * its filters (category, color, size, bag size, material, collection, discount, gender) with counts in facets. coach
   * also answers for Canada (en, fr; CAD) and Australia (AUD). Returns search_term, redirected_to (a keyword the site
   * answers with a category page) and per item its ids (product_id, style, vg_id), price, list_price and
   * discount_percent as shown, the site's own online units, rating, review count, promotions as the site's own text,
   * flags and colors. The site's facet counts on search count colors, while total counts styles. Costs 1 credit with
   * brand coach (the default), 2 credits with brand katespadeoutlet.
   */
  async search(options: CoachSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * The items of one category (/shop/<path>: e.g. women/handbags/shoulder-bags-hobos or sale/view-all on coach;
   * deals/clearance or deals/todays-deal on katespadeoutlet) by path or link, up to 48 per page with the page's own
   * sorts and filters. US storefronts only. Costs 1 credit with brand coach (the default), 2 credits with brand
   * katespadeoutlet.
   */
  async category(options: CoachCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * The site's own navigation, every category once: id, name, parent_id, path (for category), filters, url, sale. US
   * storefronts only. Costs 1 credit with brand coach (the default), 2 credits with brand katespadeoutlet.
   */
  async categories(options: CoachCategoriesOptions = {}): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }

  /**
   * One product as its page gives it, by id (a color, a style or a size's variant id) or link: prices as shown (a
   * hidden comparable price leaves list_price and discount_percent null, comparable_price_hidden true), promotions as
   * the site's own text, final sale, clearance and member flags, rating and counts, details, every color with its
   * price, every variant with its UPC, and the online units of the color. A member-only or early-access price is never
   * returned as a price. Exact units per color and size: inventory. An unknown id is a charged 404. Costs 1 credit with
   * brand coach (the default), 2 credits with brand katespadeoutlet.
   */
  async product(options: CoachProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * The site's own EXACT online units of one color, of every color of its style and of every size of that color, with
   * the site's orderable, preorderable, backorderable and in-stock-date flags. Units are the site's figures, never
   * derived; null means no stock record. An unknown color is a charged 404. Costs 1 credit with brand coach (the
   * default), 2 credits with brand katespadeoutlet.
   */
  async inventory(options: CoachInventoryOptions): Promise<Record<string, unknown>> {
    return this.post("inventory", options);
  }

  /**
   * The site's own EXACT units of one variant at each store near a US ZIP code, 5 stores per page within the site's
   * radius (start, then next_start, or page): the store's own status (IN_STOCK, LIMITED_INVENTORY or NOT_AVAILABLE),
   * address, published phone, the site's own distance in miles, pickup and hours. US storefronts only. Costs 1 credit
   * with brand coach (the default), 2 credits with brand katespadeoutlet.
   */
  async storeStock(options: CoachStoreStockOptions): Promise<Record<string, unknown>> {
    return this.post("store-stock", options);
  }

  /**
   * The site's own store finder: stores within 10 to 250 miles of a US ZIP code, with address, published phone, map
   * point and hours. Stock at these stores: storeStock. US storefronts only. Costs 1 credit with brand coach (the
   * default), 2 credits with brand katespadeoutlet.
   */
  async stores(options: CoachStoresOptions): Promise<Record<string, unknown>> {
    return this.post("stores", options);
  }

  /**
   * A style's reviews by UPC, up to 100 per call with offset paging, newest, highest or lowest rating first: the rating
   * histogram, the site's own review property histograms, and per review the headline, text, rating, date,
   * recommended, bottom line, incentivized flag, properties, helpful votes and photo count. Reviewer names, ages and
   * profiles and the site's review summary are never returned. US storefronts only. Costs 1 credit with brand coach
   * (the default), 2 credits with brand katespadeoutlet.
   */
  async reviews(options: CoachReviewsOptions): Promise<Record<string, unknown>> {
    return this.post("reviews", options);
  }

  /**
   * The site's own search suggestions as a shopper types: products with the price the box shows, and categories. US
   * storefronts only. Costs 1 credit with brand coach (the default), 2 credits with brand katespadeoutlet.
   */
  async suggestions(options: CoachSuggestionsOptions): Promise<Record<string, unknown>> {
    return this.post("suggestions", options);
  }
}
