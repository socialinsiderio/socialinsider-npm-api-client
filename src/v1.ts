import type { RpcClient } from "./rpc";
import type {
  AddProfileParams,
  AddProfileResponse,
  DeleteProfileParams,
  GetBrandsParams,
  GetBrandsResponse,
  GetCampaignsParams,
  GetCampaignsResponse,
  GetInstagramStoriesParams,
  GetInstagramStoriesResponse,
  GetPostsParams,
  GetPostsResponse,
  GetProfileDataParamsV1,
  GetProfileDataResponse,
  GetProfilesParams,
  GetProfilesResponse,
  ProfileSearchParams,
  ProfileSearchResponse,
} from "./types";

/**
 * SocialinsiderApi **V1** client.
 *
 * Provides typed methods for all V1 endpoints. Access via `client.v1`:
 *
 * ```ts
 * const client = new SocialinsiderApiClient({ apiKey: "sk-..." });
 * const profiles = await client.v1.getProfiles();
 * ```
 *
 * @see {@link https://api-docs.socialinsider.io | API Documentation}
 */
export class V1Api {
  /** @internal */
  constructor(private readonly rpc: RpcClient) {}

  /**
   * Retrieve all projects and their tracked social media profiles.
   *
   * Returns an array of projects, each containing its associated profiles.
   * Use the returned `id` and `profile_type` values in subsequent API calls.
   *
   * @param params - Optional filter parameters.
   * @param params.projectname - Filter results to a specific project name.
   * @returns Array of projects with their profiles.
   *
   * @example
   * ```ts
   * // Get all projects
   * const allProjects = await client.v1.getProfiles();
   *
   * // Get a specific project
   * const project = await client.v1.getProfiles({ projectname: "My Project" });
   * ```
   */
  async getProfiles(params: GetProfilesParams = {}): Promise<GetProfilesResponse> {
    return this.rpc.call<GetProfilesResponse>("socialinsider_api.get_profiles", params);
  }

  /**
   * Retrieve campaign tags defined within a project.
   *
   * Campaigns are used to tag and filter posts. Use the returned campaign names
   * with the `campaign_name` parameter in {@link getPosts}.
   *
   * @param params - Request parameters.
   * @param params.projectname - The project to retrieve campaigns from.
   * @returns Array of campaign name strings.
   *
   * @example
   * ```ts
   * const campaigns = await client.v1.getCampaigns({ projectname: "My Project" });
   * // => ["#branded", "q4-campaign", "product-launch"]
   * ```
   */
  async getCampaigns(params: GetCampaignsParams): Promise<GetCampaignsResponse> {
    return this.rpc.call<GetCampaignsResponse>("socialinsider_api.get_campaigns", params);
  }

  /**
   * Retrieve posts published by a profile within a date range.
   *
   * Posts are returned in **chronological order** by `created_time`.
   * Results are paginated — a maximum of **50 posts** per request.
   * Use the `from` and `size` parameters to paginate through results.
   *
   * @param params - Request parameters.
   * @param params.id - Profile ID from `getProfiles()`.
   * @param params.profile_type - Profile type from `getProfiles()`.
   * @param params.date - Date range with start/end timestamps in ms and IANA timezone.
   * @param params.projectname - Project the profile belongs to.
   * @param params.from - Pagination offset (default `0`).
   * @param params.size - Page size, max `50` (default `50`).
   * @param params.campaign_name - Filter to posts tagged with this campaign.
   * @returns Paginated response with `posts`, `total`, `returned`, `from`, and `size`.
   *
   * @example
   * ```ts
   * const result = await client.v1.getPosts({
   *   id: "44596321012",
   *   profile_type: "facebook_page",
   *   date: {
   *     start: new Date("2024-01-01").getTime(),
   *     end: new Date("2024-06-30").getTime(),
   *     timezone: "Europe/London",
   *   },
   *   projectname: "My Project",
   *   from: 0,
   *   size: 25,
   * });
   *
   * console.log(`Got ${result.returned} of ${result.total} posts`);
   * ```
   */
  async getPosts(params: GetPostsParams): Promise<GetPostsResponse> {
    return this.rpc.call<GetPostsResponse>("socialinsider_api.get_posts", params);
  }

  /**
   * Retrieve aggregated daily metrics for a profile over a date range.
   *
   * Returns daily metric objects keyed by profile ID and date string.
   * The available fields depend on the platform and whether the profile
   * has connected insights (own profiles).
   *
   * @param params - Request parameters.
   * @param params.id - Profile ID from `getProfiles()`.
   * @param params.profile_type - Profile type from `getProfiles()`.
   * @param params.date - Date range with start/end timestamps in ms and IANA timezone.
   * @returns Nested object of daily metrics keyed by profile ID and date.
   *
   * @example
   * ```ts
   * const data = await client.v1.getProfileData({
   *   id: "44596321012",
   *   profile_type: "facebook_page",
   *   date: {
   *     start: new Date("2024-01-01").getTime(),
   *     end: new Date("2024-03-31").getTime(),
   *     timezone: "Europe/London",
   *   },
   * });
   *
   * for (const [profileId, days] of Object.entries(data)) {
   *   for (const [date, metrics] of Object.entries(days)) {
   *     console.log(date, "engagement:", metrics.engagement);
   *   }
   * }
   * ```
   */
  async getProfileData(params: GetProfileDataParamsV1): Promise<GetProfileDataResponse> {
    return this.rpc.call<GetProfileDataResponse>(
      "socialinsider_api.get_profile_data",
      params,
    );
  }

