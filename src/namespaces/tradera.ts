import type { Scavio } from "../client.js";

// Tradera (Sweden's online marketplace for auctions, fixed-price and second-hand items, 3 endpoints). Every option and
// its doc mirrors the API's own request schema; Scavio fetches the public page on request. Tradera (tradera.com,
// Sweden's online marketplace for auctions, fixed-price and second-hand items): Sweden, prices in SEK, Swedish values as
// Tradera gives them (language en for Tradera's English site). One market, so there is no country option; language is
// sv (default) or en on every method. search takes query, category_id or both; min_price must not be above max_price;
// a page above 125 is refused with a 400 (Tradera shows at most 125 pages per search). item takes id or url, not both.
// Prices are as shown on Tradera, in SEK; savings are never computed. Sold prices and ended listings are as shown by
// Tradera. Bidder and buyer data is never returned: there is no bidder, buyer or winner field, and bid counts and
// amounts are returned as shown. Private sellers' names are never returned: a private seller is a Tradera member id and
// seller type with the town the page shows and the rating average and count; a company seller adds its business name
// and shop link. Phone numbers, email addresses and IBANs written into titles and descriptions are replaced with
// [phone removed] / [email removed] / [iban removed]. Every method raises the request timeout to TRADERA_TIMEOUT; a
// longer client timeout is never lowered.
// Credits: 1 per call. Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every tradera method (usually 1 to 6 s; allow 60 s). */
export const TRADERA_TIMEOUT = 60_000;

/** sv (default, Tradera's Swedish site) or en (Tradera's English site: translated titles, the same SEK prices). */
export type TraderaLanguage = "sv" | "en";

/** all (default), auction (with or without buy now), fixed_price or contact_only. */
export type TraderaItemType = "all" | "auction" | "fixed_price" | "contact_only";

/** all (default), private or company: Tradera's own seller filter. */
export type TraderaSellerType = "all" | "private" | "company";

/** active (default), sold or unsold: sold and unsold are ended listings as shown by Tradera. */
export type TraderaStatus = "active" | "sold" | "unsold";

/** The 21 Swedish counties of Tradera's pickup (Avhämtning) filter. */
export type TraderaCounty =
  | "blekinge"
  | "dalarna"
  | "gavleborg"
  | "gotland"
  | "halland"
  | "jamtland"
  | "jonkoping"
  | "kalmar"
  | "kronoberg"
  | "norrbotten"
  | "skane"
  | "sodermanland"
  | "stockholm"
  | "uppsala"
  | "varmland"
  | "vasterbotten"
  | "vasternorrland"
  | "vastmanland"
  | "vastra_gotaland"
  | "orebro"
  | "ostergotland";

/**
 * unused (Oanvänt), very_good (Mycket gott skick), good (Gott skick), okay (Okej skick) or defective (Defekt).
 */
export type TraderaCondition = "unused" | "very_good" | "good" | "okay" | "defective";

/** relevance (default, Tradera's own order) and Tradera's 9 other sorts; popular is Tradera's Popularitet order. */
export type TraderaSort =
  | "relevance"
  | "ending_soon"
  | "newest"
  | "price_desc"
  | "price_asc"
  | "price_with_shipping_desc"
  | "price_with_shipping_asc"
  | "most_bids"
  | "fewest_bids"
  | "popular";

