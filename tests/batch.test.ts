import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { NotFoundError, RateLimitError, Scavio, ScavioError, ScavioJobTimeoutError } from "../src/index.js";

const BASE = "https://api.scavio.dev";
const BID = "bat_01a275f1-0e7a-7000-b7b8-5ec62bf7fb96";

function ok(body: unknown): Response {
  return { ok: true, status: 200, json: () => Promise.resolve(body) } as Response;
}

function call(i = 0): { url: string; init: RequestInit; headers: Record<string, string> } {
  const [url, init] = vi.mocked(fetch).mock.calls[i]!;
  return { url: url as string, init: init as RequestInit, headers: (init as RequestInit).headers as Record<string, string> };
}

const st = (status: string, queued = 0, running = 0) => ({
  data: { id: BID, object: "batch", status, queued, running, status_url: `${BASE}/api/v1/batch/${BID}`, results: [], next_cursor: null },
});

/** A real streamed body, split mid-line, so the line reassembly is exercised. */
function ndjson(lines: object[], chunkAt = 7): Response {
  const text = lines.map((l) => JSON.stringify(l)).join("\n") + "\n";
  const bytes = new TextEncoder().encode(text);
  const body = new ReadableStream<Uint8Array>({
    start(c) {
      for (let i = 0; i < bytes.length; i += chunkAt) c.enqueue(bytes.slice(i, i + chunkAt));
      c.close();
    },
  });
  return new Response(body, { status: 200, headers: { "Content-Type": "application/x-ndjson" } });
}

const MATRIX = {
  endpoint: "/api/v1/walmart/product",
  body: { delivery_zip: "72712" },
  expand: { product_id: ["13544111159", "15714556693"], store_id: ["100", "5260"] },
};

describe("batch", () => {
  let client: Scavio;

  beforeEach(() => {
    client = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, maxRetries: 0 });
    vi.stubGlobal("fetch", vi.fn());
    vi.mocked(fetch).mockResolvedValue(ok({ data: { id: BID } }));
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("create posts the body with an idempotency key", async () => {
    await client.batch.create(
      { requests: [{ endpoint: "walmart/product", body: { product_id: "1" }, ref: "a" }], matrix: MATRIX, max_concurrency: 3 },
      { idempotencyKey: "k1" },
    );
    const c = call();
    expect(c.url).toBe(`${BASE}/api/v1/batch`);
    expect(c.init.method).toBe("POST");
    expect(JSON.parse(c.init.body as string)).toEqual({
      requests: [{ endpoint: "walmart/product", body: { product_id: "1" }, ref: "a" }],
      matrix: MATRIX,
      max_concurrency: 3,
    });
    expect(c.headers["Idempotency-Key"]).toBe("k1");
  });

  it("create generates a fresh key per call and refuses an empty batch", async () => {
    await client.batch.create({ matrix: MATRIX });
    await client.batch.create({ matrix: MATRIX });
    expect(call(0).headers["Idempotency-Key"]).not.toBe(call(1).headers["Idempotency-Key"]);
    await expect(client.batch.create({})).rejects.toBeInstanceOf(ScavioError);
  });

  it("get, cancel and list hit the right paths", async () => {
    await client.batch.get(BID, { cursor: "24", limit: 100, status: "failed", include_response: false });
    await client.batch.cancel(BID);
    await client.batch.list();
    expect(call(0).url).toBe(`${BASE}/api/v1/batch/${BID}?cursor=24&limit=100&status=failed&include_response=false`);
    expect([call(1).init.method, call(1).url]).toEqual(["DELETE", `${BASE}/api/v1/batch/${BID}`]);
    expect([call(2).init.method, call(2).url]).toEqual(["GET", `${BASE}/api/v1/batch`]);
    await expect(client.batch.get("")).rejects.toBeInstanceOf(ScavioError);
  });

  it("wait polls until finished with nothing still running", async () => {
    vi.mocked(fetch)
      .mockResolvedValueOnce(ok(st("running", 3, 2)))
      .mockResolvedValueOnce(ok(st("cancelled", 0, 2)))
      .mockResolvedValueOnce(ok(st("cancelled")));
    const out = await client.batch.wait(BID, { pollInterval: 1 });
    expect(vi.mocked(fetch).mock.calls).toHaveLength(3);
    expect(call(0).url).toBe(`${BASE}/api/v1/batch/${BID}?limit=1&include_response=false`);
    expect(out.data.status).toBe("cancelled");
    expect(out.data).not.toHaveProperty("results");
  });

  it("wait times out with a batch hint", async () => {
    vi.mocked(fetch).mockResolvedValue(ok(st("running", 5, 1)));
    const e = await client.batch.wait(BID, { pollInterval: 50, timeout: 10 }).catch((x) => x);
    expect(e).toBeInstanceOf(ScavioJobTimeoutError);
    expect(e.jobId).toBe(BID);
    expect(e.message).toContain(`batch.get("${BID}")`);
  });

  it("results streams every line across chunk boundaries", async () => {
    const lines = Array.from({ length: 5 }, (_, i) => ({ index: i, ref: `r${i}`, status: "succeeded", response: { data: { id: i } } }));
    vi.mocked(fetch).mockResolvedValueOnce(ndjson(lines));
    const got = [];
    for await (const item of client.batch.results(BID, { status: "succeeded" })) got.push(item);
    expect(got.map((g) => g.index)).toEqual([0, 1, 2, 3, 4]);
    const c = call();
    expect(c.url).toBe(`${BASE}/api/v1/batch/${BID}/results?status=succeeded`);
    expect(c.headers.Accept).toBe("application/x-ndjson");
    expect(c.headers.Authorization).toBe("Bearer sk_test");
  });

  it("results can stop early", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(ndjson(Array.from({ length: 50 }, (_, i) => ({ index: i }))));
    let n = 0;
    for await (const _ of client.batch.results(BID)) if (++n === 3) break;
    expect(n).toBe(3);
  });

  it("results maps error statuses", async () => {
    vi.mocked(fetch).mockResolvedValueOnce({ ok: false, status: 404, json: () => Promise.resolve({ error: "Batch not found." }) } as Response);
    await expect((async () => { for await (const _ of client.batch.results(BID)) void _; })()).rejects.toBeInstanceOf(NotFoundError);
    vi.mocked(fetch).mockResolvedValueOnce({ ok: false, status: 429, json: () => Promise.resolve({ error: "busy" }) } as Response);
    await expect((async () => { for await (const _ of client.batch.results(BID)) void _; })()).rejects.toBeInstanceOf(RateLimitError);
  });
});
