import type { Scavio } from "../client.js";
import { SOCIAL_TIMEOUT } from "./social.js";

// Discord, 3 endpoints. Options and docs mirror the API's own request schemas.

export interface DiscordServerOptions {
  /** Invite code, invite link (https://discord.gg/midjourney), or server id (e.g. "midjourney"). */
  invite: string;
  [key: string]: unknown;
}

export interface DiscordServerWidgetOptions {
  /**
   * Discord server id, 17 to 20 digits. The server must have its public widget turned on (e.g.
   * "267624335836053506").
   */
  server_id: string;
  [key: string]: unknown;
}

export interface DiscordServersOptions {
  /** Directory category. Leave out for all of them (e.g. "gaming"). */
  category?: "gaming" | "entertainment" | "education" | "music" | "science-and-tech";
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export class DiscordNamespace {
  constructor(private client: Scavio) {}

  private send(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/discord/${path}`, options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * One public server by invite code or invite link: member and online counts, description, boosts,
   * feature flags, images and the channel the invite opens. A server id works only when the server has
   * its public widget on. 1 credit; nothing found and failed calls are free.
   */
  async server(options: DiscordServerOptions): Promise<Record<string, unknown>> {
    return this.send("server", options);
  }

  /**
   * The public widget of a server by its id: how many members are online, the public voice channels and
   * an instant invite link. Works only for servers that have turned the widget on. 3 credits (5 from
   * January 31, 2027); nothing found and failed calls are free.
   */
  async serverWidget(options: DiscordServerWidgetOptions): Promise<Record<string, unknown>> {
    return this.send("server/widget", options);
  }

  /**
   * Servers in Discord's public directory, 20 a page, with member and online counts. Filter by one
   * category. 1 credit (2 from January 31, 2027); nothing found and failed calls are free.
   */
  async servers(options: DiscordServersOptions = {}): Promise<Record<string, unknown>> {
    return this.send("servers", options);
  }
}
