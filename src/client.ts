import { RpcClient } from "./rpc";
import { V1Api } from "./v1";
import { V2Api } from "./v2";

const DEFAULT_BASE_URL = "https://app.socialinsider.io/api";

/**
 * Configuration options for the SocialinsiderApi client.
 */
export interface SocialinsiderApiClientOptions {
  /**
   * Your Socialinsider API key.
   *
   * Obtain this from your Socialinsider account settings.
   * The key is sent as a Bearer token in the `Authorization` header.
   */
  apiKey: string;

  /**
   * Override the base URL for the Socialinsider API.
   *
   * Useful for testing against a staging environment or proxy.
   *
   * @defaultValue `"https://app.socialinsider.io/api"`
   */
  baseUrl?: string;

  /**
   * Custom `fetch` implementation.
   *
   * Useful for testing or environments where the global `fetch` is not available.
   *
   * @defaultValue `globalThis.fetch`
   */
  fetch?: typeof fetch;
}

/**
 * SocialinsiderApi client.
 *
 * Provides access to both V1 and V2 API endpoints through the `.v1` and `.v2`
 * namespaces. Set your API key once and use typed methods for all operations.
 *
 * @example
 * ```ts
 * import { SocialinsiderApiClient } from "@socialinsider/api-client";
 *
 * const client = new SocialinsiderApiClient({ apiKey: "your-api-key" });
 *
 * // List all profiles
 * const projects = await client.v2.getProfiles();
 *
 * // Get posts for a profile
 * const posts = await client.v2.getPosts({
 *   id: "44596321012",
 *   profileType: "facebook_page",
 *   date: {
 *     start: new Date("2024-01-01").getTime(),
 *     end: new Date("2024-06-30").getTime(),
 *     timezone: "Europe/London",
 *   },
 *   projectname: "My Project",
 * });
 * ```
 */
export class SocialinsiderApiClient {
  /** V1 API methods. */
  readonly v1: V1Api;

  /** V2 API methods. */
  readonly v2: V2Api;

  constructor(options: SocialinsiderApiClientOptions) {
    const baseUrl = options.baseUrl ?? DEFAULT_BASE_URL;

    const v1Rpc = new RpcClient({
      baseUrl: `${baseUrl}/v1`,
      apiKey: options.apiKey,
      fetch: options.fetch,
    });

    const v2Rpc = new RpcClient({
      baseUrl: `${baseUrl}/v2`,
      apiKey: options.apiKey,
      fetch: options.fetch,
    });

    this.v1 = new V1Api(v1Rpc);
    this.v2 = new V2Api(v2Rpc);
  }
}

export { SocialinsiderApiClient as SocialinsiderClient };
export type { SocialinsiderApiClientOptions as SocialinsiderClientOptions };
