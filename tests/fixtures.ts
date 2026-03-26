export const API_KEY = "API_KEY_TEST";

// Example request from temp_doc_file.txt for socialinsider_api.profile_search
export const PROFILE_SEARCH_PARAMS = {
  search_string: "www.facebook.com/netflix",
} as const;

// Example request from temp_doc_file.txt / play_around.js data
export const PROFILE_DATA_RANGE = {
  start: 1608209422374,
  end: 1639745412436,
  timezone: "Europe/London",
} as const;

// Example project and profile values used by the docs/playground
export const PROJECT_NAME = "API_test";
export const FACEBOOK_PROFILE_ID = "44596321012";
export const FACEBOOK_PROFILE_TYPE = "facebook_page";

// Example values from the get_instagram_stories docs and existing playground data
export const INSTAGRAM_STORIES_PARAMS = {
  id: "socialinsider.io",
  profile_type: "instagram_profile_own",
  date: PROFILE_DATA_RANGE,
  from: 0,
  size: 10,
} as const;
