import type { JsonRpcError } from "./types/responses";

/**
 * Error thrown by the SocialinsiderApi client.
 *
 * Captures both HTTP-level and JSON-RPC-level errors for easier debugging.
 *
 * @example
 * ```ts
 * try {
 *   await client.v1.getProfiles();
 * } catch (error) {
 *   if (error instanceof SocialinsiderApiError) {
 *     console.error("API error:", error.message);
 *     console.error("HTTP status:", error.statusCode);
 *     console.error("RPC error:", error.rpcError);
 *   }
 * }
 * ```
 */
export class SocialinsiderApiError extends Error {
  /** HTTP status code, if the error originated from an HTTP response. */
  readonly statusCode?: number;

  /** JSON-RPC error object, if the API returned one in the response body. */
  readonly rpcError?: JsonRpcError;

  constructor(message: string, statusCode?: number, rpcError?: JsonRpcError) {
    super(message);
    this.name = "SocialinsiderApiError";
    this.statusCode = statusCode;
    this.rpcError = rpcError;
  }
}

export { SocialinsiderApiError as SocialinsiderError };
