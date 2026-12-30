import type { Scavio } from "../client.js";
import { SOCIAL_TIMEOUT } from "./social.js";

// Discourse, 3 endpoints. Options and docs mirror the API's own request schemas.

export interface DiscourseLatestOptions {
  /** Forum: huggingface (default), pytorch, openai or cursor. */
  forum?: "huggingface" | "pytorch" | "openai" | "cursor";
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface DiscourseSearchOptions {
  /** Keyword. */
  keyword: string;
  /** Forum: huggingface (default), pytorch, openai or cursor. */
  forum?: "huggingface" | "pytorch" | "openai" | "cursor";
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface DiscourseTopicOptions {
  /**
   * Topic link, or the topic's number together with forum (e.g.
   * "https://discuss.huggingface.co/t/some-topic/193250").
   */
  url: string;
  /** Forum: huggingface (default), pytorch, openai or cursor. */
  forum?: "huggingface" | "pytorch" | "openai" | "cursor";
  [key: string]: unknown;
}

export class DiscourseNamespace {
  constructor(private client: Scavio) {}

  private send(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/discourse/${path}`, options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * The topics with the latest activity on the Hugging Face, PyTorch, OpenAI or Cursor forum, 30 a page,
   * with view, reply and like counts. 7 credits (14 from January 31, 2027); nothing found and failed
   * calls are free.
   */
  async latest(options: DiscourseLatestOptions = {}): Promise<Record<string, unknown>> {
    return this.send("latest", options);
  }

  /**
   * Posts and replies that match a keyword on one of the four forums, 50 a page, with the matching
   * excerpt and the topic each belongs to. 6 credits (13 from January 31, 2027); nothing found and
   * failed calls are free.
   */
  async search(options: DiscourseSearchOptions): Promise<Record<string, unknown>> {
    return this.send("search", options);
  }

  /**
   * A topic with its view, reply and like counts and its first posts in full text, up to 20. Post 1 is
   * the opening post. 3 credits (5 from January 31, 2027); nothing found and failed calls are free.
   */
  async topic(options: DiscourseTopicOptions): Promise<Record<string, unknown>> {
    return this.send("topic", options);
  }
}
