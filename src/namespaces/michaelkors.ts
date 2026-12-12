import type { Scavio } from "../client.js";

// Michael Kors (michaelkors.com and its country shops, 3 endpoints). Every option and its doc mirrors the API's own
// request schema; Scavio fetches the public page on request. Handbags, wallets, watches, jewelry, shoes, clothing and
// outlet items. Shops: us (en, es), ca (en, fr), gb, de, fr; default us, each in its own language and currency;
// category is served on the us and ca shops only. Prices are as shown by Michael Kors in the shop's currency: the price
// it shows now (a range when colors or sizes differ), the price it shows struck through, its own discount text and its
// offer callouts. Scavio never computes a saving. Every method raises the request timeout to MICHAELKORS_TIMEOUT and
// never lowers a longer client timeout. Credits: 1 per call. Failed calls and refused inputs are not charged; a
// not-found is charged. Not the michaels namespace (Michaels craft stores).

/** Minimum request timeout (ms) for every method (usually 2 to 10 s, the gb, de and fr shops up to 20 s; allow 60 s). */
export const MICHAELKORS_TIMEOUT = 60_000;

/** The shop's country: us (en, es), ca (en, fr), gb, de, fr (default us). Prices come in that shop's currency (USD, CAD, GBP, EUR). */
export type MichaelkorsCountry = "us" | "ca" | "gb" | "de" | "fr";

/** The shop's language where it has several: us en (default) or es; ca en (default) or fr. gb is en, de is de, fr is fr. */
export type MichaelkorsLanguage = "en" | "es" | "fr" | "de";

/**
 * search and category: one of these where the shop offers it (default relevance, the site's own order): us and ca
 * offer featured, new_arrivals, price_asc, price_desc, top_rated; de and fr best_matches, featured, new_arrivals,
 * price_asc, price_desc; gb best_matches, featured, price_asc, price_desc. sorts in an answer lists them.
 */
export type MichaelkorsSort =
  | "relevance"
  | "best_matches"
  | "featured"
  | "new_arrivals"
  | "price_asc"
  | "price_desc"
  | "top_rated";

/**
 * The site's own filters: {facet id: value or [values]} from facets[].id and facets[].options[].value of an answer
 * (e.g. color_family_label, gender, refinement_gift_category, refinementSize, refinement_bag_group), e.g.
 * { color_family_label: "Black" }; up to 6 facets and 10 values each. Several values of one facet match any of them;
 * a value the site did not apply comes back in unmatched_filters.
 */
export type MichaelkorsFilters = Record<string, string | string[]>;

/** The filters, sorts and paging search and category share. */
export interface MichaelkorsListingOptions {
  /** relevance (default), best_matches, featured, new_arrivals, price_asc, price_desc or top_rated, where the shop offers it. */
  sort?: MichaelkorsSort;
  /** The site's own filters: facets[].id to a facets[].options[].value or a list of them, as returned. */
  filters?: MichaelkorsFilters;
  /** Lowest price, in the shop's currency. */
  price_min?: number;
  /** Highest price, in the shop's currency. */
  price_max?: number;
  /** The page of results (default 1, up to 100). */
  page?: number;
  /** Results per page, 1 to 48 (default 12, as on the site's own page). */
  page_size?: number;
}

export interface MichaelkorsSearchOptions extends MichaelkorsListingOptions {
  /** Words typed into the site's search box, e.g. crossbody. */
  query: string;
  /** us (default), ca, gb, de or fr. Prices come in that shop's currency. */
  country?: MichaelkorsCountry;
  /** us en (default) or es; ca en (default) or fr. */
  language?: MichaelkorsLanguage;
  [key: string]: unknown;
}

/** Send id or url. Served on the us and ca shops only; for gb, de and fr use search. */
export interface MichaelkorsCategoryOptions extends MichaelkorsListingOptions {
  /** A category id as the site names it: category_id of an earlier category answer, e.g. "womens-crossbody-bags" (the same ids serve the us and ca shops in every language). Use id for us es, ca en and ca fr. */
  id?: string;
  /** A category link on www.michaelkors.com (the us shop in English), e.g. https://www.michaelkors.com/outlet/handbags/totes/ or https://www.michaelkors.com/sale/. */
  url?: string;
  /** us (default) or ca. Prices come in that shop's currency (USD, CAD). */
  country?: "us" | "ca";
  /** us en (default) or es; ca en (default) or fr. */
  language?: "en" | "es" | "fr";
  [key: string]: unknown;
}

/** Send id or url. */
export interface MichaelkorsProductOptions {
  /** Michael Kors' product id: items[].id of search or category (style and color, e.g. "35S5SV6T7B_1596"), a style id ("35S5SV6T7B") or a variant id. */
  id?: string;
  /** A product link on a Michael Kors shop served here, e.g. https://www.michaelkors.com/voyager-large-color-block-signature-logo-tote-bag/35S5SV6T7B.html; its country, language and selected color are read from it. */
  url?: string;
  /** A color id from colors[].id of an answer, e.g. "2615". */
  color?: string;
  /** A size id from sizes[].id of an answer, e.g. "7_dot_5" (a shoe size such as 7.5 is accepted too). */
  size?: string;
  /** us (default), ca, gb, de or fr. Prices come in that shop's currency. */
  country?: MichaelkorsCountry;
  /** us en (default) or es; ca en (default) or fr. */
  language?: MichaelkorsLanguage;
  [key: string]: unknown;
}

export class MichaelkorsNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/michaelkors/${path}`, options, undefined, MICHAELKORS_TIMEOUT);
  }

  /**
   * What Michael Kors' own shop finds for the words typed: handbags, wallets, watches, jewelry, shoes, clothing and
   * outlet items. Up to 48 rows a page with the site's total, the price as shown, the struck-through price, the site's
   * discount text and offer callouts, the line it names (Collection, MICHAEL Michael Kors, Outlet) and the other colors
   * of each style; the site's filters with counts (color, category, size, gender, bag group and more) and its sorts.
   * Usually 2 to 10 s (the gb, de and fr shops up to 20 s); allow 60 s. Costs 1 credit.
   */
  async search(options: MichaelkorsSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One category of a Michael Kors shop by its link or id (e.g. women's crossbody bags, outlet totes, sale, men's
   * watches): the same rows, filters and sorts as search, with the category's id and title. Shops: us (en, es) and ca
   * (en, fr), default us in English; a link is read on the us shop in English and an id on any of these. For gb, de and
   * fr use search. A category the shop does not have is a charged 404. Usually 2 to 10 s (the gb, de and fr shops up
   * to 20 s); allow 60 s. Costs 1 credit.
   */
  async category(options: MichaelkorsCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * One Michael Kors product by its id or link: name, the line it belongs to, UPC (once a variant is picked), the price
   * as shown, the struck-through price and the site's discount figure, availability flags and messages, every color and
   * size with the site's selectable and in-stock flags, the offer callouts, the item's details (materials,
   * measurements), pictures and the review rating with its count. Send color and size to pick one variant. A product
   * the shop does not have is a charged 404. Usually 2 to 10 s (the gb, de and fr shops up to 20 s); allow 60 s. Costs
   * 1 credit.
   */
  async product(options: MichaelkorsProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }
}
