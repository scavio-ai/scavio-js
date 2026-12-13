import type { Scavio } from "../client.js";

// vidaXL (the online home, garden and furniture store, 3 endpoints). Every option and its doc mirrors the API's own
// request schema; Scavio fetches the public page on request. vidaXL (the online home, garden and furniture store) on
// its English storefronts: vidaxl.co.uk (gb, GBP, the default), vidaxl.ie (ie, EUR), vidaxl.com.au (au, AUD) and
// en.vidaxl.ae (ae, AED), each with its own range and prices. A vidaXL link sets the storefront by itself; a different
// country beside a link is refused. Prices are as shown on vidaXL in the storefront's currency: the price, the struck
// "lowest price in the last 30 days" figure and the "You save" line where the site prints them. Savings are never
// computed. 30 items a page and up to 400 pages; total is the site's own count of matching items. An item the page
// lists twice is returned once. Ratings and reviews are not returned. Every method raises the request timeout to
// VIDAXL_TIMEOUT; a longer client timeout is never lowered.
// Credits: 1 per call. Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every vidaxl method (usually 3 to 15 s; allow 60 s). */
export const VIDAXL_TIMEOUT = 60_000;

/**
 * The storefront: gb (vidaxl.co.uk, GBP, the default), ie (vidaxl.ie, EUR), au (vidaxl.com.au, AUD) or ae
 * (en.vidaxl.ae, AED). Each has its own range and prices.
 */
export type VidaxlCountry = "gb" | "ie" | "au" | "ae";

/** recommended (the site's own order, the default), best_selling, price_asc, price_desc, newest, a_to_z or z_to_a. */
export type VidaxlSort = "recommended" | "best_selling" | "price_asc" | "price_desc" | "newest" | "a_to_z" | "z_to_a";

/** One filter value as facets[].values[].value gives it, or a list of them (several values of one key match any). */
export type VidaxlFilterValue = string | number | Array<string | number>;

/** Storefront, paging, sort and the site's own filters, shared by search and category. */
export interface VidaxlListingOptions {
  /**
   * The storefront: gb (vidaxl.co.uk, GBP, the default), ie (vidaxl.ie, EUR), au (vidaxl.com.au, AUD) or ae
   * (en.vidaxl.ae, AED). Each has its own range and prices.
   */
  country?: VidaxlCountry;
  /** 1 (the default) to 400; 30 items a page. */
  page?: number;
  /** recommended (the site's own order, the default), best_selling, price_asc, price_desc, newest, a_to_z or z_to_a. */
  sort?: VidaxlSort;
  /**
   * Filter values by key as facets[] gives them (key and values[].value; e.g. colourText, materialText, brand,
   * quantityText, shapeText, instrumentTypeText), e.g. {"colourText": "Light Grey", "materialText": ["Plastic",
   * "Polyester"]}; several values of one key match any of them; up to 5 keys and 10 values a key.
   */
  filters?: Record<string, VidaxlFilterValue>;
  /** Lowest price in the storefront's currency; at most 2 decimals, below max_price. */
  min_price?: number;
  /** Highest price in the storefront's currency; at most 2 decimals, above min_price. */
  max_price?: number;
  [key: string]: unknown;
}

export interface VidaxlSearchOptions extends VidaxlListingOptions {
  /**
   * Keywords, as typed in the site's search box: a kind of item, a material, a colour, a size or an EAN (e.g.
   * planter; up to 150 characters).
   */
  query: string;
  /**
   * A category id as the Categories filter gives it (facets[].values[].value, e.g. 721 Pots & Planters): the search
   * within that category.
   */
  category_id?: string;
}

/** Send category_id or url. */
export interface VidaxlCategoryOptions extends VidaxlListingOptions {
  /**
   * A category id as a /g/<id>/ link, a product's breadcrumb or the Categories filter gives it (e.g. 460 Sofas, 721
   * Pots & Planters, 436 Furniture). Send category_id or url.
   */
  category_id?: string;
  /**
   * A vidaXL category link on one of the four storefronts (its storefront is the country), e.g.
   * https://www.vidaxl.co.uk/g/460/sofas. Send category_id or url.
   */
  url?: string;
  /**
   * The storefront: gb (vidaxl.co.uk, GBP, the default), ie (vidaxl.ie, EUR), au (vidaxl.com.au, AUD) or ae
   * (en.vidaxl.ae, AED). Each has its own range and prices. A vidaXL link sets it by itself; a different country
   * beside a link is refused.
   */
  country?: VidaxlCountry;
}

/** Send ean or url. */
export interface VidaxlProductOptions {
  /** An EAN-13 as items[].ean or variants[].ean gives it (e.g. 8721364635661). Send ean or url. */
  ean?: string | number;
  /**
   * A vidaXL product link as items[].url gives it (its storefront is the country), e.g.
   * https://www.vidaxl.co.uk/e/vidaxl-2-seater-folding-sofa-bed-black-124-x-71-x-78-cm-fabric/8721364635661.html.
   * Send ean or url.
   */
  url?: string;
  /**
   * The storefront: gb (vidaxl.co.uk, GBP, the default), ie (vidaxl.ie, EUR), au (vidaxl.com.au, AUD) or ae
   * (en.vidaxl.ae, AED). Each has its own range and prices. A vidaXL link sets it by itself; a different country
   * beside a link is refused.
   */
  country?: VidaxlCountry;
  [key: string]: unknown;
}

export class VidaxlNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/vidaxl/${path}`, options, undefined, VIDAXL_TIMEOUT);
  }

  /**
   * Search vidaXL by keywords (a kind of item, a material, a colour, a size or an EAN): every item the results page
   * lists with its EAN, SKU, name, price and the 30-day lowest price as shown (lowest_price_30_days), the site's
   * labels (New lower price, Less than 3 left), the variation chips, each colour swatch with its own EAN and price,
   * and the category trail, plus the site's filters with their counts (facets) and the span of its price filter
   * (price_range), sorted by the site's order, best sellers, price, newest or name, and narrowed by category, price
   * range or the site's other filters (colour, material, brand, type, quantity, shape); page_type, total, pages and
   * has_next_page. Where the site opens one of its categories for a keyword (e.g. sofa), the answer is that
   * category's list, with page_type category. A search that matches nothing is an empty answer (charged); a page past
   * the last is a charged 404. Usually 3 to 15 s; allow 60 s. Costs 1 credit.
   */
  async search(options: VidaxlSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One vidaXL category (e.g. Sofas, Pots & Planters, Furniture) by its id or link: the items it lists with the same
   * fields as search and the site's filters with their counts (sub-categories, colour, material, brand, type,
   * quantity, style, price), sorted by the site's order, best sellers, price, newest or name. An unknown category, or
   * a page past the last, is a charged 404. Usually 3 to 15 s; allow 60 s. Costs 1 credit.
   */
  async category(options: VidaxlCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * One vidaXL item by EAN or link: name, SKU, product group, brand, colour, the price, the 30-day lowest price and
   * "You save" line as shown (saving_label), the tax line, the site's product status and labels (e.g. Less than 3
   * left), condition, the delivery time and return period the page states (delivery_days, return_days), the
   * Specifications list (details, features), the category trail (breadcrumb), images, and every variant (colour,
   * size, quantity in package) with its own EAN and the storefront's stock status per variant (variants,
   * variant_count: up to 200 variants are listed, the one asked for always among them). Send a variant's ean to
   * product for its price. An EAN the storefront does not sell is a charged 404. Usually 3 to 15 s; allow 60 s. Costs
   * 1 credit.
   */
  async product(options: VidaxlProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }
}
