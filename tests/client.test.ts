import { describe, expect, it, vi } from "vitest";
import { SocialinsiderApiClient, SocialinsiderClient } from "../src/client";
import { V1Api } from "../src/v1";
import { V2Api } from "../src/v2";
import { API_KEY } from "./fixtures";

function createMockFetch(result: unknown = []) {
  return vi.fn().mockResolvedValue({
    ok: true,
    status: 200,
    statusText: "OK",
    json: () => Promise.resolve({ id: 0, error: null, result }),
  } as unknown as Response);
}

describe("SocialinsiderClient", () => {
  it("should expose the renamed client alongside the backward-compatible alias", () => {
    expect(SocialinsiderClient).toBe(SocialinsiderApiClient);
  });

  it("should expose v1 and v2 API namespaces", () => {
    const client = new SocialinsiderApiClient({ apiKey: API_KEY });
    expect(client.v1).toBeInstanceOf(V1Api);
    expect(client.v2).toBeInstanceOf(V2Api);
  });

  it("should use the default base URL", async () => {
    const mockFetch = createMockFetch();
    const client = new SocialinsiderApiClient({ apiKey: API_KEY, fetch: mockFetch });

    await client.v1.getProfiles();
    expect(mockFetch.mock.calls[0][0]).toBe("https://app.socialinsider.io/api/v1");

    await client.v2.getProfiles();
    expect(mockFetch.mock.calls[1][0]).toBe("https://app.socialinsider.io/api/v2");
  });

  it("should accept a custom base URL", async () => {
    const mockFetch = createMockFetch();
    const client = new SocialinsiderApiClient({
      apiKey: API_KEY,
      baseUrl: "https://custom.api.com",
      fetch: mockFetch,
    });

    await client.v1.getProfiles();
    expect(mockFetch.mock.calls[0][0]).toBe("https://custom.api.com/v1");
  });

  it("should pass the API key as Bearer token", async () => {
    const mockFetch = createMockFetch();
    const client = new SocialinsiderApiClient({ apiKey: API_KEY, fetch: mockFetch });

    await client.v1.getProfiles();
    const headers = mockFetch.mock.calls[0][1].headers;
    expect(headers["Authorization"]).toBe(`Bearer ${API_KEY}`);
  });
});
