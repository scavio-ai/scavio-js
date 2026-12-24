import type { Scavio } from "../client.js";
import { SOCIAL_TIMEOUT } from "./social.js";

export interface TikTokProfileOptions {
  /** TikTok username, with or without the @ (e.g. "nike"). */
  username: string;
  [key: string]: unknown;
}

export interface TikTokUserPostsOptions {
  /** TikTok username, with or without the @ (e.g. "nike"). */
  username: string;
  /**
   * next_cursor from the previous response, sent with the same parameters within 24 hours. Leave out for
   * the first page.
   */
  cursor?: string;
  /** 0 = latest (default), 1 = popular. */
  sort_type?: "0" | "1";
  [key: string]: unknown;
}

export interface TikTokVideoOptions {
  /** TikTok video id. */
  video_id: string;
  [key: string]: unknown;
}

export interface TikTokVideoTranscriptOptions {
  /** TikTok video id. Pass this or `url`. */
  video_id?: string;
  /**
   * A TikTok video link, instead of video_id (e.g.
   * "https://www.tiktok.com/@nike/video/7721030084617866509").
   */
  url?: string;
  [key: string]: unknown;
}

export interface TikTokVideoCommentsOptions {
  /** TikTok video id. */
  video_id: string;
  /**
   * next_cursor from the previous response, sent with the same parameters within 24 hours. Leave out for
   * the first page.
   */
  cursor?: string;
  [key: string]: unknown;
}

export interface TikTokCommentRepliesOptions {
  /** TikTok video id. */
  video_id: string;
  /** Parent comment id. */
  comment_id: string;
  /**
   * next_cursor from the previous response, sent with the same parameters within 24 hours. Leave out for
   * the first page.
   */
  cursor?: string;
  [key: string]: unknown;
}

export interface TikTokSearchVideosOptions {
  /** Search keyword (1-500 characters). */
  keyword: string;
  /**
   * next_cursor from the previous response, sent with the same parameters within 24 hours. Leave out for
   * the first page.
   */
  cursor?: string;
  [key: string]: unknown;
}

export interface TikTokSearchUsersOptions {
  /** Search keyword (1-500 characters). */
  keyword: string;
  /**
   * next_cursor from the previous response, sent with the same parameters within 24 hours. Leave out for
   * the first page.
   */
  cursor?: string;
  [key: string]: unknown;
}

export interface TikTokHashtagOptions {
  /** Hashtag name (without the #). */
  hashtag_name?: string;
  /** Hashtag id. */
  hashtag_id?: string;
  [key: string]: unknown;
}

export interface TikTokHashtagVideosOptions {
  /** Hashtag id. */
  hashtag_id: string;
  /** Pagination cursor (default '0'). */
  cursor?: string;
  /** Results per page (1-30). */
  count?: number;
  [key: string]: unknown;
}

export interface TikTokUserFollowersOptions {
  /** TikTok sec_user_id. */
  sec_user_id: string;
  /** Results per page (1-20). */
  count?: number;
  /** Pagination token from a prior response. */
  page_token?: string;
  /** Minimum timestamp cursor. */
  min_time?: number;
  [key: string]: unknown;
}

export interface TikTokUserFollowingsOptions {
  /** TikTok username, with or without the @ (e.g. "nike"). */
  username?: string;
  /**
   * The account's sec_user_id, instead of username (e.g.
   * "MS4wLjABAAAA_3ndMt8d_tECTdpKgCxcx238tOnQZX-20wqN01aMui5zQ7hsqSdff-jC5qYC-Cl_").
   */
  sec_user_id?: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  page_token?: string;
  [key: string]: unknown;
}

export interface TikTokTrendingVideosOptions {
  /** Requested videos (1-15, server default 15). About 6 come back per call whatever is set. */
  count?: number;
  [key: string]: unknown;
}

export interface TikTokSearchSuggestionsOptions {
  /** Seed keyword (1-500 characters). */
  keyword: string;
  [key: string]: unknown;
}

export interface TikTokMusicOptions {
  /** The sound's numeric id (e.g. "6684054500522593030"). */
  music_id: string;
  [key: string]: unknown;
}

