import type { Scavio } from "../client.js";

// Jellycat (six Jellycat stores, 6 endpoints). Every option and its doc mirrors the API's own request schema; Scavio
// fetches the public page on request. Soft toys and plush (Bashful bunnies, bears, dragons), Amuseables, baby toys,
// bags, books and gifts. Six Jellycat stores are served: us (US and Canada, USD), gb (GBP), eu (EUR, English), de, fr
// (EUR) and kr (KRW), each in its own language; product ids differ between the stores. Prices are as shown by Jellycat
// in the store's currency: the price or the price range across sizes, and the store's own struck-through and
// recommended prices when it shows them. Scavio never computes a saving. Every method raises the request timeout to
// JELLYCAT_TIMEOUT and never lowers a longer client timeout. Credits: 1 per call. Failed calls and refused inputs are
// not charged; a not-found is charged. Not the jcpenney namespace.

/** Minimum request timeout (ms) for every method (usually 2 to 8 s; allow 60 s). */
export const JELLYCAT_TIMEOUT = 60_000;

/**
 * The Jellycat store: us, gb, eu, de, fr, kr (default us). us is us.jellycat.com (US and Canada, USD), gb jellycat.com
 * (GBP), eu eu.jellycat.com (EUR, English), de and fr their own stores (EUR, German / French), kr kr.jellycat.com (KRW,
 * Korean). Each store has its own catalog and product ids.
 */
export type JellycatCountry = "us" | "gb" | "eu" | "de" | "fr" | "kr";

/** search and category: default (the store's own order; relevance and featured are read as default), price_asc, price_desc, name_asc or name_desc. */
export type JellycatSort = "default" | "price_asc" | "price_desc" | "name_asc" | "name_desc";

/** The store's product id: items[].id of search or category on the same store (e.g. "303"); ids differ between the stores. */
export type JellycatId = string | number;

export interface JellycatSearchOptions {
  /** Words typed into the store's search box (in the store's language works best, e.g. hase on de). */
  query: string;
  /** us (default), gb, eu, de, fr or kr. */
  country?: JellycatCountry;
  /** One of default, price_asc, price_desc, name_asc, name_desc (default: the store's own order). */
  sort?: JellycatSort;
  /** The page of results (default 1, up to 100). */
  page?: number;
  [key: string]: unknown;
}

/** Send path or url. */
export interface JellycatCategoryOptions {
  /** A listing on the store as a path: categories[].path or children[].path of the categories endpoint, e.g. animals/bunnies, amuseables, collections/best-sellers. */
  path?: string;
  /** A listing link on a Jellycat store, e.g. https://jellycat.com/animals/bears; the store is read from it. */
  url?: string;
  /** us (default), gb, eu, de, fr or kr. */
  country?: JellycatCountry;
  /** One of default, price_asc, price_desc, name_asc, name_desc (default: the store's own order). */
  sort?: JellycatSort;
  /** The page of results (default 1, up to 100). */
  page?: number;
  [key: string]: unknown;
}

export interface JellycatCategoriesOptions {
  /** us (default), gb, eu, de, fr or kr. */
  country?: JellycatCountry;
  [key: string]: unknown;
}

/** Send id or url. */
export interface JellycatProductOptions {
  /** The store's product id: items[].id of search or category on the same store (e.g. "303"); ids differ between the stores. */
  id?: JellycatId;
  /** A product link on a Jellycat store, e.g. https://us.jellycat.com/bashful-silver-bunny/; the store is read from it. */
  url?: string;
  /** us (default), gb, eu, de, fr or kr. */
  country?: JellycatCountry;
  [key: string]: unknown;
}

export interface JellycatVariantOptions {
  /** The store's product id (product.id of the product answer). */
  id: JellycatId;
  /** The size choice: sizes[].options of the product answer, as { option id: value id }, e.g. { "140": "324" } (up to 5 pairs). */
  options: Record<string, string | number>;
  /** us (default), gb, eu, de, fr or kr. */
  country?: JellycatCountry;
  [key: string]: unknown;
}

/** Send id or url. */
export interface JellycatReviewsOptions {
  /** The store's product id: items[].id of search or category on the same store (e.g. "1288"); ids differ between the stores. */
  id?: JellycatId;
  /** A product link on a Jellycat store, e.g. https://us.jellycat.com/bashful-silver-bunny/; the store is read from it. */
  url?: string;
  /** us (default), gb, eu, de, fr or kr. */
  country?: JellycatCountry;
  /** The page of reviews, 5 a page (default 1, up to 500). */
  page?: number;
  [key: string]: unknown;
}

export class JellycatNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/jellycat/${path}`, options, undefined, JELLYCAT_TIMEOUT);
  }

  /**
   * What a Jellycat store's own search finds for the words typed: soft toys and plush (Bashful bunnies, bears, dragons),
   * Amuseables, baby toys, bags and books. 16 cards a page with the store's result count, each with its id, name, link,
   * image, the price or price range across sizes and the state of its button (available, unavailable or retired, the
   * button the store labels Retired, with its label as shown); the store's sorts by price and name. Usually 2 to 8 s;
   * allow 60 s. Costs 1 credit.
   */
  async search(options: JellycatSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One listing of a Jellycat store by its path or link: an animal group (bears, bunnies, dragons and dinosaurs),
   * Amuseables, baby, books, gift ideas or a collection (best sellers, new, Christmas). 24 cards a page, the same as
   * search, with the listing's title, its sorts and paging (the store shows no total on its listings). A path the store
   * does not have is a charged 404. Usually 2 to 8 s; allow 60 s. Costs 1 credit.
   */
  async category(options: JellycatCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * A Jellycat store's own menu, in its language: groups (animals, Amuseables, accessories, baby, books, personalised,
   * gifts, collections) and their listings, each with the path to send to category. Usually 2 to 8 s; allow 60 s. Costs
   * 1 credit.
   */
  async categories(options: JellycatCategoriesOptions = {}): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }

  /**
   * One Jellycat product by its id or link: the price and codes (SKU, GTIN) of the size the page shows first, its stock
   * flags and the page's button (available, out of stock or retired, with its label), every size it offers with its
   * code, the store's status for it, dimensions, sitting height and release date, the product facts the store lists
   * (materials, filling, age, care, safety, book facts), categories, images, the rating with the page's first 5 reviews
   * (no reviewer names). A product the store does not have is a charged 404. Usually 2 to 8 s; allow 60 s. Costs 1
   * credit.
   */
  async product(options: JellycatProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * The price, codes and stock flag a Jellycat store shows for one size of a product (send the size's options from the
   * product answer); nothing is added to a bag. A size choice the store does not offer for the product is a charged 404.
   * Usually 2 to 8 s; allow 60 s. Costs 1 credit.
   */
  async variant(options: JellycatVariantOptions): Promise<Record<string, unknown>> {
    return this.post("variant", options);
  }

  /**
   * The reviews a Jellycat product page shows, 5 a page, newest first: the store's average and review count, and each
   * review's stars, title, text and date. Reviewer names are not returned. A product the store does not have is a
   * charged 404. Usually 2 to 8 s; allow 60 s. Costs 1 credit.
   */
  async reviews(options: JellycatReviewsOptions): Promise<Record<string, unknown>> {
    return this.post("reviews", options);
  }
}
