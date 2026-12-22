import type { Scavio } from "../client.js";
import { SOCIAL_TIMEOUT } from "./social.js";

export interface XSearchOptions {
  /** Search query (1-500 characters). */
  search: string;
  /**
   * Result category (default Top). Latest returns recent posts sorted newest first within each page.
   * People returns one row per account, with the account in `author`.
   */
  search_type?: "Top" | "Latest" | "People" | "Photos" | "Videos";
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface XTweetOptions {
  /** A numeric tweet id or a tweet link (e.g. "2134967253594456078"). */
  tweet_id: string;
  [key: string]: unknown;
}

export interface XTweetCommentsOptions {
  /** Tweet id. */
  tweet_id: string;
  /** 'top' (ranked) or 'latest' (chronological); default 'top'. */
  rank?: "top" | "latest";
  /** Pagination cursor from a prior response. */
  cursor?: string;
  [key: string]: unknown;
}

export interface XTweetRetweetersOptions {
  /** Tweet id. */
  tweet_id: string;
  /** Pagination cursor from a prior response. */
  cursor?: string;
  [key: string]: unknown;
}

export interface XUserOptions {
  /** An X handle (without @) (e.g. "nasa"). */
  screen_name: string;
  [key: string]: unknown;
}

export interface XUserFeedOptions {
  /** An X handle (without the @). */
  screen_name: string;
  /** Pagination cursor from a prior response. */
  cursor?: string;
  [key: string]: unknown;
}

export interface XTrendingOptions {
  /** Country name (default UnitedStates), Worldwide, or a two-letter code (e.g. "UnitedStates"). */
  country?: string;
  [key: string]: unknown;
}

export interface XSearchCommunitiesOptions {
  /** Search query (1-500 characters). */
  keyword: string;
  /** Pagination cursor from a prior response. */
  cursor?: string;
  [key: string]: unknown;
}

export interface XCommunityOptions {
  /** Numeric X Community id, as a string. */
  community_id: string;
  [key: string]: unknown;
}

export interface XCommunityTweetsOptions {
  /** Numeric X Community id, as a string. */
  community_id: string;
  /** Recency (newest first) is the only order. */
  ranking?: "Recency";
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export class XNamespace {
  constructor(private client: Scavio) {}

  /** Search tweets and people. 1 credit; nothing found is free. */
  async search(
    options: XSearchOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/x/search", options, undefined, SOCIAL_TIMEOUT);
  }

  /** Full details for a single tweet. 1 credit; nothing found is free. */
  async tweet(
    options: XTweetOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/x/tweet", options, undefined, SOCIAL_TIMEOUT);
  }

  async tweetComments(
    options: XTweetCommentsOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v1/x/tweet/comments", options);
  }

  async tweetRetweeters(
    options: XTweetRetweetersOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v1/x/tweet/retweeters", options);
  }

  /** Profile details for a user. 1 credit; nothing found is free. */
  async user(
    options: XUserOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/x/user", options, undefined, SOCIAL_TIMEOUT);
  }

  /** A user's tweets, with the pinned tweet on its own. 1 credit; nothing found is free. */
  async userTweets(
    options: XUserFeedOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/x/user/tweets", options, undefined, SOCIAL_TIMEOUT);
  }

  async userReplies(
    options: XUserFeedOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v1/x/user/replies", options);
  }

  /** A user's media tweets. 1 credit; nothing found is free. */
  async userMedia(
    options: XUserFeedOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/x/user/media", options, undefined, SOCIAL_TIMEOUT);
  }

  async userFollowers(
    options: XUserFeedOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v1/x/user/followers", options);
  }

  async userFollowings(
    options: XUserFeedOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v1/x/user/followings", options);
  }

  /** Trending topics for a country, in rank order. 1 credit; nothing found is free. */
  async trending(
    options: XTrendingOptions = {},
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/x/trending", options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * Find X Communities by keyword, with member counts, topic and NSFW flag.
   * Costs 1 credit.
   */
  async searchCommunities(
    options: XSearchCommunitiesOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v1/x/search/communities", options);
  }

  /**
   * Details for an X Community: name, description, creation date, member count, topic and rules. 1
   * credit; nothing found is free.
   */
  async community(options: XCommunityOptions): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/x/community", options, undefined, SOCIAL_TIMEOUT);
  }

  /** Posts in an X Community, newest first, with pagination. 1 credit; nothing found is free. */
  async communityTweets(
    options: XCommunityTweetsOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/x/community/tweets", options, undefined, SOCIAL_TIMEOUT);
  }
}
