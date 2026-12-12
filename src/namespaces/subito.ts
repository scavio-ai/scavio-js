import type { Scavio } from "../client.js";

// Subito.it, Italy's classifieds site (4 endpoints). Every option and its doc mirrors the API's own request schema;
// Scavio fetches the public page on request. Italy only: prices in EUR, values in Italian as Subito gives them. Prices
// are the asking prices as shown by Subito; savings are never computed. A private seller is returned as a Subito user id
// and is_business false only, never a name, phone, email or profile; a business adds its business name and shop id
// only. Phone numbers and email addresses written into ads are replaced with [phone removed] / [email removed]. Every
// method raises the request timeout to SUBITO_TIMEOUT and never lowers a longer client timeout. Credits: 1 per call.
// Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every method (2 to 8 s is usual; allow 60 s). */
export const SUBITO_TIMEOUT = 60_000;

/** for_sale (default), wanted, free, rent or holiday_rent. */
export type SubitoAdType = "for_sale" | "wanted" | "free" | "rent" | "holiday_rent";

/** A region as Subito writes it in its links; italia (default) is the whole country. */
export type SubitoRegion =
  | "italia"
  | "abruzzo"
  | "basilicata"
  | "calabria"
  | "campania"
  | "emilia-romagna"
  | "friuli-venezia-giulia"
  | "lazio"
  | "liguria"
  | "lombardia"
  | "marche"
  | "molise"
  | "piemonte"
  | "puglia"
  | "sardegna"
  | "sicilia"
  | "toscana"
  | "trentino-alto-adige"
  | "umbria"
  | "valle-d-aosta"
  | "veneto";

/** Subito's sorts (default: its own order). The year, mileage, power and length sorts are offered on auto only. */
export type SubitoSort =
  | "newest"
  | "relevance"
  | "price_asc"
  | "price_desc"
  | "year_asc"
  | "year_desc"
  | "mileage_asc"
  | "mileage_desc"
  | "power_asc"
  | "power_desc"
  | "length_asc"
  | "length_desc";

/** A shop's own two orders: newest (default) or price_asc. */
export type SubitoShopSort = "newest" | "price_asc";

export interface SubitoSearchOptions {
  /** Words typed into Subito's search box, e.g. iphone 13. Leave out to list a category or place. */
  query?: string;
  /** A category as categories lists it (slug), e.g. auto, appartamenti, telefonia, or a group such as motori. */
  category?: string;
  /** for_sale (default; rent for camere-posti-letto, holiday_rent for case-vacanza). */
  ad_type?: SubitoAdType;
  /** A region (default italia, the whole country). */
  region?: SubitoRegion;
  /** A province of the region as Subito writes it in its links, e.g. milano or roma. Needs region. */
  province?: string;
  /** A town of the province as Subito writes it in its links, e.g. milano. Needs province. */
  town?: string;
  /** Subito's sorts (default: its own order). */
  sort?: SubitoSort;
  /** true: only ads that can be shipped. */
  shippable_only?: boolean;
  /** true: only ads marked urgent. Inside a category only. */
  urgent_only?: boolean;
  /** true: match the words in ad titles only. */
  title_only?: boolean;
  /** Lowest price in whole euros. Inside a category only. */
  min_price?: number;
  /** Highest price in whole euros. Inside a category only. */
  max_price?: number;
  /** Page number, 30 ads per page (default 1, up to 500). */
  page?: number;
  [key: string]: unknown;
}

/** Send id or url. */
export interface SubitoAdOptions {
  /** items[].id of search: the number at the end of an ad link, e.g. "671625482". */
  id?: string | number;
  /** An ad link of www.subito.it (items[].url of search). */
  url?: string;
  [key: string]: unknown;
}

export interface SubitoCategoriesOptions {
  [key: string]: unknown;
}

/** Send shop_id or url. */
export interface SubitoShopOptions {
  /** items[].advertiser.shop_id of search or ad, e.g. "7429". */
  shop_id?: string | number;
  /** A shop link of impresapiu.subito.it (shop_url of ad). */
  url?: string;
  /** categories[].id of a shop answer, e.g. "29". */
  category_id?: string | number;
  /** newest (default) or price_asc. */
  sort?: SubitoShopSort;
  /** Page number, 30 ads per page (default 1, up to 200). */
  page?: number;
  [key: string]: unknown;
}

export class SubitoNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/subito/${path}`, options, undefined, SUBITO_TIMEOUT);
  }

  /**
   * Ads on Subito.it for the words typed and the category, ad type (for sale, wanted, free, rent, holiday rent) and
   * place chosen (all of Italy, a region, a province, a town): 30 ads per page in Subito's own order with its total and
   * page count, its sorts, and its shippable-only, urgent-only, title-only and price filters. Cars, homes and jobs come
   * with their own attributes as Subito lists them. A category, ad type or place Subito does not have is a charged 404;
   * a filter Subito does not apply is never passed off as applied (an uncharged 502). Usually takes 2 to 8 s; allow
   * 60 s. Costs 1 credit.
   */
  async search(options: SubitoSearchOptions = {}): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One ad by its id or link: title, description, price as shown (on job ads the pay the ad states), condition,
   * category, place (region, province, town), date, photos, every attribute Subito lists, the shipping the ad offers
   * with Subito's own delivery options and costs as shown, whether the page offers payment on Subito, and the
   * advertiser. An ad that was removed, sold or expired is a charged 404. Usually takes 2 to 8 s; allow 60 s. Costs 1
   * credit.
   */
  async ad(options: SubitoAdOptions): Promise<Record<string, unknown>> {
    return this.post("ad", options);
  }

  /**
   * Subito's own category menu: its groups (motori, immobili, lavoro e servizi, elettronica and more) and every
   * category with the slug to send to search and the ad type Subito lists it under. Usually takes 2 to 8 s; allow
   * 60 s. Costs 1 credit.
   */
  async categories(options: SubitoCategoriesOptions = {}): Promise<Record<string, unknown>> {
    return this.post("categories", options);
  }

  /**
   * A business's storefront on Subito (Negozi e Aziende) by its shop id or link: its business name, opening hours, ad
   * count and its ads, 30 per page, newest first or by price, with the shop's own category filter. Words are not
   * offered inside a shop (use search). Contact names and contact details are never returned. A shop Subito does not
   * have is a charged 404. Usually takes 2 to 8 s; allow 60 s. Costs 1 credit.
   */
  async shop(options: SubitoShopOptions): Promise<Record<string, unknown>> {
    return this.post("shop", options);
  }
}
