// ---------------------------------------------------------------------------
// Base metrics — fields common across all platforms
// ---------------------------------------------------------------------------

/**
 * Fields shared by daily metric objects across all platforms.
 */
export interface BaseMetrics {
  /** Date string for this metric entry (e.g. `"2024-01-15"`). */
  date: string;
  /** Number of posts published on this day. */
  posts: number;
  /** Total engagement on this day. */
  engagement: number;
  /** Number of followers at this point in time. */
  followers: number;
}

// ---------------------------------------------------------------------------
// Facebook
// ---------------------------------------------------------------------------

/**
 * Daily Facebook page metrics (public / competitor data).
 */
export interface FacebookMetrics extends BaseMetrics {
  reactions: number;
  comments: number;
  shares: number;
  clicks: number;
  reach: number;
  impressions: number;
  video_views: number;
  /** Average engagement per post. Note: API field has a typo (`avgerage`). */
  avgerage_engagement: number;
  avg_eng_rate_per_page: number;
  avg_eng_rate_per_post: number;
}

/**
 * Daily Facebook page metrics with insights (own pages only).
 *
 * Includes paid/organic breakdowns, fan demographics, and video completion data.
 */
export interface FacebookInsightsMetrics extends FacebookMetrics {
  reactions_total?: number;
  reactions_like?: number;
  reactions_love?: number;
  reactions_wow?: number;
  reactions_haha?: number;
  reactions_sad?: number;
  reactions_angry?: number;
  reactions_thankful?: number;
  reactions_pride?: number;
  reactions_care?: number;
  reach_total?: number;
  reach_paid?: number;
  reach_organic?: number;
  impressions_total?: number;
  impressions_paid?: number;
  impressions_organic?: number;
  page_fan_adds?: number;
  page_fan_removes?: number;
  page_fans_change?: number;
  page_posts_impressions?: number;
  page_posts_impressions_organic?: number;
  page_posts_impressions_paid?: number;
  page_posts_impressions_unique?: number;
  page_posts_impressions_paid_unique?: number;
  page_posts_impressions_organic_unique?: number;
  impressions_per_post?: number;
  video_complete_views_30s?: number;
  video_complete_views_30s_paid?: number;
  video_complete_views_30s_organic?: number;
  video_complete_views_30s_repeat_views?: number;
  video_repeat_views?: number;
  video_views_organic?: number;
  video_views_paid?: number;
  /** Impressions broken down by age-gender bucket. */
  page_impressions_by_age_gender_unique?: Record<string, number>;
  /** Fan count by city. */
  page_fans_city?: Record<string, number>;
}

// ---------------------------------------------------------------------------
// Instagram
// ---------------------------------------------------------------------------

/**
 * Daily Instagram metrics (public / competitor data).
 */
export interface InstagramMetrics extends BaseMetrics {
  likes: number;
  comments: number;
  reach: number;
  impressions: number;
  followers_net_diff_evolution: number;
  avg_eng_per_post: number;
  eng_rate_per_profile: number;
  eng_rate_per_post: number;
  video_views: number;
}

/**
 * Daily Instagram metrics with insights (own profiles only).
 */
export interface InstagramInsightsMetrics extends InstagramMetrics {
  reach_organic?: number;
  impressions_organic?: number;
  saves?: number;
  profile_reach?: number;
  profile_reach_7_days?: number;
  profile_reach_28_days?: number;
  profile_impressions?: number;
  profile_impressions_7_days?: number;
  profile_impressions_28_days?: number;
  following?: number;
  following_change?: number;
  profile_views?: number;
  /** Follower breakdown by gender and age bucket. */
  followers_gender_age?: Record<string, number>;
  /** Follower breakdown by city. */
  followers_city?: Record<string, number>;
}

// ---------------------------------------------------------------------------
// Twitter (X)
// ---------------------------------------------------------------------------

/**
 * Daily Twitter/X metrics.
 */
export interface TwitterMetrics extends BaseMetrics {
  likes: number;
  comments: number;
  shares: number;
  following_change: number;
  following: number;
  impressions: number;
  engagement_per_thousand_followers: number;
  video_views: number;
  impressions_per_post: number;
}

// ---------------------------------------------------------------------------
// LinkedIn
// ---------------------------------------------------------------------------

/**
 * Daily LinkedIn page metrics.
 */
export interface LinkedInMetrics extends BaseMetrics {
  likes: number;
  comments: number;
  shares: number;
  reach: number;
  impressions: number;
  video_views: number;
  followers_change: number;
  /** Follower breakdown by country. */
  followers_country?: Record<string, number>;
}

// ---------------------------------------------------------------------------
// TikTok
// ---------------------------------------------------------------------------

/**
 * Daily TikTok metrics.
 */
export interface TikTokMetrics extends BaseMetrics {
  likes: number;
  comments: number;
  shares: number;
  saves: number;
  video_views: number;
}

// ---------------------------------------------------------------------------
// YouTube
// ---------------------------------------------------------------------------

/**
 * Daily YouTube channel metrics (public / competitor data).
 */
export interface YouTubeMetrics extends BaseMetrics {
  likes: number;
  comments: number;
  video_views: number;
}

/**
 * Daily YouTube channel metrics with insights (own channels only).
 */
export interface YouTubeInsightsMetrics extends YouTubeMetrics {
  red_views?: number;
  subscribers_gained?: number;
  subscribers_lost?: number;
  estimated_minutes_watched?: number;
  estimated_red_minutes_watched?: number;
  average_view_duration?: number;
  annotation_click_through_rate?: number;
  annotation_close_rate?: number;
  annotation_impressions?: number;
  annotation_clickable_impressions?: number;
  annotation_closable_impressions?: number;
  annotation_clicks?: number;
  annotation_closes?: number;
  card_teaser_click_rate?: number;
  card_impressions?: number;
  teaser_impressions?: number;
  card_clicks?: number;
  card_teaser_clicks?: number;
}

// ---------------------------------------------------------------------------
// Union type
// ---------------------------------------------------------------------------

/**
 * Daily metrics from any supported platform.
 *
 * Use the profile's `profile_type` to narrow down to a platform-specific metrics type.
 */
export type ProfileMetrics =
  | FacebookMetrics
  | FacebookInsightsMetrics
  | InstagramMetrics
  | InstagramInsightsMetrics
  | TwitterMetrics
  | LinkedInMetrics
  | TikTokMetrics
  | YouTubeMetrics
  | YouTubeInsightsMetrics;
