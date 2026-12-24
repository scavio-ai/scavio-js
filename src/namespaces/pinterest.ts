import type { Scavio } from "../client.js";

// Pinterest, 6 endpoints. Options and docs mirror the API's own request schemas.

export interface PinterestBoardOptions {
  /**
   * Board URL, a username/slug pair like pinterest/spice-up-your-dinner-plans, or a numeric board id. With a
   * bare id the board metadata cannot be fetched, so the response's board field is null.
   */
  board: string;
  /**
   * Opaque pagination cursor from a previous response. Omit for the first page; when the response's cursor is
   * null the feed is exhausted.
   */
  cursor?: string;
  /** Pins per page, 1-50. Default 25. */
  page_size?: number;
  [key: string]: unknown;
}

export interface PinterestPinOptions {
  /**
   * Pin URL on any Pinterest domain, a bare numeric pin id, or a pin.it share link. Temporary ids that
   * start with e1_, which Pinterest now shows in search and board results, cannot be looked up.
   */
  pin: string;
  [key: string]: unknown;
}

export interface PinterestProfileOptions {
  /**
   * Pinterest username (optionally with a leading @) or a profile URL like
   * https://www.pinterest.com/pinterest/.
   */
  username: string;
  [key: string]: unknown;
}

export interface PinterestSearchOptions {
  query: string;
  /**
   * Opaque pagination cursor from a previous response. Omit for the first page; when the response's cursor is
   * null the feed is exhausted.
   */
  cursor?: string;
  [key: string]: unknown;
}

export interface PinterestUrlStatsOptions {
  /**
   * 1-10 absolute http(s) URLs. Matching is exact-string on Pinterest's side (scheme, trailing slash and query
   * variants count separately), and counts can be 0 or stale for some domains.
   */
  urls: string[];
  [key: string]: unknown;
}

export interface PinterestUserBoardsOptions {
  /**
   * Pinterest username (optionally with a leading @) or a profile URL like
   * https://www.pinterest.com/pinterest/.
   */
  username: string;
  /**
   * Opaque pagination cursor from a previous response. Omit for the first page; when the response's cursor is
   * null the feed is exhausted.
   */
  cursor?: string;
  [key: string]: unknown;
}

export class PinterestNamespace {
  constructor(private client: Scavio) {}

  private send(endpoint: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/pinterest/${endpoint}`, options);
  }

  /**
   * A board's metadata plus a page of its pins, cursor-paginated. Accepts a board URL, a username/slug pair,
   * or a numeric board id (metadata is only available for the first two forms). Costs 1 credit.
   */
  async board(options: PinterestBoardOptions): Promise<Record<string, unknown>> {
    return this.send("board", options);
  }

  /**
   * Full details for one pin: save/share/comment counts, reactions, destination-page metadata, video URL,
   * dominant color, board, pinner and original pinner. Accepts a pin URL, a bare pin id, or a pin.it share
   * link. Costs 1 credit.
   */
  async pin(options: PinterestPinOptions): Promise<Record<string, unknown>> {
    return this.send("pin", options);
  }

  /**
   * A user's public profile: bio, website, follower/following counts, pin and board counts, merchant and
   * partner flags, account creation date. Costs 1 credit.
   */
  async profile(options: PinterestProfileOptions): Promise<Record<string, unknown>> {
    return this.send("profile", options);
  }

  /**
   * Search Pinterest pins by keyword: title, description, image renditions, external destination link, video
   * URL for video pins, board and pinner. Cursor-paginated; feed the response's cursor back to get the next
   * page. Costs 1 credit.
   */
  async search(options: PinterestSearchOptions): Promise<Record<string, unknown>> {
    return this.send("search", options);
  }

  /**
   * How many times external URLs have been saved to Pinterest, up to 10 URLs per call. 1 credit for 1-5 URLs,
   * 2 credits for 6-10. Counts come from Pinterest's own save-count widget and can be 0 or stale for some
   * domains. Costs 1 credit.
   */
  async urlStats(options: PinterestUrlStatsOptions): Promise<Record<string, unknown>> {
    return this.send("url-stats", options);
  }

  /**
   * All public boards of a user: name, URL and slug, description, pin/follower/section counts, cover image and
   * owner. Costs 1 credit.
   */
  async userBoards(options: PinterestUserBoardsOptions): Promise<Record<string, unknown>> {
    return this.send("user/boards", options);
  }
}