export interface TikTokMusicVideosOptions {
  /** The sound's numeric id (e.g. "6684054500522593030"). */
  music_id: string;
  /**
   * next_cursor from the previous response, sent with the same parameters within 24 hours. Leave out for
   * the first page.
   */
  cursor?: string;
  [key: string]: unknown;
}

export interface TikTokSearchMusicOptions {
  /** Search keyword (1-500 characters). */
  keyword: string;
  /** Pagination offset: the previous response's cursor (default '0'). */
  cursor?: string;
  /** Sounds per page (1-20). */
  count?: number;
  [key: string]: unknown;
}

export interface TikTokMusicChartOptions {
  /** 'top' = Top 50 (server default), 'viral' = Viral 50. */
  chart?: "top" | "viral";
  /** Pagination cursor (default '0'). */
  cursor?: string;
  /** Sounds per page (1-50). */
  count?: number;
  [key: string]: unknown;
}

export interface TikTokUserSimilarOptions {
  /** TikTok sec_user_id. */
  sec_user_id: string;
  /** next_page_token from a prior response. */
  page_token?: string;
  [key: string]: unknown;
}

export interface TikTokUserPlaylistsOptions {
  /** TikTok username, with or without the @ (e.g. "nike"). */
  username?: string;
  /**
   * The account's sec_user_id, instead of username (e.g.
   * "MS4wLjABAAAA_3ndMt8d_tECTdpKgCxcx238tOnQZX-20wqN01aMui5zQ7hsqSdff-jC5qYC-Cl_").
   */
  sec_user_id?: string;
  /**
   * next_cursor from the previous response, sent with the same parameters within 24 hours. Leave out for
   * the first page.
   */
  cursor?: string;
  [key: string]: unknown;
}

export interface TikTokPlaylistVideosOptions {
  /** playlist_id from user/playlists (e.g. "7646581660414905119"). */
  playlist_id: string;
  /**
   * next_cursor from the previous response, sent with the same parameters within 24 hours. Leave out for
   * the first page.
   */
  cursor?: string;
  [key: string]: unknown;
}

export interface TikTokUsernameOptions {
  /** TikTok username, with or without the @. */
  username: string;
  [key: string]: unknown;
}

export interface TikTokAdsSearchOptions {
  /** Keyword to match ad copy and creative by. */
  keyword?: string;
  /** Restrict results to a single industry. */
  industry?: string;
  /** Accepted, but has no effect on the results. For ads by country use adsTop. */
  country?: string;
  /** Campaign objective code: 1 traffic, 3 conversions, 4 video views, 5 reach, 8 lead generation, 15 product sales. */
  objective?: string;
  /** Accepted, but has no effect on the results. */
  ad_format?: string;
  /** Lookback window in days (7, 30 or 180; defaults to 180). */
  period?: 7 | 30 | 180;
  /** Accepted, but has no effect on the results. */
  order_by?: string;
  /** Page number */
  page?: number;
  /** Ads per page. TikTok gives at most 20; a larger number returns 20. */
  limit?: number;
  [key: string]: unknown;
}

export interface TikTokAdsDetailOptions {
  /** The ad's numeric id, as carried by every search result. */
  ad_id: string;
  [key: string]: unknown;
}

export interface TikTokAdsTopOptions {
  /**
   * Two-letter country, defaults to US. One of AE, AR, AU, BR, CA, CO, DE, ES, FR, GB, ID, IT, JP, KR,
   * MX, MY, NL, PH, PK, RO, SA, SE, SG, TH, TR, US, VN, ZA (e.g. "US").
   */
  country?: string;
  /** Days to rank over: 7, 30 (default) or 180 (e.g. 30). */
  period?: 7 | 30 | 180;
  /**
   * next_cursor from the previous response, sent with the same parameters within 24 hours. Leave out for
   * the first page.
   */
  cursor?: string;
  [key: string]: unknown;
}

export class TikTokNamespace {
  constructor(private client: Scavio) {}

