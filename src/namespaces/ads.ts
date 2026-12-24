import type { Scavio } from "../client.js";

// Ad Intelligence, 3 endpoints. Options and docs mirror the API's own request schemas.

export interface AdsAdvertisersOptions {
  /** Brand to resolve to advertiser ids. */
  brand: string;
  /**
   * Which ad libraries to query. Defaults to all four. Each platform that answers is billed its own rate (meta
   * 1, tiktok 1, google 1-2, linkedin 6); platforms that error are not billed.
   */
  platforms?: ("meta" | "tiktok" | "linkedin" | "google")[];
  /** ISO2 country: Meta ad-library locale, LinkedIn country filter, Google region. Defaults to US. */
  country?: string;
  [key: string]: unknown;
}

export interface AdsDossierOptions {
  /**
   * Brand to profile across every ad library, or its website (nike.com). With a website, Google returns
   * every ad that points to it, from any advertiser; the other libraries are searched by the name in
   * it.
   */
  brand: string;
  /**
   * Which ad libraries to query. Defaults to all four. Each platform that answers is billed its own rate (meta
   * 1, tiktok 1, google 1-2, linkedin 6); platforms that error are not billed.
   */
  platforms?: ("meta" | "tiktok" | "linkedin" | "google")[];
  /** ISO2 country: Meta ad-library locale, LinkedIn country filter, Google region. Defaults to US. */
  country?: string;
  /** Max ads kept per platform in the merged result (default 30, max 100). */
  limit?: number;
  /** Pin Meta to this Facebook Page id, skipping name resolution. Get it from /api/v1/ads/advertisers. */
  meta_page_id?: string;
  /** Pin LinkedIn to this company id, skipping name resolution. */
  linkedin_company_id?: string;
  /** Pin Google to this advertiser id, skipping name resolution. */
  google_advertiser_id?: string;
  [key: string]: unknown;
}

export interface AdsSearchOptions {
  /** Keyword or brand to search across the ad libraries. */
  query: string;
  /**
   * Which ad libraries to query. Defaults to all four. Each platform that answers is billed its own rate (meta
   * 1, tiktok 1, google 1-2, linkedin 6); platforms that error are not billed.
   */
  platforms?: ("meta" | "tiktok" | "linkedin" | "google")[];
  /** ISO2 country: Meta ad-library locale, LinkedIn country filter, Google region. Defaults to US. */
  country?: string;
  /** Max ads kept per platform in the merged result (default 30, max 100). */
  limit?: number;
  [key: string]: unknown;
}

export class AdsNamespace {
  constructor(private client: Scavio) {}

  private send(endpoint: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/ads/${endpoint}`, options);
  }

  /**
   * Resolve a brand name to its candidate advertiser ids on each platform, ranked by hard signals (Meta page
   * likes, Google ad volume, LinkedIn frequency) rather than the name, each with a confidence flag. Use it to
   * see who a brand maps to and to pin the exact advertiser id into /api/v1/ads/dossier. Returns ids only, no
   * ads. Costs 9 credits.
   */
  async advertisers(options: AdsAdvertisersOptions): Promise<Record<string, unknown>> {
    return this.send("advertisers", options);
  }

  /**
   * One call, one brand: the ads run BY this advertiser across Meta, TikTok, LinkedIn and Google. Results are
   * scoped to the advertiser whose name matches the brand, so unrelated advertisers that merely mention it in
   * ad copy are excluded (Google resolves the brand to its advertiser directly). Includes a cross-platform
   * summary -- which platforms are active, total ad count, per-platform counts and the run-date span. Same
   * normalized ad schema as search. Costs 11 credits.
   */
  async dossier(options: AdsDossierOptions): Promise<Record<string, unknown>> {
    return this.send("dossier", options);
  }

  /**
   * Keyword/content search across the Meta, TikTok, LinkedIn and Google ad libraries in one call: returns
   * every ad that MENTIONS the term, from any advertiser, in one normalized schema (advertiser, creative,
   * landing page, run dates, placements, regions, metrics). Use this for topic/competitive monitoring. To get
   * the ads run BY a specific brand, use /api/v1/ads/dossier. Fail-soft -- each platform reports its own
   * status, and only platforms that answered are billed. Costs 10 credits.
   */
  async search(options: AdsSearchOptions): Promise<Record<string, unknown>> {
    return this.send("search", options);
  }
}
