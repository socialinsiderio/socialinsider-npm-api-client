import type { AddedProfile, Brand, Project, SearchedProfile } from "./common";
import type { ProfileMetrics } from "./metrics";
import type { InstagramStory, Post } from "./posts";

// ---------------------------------------------------------------------------
// JSON-RPC 2.0 envelope
// ---------------------------------------------------------------------------

/**
 * Standard JSON-RPC 2.0 error object returned when a request fails.
 */
export interface JsonRpcError {
  /** Error code. */
  code: number;
  /** Human-readable error message. */
  message: string;
  /** Additional error data. */
  data?: unknown;
}

/**
 * Raw JSON-RPC 2.0 response envelope as received from the API.
 *
 * The API inconsistently uses `result` or `resp` for the payload — the
 * transport layer normalizes this before returning to the caller.
 */
export interface JsonRpcResponse<T = unknown> {
  /** Request correlation ID. */
  id: number;
  /** Error object or string, or `null` on success. The API may return a plain string. */
  error: JsonRpcError | string | null;
  /** Response payload (used by most endpoints). */
  result?: T;
  /** Response payload (used by `get_posts` and `add_profile`). */
  resp?: T;
}

// ---------------------------------------------------------------------------
// Endpoint-specific response payloads
// ---------------------------------------------------------------------------

/**
 * Response payload for `getProfiles`.
 *
 * Returns an array of projects, each containing its tracked profiles.
 */
export type GetProfilesResponse = Project[];

/**
 * Response payload for `getCampaigns`.
 *
 * Returns a flat array of campaign name strings.
 */
export type GetCampaignsResponse = string[];

/**
 * Response payload for `getPosts`.
 */
export interface GetPostsResponse {
  /** Number of posts returned in this response. */
  returned: number;
  /** Total number of posts matching the query across all pages. */
  total: number;
  /** Offset used for this page. */
  from: number;
  /** Page size used for this request. */
  size: number;
  /** Array of post objects. */
  posts: Post[];
}

/**
 * Response payload for `getProfileData`.
 *
 * The response is a nested object keyed first by **profile ID**, then by **date string**
 * (format `"DD-MM-YYYY"`). Each leaf value is a daily metrics object.
 *
 * @example
 * ```ts
 * const data = await client.v1.getProfileData({ ... });
 * // data = { "44596321012": { "17-12-2020": { date, reactions, followers, ... }, ... } }
 * for (const [profileId, days] of Object.entries(data)) {
 *   for (const [date, metrics] of Object.entries(days)) {
 *     console.log(profileId, date, metrics.engagement);
 *   }
 * }
 * ```
 */
export type GetProfileDataResponse = Record<string, Record<string, ProfileMetrics>>;

/**
 * Response payload for `profileSearch`.
 */
export interface ProfileSearchResponse {
  /** Matched profiles. */
  profiles: SearchedProfile[];
  /** Number of matched profiles. */
  count: number;
}

/**
 * Response payload for `addProfile`.
 */
export type AddProfileResponse = AddedProfile;

/**
 * Response payload for `getBrands`.
 *
 * Returns an array of brands, each containing its grouped profiles.
 */
export type GetBrandsResponse = Brand[];

/**
 * Response payload for `getInstagramStories`.
 */
export interface GetInstagramStoriesResponse {
  /** Number of stories returned in this response. */
  returned: number;
  /** Total number of stories matching the query across all pages. */
  total: number;
  /** Offset used for this page. */
  from: number;
  /** Page size used for this request. */
  size: number;
  /** Array of story objects. */
  stories: InstagramStory[];
}
