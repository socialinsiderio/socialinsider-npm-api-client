import type { DateRange, ProfileType } from "./common";

// ---------------------------------------------------------------------------
// get_profiles
// ---------------------------------------------------------------------------

/**
 * Parameters for the `getProfiles` method.
 *
 * When called without parameters, returns all projects and their profiles.
 */
export interface GetProfilesParams {
  /** Filter results to a specific project. If omitted, all projects are returned. */
  projectname?: string;
}

// ---------------------------------------------------------------------------
// get_campaigns
// ---------------------------------------------------------------------------

/**
 * Parameters for the `getCampaigns` method.
 */
export interface GetCampaignsParams {
  /** Name of the project to retrieve campaigns for. */
  projectname: string;
}

// ---------------------------------------------------------------------------
// get_posts
// ---------------------------------------------------------------------------

/**
 * Parameters for the `getPosts` method.
 *
 * Posts are returned in chronological order by `created_time`.
 * A maximum of **50 posts** are returned per request — use `from` and `size` for pagination.
 */
export interface GetPostsParams {
  /** Profile ID as returned by `getProfiles`. */
  id: string;
  /** Profile type as returned by `getProfiles`. */
  profile_type: ProfileType;
  /** Date range to retrieve posts from. */
  date: DateRange;
  /** Project name the profile belongs to. */
  projectname: string;
  /**
   * Pagination offset — the index to start fetching posts from.
   * @defaultValue `0`
   */
  from?: number;
  /**
   * Number of posts to retrieve per request.
   * Maximum and default is `50`. Values above 50 are clamped to 50 by the API.
   * @defaultValue `50`
   */
  size?: number;
  /** Filter posts to a specific campaign tag (as returned by `getCampaigns`). */
  campaign_name?: string;
}

// ---------------------------------------------------------------------------
// get_profile_data (V1)
// ---------------------------------------------------------------------------

/**
 * Parameters for the V1 `getProfileData` method.
 */
export interface GetProfileDataParamsV1 {
  /** Profile ID as returned by `getProfiles`. */
  id: string;
  /** Profile type as returned by `getProfiles`. */
  profile_type: ProfileType;
  /** Date range to retrieve metrics for. */
  date: DateRange;
}

// ---------------------------------------------------------------------------
// get_profile_data (V2)
// ---------------------------------------------------------------------------

/**
 * Parameters for the V2 `getProfileData` method.
 *
 * V2 requires the `projectname` parameter (not required in V1).
 */
export interface GetProfileDataParamsV2 {
  /** Profile ID as returned by `getProfiles`. */
  id: string;
  /** Profile type as returned by `getProfiles`. */
  profile_type: ProfileType;
  /** Date range to retrieve metrics for. */
  date: DateRange;
  /** Project name the profile belongs to. **Required in V2.** */
  projectname: string;
}

// ---------------------------------------------------------------------------
// profile_search
// ---------------------------------------------------------------------------

/**
 * Parameters for the `profileSearch` method.
 */
export interface ProfileSearchParams {
  /** Social media profile URL to search for (e.g. `"www.facebook.com/netflix"`). */
  search_string: string;
}

// ---------------------------------------------------------------------------
// add_profile
// ---------------------------------------------------------------------------

/**
 * Parameters for the `addProfile` method.
 *
 * Use `profileSearch` first to obtain the `profile_url` and `profile_type` values.
 */
export interface AddProfileParams {
  /** Profile URL as returned by `profileSearch`. */
  profile_url: string;
  /** Profile type as returned by `profileSearch`. */
  profile_type: ProfileType;
  /** Project to add the profile to. */
  projectname: string;
  /**
   * Number of months of historical post data to retrieve.
   * @defaultValue `12`
   */
  history_refresh_months?: number;
}

// ---------------------------------------------------------------------------
// get_brands
// ---------------------------------------------------------------------------

/**
 * Parameters for the `getBrands` method.
 */
export interface GetBrandsParams {
  /** Name of the project to retrieve brands for. */
  projectname: string;
}

// ---------------------------------------------------------------------------
// delete_profile
// ---------------------------------------------------------------------------

/**
 * Parameters for the `deleteProfile` method.
 *
 * Use `getProfiles` first to obtain the `id`, `profile_type`, and `projectname` values.
 */
export interface DeleteProfileParams {
  /** Profile ID as returned by `getProfiles`. */
  id: string;
  /** Profile type as returned by `getProfiles`. */
  profile_type: ProfileType;
  /** Project the profile belongs to. */
  projectname: string;
}

// ---------------------------------------------------------------------------
// get_instagram_stories
// ---------------------------------------------------------------------------

/**
 * Parameters for the `getInstagramStories` method.
 *
 * Only works for authorized Instagram business profiles (`instagram_profile_own`).
 * Stories are not available for competitor profiles or for historical periods
 * before the profile was authorized.
 *
 * Results are paginated — a maximum of **50 stories** per request.
 */
export interface GetInstagramStoriesParams {
  /** Profile ID as returned by `getProfiles`. Must be an `instagram_profile_own`. */
  id: string;
  /** Profile type — must be `"instagram_profile_own"`. */
  profile_type: ProfileType;
  /** Date range to retrieve stories from. */
  date: DateRange;
  /**
   * Pagination offset — the index to start fetching stories from.
   * @defaultValue `0`
   */
  from?: number;
  /**
   * Number of stories to retrieve per request.
   * Maximum and default is `50`. Values above 50 are clamped to 50 by the API.
   * @defaultValue `50`
   */
  size?: number;
}
