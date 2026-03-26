import type { AutoCampaign } from "./common";

// ---------------------------------------------------------------------------
// Base post — fields common across all platforms
// ---------------------------------------------------------------------------

/**
 * Fields shared by posts across all social media platforms.
 */
export interface BasePost {
  /** Platform-specific post identifier. */
  id: string;
  /** Profile ID of the post author. Present on most platforms. */
  profile_id?: string;
  /** URL to the author's profile. Present on most platforms. */
  author_url?: string;
  /** ISO 8601 creation timestamp. */
  created_time: string;
  /** Post text / caption. */
  caption: string;
  /** Manual campaign tags applied to this post. */
  campaigns: string[];
  /** Auto-campaign tags applied by rules. */
  auto_camp?: AutoCampaign[];
  /** Total engagement (reactions + comments + shares). */
  engagement: number;
  /** Engagement rate relative to followers at time of posting. */
  post_engagement_rate: number;
  /** Post type (e.g. `"photo"`, `"video"`, `"status"`, `"link"`, `"reel"`). */
  type: string;
  /** Follower count of the profile at the time of posting. */
  profile_followers: number;
  /** URL to the post thumbnail / image. */
  picture?: string;
  /** Permanent link to the post on the platform. */
  permalink: string;
  /** Number of comments. */
  comments: number;
}

// ---------------------------------------------------------------------------
// Facebook
// ---------------------------------------------------------------------------

/**
 * A Facebook post with publicly available metrics.
 */
export interface FacebookPost extends BasePost {
  /** Number of shares. */
  shares: number;
  /** Total reactions across all types. */
  reactions_total: number;
  reactions_like: number;
  reactions_love: number;
  reactions_wow: number;
  reactions_haha: number;
  reactions_sad: number;
  reactions_angry: number;
  reactions_thankful: number;
  reactions_pride: number;
  reactions_care: number;
  /** Video duration in seconds. */
  video_length: number;
  /** Whether this was a live video. */
  video_live: boolean;
  /** Video format descriptor. */
  video_format: string;
  /** Video source descriptor. */
  video_source: string;
  /** Total reach (requires page insights). */
  reach: number;
  /** Total impressions (requires page insights). */
  impressions: number;
  /** Hashtags used in the post. */
  hashtags?: string[];
  /** Number of hashtags used. */
  hashtags_count?: number;
}

/**
 * Extended Facebook post fields available only for own pages with connected insights.
 *
 * These fields provide paid/organic breakdowns and detailed video analytics.
 */
export interface FacebookInsightsPost extends FacebookPost {
  reach_total?: number;
  reach_paid?: number;
  reach_organic?: number;
  impressions_total?: number;
  impressions_paid?: number;
  impressions_organic?: number;
  impressions_total_unique?: number;
  impressions_paid_unique?: number;
  impressions_organic_unique?: number;
  impressions_fan?: number;
  impressions_fan_unique?: number;
  impressions_viral?: number;
  impressions_viral_unique?: number;
  impressions_by_story_type?: Record<string, number>;
  clicks?: number;
  clicks_unique?: number;
  impressions_unique?: number;
  video_views?: number;
  video_views_unique?: number;
  video_avg_time_watched?: number;
  video_view_time?: number;
  video_views_organic_unique?: number;
  video_views_paid_unique?: number;
  video_complete_views_organic_unique?: number;
  video_complete_views_paid_unique?: number;
  negative_feedback?: number;
  negative_feedback_unique?: number;
  negative_feedback_by_type?: { value: Record<string, number> };
  negative_feedback_by_type_unique?: { value: Record<string, number> };
  post_impressions_fan?: number;
  post_impressions_fan_unique?: number;
  post_impressions_viral?: number;
  post_impressions_viral_unique?: number;
  post_impressions_by_story_type?: number;
  post_clicks?: number;
  post_clicks_unique?: number;
  post_clicks_by_type?: { value: Record<string, number> };
  post_clicks_by_type_unique?: { value: Record<string, number> };
  post_video_avg_time_watched?: number;
  post_video_views?: number;
  post_video_views_organic_unique?: number;
  post_video_views_paid_unique?: number;
  post_video_complete_views_organic_unique?: number;
  post_video_complete_views_paid_unique?: number;
  post_video_length?: number;
  post_video_views_unique?: number;
  post_video_view_time?: number;
  post_video_view_time_paid?: number;
  post_video_view_time_organic?: number;
  post_video_retention_graph?: number[];
  post_engaged_fan?: number;
  post_engaged_users?: number;
  post_reactions_like_total?: number;
  post_reactions_love_total?: number;
  post_reactions_wow_total?: number;
  post_reactions_haha_total?: number;
  post_reactions_sorry_total?: number;
  post_reactions_anger_total?: number;
  post_reactions_by_type_total?: Record<string, number>;
  post_negative_feedback?: number;
  post_negative_feedback_unique?: number;
  post_negative_feedback_by_type?: { value: Record<string, number> };
  post_negative_feedback_by_type_unique?: { value: Record<string, number> };
}