  /**
   * A TikTok account by username: display name, bio, link in bio, follower, following, like, video and
   * friend counts, verified and private flags, avatar and creation date. 1 credit. Nothing found,
   * refused inputs and failed calls are free.
   */
  async profile(
    options: TikTokProfileOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/tiktok/profile", options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * An account's videos by username, about 30 per page, newest first or most popular. Each video carries
   * the same fields everywhere: id, link, description, time, duration, counts, hashtags, sound and
   * author. Paging works on the newest-first order only. 1 credit per page. Nothing found, refused
   * inputs and failed calls are free.
   */
  async userPosts(
    options: TikTokUserPostsOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/tiktok/user/posts", options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * One TikTok video by id. Each video carries the same fields everywhere: id, link, description, time,
   * duration, counts, hashtags, sound and author. 1 credit. Nothing found, refused inputs and failed
   * calls are free.
   */
  async video(
    options: TikTokVideoOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/tiktok/video", options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * The spoken words of a TikTok video as timed segments and full text, in the language it was spoken.
   * has_transcript is false for videos with no captions (music, dance or muted clips). 1 credit. Nothing
   * found, refused inputs and failed calls are free.
   */
  async videoTranscript(
    options: TikTokVideoTranscriptOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/tiktok/video/transcript", options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * Comments on a TikTok video, up to 20 per page, with text, time, likes, reply count and author. 1
   * credit per page. Nothing found, refused inputs and failed calls are free.
   */
  async videoComments(
    options: TikTokVideoCommentsOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/tiktok/video/comments", options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * Replies to one comment, up to 20 per page. 1 credit per page. Nothing found, refused inputs and
   * failed calls are free.
   */
  async commentReplies(
    options: TikTokCommentRepliesOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/tiktok/video/comments/replies", options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * Search TikTok videos by keyword, about 10 to 20 per page. Each video carries the same fields
   * everywhere: id, link, description, time, duration, counts, hashtags, sound and author. 1 credit per
   * page. Nothing found, refused inputs and failed calls are free.
   */
  async searchVideos(
    options: TikTokSearchVideosOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/tiktok/search/videos", options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * Search TikTok accounts by keyword, 10 to 20 per page, with sec_user_id and counts. 1 credit per
   * page. Nothing found, refused inputs and failed calls are free.
   */
  async searchUsers(
    options: TikTokSearchUsersOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/tiktok/search/users", options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * A TikTok hashtag by name or id: description, video count, view count and cover. 1 credit. Nothing
   * found, refused inputs and failed calls are free.
   */
  async hashtag(
    options: TikTokHashtagOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/tiktok/hashtag", options, undefined, SOCIAL_TIMEOUT);
  }

  async hashtagVideos(
    options: TikTokHashtagVideosOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v1/tiktok/hashtag/videos", options);
  }

  async userFollowers(
    options: TikTokUserFollowersOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v1/tiktok/user/followers", options);
  }

  /**
   * The accounts a TikTok user follows, up to 20 per page, with bio, country and counts. 1 credit per
   * page. Nothing found, refused inputs and failed calls are free.
   */
  async userFollowings(
    options: TikTokUserFollowingsOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/tiktok/user/followings", options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * Search terms trending on TikTok now (about 90 per call, US-weighted, no
   * region filter). Costs 1 credit.
   */
  async trendingSearches(): Promise<Record<string, unknown>> {
    return this.client._post("/api/v1/tiktok/trending/searches", {});
  }

  /**
   * A sample of videos trending on TikTok now, with author, stats, sound and
   * hashtags. Each call returns about 6 videos whatever `count` is set to;
   * call again for a fresh sample. No region filter. Costs 1 credit.
   * Returns TikTok's raw payload: large numeric ids can lose precision as JSON
   * numbers, so use the string forms (`id_str`, `sec_uid`).
   */
  async trendingVideos(
    options: TikTokTrendingVideosOptions = {},
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v1/tiktok/trending/videos", options);
  }

  /**
   * The related searches TikTok shows for a keyword, in its order. Long-tail keywords may return none. 1
   * credit. Nothing found, refused inputs and failed calls are free.
   */
  async searchSuggestions(
    options: TikTokSearchSuggestionsOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/tiktok/search/suggestions", options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * A TikTok sound by id: title, artist, album, duration, how many videos use it, original, commercial
   * and copyright flags, play link and cover. 1 credit. Nothing found, refused inputs and failed calls
   * are free.
   */
  async music(options: TikTokMusicOptions): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/tiktok/music", options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * Videos that use a TikTok sound, up to 20 per page. Each video carries the same fields everywhere:
   * id, link, description, time, duration, counts, hashtags, sound and author. A short page is not the
   * last one: has_more says when it is. 1 credit per page. Nothing found, refused inputs and failed
   * calls are free.
   */
  async musicVideos(
    options: TikTokMusicVideosOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/tiktok/music/videos", options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * Search TikTok sounds by keyword: id, title, artist, duration, usage count
   * and play URL. Costs 1 credit.
   * Returns TikTok's raw payload: large numeric ids can lose precision as JSON
   * numbers, so use the string forms (`id_str`, `sec_uid`).
   */
  async searchMusic(
    options: TikTokSearchMusicOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v1/tiktok/search/music", options);
  }

  /**
   * TikTok's Top 50 or Viral 50 sound chart, with each sound's details and
   * trend. One global chart, no region filter. Costs 1 credit.
   * Returns TikTok's raw payload: large numeric ids can lose precision as JSON
   * numbers, so use the string forms (`id_str`, `sec_uid`).
   */
  async musicChart(
    options: TikTokMusicChartOptions = {},
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v1/tiktok/music/chart", options);
  }

  /**
   * Creators similar to a TikTok user (about 30 per page), with follower,
   * following, video and like counts, bio and verification. Costs 1 credit.
   * Returns TikTok's raw payload: large numeric ids can lose precision as JSON
   * numbers, so use the string forms (`id_str`, `sec_uid`).
   */
  async userSimilar(
    options: TikTokUserSimilarOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v1/tiktok/user/similar", options);
  }

  /**
   * An account's playlists, up to 30 per page, with id, title, video count and cover. Accounts without
   * playlists return an empty list. 1 credit per page. Nothing found, refused inputs and failed calls
   * are free.
   */
  async userPlaylists(
    options: TikTokUserPlaylistsOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/tiktok/user/playlists", options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * The videos in a TikTok playlist, in its order, up to 30 per page. Each video carries the same fields
   * everywhere: id, link, description, time, duration, counts, hashtags, sound and author. Deleted or
   * private videos are left out. 1 credit per page. Nothing found, refused inputs and failed calls are
   * free.
   */
  async playlistVideos(
    options: TikTokPlaylistVideosOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/tiktok/playlist/videos", options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * Whether a TikTok account is live right now. When it is: room title, start time, current, peak and
   * total viewers, likes, comments, shares, products and stream link. 1 credit. Nothing found, refused
   * inputs and failed calls are free.
   */
  async userLive(
    options: TikTokUsernameOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/tiktok/user/live", options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * The region a TikTok account is registered in (ISO country code, not the
   * creator's nationality), plus its user id and sec_user_id. An unknown
   * username is a 404 and is not billed. Costs 1 credit.
   */
  async userRegion(
    options: TikTokUsernameOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v1/tiktok/user/region", options);
  }

  /**
   * Search ads running on TikTok by keyword, industry, objective and lookback period. Returns each ad's
   * title, brand, objective, click-through ranking (ctr 0.42 = top 42%), likes and cover, with
   * pagination. Provide a keyword or an industry. Results are not limited to one country: for ads by
   * country use adsTop. Costs 1 credit.
   */
  async adsSearch(options: TikTokAdsSearchOptions = {}): Promise<Record<string, unknown>> {
    return this.client._post("/api/v1/tiktok/ads/search", options);
  }

  /**
   * Get full detail for a single TikTok ad by its id: title, brand, objective, engagement, the countries it
   * ran in, its landing page and playable creative. Costs 1 credit.
   */
  async adsDetail(options: TikTokAdsDetailOptions): Promise<Record<string, unknown>> {
    return this.client._post("/api/v1/tiktok/ads/detail", options);
  }

  /**
   * The top ads on TikTok in one country over 7, 30 or 180 days, about 20 per page: title, brand,
   * industry, objective, budget level, click-through rank, likes, cover and video links. 1 credit per
   * page. Nothing found, refused inputs and failed calls are free.
   */
  async adsTop(options: TikTokAdsTopOptions = {}): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/tiktok/ads/top", options, undefined, SOCIAL_TIMEOUT);
  }
}
