import type { Scavio } from "../client.js";

// GitHub, 13 endpoints. Options and docs mirror the API's own request schemas.

export interface GitHubIssueOptions {
  /** An issue/PR URL (.../issues/<n> or .../pull/<n>) or <owner>/<repo>#<n> */
  url: string;
  [key: string]: unknown;
}

export interface GitHubIssueCommentsOptions {
  /** An issue/PR URL (.../issues/<n> or .../pull/<n>) or <owner>/<repo>#<n> */
  url: string;
  /** ISO8601; only comments updated at or after this time. */
  since?: string;
  /** Items per page, 1-100. */
  per_page?: number;
  /** Page number, 1-based. */
  page?: number;
  [key: string]: unknown;
}

export interface GitHubProfileOptions {
  /** GitHub username, @handle, or a github.com/<user> URL */
  handle: string;
  [key: string]: unknown;
}

export interface GitHubProfileReposOptions {
  /** GitHub username, @handle, or a github.com/<user> URL */
  handle: string;
  /** Repo affiliation filter. */
  type?: "all" | "owner" | "member";
  /** Sort field. Default updated. */
  sort?: "created" | "updated" | "pushed" | "full_name";
  /** Sort direction. */
  direction?: "asc" | "desc";
  /** Items per page, 1-100. */
  per_page?: number;
  /** Page number, 1-based. */
  page?: number;
  [key: string]: unknown;
}

export interface GitHubRepoOptions {
  /** A github.com/<owner>/<repo> URL or a bare <owner>/<repo> */
  url: string;
  [key: string]: unknown;
}

export interface GitHubRepoDossierOptions {
  /** A github.com/<owner>/<repo> URL or a bare <owner>/<repo> */
  url: string;
  [key: string]: unknown;
}

export interface GitHubRepoIssuesOptions {
  /** A github.com/<owner>/<repo> URL or a bare <owner>/<repo> */
  url: string;
  /** issue (default, PRs filtered out), pr, or all. */
  type?: "issue" | "pr" | "all";
  /** Issue state. Default open. */
  state?: "open" | "closed" | "all";
  /** Comma-separated label names. */
  labels?: string;
  sort?: "created" | "updated" | "comments";
  direction?: "asc" | "desc";
  /** ISO8601; only issues updated at or after this time. */
  since?: string;
  /** Items per page, 1-100. */
  per_page?: number;
  /** Page number, 1-based. */
  page?: number;
  [key: string]: unknown;
}

export interface GitHubRepoReadmeOptions {
  /** A github.com/<owner>/<repo> URL or a bare <owner>/<repo> */
  url: string;
  [key: string]: unknown;
}

export interface GitHubRepoReleasesOptions {
  /** A github.com/<owner>/<repo> URL or a bare <owner>/<repo> */
  url: string;
  /** Items per page, 1-100. */
  per_page?: number;
  /** Page number, 1-based. */
  page?: number;
  [key: string]: unknown;
}

export interface GitHubRepoTopIssuesOptions {
  /** A github.com/<owner>/<repo> URL or a bare <owner>/<repo> */
  url: string;
  /** Rank by reactions (default) or comments. */
  sort?: "reactions" | "comments";
  /** Number of issues, default 10. */
  per_page?: number;
  [key: string]: unknown;
}

export interface GitHubSearchOptions {
  /** Free-text GitHub search query. */
  query: string;
  /** Search vertical. Default repositories. */
  type?: "repositories" | "users" | "issues" | "code" | "commits";
  /** GitHub sort field (e.g. stars, forks, updated, reactions). */
  sort?: string;
  order?: "asc" | "desc";
  /** Items per page, 1-100. */
  per_page?: number;
  /** Page number, 1-based. */
  page?: number;
  [key: string]: unknown;
}

export interface GitHubUserEmailOptions {
  /** GitHub username, @handle, or a github.com/<user> URL */
  handle: string;
  [key: string]: unknown;
}

export interface GitHubUserProfileVelocityOptions {
  /** GitHub username, @handle, or a github.com/<user> URL */
  handle: string;
  /**
   * quick = 1 page of events, default/deep = up to 3 (GitHub caps the public feed at 300 events / 30
   * days).
   */
  depth?: "quick" | "default" | "deep";
  [key: string]: unknown;
}

export class GitHubNamespace {
  constructor(private client: Scavio) {}

  private send(endpoint: string, options: object): Promise<Record<string, unknown>> {
    return this.client._post(`/api/v1/github/${endpoint}`, options);
  }

  /** A single issue or pull request. Costs 1 credit. */
  async issue(options: GitHubIssueOptions): Promise<Record<string, unknown>> {
    return this.send("issue", options);
  }

  /** The comments on an issue or pull request. Costs 1 credit. */
  async issueComments(options: GitHubIssueCommentsOptions): Promise<Record<string, unknown>> {
    return this.send("issue/comments", options);
  }

  /** A GitHub user's public profile. Costs 1 credit. */
  async profile(options: GitHubProfileOptions): Promise<Record<string, unknown>> {
    return this.send("profile", options);
  }

  /** A user's repositories, paginated and sortable. Costs 1 credit. */
  async profileRepos(options: GitHubProfileReposOptions): Promise<Record<string, unknown>> {
    return this.send("profile/repos", options);
  }

  /** A repository's stars, forks, issues, license, topics and metadata. Costs 1 credit. */
  async repo(options: GitHubRepoOptions): Promise<Record<string, unknown>> {
    return this.send("repo", options);
  }

  /**
   * A composite repository profile: core metadata, README excerpt, latest releases, top issues, language
   * breakdown, top contributors and weekly activity. Costs 5 credits.
   */
  async repoDossier(options: GitHubRepoDossierOptions): Promise<Record<string, unknown>> {
    return this.send("repo/dossier", options);
  }

  /** A repository's issues (pull requests filtered out by default). Costs 1 credit. */
  async repoIssues(options: GitHubRepoIssuesOptions): Promise<Record<string, unknown>> {
    return this.send("repo/issues", options);
  }

  /** A repository's README as decoded markdown. Costs 1 credit. */
  async repoReadme(options: GitHubRepoReadmeOptions): Promise<Record<string, unknown>> {
    return this.send("repo/readme", options);
  }

  /** A repository's releases with assets and download counts. Costs 1 credit. */
  async repoReleases(options: GitHubRepoReleasesOptions): Promise<Record<string, unknown>> {
    return this.send("repo/releases", options);
  }

  /** A repository's most-reacted open issues (reaction-ranked). Costs 5 credits. */
  async repoTopIssues(options: GitHubRepoTopIssuesOptions): Promise<Record<string, unknown>> {
    return this.send("repo/top-issues", options);
  }

  /** Search repositories, users, issues, code or commits. Costs 1 credit. */
  async search(options: GitHubSearchOptions): Promise<Record<string, unknown>> {
    return this.send("search", options);
  }

  /**
   * Resolve a GitHub username to public commit email(s) via commit-metadata OSINT. Flags
   * @users.noreply.github.com addresses. Costs 2 credits.
   */
  async userEmail(options: GitHubUserEmailOptions): Promise<Record<string, unknown>> {
    return this.send("user/email", options);
  }

  /**
   * A user's public-activity velocity: event counts, active days, events/week and most-active repo over
   * the last 30 days. Costs 10 credits.
   */
  async userProfileVelocity(options: GitHubUserProfileVelocityOptions): Promise<Record<string, unknown>> {
    return this.send("user/profile-velocity", options);
  }
}