// ---------------------------------------------------------------------------
// Instagram
// ---------------------------------------------------------------------------

/**
 * An Instagram post with publicly available metrics.
 */
export interface InstagramPost extends BasePost {
  /** Number of likes. */
  likes: number;
  /** Hashtags used in the post. */
  hashtags?: string[];
  /** Number of hashtags used. */
  hashtags_count?: number;
  /** Total reach. */
  reach?: number;
  /** Total impressions. */
  impressions?: number;
}

/**
 * Extended Instagram post fields available only for own profiles with connected insights.
 */
export interface InstagramInsightsPost extends InstagramPost {
  /** Organic reach. */
  reach_organic?: number;
  /** Organic impressions. */
  impressions_organic?: number;
  /** Number of saves. */
  saves?: number;
  /** Video view count. */
  video_views?: number;
  /** Link / sticker tap clicks. */
  clicks?: number;
  /** Organic likes (insights-sourced). */
  likes_organic?: number;
  /** Organic comments (insights-sourced). */
  comments_organic?: number;
  /** Organic engagement total. */
  engagement_organic?: number;
}

// ---------------------------------------------------------------------------
// Twitter (X)
// ---------------------------------------------------------------------------

/**
 * A Twitter/X post.
 *
 * **Note:** Twitter data may be dehydrated and might not contain full
 * user or tweet information depending on data availability.
 */
export interface TwitterPost extends BasePost {
  /** Number of likes (favorites). */
  likes: number;
  /** Number of retweets / shares. */
  shares: number;
  /** Number of organic retweets. */
  retweets_organic?: number;
  /** Number of quote tweets. */
  quotes?: number;
  /** Number of replies. */
  replies?: number;
  /** Number of video views. */
  video_views?: number;
  /** Total impressions. */
  impressions?: number;
  /** Hashtags used in the post. */
  hashtags?: string[];
  /** Number of hashtags used. */
  hashtags_count?: number;
}

// ---------------------------------------------------------------------------
// LinkedIn
// ---------------------------------------------------------------------------

/**
 * A LinkedIn post.
 */
export interface LinkedInPost extends BasePost {
  /** Number of likes / reactions. */
  likes: number;
  /** Number of shares. */
  shares: number;
  /** Number of clicks. */
  clicks?: number;
  /** Total impressions. */
  impressions?: number;
}

// ---------------------------------------------------------------------------
// TikTok
// ---------------------------------------------------------------------------

/**
 * A TikTok post.
 */
export interface TikTokPost extends BasePost {
  /** Number of likes. */
  likes: number;
  /** Number of shares. */
  shares: number;
  /** Number of saves / bookmarks. */
  saves?: number;
  /** Number of video views. */
  video_views: number;
  /** Video duration in seconds. */
  video_length?: number;
  /** Music / sound used in the video. */
  music?: string;
  /** Hashtags used in the post. */
  hashtags?: string[];
  /** Number of hashtags used. */
  hashtags_count?: number;
}

// ---------------------------------------------------------------------------
// YouTube
// ---------------------------------------------------------------------------

/**
 * A YouTube video post.
 */
export interface YouTubePost extends BasePost {
  /** Number of likes. */
  likes: number;
  /** Number of favourites. */
  favourites?: number;
  /** Number of video views. */
  video_views: number;
}

// ---------------------------------------------------------------------------
// Union type
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// Instagram Stories
// ---------------------------------------------------------------------------

/**
 * An Instagram story.
 *
 * Only available for authorized Instagram business profiles (`instagram_profile_own`).
 * Stories are chronologically sorted by `created_time`.
 */
export interface InstagramStory {
  /** Platform-specific story identifier. */
  id: string;
  /** ISO 8601 creation timestamp. */
  created_time: string;
  /** Story type (e.g. `"image"`, `"video"`). */
  type: string;
  /** URL to the story media. */
  picture?: string;
  /** Number of impressions. */
  impressions?: number;
  /** Number of reach. */
  reach?: number;
  /** Number of replies. */
  replies?: number;
  /** Number of taps forward. */
  taps_forward?: number;
  /** Number of taps back. */
  taps_back?: number;
  /** Number of exits. */
  exits?: number;
}

// ---------------------------------------------------------------------------
// Union type
// ---------------------------------------------------------------------------

/**
 * A post from any supported platform.
 *
 * Use the profile's `profile_type` to narrow down to a platform-specific post type.
 */
export type Post =
  | FacebookPost
  | FacebookInsightsPost
  | InstagramPost
  | InstagramInsightsPost
  | TwitterPost
  | LinkedInPost
  | TikTokPost
  | YouTubePost;
