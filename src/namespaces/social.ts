/**
 * The social endpoints read the source live and can take up to 90 seconds, so their calls raise the
 * request timeout to this many ms. A longer client timeout is never lowered.
 */
export const SOCIAL_TIMEOUT = 100_000;
