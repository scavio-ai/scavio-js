/**
 * `client.tools`: every Scavio endpoint by name, for agents and generic code.
 *
 *   await client.tools.search("walmart product reviews")    // rank tools for a request
 *   await client.tools.describe("walmart_reviews")           // inputs as JSON Schema
 *   await client.tools.call("walmart_reviews", { product_id: "123" })
 *   await client.tools.definitions({ platforms: ["costco"] }) // function definitions for an LLM API
 *   await client.tools.agentTools()                          // three tools that reach all of them
 *
 * The list comes from catalog-data.ts, written from the API's own route schemas
 * (scripts/sync-catalog.ts), so it holds every public endpoint. Searching,
 * listing and describing run locally and are free; `call` bills the endpoint's
 * credits. The catalog is decoded once, on first use, so every method is async.
 */
import { CATALOG_GZ_B64 } from "./catalog-data.js";
import { creditsNow, creditsText } from "./credit-changes.js";
import { ScavioError } from "./errors.js";
import { ToolSearch, squash, type SearchEntry } from "./tool-search.js";

export type ToolFormat = "openai" | "anthropic" | "json_schema";

export interface JsonSchema {
  type?: string | string[];
  properties?: Record<string, JsonSchema & { description?: string; enum?: unknown[] }>;
  required?: string[];
  [key: string]: unknown;
}

export interface CatalogTool {
  name: string;
  platform: string;
  title: string;
  method: "GET" | "POST" | "DELETE";
  path: string;
  credits: number;
  read_only: boolean;
  description: string;
  input_schema: JsonSchema;
  locations?: Record<string, "path" | "query">;
}

/** What search() returns per tool: enough to call most tools without describe(). */
export interface ToolSummary {
  name: string;
  platform: string;
  title: string;
  credits: number;
  description: string;
  /** e.g. `query*, sort(price_low|price_high), page`: * = required, allowed values in brackets. */
  inputs: string;
}

export interface ToolDetails extends Omit<CatalogTool, "locations"> {
  /** The named SDK method for this tool, e.g. `client.etsy.search`. */
  sdk_method?: string;
}

export interface ToolListing {
  name: string;
  platform: string;
  title: string;
  credits: number;
}

interface Catalog {
  count: number;
  platforms: Record<string, { name: string; aliases?: string[] }>;
  tools: CatalogTool[];
  sdk_methods?: Record<string, string>;
}

interface Loaded {
  catalog: Catalog;
  byName: Map<string, CatalogTool>;
  index: ToolSearch;
  aliases: Map<string, string>;
}

// The platforms most requests are about; a small tie-break when no site is named.
const COMMON = new Set("extract batch company google youtube amazon walmart reddit tiktok tiktokshop instagram x".split(" "));

let loading: Promise<Loaded> | undefined;

