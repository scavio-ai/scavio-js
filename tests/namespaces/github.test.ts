import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Scavio } from "../../src/index.js";

const CALLS: [method: string, path: string, body: Record<string, unknown>][] = [
  ["issue", "issue", {"url": "facebook/react#37330"}],
  ["issueComments", "issue/comments", {"url": "facebook/react#37330"}],
  ["profile", "profile", {"handle": "torvalds"}],
  ["profileRepos", "profile/repos", {"handle": "torvalds"}],
  ["repo", "repo", {"url": "facebook/react"}],
  ["repoDossier", "repo/dossier", {"url": "facebook/react"}],
  ["repoIssues", "repo/issues", {"url": "facebook/react"}],
  ["repoReadme", "repo/readme", {"url": "facebook/react"}],
  ["repoReleases", "repo/releases", {"url": "facebook/react"}],
  ["repoTopIssues", "repo/top-issues", {"url": "facebook/react"}],
  ["search", "search", {"query": "machine learning"}],
  ["userEmail", "user/email", {"handle": "torvalds"}],
  ["userProfileVelocity", "user/profile-velocity", {"handle": "torvalds"}],
];

describe("github namespace", () => {
  let client: Scavio;
  beforeEach(() => {
    client = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50 });
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: () => Promise.resolve({ data: {} }) } as Response));
  });
  afterEach(() => vi.unstubAllGlobals());

  it.each(CALLS)("github.%s posts to %s", async (method, path, body) => {
    await (client.github as unknown as Record<string, (o: object) => Promise<unknown>>)[method]!(body);
    const [url, init] = vi.mocked(fetch).mock.calls[0]!;
    expect(url).toBe(`https://api.scavio.dev/api/v1/github/${path}`);
    expect(JSON.parse((init as RequestInit).body as string)).toEqual(body);
  });

  it("covers every method", () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(client.github)).filter((m) => m !== "constructor" && m !== "send");
    expect(methods.sort()).toEqual(CALLS.map((c) => c[0]).sort());
  });
});
