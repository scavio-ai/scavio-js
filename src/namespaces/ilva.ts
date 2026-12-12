import type { Scavio } from "../client.js";

// ILVA, the Danish furniture and interior retailer (1 endpoint): ilva.dk (Denmark, DKK) and ilva.se (Sweden, SEK). The
// option and its docs mirror the API's own request schema; Scavio fetches the public page on request. product takes a
// url or an article_number, one of them (the server refuses both or neither), and country dk (default) or se, which
// must match a url's store. The method raises the request timeout to ILVA_TIMEOUT and never lowers a longer client
// timeout. Credits: 1 per call. Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms): 2 to 10 s is usual, an article-number lookup up to about 18 s. */
export const ILVA_TIMEOUT = 180_000;

/** dk (ilva.dk, DKK; default) or se (ilva.se, SEK). */
export type IlvaCountry = "dk" | "se";

/** Send url or article_number, not both. */
export interface IlvaProductOptions {
  /**
   * An ILVA product link on ilva.dk or ilva.se, e.g. https://ilva.dk/products/eiklund-vitrineskab-1, optionally with
   * ?variant=<id> for one variant. Its store picks the country.
   */
  url?: string;
  /**
   * ILVA's article number (Varenummer on ilva.dk, Artikelnummer on ilva.se) as the product page shows it:
   * 1080583-5642948877 for that variant, or the base number 1080583 for the product's first variant.
   */
  article_number?: string | number;
  /** dk (default) or se. With url it must match the link's store or be left out. */
  country?: IlvaCountry;
  [key: string]: unknown;
}

export class IlvaNamespace {
  constructor(private client: Scavio) {}

  private post(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/ilva/${path}`, options, undefined, ILVA_TIMEOUT);
  }

  /**
   * One ILVA product by link or article number, with the delivery boxes of the chosen variant: price, previous_price
   * (ILVA's own struck-through price, else null), available (online, as shown), every variant with its article number,
   * images, description, the assembled dimensions {width, depth, height, length, diameter, weight}, each {text, value}
   * in cm or kg, and packaging {number_of_packages, packages [{label, box_number, boxes_per_unit, dimensions {width,
   * height, length, diameter}, weight, quantity}]}, one entry per delivery box, for van, trailer and transport planning,
   * freight quotes and assembly planning. In each box length is ILVA's Dybde / Djup, the box's long side. packaging is
   * null when the page shows no package section. The variant is the url's ?variant=, the article number's variant, else
   * the first variant; variants can ship in other boxes. No store stock or delivery dates. Data comes in the store's
   * language. Usually takes 2 to 10 s, an article-number lookup up to about 18 s. Failed calls and refused inputs are
   * not charged; a not-found is charged. Costs 1 credit.
   */
  async product(options: IlvaProductOptions): Promise<Record<string, unknown>> {
    return this.post("product", options);
  }
}
