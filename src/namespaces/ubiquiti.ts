import type { Scavio } from "../client.js";

// Ubiquiti Store (Ubiquiti's own online store, 3 endpoints). Every option and its doc mirrors the API's own request
// schema; Scavio fetches the public page on request. Ten regional Ubiquiti Stores (us default, ca, uk, eu, jp, br, mx,
// sg, tw, me), each in its own currency; English everywhere, also Japanese, Portuguese, Spanish or Chinese where that
// store offers it. Prices are as shown on the Ubiquiti Store to a visitor who is not signed in: the price, the price
// with the store's surcharges included and the surcharge types it names (e.g. Memory, Tariff), and the struck regular
// price where it shows one. Savings and surcharge amounts are never computed. status is the store's own state
// (available, sold_out, coming_soon); sold_out_at and back_in_stock_eta are the dates the store shows for a variant.
// Units in stock are not shown by the store and are not returned.
// Every endpoint raises the request timeout to UBIQUITI_TIMEOUT; a longer client timeout is never lowered.
// Credits: search 2 for the whole store, 1 with category; category and product 1. Failed calls and refused inputs
// are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every endpoint (usually 3 to 15 s; allow 60 s). */
export const UBIQUITI_TIMEOUT = 60_000;

/**
 * The Ubiquiti Store to read: us (default), ca, uk, eu, jp, br, mx, sg, tw or me (Middle East). Prices come in that
 * store's own currency (USD, CAD, GBP, EUR, JPY, BRL, MXN, SGD, TWD, AED).
 */
export type UbiquitiCountry = "us" | "ca" | "uk" | "eu" | "jp" | "br" | "mx" | "sg" | "tw" | "me";

/**
 * The store's language: en in every store; jp also ja (its default), br pt (default), mx es (default), tw zh
 * (default). Product names stay as the store writes them; descriptions follow the language.
 */
export type UbiquitiLanguage = "en" | "ja" | "pt" | "es" | "zh";

/** The store options every endpoint shares. */
export interface UbiquitiStoreOptions {
  /**
   * The Ubiquiti Store to read: us (default), ca, uk, eu, jp, br, mx, sg, tw or me (Middle East). Prices come in that
   * store's own currency (USD, CAD, GBP, EUR, JPY, BRL, MXN, SGD, TWD, AED).
   */
  country?: UbiquitiCountry;
  /**
   * The store's language: en in every store; jp also ja (its default), br pt (default), mx es (default), tw zh
   * (default). Product names stay as the store writes them; descriptions follow the language.
   */
  language?: UbiquitiLanguage;
}

export interface UbiquitiSearchOptions extends UbiquitiStoreOptions {
  /**
   * Words to match against the store's products: a model or SKU (e.g. U7-Pro, usw-flex-mini, UDM-Pro-Max) or product
   * words (e.g. access point wifi 7, poe switch 24, doorbell).
   */
  query: string;
  /**
   * Search one category or section only (1 credit): a slug as categories[].id or subcategories[].id gives it (e.g.
   * all-wifi, all-switching, all-cloud-gateways, all-physical-security, all-door-access, all-integrations,
   * accessories-cables-dacs, wifi-outdoor) or a category link. Without it the whole store is searched (2 credits).
   */
  category?: string;
  /** How many matching items to return (default 50, at most 100); total is always the full number of matches. */
  limit?: number;
  [key: string]: unknown;
}

export interface UbiquitiCategoryOptions extends UbiquitiStoreOptions {
  /**
   * A category slug: one of the store's top-level categories (all-wifi, all-switching, all-cloud-gateways,
   * all-physical-security, all-door-access, all-integrations, accessories-cables-dacs), a section as
   * subcategories[].id gives it (e.g. wifi-flagship, switching-utility, physical-security-nvr) or a category link such
   * as https://store.ui.com/us/en/category/all-wifi (the store is read from the link).
   */
  category: string;
  [key: string]: unknown;
}

/** Send slug or url. */
export interface UbiquitiProductOptions extends UbiquitiStoreOptions {
  /**
   * A product slug as items[].slug gives it (the last part of its store link, e.g. e7, u7-pro, udm-pro-max). Send slug
   * or url.
   */
  slug?: string;
  /**
   * A Ubiquiti Store product link as items[].url gives it (the store and language are read from the link), e.g.
   * https://store.ui.com/us/en/products/e7.
   */
  url?: string;
  [key: string]: unknown;
}

export class UbiquitiNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/ubiquiti/${path}`, options, undefined, UBIQUITI_TIMEOUT);
  }

  /**
   * The Ubiquiti Store products that match some words (a model or SKU such as U7-Pro or USW-Flex-Mini, or words such
   * as wifi 7 outdoor) across every product the store lists in its seven top-level categories, or in one category or
   * section, each with its prices, status and every variant. The words are matched against the product name, model,
   * SKUs, short description, collection and the store's feature tags. Items come in match order (an exact model or
   * SKU first); up to limit items are returned with total, products_searched and the matches per top-level category.
   * Words that match nothing answer no_match true with no items (charged). Usually 3 to 15 s; allow 60 s. Costs 2
   * credits for a search of the whole store, 1 with category.
   */
  async search(options: UbiquitiSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * Every product of a Ubiquiti Store category (e.g. all-wifi, all-switching, all-cloud-gateways,
   * all-physical-security, all-door-access, all-integrations, accessories-cables-dacs) or of one of its sections (e.g.
   * wifi-flagship, switching-utility) in the store's order, each with its prices, status, headline specs and every
   * variant, plus the sections with their product counts. A category link carries its store and language; a country
   * or language that differs from the link's is refused. An unknown category is a charged 404. Usually 3 to 15 s;
   * allow 60 s. Costs 1 credit.
   */
  async category(options: UbiquitiCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * One Ubiquiti Store product page by its slug or link: name, model, SKU, line (UniFi, UISP, AmpliFi), category,
   * prices, surcharge types, tax flags, status, options and every variant with its prices, status, sold-out time,
   * back-in-stock date and quantity offers as shown, the full spec sheet, documents, the UI Care add-on with its
   * price, add-on accessories, linked products, the other regional stores that list it and images. An old slug
   * answers the product's current slug with a note. An unknown slug is a charged 404. Usually 3 to 15 s; allow 60 s.
   * Costs 1 credit.
   */
  async product(options: UbiquitiProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }
}
