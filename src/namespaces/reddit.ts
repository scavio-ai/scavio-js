import type { Scavio } from "../client.js";
import { SOCIAL_TIMEOUT } from "./social.js";

/** Sort orders of userComments(). */
export type RedditSort = "HOT" | "NEW" | "TOP" | "BEST" | "CONTROVERSIAL";
/** Subreddit feed sort orders. */
export type RedditFeedSort = "BEST" | "HOT" | "NEW" | "TOP" | "RISING";

/**
 * Search takes only `query` and `cursor`. There is no result-type or sort
 * filter on the source site: anything else is dropped server-side.
 */
export interface RedditSearchOptions {
  /** Search query (1-500 characters). */
  query: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface RedditSearchSuggestionsOptions {
  /** Search query (1-500 characters). */
  query: string;
  [key: string]: unknown;
}

export interface RedditPostOptions {
  /** Post fullname (t3_...) or bare id (e.g. "t3_1ym8ska"). */
  post_id?: string;
  /** Full Reddit post URL. */
  url?: string;
  [key: string]: unknown;
}

export interface RedditPostCommentsOptions {
  /** Post fullname (t3_...). */
  post_id: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface RedditCommentRepliesOptions {
  /** Post fullname (t3_...). */
  post_id: string;
  /** reply_cursor of a comment from postComments(). */
  cursor: string;
  [key: string]: unknown;
}

export interface RedditSubredditOptions {
  /** Subreddit name (without r/). */
  subreddit: string;
  [key: string]: unknown;
}

export interface RedditSubredditPostsOptions {
  /** Subreddit name (without r/). */
  subreddit: string;
  /** HOT (default), NEW, TOP, BEST or RISING. */
  sort?: "BEST" | "HOT" | "NEW" | "TOP" | "RISING";
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface RedditUserOptions {
  /** Redditor username (without u/). */
  username: string;
  [key: string]: unknown;
}

export interface RedditUserFeedOptions {
  /** Redditor username (without u/). */
  username: string;
  /** Sort order (default 'NEW'). */
  sort?: RedditSort;
  /** Pagination cursor from a prior response. */
  cursor?: string;
  [key: string]: unknown;
}

export interface RedditUserPostsOptions {
  /** Redditor username (without u/). */
  username: string;
  /** NEW (default), HOT, TOP or BEST. */
  sort?: "HOT" | "NEW" | "TOP" | "BEST";
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface RedditPopularOptions {
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export type RedditCommentSearchSort = "RELEVANCE" | "HOT" | "TOP" | "NEW";

export interface RedditSearchCommentsOptions {
  /** Search query (1-500 characters). */
  query: string;
  /** Sort order (server default 'RELEVANCE'). */
  sort?: RedditCommentSearchSort;
  /** Pagination cursor from a prior response. */
  cursor?: string;
  [key: string]: unknown;
}

export interface RedditSearchSubredditsOptions {
  /** Search query (1-500 characters). */
  query: string;
  /** Pagination cursor from a prior response. */
  cursor?: string;
  [key: string]: unknown;
}

export class RedditNamespace {
  constructor(private client: Scavio) {}

  /** Search Reddit posts, with each post's text. 1 credit; nothing found is free. */
  async search(
    options: RedditSearchOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/reddit/search", options, undefined, SOCIAL_TIMEOUT);
  }

  /** Autocomplete suggestions for a query. 1 credit; nothing found is free. */
  async searchSuggestions(
    options: RedditSearchSuggestionsOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/reddit/search/suggestions", options, undefined, SOCIAL_TIMEOUT);
  }

  /** Full details for a single post, by id, link or share link. 1 credit; nothing found is free. */
  async post(options: RedditPostOptions): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/reddit/post", options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * Comments on a post, in Reddit's own order. Each comment carries a reply_cursor for its replies. 1
   * credit; nothing found is free.
   */
  async postComments(
    options: RedditPostCommentsOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/reddit/post/comments", options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * Replies to a comment, including replies to replies, by the comment's reply_cursor. 1 credit; nothing
   * found is free.
   */
  async commentReplies(
    options: RedditCommentRepliesOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/reddit/post/comments/replies", options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * Metadata for a subreddit: members, weekly visitors, description, type, icon and creation date. 1
   * credit; nothing found is free.
   */
  async subreddit(
    options: RedditSubredditOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/reddit/subreddit", options, undefined, SOCIAL_TIMEOUT);
  }

  /** A subreddit's post feed. 1 credit; nothing found is free. */
  async subredditPosts(
    options: RedditSubredditPostsOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/reddit/subreddit/posts", options, undefined, SOCIAL_TIMEOUT);
  }

  /** A redditor's profile and karma. 1 credit; nothing found is free. */
  async user(options: RedditUserOptions): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/reddit/user", options, undefined, SOCIAL_TIMEOUT);
  }

  /** A redditor's submitted posts. 1 credit; nothing found is free. */
  async userPosts(
    options: RedditUserPostsOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/reddit/user/posts", options, undefined, SOCIAL_TIMEOUT);
  }

  async userComments(
    options: RedditUserFeedOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v1/reddit/user/comments", options);
  }

  /** The site-wide popular feed. 1 credit; nothing found is free. */
  async popular(
    options: RedditPopularOptions = {},
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/reddit/popular", options, undefined, SOCIAL_TIMEOUT);
  }

  /** Current trending search queries. 1 credit; nothing found is free. */
  async trending(): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/reddit/trending", {}, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * Search Reddit comments by keyword. Each result carries the comment text,
   * author, score and date, plus the post and subreddit it was left on.
   * Costs 1 credit.
   */
  async searchComments(
    options: RedditSearchCommentsOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v1/reddit/search/comments", options);
  }

  /**
   * Find subreddits by keyword, with subscriber counts, descriptions and NSFW
   * flags. Costs 1 credit.
   */
  async searchSubreddits(
    options: RedditSearchSubredditsOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v1/reddit/search/subreddits", options);
  }
}