/** Send query, category_id or both. */
export interface TraderaSearchOptions {
  /** Words typed into Tradera's search box, e.g. lego star wars. Send query, category_id or both. */
  query?: string;
  /**
   * A category id as categories or facets.categories list it (e.g. 302571 Leksaker, 1804 LEGO, 340186 iPhone iOS).
   * Default: all categories. Send query, category_id or both.
   */
  category_id?: string | number;
  /**
   * One of all, auction, fixed_price, contact_only (default all): auctions (with or without buy now), fixed-price
   * items, contact-only listings.
   */
  item_type?: TraderaItemType;
  /** One of all, private, company (default all), Tradera's own seller filter. */
  seller_type?: TraderaSellerType;
  /** One of active, sold, unsold (default active): sold and unsold are ended listings as shown by Tradera. */
  status?: TraderaStatus;
  /**
   * Tradera's pickup (Avhämtning) filter, one of the 21 counties (TraderaCounty). Swedish spellings (Västra Götaland,
   * Skåne) are accepted. Default: all of Sweden.
   */
  county?: TraderaCounty;
  /**
   * One of unused, very_good, good, okay, defective, or the value Tradera shows (Oanvänt, Mycket gott skick, Gott
   * skick, Okej skick, Defekt). Default: every condition.
   */
  condition?: TraderaCondition;
  /** Lowest price in SEK (whole kronor). */
  min_price?: number;
  /** Highest price in SEK (whole kronor); not below min_price. */
  max_price?: number;
  /** One of the 10 sorts (TraderaSort; default relevance, Tradera's own order). popular is Tradera's Popularitet order. */
  sort?: TraderaSort;
  /** sv (default, Tradera's Swedish site) or en (Tradera's English site: translated titles, the same SEK prices). */
  language?: TraderaLanguage;
  /** Page number, 80 items per page, 1 to 125 (Tradera shows at most 125 pages per search). Default 1. */
  page?: number;
  [key: string]: unknown;
}

/** Send id or url, not both. */
export interface TraderaItemOptions {
  /** items[].id of search: the item number in a Tradera link, e.g. "766244105". Send id or url, not both. */
  id?: string | number;
  /**
   * An item link on tradera.com (items[].url of search), e.g.
   * https://www.tradera.com/item/180405/766244105/lego-6285-black-seas-barracuda. An /en/ link answers in English
   * unless language is sent. Send id or url, not both.
   */
  url?: string;
  /** sv (default, Tradera's Swedish site) or en (Tradera's English site: translated titles, the same SEK prices). */
  language?: TraderaLanguage;
  [key: string]: unknown;
}

export interface TraderaCategoriesOptions {
  /** sv (default, Tradera's Swedish site) or en (Tradera's English site: translated titles, the same SEK prices). */
  language?: TraderaLanguage;
  [key: string]: unknown;
}

export class TraderaNamespace {
  constructor(private client: Scavio) {}

  private post(endpoint: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/tradera/${endpoint}`, options, undefined, TRADERA_TIMEOUT);
  }

  /**
   * Items on Tradera for the words typed and the category chosen, with its filters (auction, fixed price or
   * contact-only items; private or company sellers; active, sold or unsold listings; pickup county; condition; price
   * range) and its 10 sorts (relevance, ending soon, newest, price, price with shipping, most or fewest bids, popular):
   * 80 items per page, up to page 125, with the result count the page shows and the filter counts (categories, seller
   * types, conditions). Each item with its item type, end time, price (the leading bid on an auction with bids, the
   * opening bid on one without, the fixed price otherwise), bid count, buy now price, the discount and earlier price
   * only as shown, the sold price where Tradera shows it and the seller type. Result rows carry no seller id; the
   * seller name is set on company rows only. Above 500 results a search page shows 500+ (total 500, total_capped
   * true). A page above 125 is refused with a 400. Usually 1 to 6 s; allow 60 s. Costs 1 credit.
   */
  async search(options: TraderaSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One Tradera listing by its id or link: title, item type, category path with ids, condition and every attribute,
   * quantity, start and end time, time left, visits, opening bid, leading bid, next valid bid, bid count, reserve price
   * reached, buy now price, discount as shown, active, ended and sold state with the sold price as shown, images,
   * shipping options with costs, payment options, the buyer protection fee as shown, the description and the seller.
   * Shop items stay listed while in stock and carry no end time. An item Tradera does not have is a charged 404.
   * Usually 1 to 6 s; allow 60 s. Costs 1 credit.
   */
  async item(options: TraderaItemOptions): Promise<Record<string, unknown>> {
    return this.post("item", options);
  }

  /**
   * Tradera's own category list: the 34 top categories (Leksaker, Kläder, Fordon, Telefoni, Tablets & Wearables and
   * more) with their sub-categories, each with the id to send to search. Deeper categories and the item counts per
   * category come with a search: send a category_id and read facets.categories. Usually 1 to 6 s; allow 60 s.
   * Costs 1 credit.
   */
  async categories(options: TraderaCategoriesOptions = {}): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }
}
