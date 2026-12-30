import type { Scavio } from "../client.js";
import { SOCIAL_TIMEOUT } from "./social.js";

// Juejin, 1 endpoint. Options and docs mirror the API's own request schemas.

export class JuejinNamespace {
  constructor(private client: Scavio) {}

  private send(path: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/juejin/${path}`, options, undefined, SOCIAL_TIMEOUT);
  }

  /**
   * Articles from the recommended feed of Juejin, a Chinese developer community, up to 18 at a time:
   * title, excerpt, author, tags, cover, and view, like, comment and bookmark counts. The feed changes
   * over time; there is no second page. 10 credits (21 from January 31, 2027); nothing found and failed
   * calls are free.
   */
  async recommended(): Promise<Record<string, unknown>> {
    return this.send("recommended", {});
  }
}
