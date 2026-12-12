import type { Scavio } from "../client.js";

// MSI Store (us-store.msi.com, MSI's own US store, 6 endpoints). Every option and its doc mirrors the API's own request
// schema; Scavio fetches the public page on request. Laptops, desktops, monitors, graphics cards, motherboards,
// components and gaming gear. Store: the MSI store, us-store.msi.com (United States, USD); there is no country option.
// Prices are as shown by the MSI store in USD: the price it asks now, the price it shows struck through next to it, its
// offer text and its own discount figure. Scavio never computes a saving. available is true when the store shows its
// buy button for the item and false when it shows its notify-me button in its place. Every method raises the request
// timeout to MSI_TIMEOUT and never lowers a longer client timeout. Credits: 1 per call. Failed calls and refused
// inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every method (1 to 5 s is usual, up to about 15 s for 100 rows a page; allow 60 s). */
export const MSI_TIMEOUT = 60_000;

/** search and category: the store's own sorts (default relevance). */
export type MsiSort =
  | "relevance"
  | "name_asc"
  | "name_desc"
  | "price_asc"
  | "price_desc"
  | "rating_desc"
  | "rating_asc"
  | "model_asc"
  | "model_desc";

export interface MsiSearchOptions {
  /** Words typed into the MSI store's search box (a model name works best, e.g. MAG 271QPX). */
  query: string;
  /** relevance (default), name_asc, name_desc, price_asc, price_desc, rating_desc, rating_asc, model_asc or model_desc. */
  sort?: MsiSort;
  /** The page of results (default 1, up to 200). */
  page?: number;
  /** Results per page, 1 to 100 (default 12, as on the store's own page). */
  page_size?: number;
  [key: string]: unknown;
}

/** Send path or url. */
export interface MsiCategoryOptions {
  /** A listing on the MSI store as a path: categories[].path of the categories endpoint, e.g. "Laptops/Gaming-Series/Stealth-GS-Series" or "Sale/Refurbished/Certified-NB". */
  path?: string;
  /** A listing link on the MSI store, e.g. https://us-store.msi.com/Sale/LAST-CHANCE-CLEARANCE/Laptop-Deals. */
  url?: string;
  /** The store's filter ids from facets[].options[].id of a category answer, e.g. ["158"] (up to 20); an id the store did not apply comes back in unmatched_filters. */
  filters?: Array<string | number>;
  /** relevance (default), name_asc, name_desc, price_asc, price_desc, rating_desc, rating_asc, model_asc or model_desc. */
  sort?: MsiSort;
  /** The page of results (default 1, up to 200). */
  page?: number;
  /** Results per page, 1 to 60 (default 12, as on the store's own page). */
  page_size?: number;
  [key: string]: unknown;
}

/** Send id or url. */
export interface MsiProductOptions {
  /** The store's product id: items[].id of search or category, or suggestions[].id, e.g. "2134" (the SKU_2134 form is read too). */
  id?: string | number;
  /** A product link on the MSI store, e.g. https://us-store.msi.com/MAG-271QPX-QD-OLED. */
  url?: string;
  [key: string]: unknown;
}

export interface MsiReviewsOptions {
  /** The store's product id (items[].id of search or category, product.id of product), e.g. "2134". */
  id: string | number;
  /** The page of reviews, 3 a page (default 1, up to 200). */
  page?: number;
  [key: string]: unknown;
}

export interface MsiSuggestionsOptions {
  /** The first letters or words of a product name, as typed into the store's search box, e.g. stealth. */
  query: string;
  [key: string]: unknown;
}

export interface MsiCategoriesOptions {
  [key: string]: unknown;
}

export class MsiNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/msi/${path}`, options, undefined, MSI_TIMEOUT);
  }

  /**
   * What the MSI store's own search finds for the words typed: laptops, desktops, monitors, graphics cards,
   * motherboards, components, gaming gear and their accessories. Up to 100 rows a page with the store's total, the
   * price as shown, the struck-through price and offer text, the store's discount figure, whether the store offers the
   * item for purchase now, its category path and key points; the store's nine sorts. The store's search matches words
   * in product names, so accessories often come first: category lists a product line with the store's filters.
   * Usually takes 1 to 5 s (up to about 15 s for 100 rows a page); allow 60 s. Costs 1 credit.
   */
  async search(options: MsiSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One listing of the MSI store by its path or link: a product line or series (e.g. Stealth GS gaming laptops, MAG
   * gaming monitors, AMD B850 motherboards), or a deals listing (promotions, last chance clearance, certified
   * refurbished). The same rows as search, the store's filters for the listing (processor, graphics, memory, storage,
   * screen size and more) with the ones applied, its sorts and paging. A path the store does not have, or a menu
   * landing page that is not a listing, is a charged 404. Usually takes 1 to 5 s (up to about 15 s for 100 rows a
   * page); allow 60 s. Costs 1 credit.
   */
  async category(options: MsiCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * One MSI store product by its id or link: the price as shown, the struck-through price and offer text, the store's
   * discount figure, whether the store offers it for purchase now and its stock line, category path, model number and
   * condition (new or certified refurbished), warranty, key points, the options the store offers with it (bundles with
   * the add-on price of each choice, included offers), its full specification table and images. A product the store
   * does not have is a charged 404. Usually takes 1 to 5 s (up to about 15 s for 100 rows a page); allow 60 s. Costs
   * 1 credit.
   */
  async product(options: MsiProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * The reviews the MSI store shows for one product, 3 a page, newest first: its overall star average and review
   * count, the count per star, the average per aspect (performance, feature, value, reliability), and each review's
   * stars, title, text, date, use answers and aspect stars. Reviewer names are not returned. The store answers a
   * product id it does not have with the same empty panel as a product without reviews: check the id with product
   * when it matters. Usually takes 1 to 5 s (up to about 15 s for 100 rows a page); allow 60 s. Costs 1 credit.
   */
  async reviews(options: MsiReviewsOptions): Promise<Record<string, unknown>> {
    return this.post("reviews", options);
  }

  /**
   * The products the MSI store suggests as words are typed into its search box (up to 5), in its own order, each with
   * its id, name and link; id is null for a suggestion that links to a listing rather than a product. Usually takes 1
   * to 5 s (up to about 15 s for 100 rows a page); allow 60 s. Costs 1 credit.
   */
  async suggestions(options: MsiSuggestionsOptions): Promise<Record<string, unknown>> {
    return this.post("suggestions", options);
  }

  /**
   * The MSI store's own menu: groups (laptops, desktops, monitors, graphics cards, motherboards, components, gaming
   * gear, EV solutions, sales), their product lines and series, each with the path to send to category. The sales
   * group holds the store's promotions, last chance clearance and certified refurbished listings; a few entries are
   * landing pages rather than listings and category answers those with a not-found. Usually takes 1 to 5 s (up to
   * about 15 s for 100 rows a page); allow 60 s. Costs 1 credit.
   */
  async categories(options: MsiCategoriesOptions = {}): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }
}
