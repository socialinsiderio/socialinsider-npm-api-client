/**
 * Supported social media platforms in Socialinsider.
 */
export type Platform = "facebook" | "instagram" | "twitter" | "linkedin" | "tiktok" | "youtube";

/**
 * Profile type identifiers returned by the Socialinsider API.
 *
 * Each profile type represents a specific combination of platform and access level:
 * - `_own` suffix indicates an authenticated profile with access to private insights
 * - Without `_own` suffix indicates a public/competitor profile
 */
export type ProfileType =
  | "facebook_page"
  | "facebook_page_own"
  | "facebook_ad_account_own"
  | "instagram_profile"
  | "instagram_profile_own"
  | "linkedin_page"
  | "twitter_profile"
  | "twitter_profile_own"
  | "tiktok_profile"
  | "youtube_channel";

/**
 * Date range filter used across all time-bound API requests.
 *
 * Timestamps must be provided in **milliseconds** (not seconds).
 * The timezone is used to correctly align daily metric boundaries.
 *
 * @example
 * ```ts
 * const dateRange: DateRange = {
 *   start: new Date("2024-01-01").getTime(),
 *   end: new Date("2024-12-31").getTime(),
 *   timezone: "Europe/London",
 * };
 * ```
 */
export interface DateRange {
  /** Start timestamp in milliseconds. */
  start: number;
  /** End timestamp in milliseconds. */
  end: number;
  /** IANA timezone identifier (e.g. `"Europe/London"`, `"America/New_York"`). */
  timezone: string;
}

/**
 * A social media profile as returned by {@link V1Api.getProfiles} or {@link V2Api.getProfiles}.
 */
export interface Profile {
  /** Unique profile identifier used across all API calls. */
  id: string | number;
  /** Display name of the profile or page. */
  name: string;
  /** The profile type (platform + access level). */
  profile_type: ProfileType;
  /** ISO 8601 date string of when the profile was added to Socialinsider. */
  profile_added: string;
  /** URL to the profile's avatar image hosted by Socialinsider. */
  profile_pic: string;
}

/**
 * A project containing one or more tracked social media profiles.
 */
export interface Project {
  /** Name of the project. */
  projectname: string;
  /** List of profiles belonging to this project. */
  profiles: Profile[];
}

/**
 * A profile returned by the {@link V1Api.profileSearch} endpoint.
 */
export interface SearchedProfile {
  /** Social media platform. */
  platform: Platform;
  /** Profile type identifier. */
  profile_type: ProfileType;
  /** Display name. */
  name: string;
  /** Profile handle / username. */
  handle: string;
  /** Full profile URL. */
  profile_url: string;
  /** Platform-specific profile ID. */
  id: string;
}

/**
 * Result of adding a profile via {@link V1Api.addProfile}.
 */
export interface AddedProfile {
  /** Short platform code (e.g. `"fb"`, `"ig"`). */
  platform: string;
  /** Display name. */
  name: string;
  /** Profile handle. */
  handle: string;
  /** Full profile URL. */
  profile_url: string;
  /** Platform-specific profile ID. */
  id: string;
  /** Profile category (e.g. `"Media/news company"`). Facebook-specific. */
  category?: string;
  /** Global brand page name. Facebook-specific. */
  global_brand_page_name?: string;
  /** Number of fans/likes. Facebook-specific. */
  fan_count?: number;
  /** Number of followers. */
  followers_count?: number;
  /** Socialinsider internal name. */
  si_name: string;
  /** ISO 8601 date string of when the profile was added. */
  profile_added: string;
  /** Whether the profile can be added to the account. */
  canAdd: boolean;
}

/**
 * A brand groups related social profiles (e.g. all of Netflix's profiles)
 * within a project.
 *
 * @example
 * ```ts
 * const brands = await client.v1.getBrands({ projectname: "Streaming services" });
 * for (const brand of brands) {
 *   console.log(`${brand.brandname}: ${brand.profiles.length} profiles`);
 * }
 * ```
 */
export interface Brand {
  /** Name of the brand. */
  brandname: string;
  /** Profiles belonging to this brand. */
  profiles: Profile[];
}

/**
 * Auto-campaign tagging information attached to posts.
 */
export interface AutoCampaign {
  /** Campaign name. */
  campaign_name: string;
  /** Autotag query rule. */
  autotag: { query: string };
  /** Internal campaign hash. */
  campaign_hash: string;
}