function fromBase64(b64: string): Uint8Array {
  if (typeof atob === "function") {
    const bin = atob(b64);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  return new Uint8Array((globalThis as unknown as { Buffer: { from(s: string, e: string): Uint8Array } }).Buffer.from(b64, "base64"));
}

async function gunzip(bytes: Uint8Array): Promise<string> {
  if (typeof DecompressionStream === "function") {
    const stream = new Blob([bytes as BlobPart]).stream().pipeThrough(new DecompressionStream("gzip"));
    return new Response(stream).text();
  }
  const zlib = (await import("node:zlib")) as unknown as { gunzipSync(b: Uint8Array): { toString(): string } };
  return zlib.gunzipSync(bytes).toString();
}

function load(): Promise<Loaded> {
  loading ??= (async () => {
    const catalog = JSON.parse(await gunzip(fromBase64(CATALOG_GZ_B64))) as Catalog;
    const byName = new Map(catalog.tools.map((t) => [t.name, t]));
    const aliases = new Map<string, string>();
    const platforms = Object.entries(catalog.platforms).map(([key, info]) => {
      const all = [key, info.name, ...(info.aliases ?? [])];
      for (const a of all) aliases.set(squash(a), squash(key));
      return { key: squash(key), aliases: all };
    });
    const entries: (SearchEntry & { tool: CatalogTool })[] = catalog.tools.map((t) => ({
      name: t.name,
      platform: squash(t.platform),
      title: t.title,
      description: t.description,
      params: Object.keys(t.input_schema.properties ?? {}),
      tool: t,
    }));
    return { catalog, byName, index: new ToolSearch(entries, platforms, COMMON), aliases };
  })();
  return loading;
}

function firstSentences(text: string, limit: number): string {
  if (text.length <= limit) return text;
  const cut = text.slice(0, limit);
  const end = cut.lastIndexOf(". ");
  return end > limit / 3 ? cut.slice(0, end + 1) : `${cut.slice(0, cut.lastIndexOf(" "))}...`;
}

function inputs(schema: JsonSchema): string {
  const required = new Set(schema.required ?? []);
  const props = schema.properties ?? {};
  const names = Object.keys(props).sort((a, b) => Number(!required.has(a)) - Number(!required.has(b)));
  const shown = names.slice(0, 12).map((name) => {
    const options = (props[name]!.enum ?? []).map(String).join("|");
    return `${name}${required.has(name) ? "*" : ""}${options && options.length <= 90 ? `(${options})` : ""}`;
  });
  const more = names.length - shown.length;
  return shown.join(", ") + (more > 0 ? `, +${more} more` : "");
}

function summary(t: CatalogTool): ToolSummary {
  return {
    name: t.name,
    platform: t.platform,
    title: t.title,
    credits: creditsNow(t.path, t.credits),
    description: firstSentences(t.description, 300),
    inputs: inputs(t.input_schema),
  };
}

function toolDescription(t: CatalogTool): string {
  const price = !t.credits ? "Free." : `Costs ${creditsText(t.path, t.credits)}.`;
  return `${firstSentences(t.description, 900)} ${price}`;
}

function definition(name: string, description: string, schema: JsonSchema, format: ToolFormat): Record<string, unknown> {
  if (format === "openai") return { type: "function", function: { name, description, parameters: schema } };
  if (format === "anthropic") return { name, description, input_schema: schema };
  if (format === "json_schema") return { name, description, parameters: schema };
  throw new ScavioError(`Unknown format "${format as string}": use "openai", "anthropic" or "json_schema".`);
}

function scope(l: Loaded, platforms?: string | readonly string[]): Set<string> | undefined {
  if (platforms === undefined) return undefined;
  const out = new Set<string>();
  for (const p of typeof platforms === "string" ? [platforms] : platforms) {
    const key = l.aliases.get(squash(p));
    if (!key) {
      throw new ScavioError(`Unknown platform "${p}". Known platforms: ${Object.keys(l.catalog.platforms).sort().join(", ")}.`);
    }
    out.add(key);
  }
  return out;
}

function lookup(l: Loaded, name: string): CatalogTool {
  const tool = l.byName.get(name);
  if (tool) return tool;
  const near = l.index.search(name.replaceAll("_", " ").replaceAll(".", " "), 5).hits.map((h) => h.name);
  const hint = near.length ? ` Closest: ${near.join(", ")}.` : "";
  throw new ScavioError(`No Scavio tool named "${name}".${hint} Use tools.search() to find one.`);
}

export interface ToolRequest {
  method: "GET" | "POST" | "DELETE";
  path: string;
  body?: Record<string, unknown>;
  query?: Record<string, string>;
}

/** Method, path, body and query for one tool call. Checks required inputs before any request. */
export async function buildToolRequest(name: string, args: Record<string, unknown> = {}): Promise<ToolRequest> {
  const tool = lookup(await load(), name);
  const rest: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(args)) if (v !== undefined && v !== null) rest[k] = v;
  const schema = tool.input_schema;
  const missing = (schema.required ?? []).filter((r) => !(r in rest));
  if (missing.length) {
    throw new ScavioError(
      `${tool.name} needs ${missing.join(", ")}. Inputs: ${inputs(schema)}. Use tools.describe() for the full schema. Nothing was charged.`,
    );
  }
  let path = tool.path;
  const query: Record<string, string> = {};
  for (const [key, where] of Object.entries(tool.locations ?? {})) {
    if (!(key in rest)) continue;
    const value = rest[key];
    delete rest[key];
    if (where === "path") path = path.replace(`{${key}}`, encodeURIComponent(String(value)));
    else query[key] = String(value);
  }
  // No POST endpoint takes query-string inputs; everything but path params goes in the body.
  if (tool.method === "POST") return { method: "POST", path, body: { ...rest, ...query } };
  for (const [k, v] of Object.entries(rest)) query[k] = typeof v === "object" ? JSON.stringify(v) : String(v);
  return { method: tool.method, path, ...(Object.keys(query).length ? { query } : {}) };
}

