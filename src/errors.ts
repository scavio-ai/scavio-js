export class ScavioError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ScavioError";
  }
}

export class MissingAPIKeyError extends ScavioError {
  constructor() {
    super(
      "No API key provided. Pass apiKey or set the SCAVIO_API_KEY " +
        "environment variable. Get your free key at https://dashboard.scavio.dev",
    );
    this.name = "MissingAPIKeyError";
  }
}

/** The request could not reach the API (DNS, connection reset, TLS, ...). */
export class ScavioConnectionError extends ScavioError {
  constructor(message = "Connection error") {
    super(message);
    this.name = "ScavioConnectionError";
  }
}

/** The request did not complete within the configured timeout. */
export class ScavioTimeoutError extends ScavioError {
  constructor(message = "Request timed out") {
    super(message);
    this.name = "ScavioTimeoutError";
  }
}

export class InvalidAPIKeyError extends ScavioError {
  public readonly statusCode = 401;
  public readonly responseBody?: Record<string, unknown>;

  constructor(message = "Invalid API key", responseBody?: Record<string, unknown>) {
    super(message);
    this.name = "InvalidAPIKeyError";
    this.responseBody = responseBody;
  }
}

export class InsufficientCreditsError extends ScavioError {
  public readonly statusCode = 402;
  public readonly responseBody?: Record<string, unknown>;

  constructor(message = "Insufficient credits", responseBody?: Record<string, unknown>) {
    super(message);
    this.name = "InsufficientCreditsError";
    this.responseBody = responseBody;
  }
}

/**
 * The request body failed validation. Raised for HTTP 400 and for HTTP 422,
 * which is what Threads and Kuaishou return when an identifier is missing or
 * conflicting - those routes have no 400. `statusCode` reports whichever the
 * API actually sent.
 */
export class BadRequestError extends ScavioError {
  public readonly statusCode: number;
  public readonly responseBody?: Record<string, unknown>;

  constructor(
    message = "Bad request",
    responseBody?: Record<string, unknown>,
    statusCode = 400,
  ) {
    super(message);
    this.name = "BadRequestError";
    this.responseBody = responseBody;
    this.statusCode = statusCode;
  }
}

export class NotFoundError extends ScavioError {
  public readonly statusCode = 404;
  public readonly responseBody?: Record<string, unknown>;

  constructor(message = "Not found", responseBody?: Record<string, unknown>) {
    super(message);
    this.name = "NotFoundError";
    this.responseBody = responseBody;
  }
}

export class RateLimitError extends ScavioError {
  public readonly statusCode = 429;
  public readonly responseBody?: Record<string, unknown>;

  constructor(message = "Rate limit exceeded", responseBody?: Record<string, unknown>) {
    super(message);
    this.name = "RateLimitError";
    this.responseBody = responseBody;
  }
}

export class ScavioAPIError extends ScavioError {
  public readonly statusCode: number;
  public readonly responseBody?: Record<string, unknown>;

  constructor(
    statusCode: number,
    message: string,
    responseBody?: Record<string, unknown>,
  ) {
    super(`API error ${statusCode}: ${message}`);
    this.name = "ScavioAPIError";
    this.statusCode = statusCode;
    this.responseBody = responseBody;
  }
}

/**
 * A crawl or batch started with `{ wait: true }` did not finish within
 * `waitTimeout`. The job is still running: poll it with `jobId`, or cancel it.
 */
export class ScavioJobTimeoutError extends ScavioError {
  constructor(
    public readonly jobType: "crawl" | "batch",
    public readonly jobId: string,
    public readonly statusUrl: string,
    public readonly lastStatus: string,
    /** What to call to keep polling; defaults to the Extract job status method. */
    pollWith: string = `extract.${jobType}Status("${jobId}")`,
  ) {
    super(
      `${jobType} ${jobId} was still ${lastStatus} when the wait timed out. ` +
        `It keeps running: poll ${pollWith} or cancel it.`,
    );
    this.name = "ScavioJobTimeoutError";
  }
}
