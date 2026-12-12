import type { Scavio } from "../client.js";

// Pokémon Center's online stores (4 endpoints). Every option and its doc mirrors the API's own request schema; Scavio
// fetches the public page on request. Stores on every endpoint: us (default, USD), ca (CAD), gb (GBP), au (AUD), nz
// (NZD) and de (EUR, in German, or in English with language en); each is that store's own products, prices and text.
// Prices are in the store's own currency as shown by Pokémon Center: the price it asks now and a higher list price
// where it shows one (list_price, null when none is shown). Savings are never computed. When the store holds visitors
// in a queue, the answer is an uncharged 503: it is thrown at once and the call is not repeated. Every method raises
// the request timeout to POKEMONCENTER_TIMEOUT and never lowers a longer client timeout. Credits: 1 per call; a
// category on the us store 2. Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every method (5 to 20 s is usual, up to about 120 s). */
export const POKEMONCENTER_TIMEOUT = 120_000;

/** 503 means "try again later" (the store is holding visitors in a queue), not in a few seconds. */
const TRY_LATER: readonly number[] = [503];

/** The store: us (default, USD), ca (CAD), gb (GBP), au (AUD), nz (NZD) or de (EUR). */
export type PokemoncenterCountry = "us" | "ca" | "gb" | "au" | "nz" | "de";

/** de (default) or en, for country de only; every other store is in English. */
export type PokemoncenterLanguage = "de" | "en";

/** The store's sorts (default: its own order). */
export type PokemoncenterSort = "relevance" | "price_asc" | "price_desc" | "newest" | "best_selling";

/**
 * The store's own filters, one value each: category, character, type, region, gender and size take a
 * facets[].options[].value of an answer (e.g. { character: "Mr. Mime" }); in_stock, legendary, mythical, starter and
 * fossil take true.
 */
export interface PokemoncenterFilters {
  category?: string;
  character?: string;
  type?: string;
  region?: string;
  gender?: string;
  size?: string;
  in_stock?: boolean;
  legendary?: boolean;
  mythical?: boolean;
  starter?: boolean;
  fossil?: boolean;
  [key: string]: string | boolean | number | undefined;
}

interface PokemoncenterMarketOptions {
  /** The store (default us). Prices come in that store's own currency. */
  country?: PokemoncenterCountry;
  /** de (default) or en, for country de only. */
  language?: PokemoncenterLanguage;
}

interface PokemoncenterGridOptions extends PokemoncenterMarketOptions {
  /** The store's sorts (default: its own order). */
  sort?: PokemoncenterSort;
  /** Page number, 32 items per page (default 1, up to 100). */
  page?: number;
  /** The store's own filters, one value each. A price band goes in min_price / max_price. */
  filters?: PokemoncenterFilters;
  /** Lowest price, in the store's currency. */
  min_price?: number;
  /** Highest price, in the store's currency. */
  max_price?: number;
}

export interface PokemoncenterSearchOptions extends PokemoncenterGridOptions {
  /** Words typed into the store's search box, e.g. pikachu. */
  query: string;
  [key: string]: unknown;
}

/** Send slug or url, not both. */
export interface PokemoncenterCategoryOptions extends PokemoncenterGridOptions {
  /** A category as categories lists it (categories[].slug), e.g. plush, trading-card-game, new-releases. */
  slug?: string;
  /** A category link of the store (categories[].url); its store, filters, sort and page are read from it. */
  url?: string;
  [key: string]: unknown;
}

export interface PokemoncenterCategoriesOptions extends PokemoncenterMarketOptions {
  [key: string]: unknown;
}

/** Send id or url, not both. */
export interface PokemoncenterProductOptions extends PokemoncenterMarketOptions {
  /** items[].id of search or category, the code in a product link, e.g. 72-10815-101. */
  id?: string;
  /** A product link of the store (items[].url); its store is read from it. */
  url?: string;
  [key: string]: unknown;
}

export class PokemoncenterNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/pokemoncenter/${path}`, options, undefined, POKEMONCENTER_TIMEOUT, TRY_LATER);
  }

  /**
   * What the store finds for the words typed: 32 items per page in the store's own order, with its total and how many
   * of them it shows as in stock (in_stock_total). Filters: category, Pokémon (character), type, region, gender, size,
   * legendary, mythical, starter, fossil, in stock and a price band; five sorts. facets are the store's own filters
   * with its counts, and did_you_mean is its own spelling suggestion as it gives it. An uncharged 503 means try again
   * later. Usually takes 5 to 20 s, up to about 120 s. Costs 1 credit.
   */
  async search(options: PokemoncenterSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One category by its slug or link, such as trading card game, plush, new releases or back in stock: 32 items per
   * page with the same totals, filters and sorts as search. A category the store does not have is a charged 404. An
   * uncharged 503 means try again later. Usually takes 5 to 20 s, up to about 120 s. Costs 2 credits on the us store
   * (the default; a category link without a store prefix is the us store), 1 on ca, gb, au, nz and de.
   */
  async category(options: PokemoncenterCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * The store's main menu: its sections and every category link with the slug, filters and sort to send to category;
   * other links (showrooms, single products, collection pages) carry their url only. An uncharged 503 means try again
   * later. Usually takes 5 to 20 s, up to about 120 s. Costs 1 credit.
   */
  async categories(options: PokemoncenterCategoriesOptions = {}): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }

  /**
   * One product by its id or link: price, list price, the store's own availability word (e.g. AVAILABLE,
   * OUT_OF_STOCK, NOT_AVAILABLE; available is true only for AVAILABLE), the quantity limit as shown, release date and
   * pre-order, the store's own flags (new, back in stock, limited edition, limited quantity, final sale), made on
   * demand, and each size or color with its own price and availability. requires_invitation and requires_recaptcha
   * are the site's own flags: the site marks this item as invitation-only / protected checkout; Scavio only reports
   * them. The store gives no unit counts and its pages carry no reviews. A product the store does not have is a charged
   * 404. An uncharged 503 means try again later. Usually takes 5 to 20 s, up to about 120 s. Costs 1 credit.
   */
  async product(options: PokemoncenterProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }
}
