import type { Scavio } from "../client.js";
import { SOCIAL_TIMEOUT } from "./social.js";

// Nextdoor, 2 endpoints. Options and docs mirror the API's own request schemas.

export interface NextdoorCityNeighborhoodsOptions {
  /** Link of a city page (e.g. "https://nextdoor.com/city/austin--tx/"). */
  url: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface NextdoorProfileOptions {
  /**
   * Link of a city, neighborhood or agency-detail page (e.g. "https://nextdoor.com/city/austin--tx/").
   */
  url: string;
  [key: string]: unknown;
}

export class NextdoorNamespace {
  constructor(private client: Scavio) {}

  private send(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/nextdoor/${path}`, options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * The first 50 neighborhoods of a city on Nextdoor with their page links, in alphabetical order, 25 a
   * page. 1 credit (2 from January 31, 2027); nothing found and failed calls are free.
   */
  async cityNeighborhoods(options: NextdoorCityNeighborhoodsOptions): Promise<Record<string, unknown>> {
    return this.send("city/neighborhoods", options);
  }

  /**
   * A public Nextdoor page of a city, a neighborhood or a public agency such as a police department.
   * City pages carry the most: residents, average age and income, homeowner share, scores, counts of
   * neighborhoods, groups and classifieds, and FAQs. Neighborhood and agency pages carry name,
   * description and image; the other fields are null. 1 credit (2 from January 31, 2027); nothing found
   * and failed calls are free.
   */
  async profile(options: NextdoorProfileOptions): Promise<Record<string, unknown>> {
    return this.send("profile", options);
  }
}
