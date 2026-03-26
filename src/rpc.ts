import { SocialinsiderApiError } from "./errors";
import type { JsonRpcResponse } from "./types/responses";

/**
 * Configuration options for the JSON-RPC transport layer.
 */
export interface RpcClientOptions {
  /** Full base URL for the API version (e.g. `https://app.socialinsider.io/api/v1`). */
  baseUrl: string;
  /** API key used for Bearer authentication. */
  apiKey: string;
  /**
   * Custom `fetch` implementation. Useful for testing or environments where
   * the global `fetch` is not available.
   *
   * @defaultValue `globalThis.fetch`
   */
  fetch?: typeof fetch;
}

/**
 * Low-level JSON-RPC 2.0 transport client for the Socialinsider API.
 *
 * Handles request envelope construction, authentication headers, and response
 * parsing. Throws {@link SocialinsiderApiError} on HTTP or RPC-level errors.
 *
 * @internal This class is not part of the public API — use {@link SocialinsiderApiClient} instead.
 */
export class RpcClient {
  private readonly baseUrl: string;
  private readonly apiKey: string;
  private readonly fetchFn: typeof fetch;
  private requestId = 0;

  constructor(options: RpcClientOptions) {
    this.baseUrl = options.baseUrl;
    this.apiKey = options.apiKey;
    this.fetchFn = options.fetch ?? globalThis.fetch;
  }

  /**
   * Execute a JSON-RPC 2.0 call against the Socialinsider API.
   *
   * @typeParam T - Expected shape of the response payload.
   * @param method - Fully-qualified JSON-RPC method name (e.g. `"socialinsider_api.get_profiles"`).
   * @param params - Method parameters to include in the request body.
   * @returns The unwrapped response payload.
   * @throws {SocialinsiderApiError} On HTTP errors (non-2xx) or JSON-RPC error responses.
   */
  async call<T>(method: string, params: object = {}): Promise<T> {
    const body = JSON.stringify({
      jsonrpc: "2.0",
      id: this.requestId++,
      method,
      params,
    });

    const response = await this.fetchFn(this.baseUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${this.apiKey}`,
      },
      body,
    });

    if (!response.ok) {
      let message = `HTTP ${response.status}: ${response.statusText}`;
      try {
        const text = await response.text();
        if (text) message += ` — ${text}`;
      } catch {
        // Ignore body parsing errors
      }
      throw new SocialinsiderApiError(message, response.status);
    }

    const json = (await response.json()) as JsonRpcResponse<T>;

    if (json.error) {
      // The API may return error as a string or as a { code, message } object
      const message =
        typeof json.error === "string"
          ? json.error
          : json.error.message || "Unknown JSON-RPC error";
      const rpcError = typeof json.error === "string" ? { code: -1, message: json.error } : json.error;
      throw new SocialinsiderApiError(message, undefined, rpcError);
    }

    // The API inconsistently uses `result` or `resp` for the payload.
    // Some endpoints (e.g. delete_profile) may return neither — treat as null.
    const payload = json.result ?? json.resp ?? null;

    return payload as T;
  }
}
