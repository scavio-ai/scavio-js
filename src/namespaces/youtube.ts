import type { Scavio } from "../client.js";
import { SOCIAL_TIMEOUT } from "./social.js";

export interface YouTubeSearchOptions {
  /** Search query (1-500 characters). Sent to the API as 'search'. */
  query: string;
  /**
   * Upload-time filter. Results then come in YouTube's own order, so sort_by other than relevance is
   * refused.
   */
  upload_date?: "last_hour" | "today" | "this_week" | "this_month" | "this_year";
  /** video (default) or channel. */
  type?: "video" | "channel";
  /** Sort order. */
  sort_by?: "relevance" | "date" | "view_count" | "rating";
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface YouTubeShortsOptions {
  /** Search query (1-500 characters). Sent to the API as 'search'. */
  query: string;
  /** Sort order. */
  sort_by?: "relevance" | "date" | "view_count" | "rating";
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface YouTubeSuggestionsOptions {
  /** Search query (1-500 characters). Sent to the API as 'search'. */
  query: string;
  /** Language code for suggestions (default 'en'). */
  language?: string;
  /** Region code for suggestions (default 'US'). */
  region?: string;
  [key: string]: unknown;
}

export interface YouTubeVideoOptions {
  /** Video id or watch URL (e.g. "dQw4w9WgXcQ"). */
  video_id: string;
  [key: string]: unknown;
}

/** @deprecated Use YouTubeVideoOptions with youtube.video(). */
export interface YouTubeMetadataOptions {
  /** YouTube video id (e.g. 'dQw4w9WgXcQ') or a full watch URL. */
  video_id: string;
  [key: string]: unknown;
}

export interface YouTubeCommentsOptions {
  /** Video id or watch URL (e.g. "dQw4w9WgXcQ"). */
  video_id: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface YouTubeCommentRepliesOptions {
  /**
   * Video id or watch URL the comment is on; for a community post comment, the post id (e.g.
   * "dQw4w9WgXcQ").
   */
  video_id: string;
  /** reply_cursor from a comment in the comments or community post comments endpoint. */
  reply_cursor: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface YouTubeTranscriptOptions {
  /** Video id or watch URL (e.g. "dQw4w9WgXcQ"). */
  video_id: string;
  /** Caption language, default en (e.g. "en"). */
  language?: string;
  /** text (plain) or srt (timed). */
  format?: "text" | "srt";
  [key: string]: unknown;
}

export interface YouTubeRelatedOptions {
  /** Video id or watch URL (e.g. "dQw4w9WgXcQ"). */
  video_id: string;
  [key: string]: unknown;
}

export interface YouTubeChannelSearchOptions {
  /** Search query (1-500 characters). Sent to the API as 'search'. */
  query: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface YouTubeChannelOptions {
  /** Channel id, @handle, or URL (e.g. "UCX6OQ3DkcsbYNE6H8uQQuVA"). */
  channel_id: string;
  [key: string]: unknown;
}

export interface YouTubeChannelVideosOptions {
  /** Channel id, @handle, or URL (e.g. "UCX6OQ3DkcsbYNE6H8uQQuVA"). */
  channel_id: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface YouTubeChannelShortsOptions {
  /** YouTube channel id. */
  channel_id: string;
  /** Pagination cursor from a prior response. */
  cursor?: string;
  [key: string]: unknown;
}

export interface YouTubeChannelCommunityOptions {
  /** Channel id, @handle, or URL (e.g. "UCX6OQ3DkcsbYNE6H8uQQuVA"). */
  channel_id: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export interface YouTubeChannelResolveOptions {
  /** A channel @handle or URL to resolve to an id (e.g. "@MrBeast"). */
  channel: string;
  [key: string]: unknown;
}

export interface YouTubeStreamsOptions {
  /** YouTube video id or a full watch URL. */
  video_id: string;
  [key: string]: unknown;
}

export interface YouTubeCommunityPostOptions {
  /** Community post id or post URL (e.g. "UgkxX6gkDxQ0KRucvyG7NLui0LhjHp0CLlfZ"). */
  post_id: string;
  [key: string]: unknown;
}

export interface YouTubeCommunityPostCommentsOptions {
  /** Community post id or post URL (e.g. "UgkxX6gkDxQ0KRucvyG7NLui0LhjHp0CLlfZ"). */
  post_id: string;
  /** next_cursor from a previous page, or comments_cursor from the post endpoint. */
  cursor?: string;
  [key: string]: unknown;
}

export class YouTubeNamespace {
  constructor(private client: Scavio) {}

  /** Search YouTube videos, or channels with type channel. 2 credits; nothing found is free. */
  async search(
    options: YouTubeSearchOptions,
  ): Promise<Record<string, unknown>> {
    const { query, fourK, video_360, video_3d, ...rest } = options;
    const body: Record<string, unknown> = { search: query, ...rest };
    // Filters of older versions: sent under their API names, so the API refuses them with a clear message.
    if (fourK !== undefined) body["4k"] = fourK;
    if (video_360 !== undefined) body["360"] = video_360;
    if (video_3d !== undefined) body["3d"] = video_3d;
    return this.client._post("/api/v2/youtube/search", body, undefined, SOCIAL_TIMEOUT);
  }

  /** Search YouTube Shorts. 2 credits; nothing found is free. */
  async shorts(
    options: YouTubeShortsOptions,
  ): Promise<Record<string, unknown>> {
    const { query, ...rest } = options;
    return this.client._post("/api/v2/youtube/shorts", {
      search: query,
      ...rest,
    }, undefined, SOCIAL_TIMEOUT);
  }

  /** Autocomplete suggestions for a query. 1 credit; nothing found is free. */
  async suggestions(
    options: YouTubeSuggestionsOptions,
  ): Promise<Record<string, unknown>> {
    const { query, ...rest } = options;
    return this.client._post("/api/v2/youtube/suggestions", {
      search: query,
      ...rest,
    }, undefined, SOCIAL_TIMEOUT);
  }

  /** Full details for a single video. 1 credit; a video that does not exist is free. */
  async video(
    options: YouTubeVideoOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/youtube/video", options, undefined, SOCIAL_TIMEOUT);
  }

  /** @deprecated Use youtube.video(). Alias kept for backward compatibility. */
  async metadata(
    options: YouTubeMetadataOptions,
  ): Promise<Record<string, unknown>> {
    return this.video(options);
  }

  /**
   * Top-level comments for a video. Each comment with replies carries a reply_cursor. 1 credit; nothing
   * found is free.
   */
  async comments(
    options: YouTubeCommentsOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/youtube/comments", options, undefined, SOCIAL_TIMEOUT);
  }

  /** Replies to a specific comment, by its reply_cursor. 1 credit; nothing found is free. */
  async commentReplies(
    options: YouTubeCommentRepliesOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/youtube/comments/replies", options, undefined, SOCIAL_TIMEOUT);
  }

  /** Transcript/captions for a video (plain text or timed srt). 5 credits; no transcript is free. */
  async transcript(
    options: YouTubeTranscriptOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/youtube/transcript", options, undefined, SOCIAL_TIMEOUT);
  }

  /** Videos related to a given video. 1 credit; nothing found is free. */
  async related(
    options: YouTubeRelatedOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/youtube/related", options, undefined, SOCIAL_TIMEOUT);
  }

  /** Search for channels by name. 1 credit; nothing found is free. */
  async channelSearch(
    options: YouTubeChannelSearchOptions,
  ): Promise<Record<string, unknown>> {
    const { query, ...rest } = options;
    return this.client._post("/api/v2/youtube/channel/search", {
      search: query,
      ...rest,
    }, undefined, SOCIAL_TIMEOUT);
  }

  /** Channel profile and about info. 1 credit; a channel that does not exist is free. */
  async channel(
    options: YouTubeChannelOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/youtube/channel", options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * A channel's uploaded videos, newest first, 100 a page. 1 credit (2 from January 31, 2027); nothing
   * found is free.
   */
  async channelVideos(
    options: YouTubeChannelVideosOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/youtube/channel/videos", options, undefined, SOCIAL_TIMEOUT);
  }

  async channelShorts(
    options: YouTubeChannelShortsOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v1/youtube/channel/shorts", options);
  }

  /** A channel's community posts. 1 credit; nothing found is free. */
  async channelCommunity(
    options: YouTubeChannelCommunityOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/youtube/channel/community", options, undefined, SOCIAL_TIMEOUT);
  }

  /** Resolve a channel @handle or URL to its id. 1 credit; a channel that does not exist is free. */
  async channelResolve(
    options: YouTubeChannelResolveOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/youtube/channel/resolve", options, undefined, SOCIAL_TIMEOUT);
  }

  /** Playable and downloadable stream links of a video. Costs 3 credits (6 from January 31, 2027). */
  async streams(
    options: YouTubeStreamsOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v1/youtube/streams", options);
  }

  /**
   * A single community post: text, author, likes, comment count, attached images, and a cursor for its
   * comments. 1 credit; a post that does not exist is free.
   */
  async communityPost(
    options: YouTubeCommunityPostOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/youtube/community/post", options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * Comments on a community post, with likes, reply counts and pagination. 1 credit; nothing found is
   * free.
   */
  async communityPostComments(
    options: YouTubeCommunityPostCommentsOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/youtube/community/post/comments", options, undefined, SOCIAL_TIMEOUT);
  }
}
