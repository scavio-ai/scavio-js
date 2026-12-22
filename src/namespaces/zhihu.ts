import type { Scavio } from "../client.js";
import { SOCIAL_TIMEOUT } from "./social.js";

// Zhihu, 27 endpoints. Options and docs mirror the API's own request schemas.

export interface ZhihuArticleEndorsementOptions {
  /** Article id or link (e.g. "https://zhuanlan.zhihu.com/p/582594777"). */
  article: string;
  [key: string]: unknown;
}

export interface ZhihuArticleRelatedOptions {
  /** Article id or link (e.g. "https://zhuanlan.zhihu.com/p/582594777"). */
  article: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface ZhihuColumnPostsOptions {
  /** Column id or link. Find one with search/columns (e.g. "pydatalysis"). */
  column: string;
  [key: string]: unknown;
}

export interface ZhihuPinOptions {
  /**
   * Id or link of an idea, Zhihu's short post (e.g. "https://www.zhihu.com/pin/2111886344028938886").
   */
  pin: string;
  [key: string]: unknown;
}

export interface ZhihuPinCommentsOptions {
  /**
   * Id or link of an idea, Zhihu's short post (e.g. "https://www.zhihu.com/pin/2111886344028938886").
   */
  pin: string;
  [key: string]: unknown;
}

export interface ZhihuPostOptions {
  /**
   * Link of an answer or an article (e.g. "https://www.zhihu.com/question/314817883/answer/619744795").
   */
  url: string;
  [key: string]: unknown;
}

export interface ZhihuPostCommentsOptions {
  /**
   * Link of an answer or an article (e.g. "https://www.zhihu.com/question/314817883/answer/619744795").
   */
  url: string;
  [key: string]: unknown;
}

export interface ZhihuPostCommentsRepliesOptions {
  /**
   * Link of an answer or an article (e.g. "https://www.zhihu.com/question/314817883/answer/619744795").
   */
  url: string;
  /** id of a comment with a reply_count above 0, from post/comments (e.g. "606669865"). */
  comment_id: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface ZhihuProfileOptions {
  /**
   * Zhihu username: the last part of a profile link, or the link itself. Not the display name: find the
   * username with search/users (e.g. "hua-wei-62-16").
   */
  username: string;
  [key: string]: unknown;
}

export interface ZhihuQuestionOptions {
  /**
   * Question id or link. A link to one of its answers works too (e.g.
   * "https://www.zhihu.com/question/314817883").
   */
  question: string;
  [key: string]: unknown;
}

export interface ZhihuQuestionAnswersOptions {
  /**
   * Question id or link. A link to one of its answers works too (e.g.
   * "https://www.zhihu.com/question/314817883").
   */
  question: string;
  /** Sort. */
  sort?: "default" | "newest";
  [key: string]: unknown;
}

export interface ZhihuQuestionCommentsOptions {
  /**
   * Question id or link. A link to one of its answers works too (e.g.
   * "https://www.zhihu.com/question/314817883").
   */
  question: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface ZhihuQuestionRelatedOptions {
  /**
   * Question id or link. A link to one of its answers works too (e.g.
   * "https://www.zhihu.com/question/314817883").
   */
  question: string;
  [key: string]: unknown;
}

export interface ZhihuSearchOptions {
  /** Keyword. */
  keyword: string;
  /** Content type. */
  content_type?: "all" | "answer" | "article";
  /** Sort. */
  sort?: "relevance" | "newest" | "most_liked";
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface ZhihuSearchColumnsOptions {
  /** Keyword. */
  keyword: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface ZhihuSearchEbooksOptions {
  /** Keyword. */
  keyword: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface ZhihuSearchPapersOptions {
  /** Keyword. */
  keyword: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface ZhihuSearchPremiumOptions {
  /** Keyword. */
  keyword: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface ZhihuSearchSuggestionsOptions {
  /** Keyword. */
  keyword: string;
  [key: string]: unknown;
}

export interface ZhihuSearchTopicsOptions {
  /** Keyword. */
  keyword: string;
  [key: string]: unknown;
}

export interface ZhihuSearchUsersOptions {
  /** Keyword. */
  keyword: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface ZhihuUserAnswersOptions {
  /**
   * Zhihu username: the last part of a profile link, or the link itself. Not the display name: find the
   * username with search/users (e.g. "hua-wei-62-16").
   */
  username: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface ZhihuUserArticlesOptions {
  /**
   * Zhihu username: the last part of a profile link, or the link itself. Not the display name: find the
   * username with search/users (e.g. "hua-wei-62-16").
   */
  username: string;
  [key: string]: unknown;
}

export interface ZhihuUserPinsOptions {
  /**
   * Zhihu username: the last part of a profile link, or the link itself. Not the display name: find the
   * username with search/users (e.g. "hua-wei-62-16").
   */
  username: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export class ZhihuNamespace {
  constructor(private client: Scavio) {}

  private send(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/zhihu/${path}`, options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * The line Zhihu shows under an article about who endorsed it, such as how many people liked it, and
   * what kind of line it is. 1 credit; nothing found and failed calls are free.
   */
  async articleEndorsement(options: ZhihuArticleEndorsementOptions): Promise<Record<string, unknown>> {
    return this.send("article/endorsement", options);
  }

  /**
   * Articles Zhihu recommends under an article, up to 12 a page, with text and like counts. 1 credit;
   * nothing found and failed calls are free.
   */
  async articleRelated(options: ZhihuArticleRelatedOptions): Promise<Record<string, unknown>> {
    return this.send("article/related", options);
  }

  /**
   * The 10 newest articles, answers and ideas of a Zhihu column. Zhihu shows visitors no older ones. 1
   * credit; nothing found and failed calls are free.
   */
  async columnPosts(options: ZhihuColumnPostsOptions): Promise<Record<string, unknown>> {
    return this.send("column/posts", options);
  }

  /**
   * One Zhihu idea (pin, a short post): text, images, dates, like, comment, repost and collect counts
   * and author. A video idea also carries its cover image. 1 credit; nothing found and failed calls are
   * free.
   */
  async pin(options: ZhihuPinOptions): Promise<Record<string, unknown>> {
    return this.send("pin", options);
  }

  /**
   * The first 20 comments on a Zhihu idea, in Zhihu's order, with like and reply counts. There are no
   * further pages. 1 credit; nothing found and failed calls are free.
   */
  async pinComments(options: ZhihuPinCommentsOptions): Promise<Record<string, unknown>> {
    return this.send("pin/comments", options);
  }

  /**
   * One Zhihu answer or article with its full text, date, like, comment and collect counts and author. 1
   * credit; nothing found and failed calls are free.
   */
  async post(options: ZhihuPostOptions): Promise<Record<string, unknown>> {
    return this.send("post", options);
  }

  /**
   * The first 20 comments on a Zhihu answer or article, in Zhihu's order, with like and reply counts.
   * There are no further pages: read the replies to a comment with post/comments/replies. 1 credit;
   * nothing found and failed calls are free.
   */
  async postComments(options: ZhihuPostCommentsOptions): Promise<Record<string, unknown>> {
    return this.send("post/comments", options);
  }

  /**
   * Replies to one comment on a Zhihu answer or article, 20 a page, with likes and who is answered. 1
   * credit; nothing found and failed calls are free.
   */
  async postCommentsReplies(options: ZhihuPostCommentsRepliesOptions): Promise<Record<string, unknown>> {
    return this.send("post/comments/replies", options);
  }

  /**
   * A Zhihu account: name, bio, avatar, follower, answer and article counts and likes received. 1
   * credit; nothing found and failed calls are free.
   */
  async profile(options: ZhihuProfileOptions): Promise<Record<string, unknown>> {
    return this.send("profile", options);
  }

  /**
   * A Zhihu question: title, description, topics, answer, follower, visit, comment and like counts,
   * dates and who asked it. 1 credit; nothing found and failed calls are free.
   */
  async question(options: ZhihuQuestionOptions): Promise<Record<string, unknown>> {
    return this.send("question", options);
  }

  /**
   * Top answers to a Zhihu question with full text, likes, comments, collects and thanks. Zhihu shows
   * visitors only a few, often 3 to 5 and never more than 20, and there are no further pages. 1 credit;
   * nothing found and failed calls are free.
   */
  async questionAnswers(options: ZhihuQuestionAnswersOptions): Promise<Record<string, unknown>> {
    return this.send("question/answers", options);
  }

  /**
   * Comments on a Zhihu question itself, not on its answers, 10 a page, in Zhihu's order. 1 credit;
   * nothing found and failed calls are free.
   */
  async questionComments(options: ZhihuQuestionCommentsOptions): Promise<Record<string, unknown>> {
    return this.send("question/comments", options);
  }

  /**
   * Up to 5 questions Zhihu shows beside a question, with answer, follower and comment counts. 1 credit;
   * nothing found and failed calls are free.
   */
  async questionRelated(options: ZhihuQuestionRelatedOptions): Promise<Record<string, unknown>> {
    return this.send("question/related", options);
  }

  /**
   * Zhihu answers and articles that match a keyword, up to 20 a page, with like, comment and collect
   * counts and the author. Filter by answers or articles and sort by relevance, newest or most liked. 1
   * credit; nothing found and failed calls are free.
   */
  async search(options: ZhihuSearchOptions): Promise<Record<string, unknown>> {
    return this.send("search", options);
  }

  /**
   * Zhihu columns (blogs run by one author) that match a keyword, 20 a page, with follower, like and
   * article counts. 1 credit; nothing found and failed calls are free.
   */
  async searchColumns(options: ZhihuSearchColumnsOptions): Promise<Record<string, unknown>> {
    return this.send("search/columns", options);
  }

  /**
   * About 12 searches from the discover box of Zhihu's search page, in Zhihu's order, with its hot or
   * new label. 1 credit; nothing found and failed calls are free.
   */
  async searchDiscover(): Promise<Record<string, unknown>> {
    return this.send("search/discover", {});
  }

  /**
   * Ebooks on Zhihu, and chapters inside them, that match a keyword, about 20 a page, with an extract.
   * type is publication for a whole book and publication_chapter for a chapter. 1 credit; nothing found
   * and failed calls are free.
   */
  async searchEbooks(options: ZhihuSearchEbooksOptions): Promise<Record<string, unknown>> {
    return this.send("search/ebooks", options);
  }

  /**
   * Chinese journal papers listed on Zhihu that match a keyword, with abstract, authors, keywords,
   * journal, year, volume and issue. The number per page varies. 1 credit; nothing found and failed
   * calls are free.
   */
  async searchPapers(options: ZhihuSearchPapersOptions): Promise<Record<string, unknown>> {
    return this.send("search/papers", options);
  }

  /**
   * Zhihu's paid stories and columns that match a keyword, 20 a page: title, opening lines, the series
   * it belongs to, likes and comments. The paid text itself is not included. Chinese keywords work best.
   * 1 credit; nothing found and failed calls are free.
   */
  async searchPremium(options: ZhihuSearchPremiumOptions): Promise<Record<string, unknown>> {
    return this.send("search/premium", options);
  }

  /**
   * Up to 10 searches Zhihu suggests while a keyword is typed, in Zhihu's order. 1 credit; nothing found
   * and failed calls are free.
   */
  async searchSuggestions(options: ZhihuSearchSuggestionsOptions): Promise<Record<string, unknown>> {
    return this.send("search/suggestions", options);
  }

  /**
   * Up to 20 Zhihu topics that match a keyword, with follower, question and visit counts. 1 credit;
   * nothing found and failed calls are free.
   */
  async searchTopics(options: ZhihuSearchTopicsOptions): Promise<Record<string, unknown>> {
    return this.send("search/topics", options);
  }

  /**
   * About 30 searches Zhihu rotates in its search box now, in Zhihu's order, with its hot or new label.
   * 1 credit; nothing found and failed calls are free.
   */
  async searchTrending(): Promise<Record<string, unknown>> {
    return this.send("search/trending", {});
  }

  /**
   * Zhihu accounts that match a name or keyword, 20 a page, with bio, follower, answer and article
   * counts and likes received. 1 credit; nothing found and failed calls are free.
   */
  async searchUsers(options: ZhihuSearchUsersOptions): Promise<Record<string, unknown>> {
    return this.send("search/users", options);
  }

  /**
   * The 30 questions on Zhihu's hot list now, in rank order, with the heat score Zhihu shows and answer
   * and follower counts. 1 credit; nothing found and failed calls are free.
   */
  async trending(): Promise<Record<string, unknown>> {
    return this.send("trending", {});
  }

  /**
   * Answers a Zhihu account has written, newest first, 20 a page, with the question title, full text and
   * like and comment counts. 1 credit; nothing found and failed calls are free.
   */
  async userAnswers(options: ZhihuUserAnswersOptions): Promise<Record<string, unknown>> {
    return this.send("user/answers", options);
  }

  /**
   * Up to 20 articles a Zhihu account has published, with text and like and comment counts. There are no
   * further pages. 1 credit; nothing found and failed calls are free.
   */
  async userArticles(options: ZhihuUserArticlesOptions): Promise<Record<string, unknown>> {
    return this.send("user/articles", options);
  }

  /**
   * Ideas (pins, Zhihu's short posts) of an account, newest first, 20 a page, with images and like,
   * comment, repost and collect counts. 1 credit; nothing found and failed calls are free.
   */
  async userPins(options: ZhihuUserPinsOptions): Promise<Record<string, unknown>> {
    return this.send("user/pins", options);
  }
}
