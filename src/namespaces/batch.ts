import type { Scavio } from "../client.js";
import { ScavioError, ScavioJobTimeoutError } from "../errors.js";

/**
 * The Batch API: many calls to any data endpoint as one background job.
 * Reached as `scavio.batch.create(...)`, `.get()`, `.wait()`, `.results()`,
 * `.cancel()` and `.list()`.
 *
 * Each item is billed exactly like the single call to its endpoint when it
 * runs; failed and skipped items, creating, polling, downloading and
 * cancelling are free. Results are kept 7 days.
 */

export type BatchItemStatus = "queued" | "running" | "succeeded" | "failed" | "skipped";
export type BatchStatus = "queued" | "running" | "completed" | "failed" | "cancelled";

export interface BatchRequestItem {
  /** The endpoint path, e.g. "/api/v1/walmart/product" (or "walmart/product"). */
  endpoint: string;
  /** The JSON body you would POST to that endpoint (16 KB at most). */
  body?: Record<string, unknown>;
  /** Your own id for this item (128 characters at most), returned with its result. */
  ref?: string | number;
}

export interface BatchMatrix {
  endpoint: string;
  /** Fields every combination shares. */
  body?: Record<string, unknown>;
  /** Body fields to vary: one item per combination of values (the cross product). */
  expand: Record<string, Array<string | number | boolean>>;
}

export interface BatchCreateOptions {
  /** The items. Send `requests`, a `matrix`, or both. */
  requests?: BatchRequestItem[];
  matrix?: BatchMatrix;
  /** Public https URL for one signed event when the batch completes, fails or is cancelled. */
  webhook_url?: string;
  /** Run at most this many items at once (1-50). Default: plan concurrency minus one. */
  max_concurrency?: number;
  [key: string]: unknown;
}

export interface BatchCreateRequest {
  /** Repeating a create with the same key within 24 hours returns the original batch. */
  idempotencyKey?: string;
}

export interface BatchSummary {
  id: string;
  object: "batch";
  status: BatchStatus;
  stopped_reason: string | null;
  items: number;
  succeeded: number;
  failed: number;
  skipped: number;
  queued: number;
  running: number;
  credits_used: number;
  estimated_credits: number;
  duplicates_removed: number;
  max_concurrency: number | null;
  webhook_url: string | null;
  error: string | null;
  created_at: string;
  started_at: string | null;
  completed_at: string | null;
  expires_at: string | null;
  status_url: string;
  results_url: string;
  [key: string]: unknown;
}

export interface BatchItemResult {
  index: number;
  ref: string | number | null;
  endpoint: string;
  body: Record<string, unknown>;
  status: BatchItemStatus;
  http_status: number | null;
  credits_used: number;
  error: string | null;
  duration_ms: number | null;
  /** The endpoint's own response body (absent with include_response: false). */
  response?: any;
}

export interface BatchCreatedResponse {
  data: {
    id: string;
    object: "batch";
    status: BatchStatus;
    items: number;
    duplicates_removed: number;
    estimated_credits: number;
    status_url: string;
    results_url: string;
    webhook_url?: string;
    /** Returned once; verify webhook deliveries with it. */
    webhook_secret?: string;
    idempotent_replay?: boolean;
  };
  credits_used: number;
}

export interface BatchStatusQuery {
  /** `next_cursor` from the previous response. */
  cursor?: string;
  /** Items per response, 1-100 (default 25). */
  limit?: number;
  /** Only items with this status. */
  status?: BatchItemStatus;
  /** false to page through items without their responses. Default true. */
  include_response?: boolean;
}

export interface BatchStatusResponse {
  data: BatchSummary & { results: BatchItemResult[]; next_cursor: string | null };
}

export interface BatchWaitOptions {
  /** Milliseconds between polls. Default 5,000. */
  pollInterval?: number;
  /** Give up after this many milliseconds (the batch keeps running). Default no limit. */
  timeout?: number;
}

const TERMINAL = new Set<string>(["completed", "failed", "cancelled"]);
const DEFAULT_POLL_INTERVAL = 5_000;

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function randomUUID(): Promise<string> {
  const g = globalThis as { crypto?: { randomUUID?: () => string } };
  if (typeof g.crypto?.randomUUID === "function") return g.crypto.randomUUID();
  const nodeCrypto = (await import("node:crypto")) as unknown as { randomUUID: () => string };
  return nodeCrypto.randomUUID();
}

