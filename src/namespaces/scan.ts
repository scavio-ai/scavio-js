import type { Scavio } from "../client.js";

// Scan (www.scan.co.uk, 4 endpoints). Every option and its doc mirrors the API's own request schema; Scavio fetches the
// public page on request. Scan is www.scan.co.uk (UK store: PC components, graphics cards, laptops, pro audio; GBP
// including VAT); there is no country option. Scan lists every result of a search or listing on one page, so one
// request covers them all: sort (the store's own sort menu), brand, in-stock and price narrowing, page and page_size
// are applied by Scavio over that full list. Prices are as shown by Scan in GBP including VAT: the price it asks now and
// the price it shows struck through next to it with its own Was or RRP label. Scavio never computes a saving. Every
// price field is null when Scan shows no price for an item. availability is Scan's own stock line (In stock, Low
// stock, Pre order, Due 20th Dec, ETA 1-2 days) and in_stock its own in-stock flag; Scan shows no unit counts. Every
// method raises the request timeout to SCAN_TIMEOUT and never lowers a longer client timeout. Credits: 1 per call.
// Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every method (usually 2 to 8 s; allow 60 s). */
export const SCAN_TIMEOUT = 60_000;

/** search and category: the store's own sort menu, applied by Scavio over the full list (default featured, the store's own order). */
export type ScanSort = "featured" | "price_asc" | "price_desc" | "name_asc" | "name_desc" | "brand";

/** The narrowing, sort and paging search and category share. */
export interface ScanListingOptions {
  /** One brand or a list (up to 10), as brands[].name of an answer shows them. */
  brand?: string | string[];
  /** Only items Scan marks in stock. */
  in_stock?: boolean;
  /** Lowest price in GBP (incl. VAT). */
  price_min?: number;
  /** Highest price in GBP (incl. VAT). */
  price_max?: number;
  /** featured (default), price_asc, price_desc, name_asc, name_desc or brand: the store's own sort menu, applied by Scavio over the full list. */
  sort?: ScanSort;
  /** The page of rows (default 1, up to 100). */
  page?: number;
  /** Rows a page, up to 100 (default 50). */
  page_size?: number;
}

export interface ScanSearchOptions extends ScanListingOptions {
  /** Words typed into the Scan search box (a keyword, an LN code or a model number), e.g. rtx 5070. */
  query: string;
  [key: string]: unknown;
}

/** Send path or url. */
export interface ScanCategoryOptions extends ScanListingOptions {
  /**
   * A Scan listing as the part of its link after /shop/ (categories[].path of search or suggestions, or a product's
   * categories[].path), e.g. "gaming/gpu-nvidia-gaming/geforce-rtx-5070-graphics-cards" or
   * "gaming/gpu-nvidia-gaming/all"; "todayonly" is the store's offers page.
   */
  path?: string;
  /** A listing link on Scan, e.g. https://www.scan.co.uk/shop/gaming/gpu-nvidia-gaming/geforce-rtx-5070-graphics-cards. */
  url?: string;
  [key: string]: unknown;
}

/** Send id or url. */
export interface ScanProductOptions {
  /** Scan's LN code: items[].id of search or category, or products[].id of suggestions, e.g. "LN156892". */
  id?: string;
  /** A product link on Scan, e.g. https://www.scan.co.uk/products/asus-prime-nvidia-geforce-rtx-5070-oc-12gb-gddr7-ray-tracing-graphics-card-dlss-4-6144-core-2587-mhz. */
  url?: string;
  [key: string]: unknown;
}

export interface ScanSuggestionsOptions {
  /** The first letters or words of a search, as typed into the Scan search box, e.g. rtx 5070. */
  query: string;
  [key: string]: unknown;
}

export class ScanNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/scan/${path}`, options, undefined, SCAN_TIMEOUT);
  }

  /**
   * What the Scan search finds for the words typed (a keyword, an LN code or a model number): graphics cards,
   * processors, motherboards, memory, storage, gaming PCs, laptops, monitors, peripherals and pro audio. Each row has
   * the price as shown, the struck-through Was or RRP price, the stock line and its wording, the in-stock flag, the
   * delivery day, the star average and review count, brand, key specifications and the store's tags, plus the
   * store's matching category links and the brands with their counts. Usually 2 to 8 s; allow 60 s. Costs 1 credit.
   */
  async search(options: ScanSearchOptions): Promise<Record<string, unknown>> {
    return this.post("search", options);
  }

  /**
   * One Scan listing by its path or link: a listing (e.g. GeForce RTX 5070 graphics cards), a section page ending in
   * /all with every listing of that section, or the store's offers page (todayonly). The same rows as search, each
   * with the block of the page it sits in, and the brands with their counts. A path the store does not have, or a
   * department page that lists no products itself (e.g. gaming), is a charged 404. Usually 2 to 8 s; allow 60 s.
   * Costs 1 credit.
   */
  async category(options: ScanCategoryOptions): Promise<Record<string, unknown>> {
    return this.post("category", options);
  }

  /**
   * One Scan product by its LN code or link: the price as shown, the struck-through Was or RRP price, the stock line
   * and its wording, the in-stock flag, condition (new or refurbished), the delivery day, cut-off line and delivery
   * and in-store pickup choices with their prices, manufacturer part number and barcode number, brand, breadcrumb,
   * star average and review count, tags, model variants with their prices, the full specification table, warranty
   * terms, images and the items frequently bought together with their prices. Review texts are not returned. A
   * product the store does not have is a charged 404. Usually 2 to 8 s; allow 60 s. Costs 1 credit.
   */
  async product(options: ScanProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }

  /**
   * What the Scan search box shows as words are typed, in its own order: matching categories with their paths and the
   * section above each, and products with their LN codes, links, images, prices as shown, struck-through prices,
   * in-stock flags and the store's tags. Usually 2 to 8 s; allow 60 s. Costs 1 credit.
   */
  async suggestions(options: ScanSuggestionsOptions): Promise<Record<string, unknown>> {
    return this.post("suggestions", options);
  }
}
