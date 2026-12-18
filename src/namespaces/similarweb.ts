import type { Scavio } from "../client.js";

// Similarweb (similarweb.com, the website traffic and digital market intelligence platform; 1 endpoint). Every option
// and its doc mirrors the API's own request schema; Scavio fetches the public page on request. website takes one site
// as domain: a domain, a subdomain or any link to the site, looked up as the hostname without the scheme, www., port,
// path or query (at most 1,000 characters; anything that is not a public hostname is refused). Any public domain, so
// there is no country, language or date option. Every figure is Similarweb's own estimate for the latest month it
// shows, as its public page for the domain gives it, not a measured count of the site's traffic; the free page shows
// the share of the leading traffic channel only. Every method raises the request timeout to SIMILARWEB_TIMEOUT; a
// longer client timeout is never lowered.
// Credits: 2 per call. Failed calls and refused inputs are not charged; a not-found is charged.

/** Minimum request timeout (ms) for every similarweb method (usually 2 to 8 s; allow 90 s). */
export const SIMILARWEB_TIMEOUT = 90_000;

export interface SimilarwebWebsiteOptions {
  /**
   * The site to look up: a domain (e.g. "walmart.com", "careers.walmart.com") or a link to it (e.g.
   * "https://www.rei.com/c/camping-and-hiking"). The scheme, www., port, path and query are dropped; a subdomain is
   * kept, since Similarweb gives some subdomains their own estimate. Up to 1,000 characters; an IP address, localhost
   * or anything that is not a public hostname is refused.
   */
  domain: string;
  [key: string]: unknown;
}

export class SimilarwebNamespace {
  constructor(private client: Scavio) {}

  private post(endpoint: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/similarweb/${endpoint}`, options, undefined, SIMILARWEB_TIMEOUT);
  }

  /**
   * One website's traffic overview as Similarweb estimates it on its public page for the domain: estimated monthly
   * visits with the change on the month before and the months it charts, bounce rate, pages per visit and average
   * visit duration; global, country and category rank, each with its change, history and the sites ranked next to
   * it; the site's category and description; the company profile Similarweb shows (name, year founded, employee and
   * revenue ranges, headquarters, industry); the traffic channels in its order with the leading channel's share; top
   * countries by share of visits; audience age and gender; similar sites with their affinity; organic and paid search
   * shares, the keyword count and top keywords; social networks, audience interests, technologies in use, referring
   * and outgoing sites and display advertising publishers, each with the totals the page gives. Every figure is
   * Similarweb's own estimate for the latest month it shows, as its public page for the domain gives it, not a
   * measured count of the site's traffic. Shares, rates and changes are fractions (0.25 = 25%). traffic_sources lists
   * the channels in Similarweb's order with the place it gives each (top 3 at most); the free page shows the share of
   * the leading channel only, so every other share is null. company employee and revenue figures are Similarweb's
   * ranges (a null maximum is an open range, e.g. 10,001+), and revenue_currency is as given (null where the page
   * names none). requested is the domain looked up, with a note when the input carried more than the hostname.
   * Sections Similarweb shows no data for are null and named in no_data. Rows Similarweb hides on its free page (some
   * referring, outgoing and publisher sites) are left out; the totals are as the page gives them. Recent display ads
   * list size and active days; their images are not returned. A domain Similarweb shows no estimate for (unknown to
   * it, or with too little traffic) is a charged 404. Usually 2 to 8 s; allow 90 s. Costs 2 credits.
   */
  async website(options: SimilarwebWebsiteOptions): Promise<Record<string, unknown>> {
    return this.post("website", options);
  }
}
