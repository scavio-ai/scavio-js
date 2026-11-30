import type { Scavio } from "../client.js";

// METRO / Makro (METRO AG's cash-and-carry wholesale online shops across Europe): 8 endpoints, 1
// credit each, on the national shop picked with `country` (19 markets). Every option and its doc
// mirrors the API's own request schema. Prices are per store (store_id from stores(); default: the
// shop's own default store), net and gross with VAT, per pack, in the market's currency. nl, es,
// bg, hu, kz, md, pl, ro, rs and ua show prices; fr shows non-food prices only; de, at, hr, cz,
// it, pt, sk and tr show prices to logged-in customers only, so there every price is null
// (price_visible false, price_hidden_reason login_required) and the product data is returned. The
// server enforces the value rules and the one-of rule (product and recommendations take
// article_id or url). Every call raises the request timeout to METRO_TIMEOUT and never lowers a
// longer client timeout. Failed upstream calls and refused inputs are not charged; a not-found is
// charged.

/** Minimum request timeout (ms) for every metro call. */
export const METRO_TIMEOUT = 120_000;

/** The national shop: prices shown in the first 10, fr non-food only, the last 8 catalog only. */
export type MetroCountry =
  | "nl"
  | "es"
  | "bg"
  | "hu"
  | "kz"
  | "md"
  | "pl"
  | "ro"
  | "rs"
  | "ua"
  | "fr"
  | "de"
  | "at"
  | "hr"
  | "cz"
  | "it"
  | "pt"
  | "sk"
  | "tr";

/** A store number of the market (stores[].store_id of stores()), e.g. "00001". */
export type MetroStoreId = string | number;

/** relevance (default) or price_asc (lowest list price first; not offered where prices are login-only). */
export type MetroSort = "relevance" | "price_asc";

interface MetroMarketOptions {
  /**
   * The national shop (required): nl, es, bg, hu, kz, md, pl, ro, rs, ua and fr show prices to
   * visitors (fr: non-food only); de, at, hr, cz, it, pt, sk and tr show prices to logged-in
   * customers only, so their answers carry product data with every price null.
   */
  country: MetroCountry;
  /**
   * A store number of the market (stores[].store_id, e.g. "00001"). Default: the shop's own
   * default store. Prices and availability are per store; one store per request.
   */
  store_id?: MetroStoreId;
  [key: string]: unknown;
}

interface MetroListingOptions extends MetroMarketOptions {
  /** Page, 1-200 (24 products a page); total_pages says how deep the list goes. */
  page?: number;
  sort?: MetroSort;
  /** One brand, as facets.brands[].name lists it, e.g. "RIOBA". */
  brand?: string;
  /** true: only METRO / Makro own brands (METRO Chef, aro, ...); false: only other brands. */
  own_brand?: boolean;
}

export interface MetroSearchOptions extends MetroListingOptions {
  /** Search text (the market's language works best: koffie, café, kawa, kávé). */
  query: string;
  /** true: only articles on promotion at the store. */
  promotion?: boolean;
  /** Limit to a category path (categories[].path, e.g. "vers/agf"). */
  category?: string;
}

export interface MetroProductOptions extends MetroMarketOptions {
  /** Article id as the shop writes it (items[].article_id, e.g. "BTY-X13731"). Send article_id or url. */
  article_id?: string;
  /**
   * Or a product link of the market's shop (https://<shop>/shop/pv/BTY-X13731/0032/0021: article,
   * variant, pack), instead of article_id.
   */
  url?: string;
}

export interface MetroCategoryOptions extends MetroListingOptions {
  /**
   * A category path (categories[].path, e.g. "vers/agf" or "frescos/carne") or a category link of
   * the market's shop.
   */
  category: string;
  /** true: only articles on promotion at the store. */
  promotion?: boolean;
}

export interface MetroCategoriesOptions extends MetroMarketOptions {
  /** Levels to return, 1 to 6 (default 3; 6 is the whole tree, about 200 KB in nl). */
  depth?: number;
}

export interface MetroDealsOptions extends MetroListingOptions {
  /** Limit to a category path (categories[].path). */
  category?: string;
}

export interface MetroStoresOptions {
  /** The national shop, e.g. "es". */
  country: MetroCountry;
  [key: string]: unknown;
}

export interface MetroStoreOptions {
  /** The national shop, e.g. "nl". */
  country: MetroCountry;
  /** A store number of the market (stores[].store_id, e.g. "00001"). */
  store_id: MetroStoreId;
  [key: string]: unknown;
}

export interface MetroRecommendationsOptions extends MetroProductOptions {
  /** A pack of the article (bundles[].bundle_number, e.g. "0021"). Default: its first pack. */
  bundle?: string;
}

export class MetroNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/metro/${path}`, options, undefined, METRO_TIMEOUT);
  }

  /**
   * Search one METRO / Makro national shop, priced at the store you choose: articles with their
   * packs (net and gross prices, VAT, quantity tiers, promotions, deposits, stock status), brand
   * facets and result categories, 24 a page. Scavio fetches the public shop page data on request.
   * Costs 1 credit.
   */
  async search(options: MetroSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One METRO / Makro article in full at one store, by article id or link: details, features
   * (ingredients, allergens, storage), characteristics, nutrition, documents and every variant
   * with its packs, EANs and prices. Costs 1 credit.
   */
  async product(options: MetroProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /** One METRO / Makro category's products by path or link, with filters, sort and paging. Costs 1 credit. */
  async category(options: MetroCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /** The METRO / Makro shop's category tree for one market and store, with the paths category() takes. Costs 1 credit. */
  async categories(options: MetroCategoriesOptions): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }

  /**
   * The METRO / Makro articles on promotion at one store, with the promotion detail per pack
   * (promotions, quantity tiers, labels, strike-through prices). Costs 1 credit.
   */
  async deals(options: MetroDealsOptions): Promise<Record<string, unknown>> {
    return this.post("deals", options);
  }

  /** Every store of one METRO / Makro market's shop with its city, business contacts and hours. Costs 1 credit. */
  async stores(options: MetroStoresOptions): Promise<Record<string, unknown>> {
    return this.post("stores", options);
  }

  /** One METRO / Makro store by number: address, timezone, business contact block and hours. Costs 1 credit. */
  async store(options: MetroStoreOptions): Promise<Record<string, unknown>> {
    return this.post("store", options);
  }

  /**
   * The METRO / Makro shop's "frequently bought together" articles for one article at one store
   * (up to 6), with their packs and prices. Costs 1 credit.
   */
  async recommendations(options: MetroRecommendationsOptions): Promise<Record<string, unknown>> {
    return this.post("recommendations", options);
  }
}