  /**
   * Search for a social media profile by its URL.
   *
   * Use this to look up a profile's `id`, `profile_type`, and `profile_url`
   * before adding it via {@link addProfile}.
   *
   * @param params - Request parameters.
   * @param params.search_string - Profile URL to search for (e.g. `"www.facebook.com/netflix"`).
   * @returns Object with `profiles` array and `count`.
   *
   * @example
   * ```ts
   * const result = await client.v1.profileSearch({
   *   search_string: "www.facebook.com/netflix",
   * });
   *
   * if (result.count > 0) {
   *   const profile = result.profiles[0];
   *   console.log(`Found: ${profile.name} (${profile.platform})`);
   * }
   * ```
   */
  async profileSearch(params: ProfileSearchParams): Promise<ProfileSearchResponse> {
    return this.rpc.call<ProfileSearchResponse>("socialinsider_api.profile_search", params);
  }

  /**
   * Add a social media profile to your Socialinsider account.
   *
   * After adding, the profile is scheduled for a data refresh. Historical data
   * for the last year is typically available within 10 minutes, though this can
   * vary depending on system load.
   *
   * Use {@link profileSearch} first to obtain the required `profile_url` and `profile_type`.
   *
   * @param params - Request parameters.
   * @param params.profile_url - Profile URL from `profileSearch()`.
   * @param params.profile_type - Profile type from `profileSearch()`.
   * @param params.projectname - Project to add the profile to.
   * @param params.history_refresh_months - Months of historical data to fetch (default `12`).
   * @returns The added profile's details.
   *
   * @example
   * ```ts
   * // Search for the profile first
   * const search = await client.v1.profileSearch({
   *   search_string: "www.facebook.com/netflix",
   * });
   *
   * // Then add it
   * const added = await client.v1.addProfile({
   *   profile_url: search.profiles[0].profile_url,
   *   profile_type: search.profiles[0].profile_type,
   *   projectname: "My Project",
   *   history_refresh_months: 6,
   * });
   *
   * console.log(`Added ${added.name} — data will be ready soon.`);
   * ```
   */
  async addProfile(params: AddProfileParams): Promise<AddProfileResponse> {
    return this.rpc.call<AddProfileResponse>("socialinsider_api.add_profile", params);
  }

  /**
   * Retrieve brands defined within a project.
   *
   * Brands group related social profiles belonging to the same company.
   * For example, Netflix's Facebook page, Instagram profile, and Twitter account
   * can be grouped under a "Netflix" brand.
   *
   * @param params - Request parameters.
   * @param params.projectname - The project to retrieve brands from.
   * @returns Array of brands, each containing a `brandname` and its `profiles`.
   *
   * @example
   * ```ts
   * const brands = await client.v1.getBrands({ projectname: "Streaming services" });
   *
   * for (const brand of brands) {
   *   console.log(`${brand.brandname}: ${brand.profiles.length} profiles`);
   * }
   * ```
   */
  async getBrands(params: GetBrandsParams): Promise<GetBrandsResponse> {
    return this.rpc.call<GetBrandsResponse>("socialinsider_api.get_brands", params);
  }

  /**
   * Delete a profile from your Socialinsider account.
   *
   * Permanently removes the profile and its associated data from the specified project.
   *
   * @param params - Request parameters.
   * @param params.id - Profile ID from `getProfiles()`.
   * @param params.profile_type - Profile type from `getProfiles()`.
   * @param params.projectname - Project the profile belongs to.
   *
   * @example
   * ```ts
   * await client.v1.deleteProfile({
   *   id: "netflix",
   *   profile_type: "instagram_profile",
   *   projectname: "My Project",
   * });
   * ```
   */
  async deleteProfile(params: DeleteProfileParams): Promise<void> {
    await this.rpc.call<unknown>("socialinsider_api.delete_profile", params);
  }

  /**
   * Retrieve Instagram stories published by an authorized profile within a date range.
   *
   * Stories are returned in **chronological order** by `created_time`.
   * Results are paginated — a maximum of **50 stories** per request.
   *
   * **Important:** This only works for authorized Instagram business profiles
   * (`instagram_profile_own`). Stories are not available for competitor profiles
   * or for historical periods before the profile was authorized.
   *
   * @param params - Request parameters.
   * @param params.id - Profile ID from `getProfiles()`. Must be an `instagram_profile_own`.
   * @param params.profile_type - Must be `"instagram_profile_own"`.
   * @param params.date - Date range with start/end timestamps in ms and IANA timezone.
   * @param params.from - Pagination offset (default `0`).
   * @param params.size - Page size, max `50` (default `50`).
   * @returns Paginated response with `stories`, `total`, `returned`, `from`, and `size`.
   *
   * @example
   * ```ts
   * const result = await client.v1.getInstagramStories({
   *   id: "socialinsider.io",
   *   profile_type: "instagram_profile_own",
   *   date: {
   *     start: new Date("2024-01-01").getTime(),
   *     end: new Date("2024-01-31").getTime(),
   *     timezone: "Europe/London",
   *   },
   * });
   *
   * for (const story of result.stories) {
   *   console.log(story.created_time, story.type);
   * }
   * ```
   */
  async getInstagramStories(
    params: GetInstagramStoriesParams,
  ): Promise<GetInstagramStoriesResponse> {
    return this.rpc.call<GetInstagramStoriesResponse>(
      "socialinsider_api.get_instagram_stories",
      params,
    );
  }
}
