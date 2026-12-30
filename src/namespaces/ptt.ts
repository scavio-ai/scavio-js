import type { Scavio } from "../client.js";
import { SOCIAL_TIMEOUT } from "./social.js";

// PTT, 6 endpoints. Options and docs mirror the API's own request schemas.

export interface PttBoardPostsOptions {
  /** English board name (any case) or a board link (e.g. "Stock"). */
  board: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface PttBoardsDirectoryOptions {
  /** id of a row of type folder (e.g. "2870"). */
  folder_id?: string;
  [key: string]: unknown;
}

export interface PttBoardsTrendingOptions {
  /** Only hot boards whose name or title contains this (e.g. "baseball"). */
  keyword?: string;
  [key: string]: unknown;
}

export interface PttPostOptions {
  /**
   * Post link, as in the url of a listed post (e.g.
   * "https://www.ptt.cc/bbs/Stock/M.1797928322.A.714.html").
   */
  url: string;
  [key: string]: unknown;
}

export interface PttPostCommentsOptions {
  /**
   * Post link, as in the url of a listed post (e.g.
   * "https://www.ptt.cc/bbs/Stock/M.1797928322.A.714.html").
   */
  url: string;
  /** push = upvote, boo = downvote, arrow = neutral. Default all. */
  sentiment?: "all" | "push" | "boo" | "arrow";
  /** Only this user's comments. */
  username?: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface PttSearchOptions {
  /** English board name (any case) or a board link (e.g. "Stock"). */
  board: string;
  /**
   * Words in the title. PTT's own operators work too: author:<username>, recommend:50 (at least 50
   * pushes), thread:<title> (e.g. "NVIDIA").
   */
  keyword: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export class PttNamespace {
  constructor(private client: Scavio) {}

  private send(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/ptt/${path}`, options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * Posts on one board of PTT, Taiwan's largest bulletin board, newest first, about 20 a page. The first
   * page also carries the pinned posts. score is pushes minus boos as the board shows it, so it stops at
   * 100. 9 credits (19 from January 31, 2027); nothing found and failed calls are free.
   */
  async boardPosts(options: PttBoardPostsOptions): Promise<Record<string, unknown>> {
    return this.send("board/posts", options);
  }

  /**
   * One level of PTT's board directory. Without folder_id it is the top level. Send the id of a folder
   * as folder_id to open it; a row of type board is a board whose name the other endpoints take. 2
   * credits (5 from January 31, 2027); nothing found and failed calls are free.
   */
  async boardsDirectory(options: PttBoardsDirectoryOptions = {}): Promise<Record<string, unknown>> {
    return this.send("boards/directory", options);
  }

  /**
   * PTT's busiest boards right now, up to 128 in one answer, by the number of people online. A board's
   * name is what the other endpoints take as board. 2 credits (5 from January 31, 2027); nothing found
   * and failed calls are free.
   */
  async boardsTrending(options: PttBoardsTrendingOptions = {}): Promise<Record<string, unknown>> {
    return this.send("boards/trending", options);
  }

  /**
   * One PTT post with its full text, links, images and every comment in one answer, plus its push, boo
   * and neutral (arrow) counts. posted_at_local of a comment is month, day and time in Taiwan: PTT shows
   * no year. 1 credit; nothing found and failed calls are free.
   */
  async post(options: PttPostOptions): Promise<Record<string, unknown>> {
    return this.send("post", options);
  }

  /**
   * Comments on a PTT post in floor order, 50 a page, optionally only pushes, boos or arrows, or only
   * one user's. total_count is the number that match. The post endpoint returns all comments at once. 1
   * credit; nothing found and failed calls are free.
   */
  async postComments(options: PttPostCommentsOptions): Promise<Record<string, unknown>> {
    return this.send("post/comments", options);
  }

  /**
   * Posts on one PTT board whose title matches a keyword, newest first, 20 a page. PTT has no search
   * across boards. score is pushes minus boos as the board shows it, so it stops at 100. 9 credits (19
   * from January 31, 2027); nothing found and failed calls are free.
   */
  async search(options: PttSearchOptions): Promise<Record<string, unknown>> {
    return this.send("search", options);
  }
}
