import type { Scavio } from "../client.js";

// Lenovo (lenovo.com country shops and the US outlet, 3 endpoints). Every option and its doc mirrors the API's own
// request schema; Scavio fetches the public page on request. Laptops, desktops, workstations, tablets, displays,
// accessories and software. Shops: us, ca (en, fr), gb, ie, de, at, ch (de, fr, en), fr, be (fr, nl), nl, it, es, pt,
// fi, dk, se, no, au, nz, in, sg, my, ph, th (th, en), hk (zh, en), tw, jp, kr, br, mx, ar, cl, co, pe; default us,
// each in its own language and currency. shop outlet is Lenovo's US outlet (country us). Prices are as shown by Lenovo
// in the shop's currency: the price it shows now, its list price, its own savings figures and the eCoupon it names.
// Scavio never computes a saving; member and sign-in prices are never returned. Every method raises the request
// timeout to LENOVO_TIMEOUT and never lowers a longer client timeout. Credits: 1 per call. Failed calls and refused
// inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every method (2 to 6 s is usual, product 5 to 12 s; allow 60 s). */
export const LENOVO_TIMEOUT = 60_000;

/**
 * The shop's country: us (default), ca, gb, ie, de, at, ch, fr, be, nl, it, es, pt, fi, dk, se, no, au, nz, in, sg,
 * my, ph, th, hk, tw, jp, kr, br, mx, ar, cl, co or pe. Prices come in that shop's currency.
 */
export type LenovoCountry =
  | "us"
  | "ca"
  | "gb"
  | "ie"
  | "de"
  | "at"
  | "ch"
  | "fr"
  | "be"
  | "nl"
  | "it"
  | "es"
  | "pt"
  | "fi"
  | "dk"
  | "se"
  | "no"
  | "au"
  | "nz"
  | "in"
  | "sg"
  | "my"
  | "ph"
  | "th"
  | "hk"
  | "tw"
  | "jp"
  | "kr"
  | "br"
  | "mx"
  | "ar"
  | "cl"
  | "co"
  | "pe";

/**
 * The shop's language where it has several: ca en (default) or fr; ch de (default), fr or en; be fr (default) or nl;
 * th th (default) or en; hk zh (default) or en. Every other country has one.
 */
export type LenovoLanguage = "en" | "fr" | "de" | "nl" | "th" | "zh";

/** main (default) or outlet: Lenovo's US outlet (country us). */
export type LenovoShop = "main" | "outlet";

/** search: the site's own sorts (default recommended). */
export type LenovoSort = "recommended" | "price_asc" | "price_desc" | "best_selling" | "newest";

/**
 * The site's own filters: {facet id: value or [values]} from facets[].id and facets[].options[].value of an answer,
 * e.g. { lengs_US_Memory_facet_704: "32 GB" }; several values of one facet match any of them (up to 10, up to 8
 * facets). Facet ids differ by shop.
 */
export type LenovoFilters = Record<string, string | string[]>;

export interface LenovoSearchOptions {
  /** Words typed into Lenovo's search box, or a product code, e.g. thinkpad. */
  query: string;
  /** us (default), ca, gb, ie, de, at, ch, fr, be, nl, it, es, pt, fi, dk, se, no, au, nz, in, sg, my, ph, th, hk, tw, jp, kr, br, mx, ar, cl, co or pe. */
  country?: LenovoCountry;
  /** ca en (default) or fr; ch de (default), fr or en; be fr (default) or nl; th th (default) or en; hk zh (default) or en. */
  language?: LenovoLanguage;
  /** main (default) or outlet: Lenovo's US outlet (country us), one row per unit with its condition. */
  shop?: LenovoShop;
  /** recommended (default), price_asc, price_desc, best_selling or newest. */
  sort?: LenovoSort;
  /** The site's own filters: facets[].id to a facets[].options[].value or a list of them, as returned. */
  filters?: LenovoFilters;
  /** The page of results (default 1, up to 100). */
  page?: number;
  /** Results per page, 1 to 60 (default 20, as on Lenovo's own page). */
  page_size?: number;
  [key: string]: unknown;
}

/** Send id or url. */
export interface LenovoProductOptions {
  /** Lenovo's product code: items[].id of search (a model, a configurable model, an accessory, an outlet item or a series code), e.g. "83KT001TUS". */
  id?: string;
  /** A product link on a Lenovo shop served here, e.g. https://www.lenovo.com/us/en/p/laptops/ideapad/ideapad-2-in-1-series/lenovo-ideapad-5-2-in-1-gen-10-14-inch-amd/83kt001tus; its shop is read from it. */
  url?: string;
  /** us (default) or another shop's country. Prices come in that shop's currency. */
  country?: LenovoCountry;
  /** ca en (default) or fr; ch de (default), fr or en; be fr (default) or nl; th th (default) or en; hk zh (default) or en. */
  language?: LenovoLanguage;
  /** main (default) or outlet: Lenovo's US outlet (country us). */
  shop?: LenovoShop;
  [key: string]: unknown;
}

/** Suggestions come from the main shop of each country. */
export interface LenovoSuggestionsOptions {
  /** The words typed so far (2 characters or more), e.g. thinkpad x1. */
  query: string;
  /** us (default) or another shop's country. */
  country?: LenovoCountry;
  /** ca en (default) or fr; ch de (default), fr or en; be fr (default) or nl; th th (default) or en; hk zh (default) or en. */
  language?: LenovoLanguage;
  [key: string]: unknown;
}

export class LenovoNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/lenovo/${path}`, options, undefined, LENOVO_TIMEOUT);
  }

  /**
   * What Lenovo's own shop finds for the words typed: laptops, desktops, workstations, tablets, displays, accessories
   * and software. Up to 60 rows a page with the site's total, the price as shown, the list price and Lenovo's own
   * savings and eCoupon figures, the status and delivery text it shows, key specs, flags and the star rating with its
   * review count; the site's filters with counts (memory, screen size, processor, storage, price, brand, graphics,
   * product type, availability and more) and its five sorts. shop outlet searches Lenovo's US outlet (one row per
   * unit, with its condition). Usually takes 2 to 6 s; allow 60 s. Costs 1 credit.
   */
  async search(options: LenovoSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One Lenovo product by its code or link: every field of a search row plus the spec tables of its product page, its
   * breadcrumbs, the series name and the offer the page declares; outlet items come with their serial number and
   * condition. Some configurable models are not listed by Lenovo's search: by link they answer from their product
   * page alone (no savings, eCoupon, stock code or delivery text), by id they are a charged 404. A product the shop
   * does not have is a charged 404. Usually takes 5 to 12 s; allow 60 s. Costs 1 credit.
   */
  async product(options: LenovoProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * What Lenovo's search box suggests for the words typed so far: the search words it completes and the products it
   * suggests, each with its code, link, image, the price text it shows (flagged when it is a starting price) and the
   * star rating with its review count. Suggestions come from the main shop of each country (not the outlet). Usually
   * takes 2 to 6 s; allow 60 s. Costs 1 credit.
   */
  async suggestions(options: LenovoSuggestionsOptions): Promise<Record<string, unknown>> {
    return this.post("suggestions", options);
  }
}
