import type { Scavio } from "../client.js";

// lululemon (shop.lululemon.com, and www.lululemon.com.au for Australia, 4 endpoints). Every option and its doc mirrors
// the API's own request schema; Scavio fetches the public page on request. Yoga and running clothing, leggings, shoes
// and bags. Markets: us (en), ca (en or fr), au (en), each in its own currency; the first language is the default. A
// link's market is read from it. Search takes words, a sort and a page only: there are no search filters. Prices are as
// shown by lululemon in the market's currency: the price it asks now and the higher list price it shows next to a sale
// price, such as a We Made Too Much markdown. Savings are never computed. Every method raises the request timeout to
// LULULEMON_TIMEOUT and never lowers a longer client timeout. Credits: 1 per call. Failed calls and refused inputs are
// not charged; a not-found is charged.

/** Minimum request timeout (ms) for every method (usually 2 to 12 s; allow 60 s). */
export const LULULEMON_TIMEOUT = 60_000;

/** The store's market: us (default), ca or au. Prices come in that market's currency (USD, CAD, AUD). */
export type LululemonCountry = "us" | "ca" | "au";

/** The store's language: us (en), ca (en or fr), au (en); the first is the default. */
export type LululemonLanguage = "en" | "fr";

/** featured (default: the site's own order, relevance for search), new_arrivals, top_rated, price_desc or price_asc. */
export type LululemonSort = "featured" | "new_arrivals" | "top_rated" | "price_desc" | "price_asc";

export interface LululemonSearchOptions {
  /** Words to look for, as a shopper types them in the site's search box. */
  query: string;
  /** us (default), ca or au. */
  country?: LululemonCountry;
  /** us en; ca en (default) or fr; au en. */
  language?: LululemonLanguage;
  /** One of featured, new_arrivals, top_rated, price_desc, price_asc (default featured: relevance for search). */
  sort?: LululemonSort;
  /** Page number, 1 to 50 (default 1). */
  page?: number;
  [key: string]: unknown;
}

/** Send id or url. */
export interface LululemonCategoryOptions {
  /**
   * A listing id as categories, facets or breadcrumbs give it: the name and the id of a listing link, e.g.
   * "women-leggings/n1udsq".
   */
  id?: string;
  /** A listing link, e.g. https://shop.lululemon.com/c/women-leggings/n1udsq; its market, sort and page are read from it. */
  url?: string;
  /** us (default), ca or au. */
  country?: LululemonCountry;
  /** us en; ca en (default) or fr; au en. */
  language?: LululemonLanguage;
  /** One of featured, new_arrivals, top_rated, price_desc, price_asc (default featured: the site's own order). */
  sort?: LululemonSort;
  /** Page number, 1 to 50 (default 1). */
  page?: number;
  [key: string]: unknown;
}

/** Send id or url. */
export interface LululemonProductOptions {
  /** items[].id of search or category, the last part of a product link, e.g. "i4goprzy85". */
  id?: string;
  /** A product link, e.g. https://shop.lululemon.com/p/align-pant-2/i4goprzy85; its market is read from it. */
  url?: string;
  /** us (default), ca or au. */
  country?: LululemonCountry;
  /** us en; ca en (default) or fr; au en. */
  language?: LululemonLanguage;
  [key: string]: unknown;
}

export interface LululemonCategoriesOptions {
  /** us (default), ca or au. */
  country?: LululemonCountry;
  /** us en; ca en (default) or fr; au en. */
  language?: LululemonLanguage;
  [key: string]: unknown;
}

export class LululemonNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/lululemon/${path}`, options, undefined, LULULEMON_TIMEOUT);
  }

  /**
   * Products of lululemon (shop.lululemon.com, its yoga and running clothing, leggings, shoes and bags) for the words
   * you send, as its own search shows them: 20 a page in the site's order or one of its sorts, with the site's total
   * and its spelling correction (both on page 1 only). No matching products is an answer with total 0. Usually 2 to
   * 12 s; allow 60 s. Costs 1 credit.
   */
  async search(options: LululemonSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One listing of lululemon by its id or link, such as women's leggings, men's clothes, bags or We Made Too Much: 40
   * items a page in the site's order or one of its sorts, the site's total, its refinements with counts (size, color,
   * collection, activity, fabric and more; each option is a listing id of its own) and breadcrumbs. A listing the
   * store does not have is a charged 404. Usually 2 to 12 s; allow 60 s. Costs 1 credit.
   */
  async category(options: LululemonCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * One product of lululemon by its id or link: name, category, the price asked now and the list price during a sale,
   * every size x color with its own price, final-sale flag and the site's own online availability (available, only a
   * few left; no unit counts), colors with images, materials and care, fabric and fit text, other lengths, the rating
   * summary with its fit rating, and the first reviews the page shows (rating, title, text, date, verified buyer, size
   * bought and fit; never reviewer names). A members' early-access price is a flag only. A product the store does not
   * have is a charged 404. Usually 2 to 12 s; allow 60 s. Costs 1 credit.
   */
  async product(options: LululemonProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * The main menu of lululemon: its sections (new and featured, women, men, accessories, We Made Too Much, gifts) and
   * every listing link with the id to send to category. Usually 2 to 12 s; allow 60 s. Costs 1 credit.
   */
  async categories(options: LululemonCategoriesOptions = {}): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }
}
