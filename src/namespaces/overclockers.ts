import type { Scavio } from "../client.js";

// Overclockers UK (www.overclockers.co.uk, 5 endpoints). Every option and its doc mirrors the API's own request schema;
// Scavio fetches the public page on request. Graphics cards, processors, motherboards, memory, storage, gaming PCs,
// laptops, monitors, peripherals, cooling and networking. Store: Overclockers UK, www.overclockers.co.uk (United
// Kingdom, GBP including VAT); there is no country option. Prices are as shown by Overclockers UK in GBP including VAT:
// the price it asks now and the price it shows struck through next to it, with its own badges (e.g. Save 2%, Offer,
// B Grade). Scavio never computes a saving. availability is the store's own stock line (In Stock, Pre Order, Built To
// Order, Out of Stock); the store shows no unit counts. Every method raises the request timeout to OVERCLOCKERS_TIMEOUT
// and never lowers a longer client timeout. Credits: 1 per call. Failed calls and refused inputs are not charged; a
// not-found is charged.

/** Minimum request timeout (ms) for every method (2 to 8 s is usual; allow 60 s). */
export const OVERCLOCKERS_TIMEOUT = 60_000;

/** search and category: the store's own sorts (default relevance). */
export type OverclockersSort =
  | "relevance"
  | "best_rated"
  | "name_asc"
  | "name_desc"
  | "price_asc"
  | "price_desc"
  | "newest"
  | "best_selling";

/** One refinement value, or a list of them. */
export type OverclockersFilterValue = string | number | boolean | Array<string | number | boolean>;

/** The refinements and paging search and category share. */
export interface OverclockersListingOptions {
  /**
   * The store's refinements: facet id to one value or a list (facets[].id and facets[].values[].value of an answer),
   * e.g. { brand: ["ASUS", "Western Digital"], availabilityStatus: "in-stock" }; up to 6 facets and 10 values each.
   * Several values of one facet widen it, several facets narrow it, as on the store; a value the store did not apply
   * comes back in unmatched_filters.
   */
  filters?: Record<string, OverclockersFilterValue>;
  /** Lowest price in GBP (incl. VAT). */
  price_min?: number;
  /** Highest price in GBP (incl. VAT). */
  price_max?: number;
  /** A promotion id: a value of the promotion facet of an answer, e.g. "0077". */
  promotion?: string;
  /** relevance (default), best_rated, name_asc, name_desc, price_asc, price_desc, newest or best_selling. */
  sort?: OverclockersSort;
  /** The page of results, 40 a page (default 1, up to 100). */
  page?: number;
}

export interface OverclockersSearchOptions extends OverclockersListingOptions {
  /** Words typed into the Overclockers UK search box, e.g. rtx 5070. */
  query: string;
  [key: string]: unknown;
}

/** Send path or url. */
export interface OverclockersCategoryOptions extends OverclockersListingOptions {
  /** A listing on Overclockers UK as a path: categories[].path of the categories endpoint or subcategories[].path of an answer, e.g. "pc-components/graphics-cards", "deals/flash-deals" or "monitors/refurbished-monitors". */
  path?: string;
  /** A listing link on Overclockers UK, e.g. https://www.overclockers.co.uk/deals/bundle-deals. */
  url?: string;
  /** Words to narrow the listing with, as the store's search category links do, e.g. rtx 5070. */
  query?: string;
  [key: string]: unknown;
}

/** Send id or url. */
export interface OverclockersProductOptions {
  /** The store's product code: items[].id of search or category, or products[].id of suggestions, e.g. "GRA-MSI-04633". */
  id?: string;
  /** A product link on Overclockers UK, e.g. https://www.overclockers.co.uk/msi-geforce-rtx-5070-ventus-2x-oc-12gb-gddr7-pci-express-graphics-card/GRA-MSI-04633.html. */
  url?: string;
  [key: string]: unknown;
}

export interface OverclockersSuggestionsOptions {
  /** The first letters or words of a search, as typed into the store's search box, e.g. rtx. */
  query: string;
  [key: string]: unknown;
}

export interface OverclockersCategoriesOptions {
  [key: string]: unknown;
}

export class OverclockersNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/overclockers/${path}`, options, undefined, OVERCLOCKERS_TIMEOUT);
  }

  /**
   * What the Overclockers UK search finds for the words typed: graphics cards, processors, motherboards, memory,
   * storage, gaming PCs, laptops, monitors, peripherals, cooling and networking. 40 rows a page with the store's
   * total, the price as shown, the struck-through price, the stock line, the star average and review count, brand,
   * category path and badges; the store's refinements (brand, availability, rating, labels, specifications), a price
   * range, promotions and the store's eight sorts. Usually takes 2 to 8 s; allow 60 s. Costs 1 credit.
   */
  async search(options: OverclockersSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One listing of Overclockers UK by its path or link: a category (e.g. graphics cards, gaming PCs, gaming
   * monitors), a deals listing (flash deals, bundle deals, per-category deals), clearance or a refurbished section.
   * The same rows as search, the refinements for the listing with the ones applied, a price range, promotions, its
   * sub-categories with their counts, its sorts and paging. A path the store does not have, or a menu entry that is a
   * landing page rather than a product listing, is a charged 404. Usually takes 2 to 8 s; allow 60 s. Costs 1 credit.
   */
  async category(options: OverclockersCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * One Overclockers UK product by its code or link: the price as shown, the struck-through price, badges, the stock
   * line, where the store sells it, the delivery date it shows and its standard delivery price and transit days, EAN
   * and manufacturer part number, brand, category path, star average and review count, its full specification table,
   * images and, for a configurable bundle, the part selected by default in each section. Review texts are not
   * returned. A product the store does not have is a charged 404. Usually takes 2 to 8 s; allow 60 s. Costs 1 credit.
   */
  async product(options: OverclockersProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * What the Overclockers UK search box suggests as words are typed, in its own order: suggested searches, products
   * with their codes and links, categories with their paths, and the store's popular searches. Usually takes 2 to 8 s;
   * allow 60 s. Costs 1 credit.
   */
  async suggestions(options: OverclockersSuggestionsOptions): Promise<Record<string, unknown>> {
    return this.post("suggestions", options);
  }

  /**
   * The Overclockers UK menu: departments (PC systems, laptops, PC components, peripherals, monitors, cooling,
   * networking, deals, clearance and more), their categories and sub-categories, each with the path to send to
   * category. Deals, clearance and refurbished sections are listings too; a few menu entries are landing pages rather
   * than product listings and category answers those with a not-found. Usually takes 2 to 8 s; allow 60 s. Costs 1
   * credit.
   */
  async categories(options: OverclockersCategoriesOptions = {}): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }
}
