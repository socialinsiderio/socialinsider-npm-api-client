import { beforeAll, describe, expect, it } from "vitest";
import { SocialinsiderApiClient } from "../src/client";
import {
  API_KEY,
  FACEBOOK_PROFILE_ID,
  FACEBOOK_PROFILE_TYPE,
  INSTAGRAM_STORIES_PARAMS,
  PROFILE_DATA_RANGE,
  PROFILE_SEARCH_PARAMS,
  PROJECT_NAME,
} from "./fixtures";

describe("V2Api live integration", () => {
  let client: SocialinsiderApiClient;

  beforeAll(() => {
    client = new SocialinsiderApiClient({ apiKey: API_KEY });
  });

  it("getProfiles hits the real /v2 API and returns projects", async () => {
    const projects = await client.v2.getProfiles();

    expect(Array.isArray(projects)).toBe(true);
    expect(projects.length).toBeGreaterThan(0);
    expect(projects.some((project) => project.projectname === PROJECT_NAME)).toBe(true);
  }, 20_000);

  it("getProfileData matches the playground request and returns the live array payload", async () => {
    const metrics = await client.v2.getProfileData({
      id: FACEBOOK_PROFILE_ID,
      profile_type: FACEBOOK_PROFILE_TYPE,
      projectname: PROJECT_NAME,
      date: PROFILE_DATA_RANGE,
    });

    expect(Array.isArray(metrics)).toBe(true);
    expect(metrics.length).toBeGreaterThan(0);
    expect(metrics[0]).toMatchObject({
      date: expect.any(String),
      engagement: expect.any(Number),
      posts: expect.any(Number),
    });
  }, 20_000);

  it("profileSearch matches the documented example request and returns Netflix", async () => {
    const result = await client.v2.profileSearch(PROFILE_SEARCH_PARAMS);

    expect(result.count).toBeGreaterThan(0);
    expect(result.profiles[0]).toMatchObject({
      platform: "facebook",
      profile_type: "facebook_page",
      name: "Netflix",
      handle: "netflix",
      profile_url: "https://www.facebook.com/netflix",
    });
  }, 20_000);

  it("getBrands uses the documented project name and returns live brands", async () => {
    const brands = await client.v2.getBrands({ projectname: PROJECT_NAME });

    expect(Array.isArray(brands)).toBe(true);
    expect(brands.length).toBeGreaterThan(0);
    expect(brands[0]).toMatchObject({
      brandname: expect.any(String),
      profiles: expect.any(Array),
    });
  }, 20_000);

  it("getInstagramStories follows the documented request shape and returns paginated stories", async () => {
    const stories = await client.v2.getInstagramStories(INSTAGRAM_STORIES_PARAMS);

    expect(stories.returned).toBeGreaterThan(0);
    expect(stories.returned).toBeLessThanOrEqual(INSTAGRAM_STORIES_PARAMS.size);
    expect(stories.total).toBeGreaterThanOrEqual(stories.returned);
    expect(stories.stories[0]).toMatchObject({
      id: expect.any(String),
      created_time: expect.any(String),
      impressions: expect.any(Number),
    });
  }, 20_000);
});