/** Search, list and describe every Scavio tool. Runs locally; nothing here is billed. */
export class ToolCatalog {
  /** How many tools there are. */
  async count(): Promise<number> {
    return (await load()).catalog.count;
  }

  /** Platform key to display name, e.g. `{ homedepot: "Home Depot", ... }`. */
  async platforms(): Promise<Record<string, string>> {
    const out: Record<string, string> = {};
    for (const [k, v] of Object.entries((await load()).catalog.platforms)) out[k] = v.name;
    return out;
  }

  /**
   * Tools for a plain-language request, best first, with their inputs summarised.
   * Name the site when you know it ("walmart product reviews"); `platforms`
   * restricts the search to those sites.
   */
  async search(query: string, options: { platforms?: string | readonly string[]; limit?: number } = {}): Promise<ToolSummary[]> {
    if (!query || !query.trim()) throw new ScavioError("query must be a non-empty string");
    const l = await load();
    const limit = Math.max(1, Math.min(options.limit ?? 8, 50));
    return l.index.search(query, limit, scope(l, options.platforms)).hits.map((h) => summary((h as SearchEntry & { tool: CatalogTool }).tool));
  }

  /** Every tool, or one platform's, as `{ name, platform, title, credits }`. */
  async list(platform?: string): Promise<ToolListing[]> {
    const l = await load();
    const only = platform ? scope(l, platform) : undefined;
    return l.catalog.tools
      .filter((t) => !only || only.has(squash(t.platform)))
      .map((t) => ({ name: t.name, platform: t.platform, title: t.title, credits: creditsNow(t.path, t.credits) }));
  }

  /** One tool in full: description, credits, HTTP method and path, its inputs as JSON Schema and its SDK method. */
  async describe(name: string): Promise<ToolDetails> {
    const l = await load();
    const { locations: _locations, ...tool } = lookup(l, name);
    const rest = { ...tool, credits: creditsNow(tool.path, tool.credits) };
    const method = l.catalog.sdk_methods?.[rest.name];
    return method ? { ...rest, sdk_method: method } : rest;
  }

  /**
   * Function definitions for an LLM API, for named tools and/or whole platforms.
   * `format` is "openai" (Chat Completions `tools`), "anthropic" (Messages
   * `tools`) or "json_schema" (name, description, parameters). Pick a few
   * platforms: every tool at once is far more than a model can take.
   */
  async definitions(
    options: { names?: readonly string[]; platforms?: string | readonly string[]; format?: ToolFormat } = {},
  ): Promise<Record<string, unknown>[]> {
    const l = await load();
    const chosen = new Map<string, CatalogTool>();
    for (const n of options.names ?? []) {
      const t = lookup(l, n);
      chosen.set(t.name, t);
    }
    const only = scope(l, options.platforms);
    if (only) for (const t of l.catalog.tools) if (only.has(squash(t.platform))) chosen.set(t.name, t);
    if (!chosen.size) throw new ScavioError("name at least one tool or platform");
    return [...chosen.values()].map((t) => definition(t.name, toolDescription(t), t.input_schema, options.format ?? "openai"));
  }
}

// --- the three agent tools ---------------------------------------------------------

