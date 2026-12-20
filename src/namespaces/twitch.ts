import type { Scavio } from "../client.js";

// Twitch, 4 endpoints. Options and docs mirror the API's own request schemas.

export interface TwitchClipOptions {
  /** Clip slug or clip URL (clips.twitch.tv/<slug> or twitch.tv/<channel>/clip/<slug>) */
  clip: string;
  [key: string]: unknown;
}

export interface TwitchProfileOptions {
  /** Twitch username, @handle, or a twitch.tv/<user> URL */
  handle: string;
  [key: string]: unknown;
}

export interface TwitchUserScheduleOptions {
  /** Twitch username, @handle, or a twitch.tv/<user> URL */
  handle: string;
  [key: string]: unknown;
}

export interface TwitchUserVideosOptions {
  /** Twitch username, @handle, or a twitch.tv/<user> URL */
  handle: string;
  /** Video type. Default ARCHIVE (past broadcasts). */
  type?: "ARCHIVE" | "HIGHLIGHT" | "UPLOAD" | "PAST_PREMIERE";
  /** TIME (newest first, default) or VIEWS. */
  sort_by?: "TIME" | "VIEWS";
  /** Videos per page, 1-100. Default 30. */
  first?: number;
  /**
   * Pagination cursor from a previous response's `cursor`. Note: Twitch does not serve video pagination past
   * the first page; prefer a larger `first` (up to 100).
   */
  cursor?: string;
  [key: string]: unknown;
}

export class TwitchNamespace {
  constructor(private client: Scavio) {}

  private send(endpoint: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/twitch/${endpoint}`, options);
  }

  /** A single clip's metadata and directly-downloadable MP4 qualities. Costs 1 credit. */
  async clip(options: TwitchClipOptions): Promise<Record<string, unknown>> {
    return this.send("clip", options);
  }

  /** A Twitch channel's profile, follower count, live status and current stream. Costs 1 credit. */
  async profile(options: TwitchProfileOptions): Promise<Record<string, unknown>> {
    return this.send("profile", options);
  }

  /** A channel's stream schedule segments (null when the channel has none). Costs 1 credit. */
  async userSchedule(options: TwitchUserScheduleOptions): Promise<Record<string, unknown>> {
    return this.send("user/schedule", options);
  }

  /** A channel's VODs / highlights / uploads, paginated and sortable. Costs 1 credit. */
  async userVideos(options: TwitchUserVideosOptions): Promise<Record<string, unknown>> {
    return this.send("user/videos", options);
  }
}