function batchPath(id: string, suffix = ""): string {
  if (!id || typeof id !== "string") throw new ScavioError("batch id must be a non-empty string");
  return `/api/v1/batch/${encodeURIComponent(id)}${suffix}`;
}

/** Terminal, and no item still settling (a cancel lets running items finish). */
function finished(s: BatchSummary): boolean {
  return TERMINAL.has(s.status) && !s.queued && !s.running;
}

export class BatchNamespace {
  constructor(private readonly client: Scavio) {}

  /**
   * Start a batch: a list of `requests`, a `matrix` (one item per combination
   * of `expand` values), or both. Returns the 202 at once with the batch id,
   * item count and estimated credits. Plan item caps: Free 25, PAYG 2,000,
   * Hobby 1,000, Project 2,000, Bootstrap 5,000, Startup and above 10,000.
   */
  async create(options: BatchCreateOptions, request: BatchCreateRequest = {}): Promise<BatchCreatedResponse> {
    if (!options?.requests?.length && !options?.matrix) {
      throw new ScavioError("a batch needs requests, a matrix, or both");
    }
    // Always keyed, so a retried POST returns the first batch instead of a second one.
    const headers = { "Idempotency-Key": request.idempotencyKey ?? (await randomUUID()) };
    return (await this.client._post("/api/v1/batch", options, headers)) as unknown as BatchCreatedResponse;
  }

  /** Live progress and one page of items in input order. `next_cursor` is null on the last page. Free. */
  async get(id: string, query: BatchStatusQuery = {}): Promise<BatchStatusResponse> {
    return (await this.client._get(batchPath(id), {
      cursor: query.cursor,
      limit: query.limit,
      status: query.status,
      include_response: query.include_response,
    })) as unknown as BatchStatusResponse;
  }

  /**
   * Poll until the batch has finished and no item is still running, then
   * return the final summary. Read items with `results()` or `get()`. Throws
   * ScavioJobTimeoutError if `timeout` passes first; the batch keeps running.
   */
  async wait(id: string, options: BatchWaitOptions = {}): Promise<{ data: BatchSummary }> {
    const interval = options.pollInterval ?? DEFAULT_POLL_INTERVAL;
    const deadline = options.timeout === undefined ? Infinity : Date.now() + options.timeout;
    for (;;) {
      const probe = await this.get(id, { limit: 1, include_response: false });
      if (finished(probe.data)) {
        const { results: _r, next_cursor: _c, ...summary } = probe.data;
        return { data: summary as BatchSummary };
      }
      if (Date.now() + interval > deadline) {
        throw new ScavioJobTimeoutError("batch", id, probe.data.status_url, probe.data.status, `batch.get("${id}")`);
      }
      await sleep(interval);
    }
  }

  /**
   * Every item, streamed from the JSON-lines download in input order: memory
   * stays flat on a 10,000-item batch. Works while the batch runs (items so
   * far). Free.
   *
   * ```ts
   * for await (const item of scavio.batch.results(id)) console.log(item.status);
   * ```
   */
  async *results(id: string, options: { status?: BatchItemStatus } = {}): AsyncGenerator<BatchItemResult> {
    const response = await this.client._stream(batchPath(id, "/results"), { status: options.status });
    if (!response.body) {
      for (const line of (await response.text()).split("\n")) if (line.trim()) yield JSON.parse(line);
      return;
    }
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffered = "";
    try {
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        buffered += decoder.decode(value, { stream: true });
        let nl: number;
        while ((nl = buffered.indexOf("\n")) >= 0) {
          const line = buffered.slice(0, nl);
          buffered = buffered.slice(nl + 1);
          if (line.trim()) yield JSON.parse(line) as BatchItemResult;
        }
      }
      buffered += decoder.decode();
      if (buffered.trim()) yield JSON.parse(buffered) as BatchItemResult;
    } finally {
      // Stopping early (break out of for await) releases the download slot.
      await reader.cancel().catch(() => undefined);
    }
  }

  /** Stop a queued or running batch: unstarted items are skipped free. A finished batch answers 409. Free. */
  async cancel(id: string): Promise<{ data: BatchSummary }> {
    return (await this.client._delete(batchPath(id))) as unknown as { data: BatchSummary };
  }

  /** Your 50 most recent batches, newest first, without items. Free. */
  async list(): Promise<{ data: BatchSummary[] }> {
    return (await this.client._get("/api/v1/batch")) as unknown as { data: BatchSummary[] };
  }
}
