import type { Scavio } from "../client.js";
import { SOCIAL_TIMEOUT } from "./social.js";

// Douban, 8 endpoints. Options and docs mirror the API's own request schemas.

export interface DoubanChartOptions {
  /**
   * movie_top250 (Top 250 movies), movie_showing (in theaters), movie_hot_gaia (popular movies), tv_hot
   * (popular series), book_bestseller (bestselling books), book_nonfiction (popular nonfiction),
   * music_single (popular music) (e.g. "movie_top250").
   */
  chart: "movie_top250" | "movie_showing" | "movie_hot_gaia" | "tv_hot" | "book_bestseller" | "book_nonfiction" | "music_single";
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface DoubanGroupOptions {
  /** Group number, or its link (e.g. "39338"). */
  group_id: string;
  [key: string]: unknown;
}

export interface DoubanGroupTopicOptions {
  /** Topic link, or its number (e.g. "https://www.douban.com/group/topic/509125930/"). */
  url: string;
  [key: string]: unknown;
}

export interface DoubanPersonOptions {
  /**
   * Celebrity link, or its number. Personage links do not work (e.g.
   * "https://movie.douban.com/celebrity/1054521/").
   */
  url: string;
  [key: string]: unknown;
}

export interface DoubanProfileOptions {
  /** Username or user number, or a profile link (e.g. "ahbei"). */
  username: string;
  [key: string]: unknown;
}

export interface DoubanSearchOptions {
  /** Keyword. */
  keyword: string;
  /** What to search. movie includes series. all when left out. */
  type?: "all" | "movie" | "book" | "music";
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface DoubanSubjectOptions {
  /**
   * Link of a movie, series, book or album, or its number (e.g.
   * "https://movie.douban.com/subject/1292052/").
   */
  url: string;
  /** Only needed when url is a bare number: what the number is. movie when left out. */
  type?: "movie" | "tv" | "book" | "music";
  [key: string]: unknown;
}

export interface DoubanSubjectCommentsOptions {
  /**
   * Link of a movie, series, book or album, or its number (e.g.
   * "https://movie.douban.com/subject/1292052/").
   */
  url: string;
  /** Only needed when url is a bare number: what the number is. movie when left out. */
  type?: "movie" | "tv" | "book" | "music";
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export class DoubanNamespace {
  constructor(private client: Scavio) {}

  private send(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/douban/${path}`, options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * An official Douban chart or list in order, 20 a page: the Top 250 movies, movies in theaters,
   * popular movies and series, bestselling and nonfiction books, popular albums. 6 credits (12 from
   * January 31, 2027); nothing found and failed calls are free.
   */
  async chart(options: DoubanChartOptions): Promise<Record<string, unknown>> {
    return this.send("chart", options);
  }

  /**
   * A Douban group: name, description, tags, member and post counts, and when it was created. 1 credit;
   * nothing found and failed calls are free.
   */
  async group(options: DoubanGroupOptions): Promise<Record<string, unknown>> {
    return this.send("group", options);
  }

  /**
   * A topic in a Douban group with its full text, group, author and up to 100 replies. 1 credit (2 from
   * January 31, 2027); nothing found and failed calls are free.
   */
  async groupTopic(options: DoubanGroupTopicOptions): Promise<Record<string, unknown>> {
    return this.send("group/topic", options);
  }

  /**
   * An actor, director or other film person on Douban: names, photo, short bio, gender, birth date and
   * place, and follower count, as Douban writes them. 3 credits (6 from January 31, 2027); nothing found
   * and failed calls are free.
   */
  async person(options: DoubanPersonOptions): Promise<Record<string, unknown>> {
    return this.send("person", options);
  }

  /**
   * A Douban user's public profile: name, bio, location, follower and following counts, how many books,
   * movies and albums they have marked, post and review counts, and when they joined. 4 credits (9 from
   * January 31, 2027); nothing found and failed calls are free.
   */
  async profile(options: DoubanProfileOptions): Promise<Record<string, unknown>> {
    return this.send("profile", options);
  }

  /**
   * Movies, series, books and albums on Douban that match a title or keyword, up to 20 a page, with
   * rating out of 10, rating count, year and makers. English titles work. 1 credit (2 from January 31,
   * 2027); nothing found and failed calls are free.
   */
  async search(options: DoubanSearchOptions): Promise<Record<string, unknown>> {
    return this.send("search", options);
  }

  /**
   * One Douban entry in full: titles, rating out of 10 and rating count, synopsis, genres, countries,
   * release dates, comment and review counts and honors. Movies and series add directors, cast and
   * running time, books add authors, translators, publisher, pages, price and table of contents, albums
   * add artists and tracks. Fields that do not apply are null or empty. 1 credit (3 from January 31,
   * 2027); nothing found and failed calls are free.
   */
  async subject(options: DoubanSubjectOptions): Promise<Record<string, unknown>> {
    return this.send("subject", options);
  }

  /**
   * Short comments on a movie, series, book or album, most popular first, 20 a page, with the
   * commenter's rating of 1 to 5 stars, like count and location. 3 credits (7 from January 31, 2027);
   * nothing found and failed calls are free.
   */
  async subjectComments(options: DoubanSubjectCommentsOptions): Promise<Record<string, unknown>> {
    return this.send("subject/comments", options);
  }
}
