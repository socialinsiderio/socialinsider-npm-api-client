export type {
  Platform,
  ProfileType,
  DateRange,
  Profile,
  Project,
  Brand,
  SearchedProfile,
  AddedProfile,
  AutoCampaign,
} from "./common";

export type {
  BasePost,
  FacebookPost,
  FacebookInsightsPost,
  InstagramPost,
  InstagramInsightsPost,
  TwitterPost,
  LinkedInPost,
  TikTokPost,
  YouTubePost,
  InstagramStory,
  Post,
} from "./posts";

export type {
  BaseMetrics,
  FacebookMetrics,
  FacebookInsightsMetrics,
  InstagramMetrics,
  InstagramInsightsMetrics,
  TwitterMetrics,
  LinkedInMetrics,
  TikTokMetrics,
  YouTubeMetrics,
  YouTubeInsightsMetrics,
  ProfileMetrics,
} from "./metrics";

export type {
  GetProfilesParams,
  GetCampaignsParams,
  GetPostsParams,
  GetProfileDataParamsV1,
  GetProfileDataParamsV2,
  ProfileSearchParams,
  AddProfileParams,
  GetBrandsParams,
  DeleteProfileParams,
  GetInstagramStoriesParams,
} from "./requests";

export type {
  JsonRpcError,
  JsonRpcResponse,
  GetProfilesResponse,
  GetCampaignsResponse,
  GetPostsResponse,
  GetProfileDataResponse,
  ProfileSearchResponse,
  AddProfileResponse,
  GetBrandsResponse,
  GetInstagramStoriesResponse,
} from "./responses";
