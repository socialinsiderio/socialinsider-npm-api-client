import { beforeAll, describe, expect, it } from "vitest";
import { SocialinsiderApiClient } from "../src/client";
import {
  API_KEY,
  FACEBOOK_PROFILE_ID,
  FACEBOOK_PROFILE_TYPE,
  PROFILE_DATA_RANGE,
  PROJECT_NAME,
} from "./fixtures";

describe("V1Api live integration", () => {
  let client: SocialinsiderApiClient;

  beforeAll(() => {
    client = new SocialinsiderApiClient({ apiKey: API_KEY });
  });

  it("getProfiles returns live projects for the shared API key", async () => {
    const projects = await client.v1.getProfiles();

    expect(Array.isArray(projects)).toBe(true);
    expect(projects.length).toBeGreaterThan(0);
    expect(projects.some((project) => project.projectname === PROJECT_NAME)).toBe(true);
  }, 20_000);

  it("getProfileData follows the live payload shape for the playground example", async () => {
    const metrics = await client.v1.getProfileData({
      id: FACEBOOK_PROFILE_ID,
      profile_type: FACEBOOK_PROFILE_TYPE,
      date: PROFILE_DATA_RANGE,
    });

    expect(Array.isArray(metrics)).toBe(false);
    expect(metrics).toHaveProperty(FACEBOOK_PROFILE_ID);

    const days = metrics[FACEBOOK_PROFILE_ID];
    const firstDay = Object.values(days)[0];

    expect(Object.keys(days).length).toBeGreaterThan(0);
    expect(firstDay).toMatchObject({
      date: expect.any(String),
      engagement: expect.any(Number),
      posts: expect.any(Number),
    });
  }, 20_000);
});
