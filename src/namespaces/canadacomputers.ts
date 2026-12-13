import type { Scavio } from "../client.js";

// Canada Computers (Canada Computers & Electronics' own online store, 3 endpoints). Every option and its doc mirrors
// the API's own request schema; Scavio fetches the public page on request. Canada only, prices in CAD; English
// (default) or French. Prices are as shown by Canada Computers to a visitor who is not signed in: the price, the struck
// regular price and the saving it shows. Member deal prices are flagged, never returned. Savings are never computed.
// Every endpoint raises the request timeout to CANADACOMPUTERS_TIMEOUT; a longer client timeout is never lowered.
// Credits: 1 per call. Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every endpoint (usually 2 to 30 s; allow 180 s). */
export const CANADACOMPUTERS_TIMEOUT = 180_000;

/** The store's language: en (default) or fr (French names, descriptions and filter values, prices in CAD). */
export type CanadacomputersLanguage = "en" | "fr";

/** Optional: ca (Canada Computers serves Canada only). */
export type CanadacomputersCountry = "ca";

/**
 * One of best_match, best_selling, best_rating, price_asc, price_desc, most_reviews (default best_match): the sorts of
 * Canada Computers' own sort menu.
 */
export type CanadacomputersSort =
  | "best_match"
  | "best_selling"
  | "best_rating"
  | "price_asc"
  | "price_desc"
  | "most_reviews";

/** The listing options search and category share. */
export interface CanadacomputersListingOptions {
  /** Page number (default 1, up to 500); 12 items a page. */
  page?: number;
  /**
   * One of best_match, best_selling, best_rating, price_asc, price_desc, most_reviews (default best_match): the sorts
   * of Canada Computers' own sort menu.
   */
  sort?: CanadacomputersSort;
  /**
   * Up to 8 filter ids as facets[].values[].id gives them (a list or comma-separated), e.g. brand=ASUS,
   * currentOffers=On Sale, customerReviews=4 & Up or stockAvailability=Ottawa|OD (in stock at that store). Several
   * values of one facet match any of them.
   */
  filters?: string[] | string;
  /** Lowest price in CAD (Canada Computers' own price filter). */
  price_min?: number;
  /** Highest price in CAD (Canada Computers' own price filter). */
  price_max?: number;
  /** The store's language: en (default) or fr (French names, descriptions and filter values, prices in CAD). */
  language?: CanadacomputersLanguage;
  /** Optional: ca (Canada Computers serves Canada only). */
  country?: CanadacomputersCountry;
}

export interface CanadacomputersSearchOptions extends CanadacomputersListingOptions {
  /** Search words, as typed in Canada Computers' own store search (e.g. rtx 5070, nvme ssd, ryzen 7 9800x3d, 27 inch 1440p). */
  query: string;
  /**
   * Narrow to a category: a categories[].value from a search answer (e.g. "Graphics Cards|914" or "Graphics
   * Cards|914>Desktop Graphics Cards|915").
   */
  category?: string;
  [key: string]: unknown;
}

export interface CanadacomputersCategoryOptions extends CanadacomputersListingOptions {
  /**
   * A category id as categories[].id, subcategories[].id or breadcrumb[].id gives it (e.g. 914 for graphics cards,
   * 1291 for internal SSDs) or a Canada Computers category link such as
   * https://www.canadacomputers.com/en/914/graphics-cards (the language is read from the link).
   */
  category: string;
  [key: string]: unknown;
}

/** Send url or id. */
export interface CanadacomputersProductOptions {
  /**
   * A Canada Computers product link as items[].url gives it (the language is read from the link), e.g.
   * https://www.canadacomputers.com/en/powered-by-nvidia/268300/asus-prime-geforce-rtx-5070-12gb-gddr7-graphics-card-prime-rtx5070-12g.html.
   * Send url or id.
   */
  url?: string;
  /**
   * A Canada Computers product id as items[].id gives it (the number in its product links), looked up in the store of
   * language.
   */
  id?: string | number;
  /** The store's language: en (default) or fr (French names, descriptions and filter values, prices in CAD). */
  language?: CanadacomputersLanguage;
  /** Optional: ca (Canada Computers serves Canada only). */
  country?: CanadacomputersCountry;
  [key: string]: unknown;
}

export class CanadacomputersNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/canadacomputers/${path}`, options, undefined, CANADACOMPUTERS_TIMEOUT);
  }

  /**
   * One page of 12 items of Canada Computers' own store search for some words, in its best match order or by best
   * selling, rating, price or review count, narrowed by its own filters (brand, current offers such as on sale,
   * clearance or open box, in stock at a given store, rating, specs), a price range or a category, with Canada
   * Computers' total and page count, every filter with its counts, the categories of the results and price-band
   * counts. Each item has its id, item code, name, link, price, struck regular price and saving as shown, in-store
   * reduction, clearance, open box and member deal flags, promotion text, coupon, rating and the online and in-store
   * availability messages as shown. Several values of one filter match any of them. Words Canada Computers matches
   * nothing for answer no_match true with no items. Usually 2 to 30 s; allow 180 s. Costs 1 credit.
   */
  async search(options: CanadacomputersSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One page of 12 items of a Canada Computers store category (e.g. 914 graphics cards, 1291 internal SSDs) by its id
   * or link, in the same sorts, filters and price range as search, with Canada Computers' total and page count, every
   * filter with its counts, the category path and its subcategories with counts; the same item fields as search. A
   * category link carries its language; a language that differs from the link's is refused. An unknown category is a
   * charged 404. Usually 2 to 30 s; allow 180 s. Costs 1 credit.
   */
  async category(options: CanadacomputersCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * One Canada Computers product page by its link or id: name, item code, part number, GTIN, brand, category path,
   * price and the saving and sale end the page shows, clearance badge, member deal badge (its member price is not
   * returned), open box status and the open box or new listing of the same item, stock state, delivery status, units
   * online and at each of its stores (store, code, province, address, today's and tomorrow's hours; units exactly as
   * shown, capped figures such as 10+ kept as shown), rating with its star distribution, protection plans with prices,
   * return and warranty periods, specs and images. Review texts are not returned. An unknown id is a charged 404.
   * Usually 2 to 30 s; allow 180 s. Costs 1 credit.
   */
  async product(options: CanadacomputersProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }
}