const AGENT_TOOLS: readonly { name: string; description: string; parameters: JsonSchema }[] = [
  {
    name: "search_tools",
    description:
      "Find Scavio tools for a task. Scavio reads live public web data from {platforms} platforms: search engines, social " +
      "networks, online stores, real estate, cars, jobs, travel and more. Describe the data you need and name the site when " +
      "you know it, e.g. 'walmart product reviews' or 'homes for sale zillow'. Returns tool names with their inputs " +
      "(* = required, allowed values in brackets) to run with call_tool. Free.",
    parameters: {
      type: "object",
      properties: {
        query: { type: "string", description: "What you need, with the site name if known." },
        limit: { type: "integer", minimum: 1, maximum: 20, description: "Tools to return, default 8." },
      },
      required: ["query"],
    },
  },
  {
    name: "get_tool_details",
    description:
      "The full input schema and description of one Scavio tool, by the name search_tools returned. Use it when the inputs " +
      "search_tools showed are not enough. Free.",
    parameters: {
      type: "object",
      properties: { name: { type: "string", description: "Tool name, e.g. walmart_reviews." } },
      required: ["name"],
    },
  },
  {
    name: "call_tool",
    description:
      "Run one Scavio tool by name with its arguments and return the live data as JSON. Uses the credits stated in the " +
      "tool's description; inputs the tool refuses come back with its schema and are not charged.",
    parameters: {
      type: "object",
      properties: {
        name: { type: "string", description: "Tool name from search_tools." },
        arguments: { type: "object", description: "The tool's inputs.", additionalProperties: true },
      },
      required: ["name"],
    },
  },
];

/** The three agent tools as `{ name, description, parameters }` (JSON Schema). */
export async function agentToolSpecs(): Promise<{ name: string; description: string; parameters: JsonSchema }[]> {
  const count = Object.keys((await load()).catalog.platforms).length;
  return AGENT_TOOLS.map((t) => ({ ...t, description: t.description.replace("{platforms}", String(count)) }));
}

interface ToolsClient {
  _post(path: string, body: object): Promise<Record<string, unknown>>;
  _get(path: string, query?: Record<string, string | number | boolean | undefined>): Promise<Record<string, unknown>>;
  _delete(path: string): Promise<Record<string, unknown>>;
}

/** `client.tools`: the catalog plus `call` and the agent tools. */
export class ToolsNamespace extends ToolCatalog {
  constructor(private readonly client: ToolsClient) {
    super();
  }

  /** Run one tool by name. Bills the tool's credits; returns the API response. */
  async call(name: string, args: Record<string, unknown> = {}): Promise<Record<string, unknown>> {
    const req = await buildToolRequest(name, args);
    if (req.method === "POST") return this.client._post(req.path, req.body ?? {});
    if (req.method === "DELETE") return this.client._delete(req.path);
    return this.client._get(req.path, req.query);
  }

  /** search_tools, get_tool_details and call_tool as function definitions in `format`. */
  async agentTools(format: ToolFormat = "json_schema"): Promise<Record<string, unknown>[]> {
    return (await agentToolSpecs()).map((s) => definition(s.name, s.description, s.parameters, format));
  }

  /** Run one of the three agent tools. Errors come back as `{ error }` for the model to read. */
  async runAgentTool(name: string, args: Record<string, unknown> = {}): Promise<Record<string, unknown>> {
    if (name === "search_tools") {
      const query = String(args.query ?? "").trim();
      if (!query) return { error: "query is required" };
      try {
        const hits = await this.search(query, {
          limit: Number(args.limit ?? 8) || 8,
          platforms: args.platforms as string | string[] | undefined,
        });
        if (!hits.length) {
          return { tools: [], note: "Nothing matched. Try the site name plus one word for the data. extract reads any web page." };
        }
        return { tools: hits };
      } catch (err) {
        return { error: err instanceof Error ? err.message : String(err) };
      }
    }
    if (name === "get_tool_details") {
      try {
        return (await this.describe(String(args.name ?? ""))) as unknown as Record<string, unknown>;
      } catch (err) {
        return { error: err instanceof Error ? err.message : String(err) };
      }
    }
    if (name !== "call_tool") return { error: `Unknown agent tool "${name}": use search_tools, get_tool_details or call_tool.` };
    const tool = String(args.name ?? "");
    try {
      return await this.call(tool, (args.arguments as Record<string, unknown>) ?? {});
    } catch (err) {
      if (!(err instanceof ScavioError)) throw err;
      const out: Record<string, unknown> = { error: err.message };
      const status = (err as { statusCode?: number }).statusCode;
      if (status !== undefined) out.status = status;
      if (status === 400 || status === 422) {
        const t = (await load()).byName.get(tool);
        if (t) out.input_schema = t.input_schema;
      }
      return out;
    }
  }
}

/** Search, list, describe and definitions without a client. */
export const toolCatalog = new ToolCatalog();
