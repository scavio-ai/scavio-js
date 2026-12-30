import type { Scavio } from "../client.js";
import { SOCIAL_TIMEOUT } from "./social.js";

// Medium, 7 endpoints. Options and docs mirror the API's own request schemas.

export interface MediumPostOptions {
  /**
   * Story link, or its id (e.g.
   * "https://netflixtechblog.com/building-a-real-time-ads-entity-graph-68e747e53371").
   */
  url: string;
  [key: string]: unknown;
}

export interface MediumProfileOptions {
  /** Medium username, with or without @, or a profile link (e.g. "netflixtechblog"). */
  username: string;
  [key: string]: unknown;
}

export interface MediumPublicationOptions {
  /** The publication's name in its Medium link, or the link itself (e.g. "netflix-techblog"). */
  publication: string;
  [key: string]: unknown;
}

export interface MediumPublicationPostsOptions {
  /** The publication's name in its Medium link, or the link itself (e.g. "netflix-techblog"). */
  publication: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface MediumSearchTagsOptions {
  /** Keyword. */
  keyword: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface MediumTagPostsOptions {
  /**
   * Tag as in its Medium link. Spaces become hyphens. Find tags with search/tags (e.g.
   * "machine-learning").
   */
  tag: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface MediumUserPostsOptions {
  /** Medium username, with or without @, or a profile link (e.g. "netflixtechblog"). */
  username: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export class MediumNamespace {
  constructor(private client: Scavio) {}

  private send(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/medium/${path}`, options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * One Medium story by link: full text and paragraphs, tags, clap, clapper and response counts, word
   * count, author and publication. A member-only story comes with its public preview only. 2 credits;
   * nothing found and failed calls are free.
   */
  async post(options: MediumPostOptions): Promise<Record<string, unknown>> {
    return this.send("post", options);
  }

  /**
   * A Medium author: name, bio, follower and following counts, avatar, and whether they are in the
   * Partner Program. 2 credits; nothing found and failed calls are free.
   */
  async profile(options: MediumProfileOptions): Promise<Record<string, unknown>> {
    return this.send("profile", options);
  }

  /**
   * A Medium publication: name, tagline, description, subscriber count, its own domain and who created
   * it. 4 credits (9 from January 31, 2027); nothing found and failed calls are free.
   */
  async publication(options: MediumPublicationOptions): Promise<Record<string, unknown>> {
    return this.send("publication", options);
  }

  /**
   * Stories of a Medium publication, newest first, 10 a page, with text, tags, clap and response counts
   * and reading time. A list ends at the newest 25. The first page has each story's full text, later
   * pages an opening line: send their url to post for the rest. Member-only stories can be cut to the
   * public preview. 1 credit (2 from January 31, 2027); nothing found and failed calls are free.
   */
  async publicationPosts(options: MediumPublicationPostsOptions): Promise<Record<string, unknown>> {
    return this.send("publication/posts", options);
  }

  /**
   * Medium tags that match a keyword, 10 a page, with follower and story counts. 2 credits (5 from
   * January 31, 2027); nothing found and failed calls are free.
   */
  async searchTags(options: MediumSearchTagsOptions): Promise<Record<string, unknown>> {
    return this.send("search/tags", options);
  }

  /**
   * The latest 25 stories under a Medium tag, 10 a page, with text, tags, clap and response counts and
   * reading time. Stories come in every language. 1 credit (2 from January 31, 2027); nothing found and
   * failed calls are free.
   */
  async tagPosts(options: MediumTagPostsOptions): Promise<Record<string, unknown>> {
    return this.send("tag/posts", options);
  }

  /**
   * An author's stories, newest first, 10 a page, with text, tags, clap and response counts and reading
   * time. A list ends at the newest 25. The first page has each story's full text, later pages an
   * opening line: send their url to post for the rest. Member-only stories can be cut to the public
   * preview. 1 credit (2 from January 31, 2027); nothing found and failed calls are free.
   */
  async userPosts(options: MediumUserPostsOptions): Promise<Record<string, unknown>> {
    return this.send("user/posts", options);
  }
}
