import type { Scavio } from "../client.js";
import { SOCIAL_TIMEOUT } from "./social.js";

// VK, 2 endpoints. Options and docs mirror the API's own request schemas.

export interface VkCommunityOptions {
  /**
   * Community number, with or without club or public in front, or such a vk.com link (e.g. "22822305").
   */
  community_id: string;
  [key: string]: unknown;
}

export interface VkUserPostsOptions {
  /** Short name of a community or user (fastest), club number, or vk.com link (e.g. "vk"). */
  username: string;
  /** next_cursor from the previous response, sent with the same parameters within 24 hours. */
  cursor?: string;
  [key: string]: unknown;
}

export class VkNamespace {
  constructor(private client: Scavio) {}

  private send(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/vk/${path}`, options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * A public VK community: name, description, subscriber count, avatar and cover image. 1 credit;
   * nothing found and failed calls are free.
   */
  async community(options: VkCommunityOptions): Promise<Record<string, unknown>> {
    return this.send("community", options);
  }

  /**
   * Posts on the public wall of a VK community or user, up to 20 a page, with like, comment, repost and
   * view counts. A pinned post comes first, then the newest. 4 credits; nothing found and failed calls
   * are free.
   */
  async userPosts(options: VkUserPostsOptions): Promise<Record<string, unknown>> {
    return this.send("user/posts", options);
  }
}
