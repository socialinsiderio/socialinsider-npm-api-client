import { describe, expect, it, vi } from "vitest";
import { SocialinsiderApiError, SocialinsiderError } from "../src/errors";
import { RpcClient } from "../src/rpc";
import { API_KEY } from "./fixtures";

function createMockFetch(response: object, status = 200) {
  return vi.fn().mockResolvedValue({
    ok: status >= 200 && status < 300,
    status,
    statusText: status === 200 ? "OK" : "Error",
    json: () => Promise.resolve(response),
    text: () => Promise.resolve(JSON.stringify(response)),
  } as unknown as Response);
}

describe("RpcClient", () => {
  it("should keep the error alias wired to the renamed class", () => {
    expect(SocialinsiderError).toBe(SocialinsiderApiError);
  });

  it("should send a JSON-RPC 2.0 request with correct envelope", async () => {
    const mockFetch = createMockFetch({ id: 0, error: null, result: [] });
    const rpc = new RpcClient({
      baseUrl: "https://api.example.com/v1",
      apiKey: API_KEY,
      fetch: mockFetch,
    });

    await rpc.call("socialinsider_api.get_profiles", { projectname: "test" });

    expect(mockFetch).toHaveBeenCalledTimes(1);
    const [url, options] = mockFetch.mock.calls[0];
    expect(url).toBe("https://api.example.com/v1");
    expect(options.method).toBe("POST");
    expect(options.headers["Content-Type"]).toBe("application/json");
    expect(options.headers["Authorization"]).toBe(`Bearer ${API_KEY}`);

    const body = JSON.parse(options.body);
    expect(body.jsonrpc).toBe("2.0");
    expect(body.method).toBe("socialinsider_api.get_profiles");
    expect(body.params).toEqual({ projectname: "test" });
    expect(typeof body.id).toBe("number");
  });

  it("should return the `result` field from successful responses", async () => {
    const mockFetch = createMockFetch({
      id: 0,
      error: null,
      result: [{ projectname: "test", profiles: [] }],
    });
    const rpc = new RpcClient({
      baseUrl: "https://api.example.com/v1",
      apiKey: API_KEY,
      fetch: mockFetch,
    });

    const data = await rpc.call("socialinsider_api.get_profiles");
    expect(data).toEqual([{ projectname: "test", profiles: [] }]);
  });

  it("should return the `resp` field when `result` is absent", async () => {
    const mockFetch = createMockFetch({
      id: 0,
      error: null,
      resp: { returned: 1, total: 1, from: 0, size: 50, posts: [] },
    });
    const rpc = new RpcClient({
      baseUrl: "https://api.example.com/v1",
      apiKey: API_KEY,
      fetch: mockFetch,
    });

    const data = await rpc.call("socialinsider_api.get_posts");
    expect(data).toEqual({ returned: 1, total: 1, from: 0, size: 50, posts: [] });
  });

  it("should throw SocialinsiderApiError on HTTP errors", async () => {
    const mockFetch = createMockFetch({}, 401);
    const rpc = new RpcClient({
      baseUrl: "https://api.example.com/v1",
      apiKey: "bad-key",
      fetch: mockFetch,
    });

    await expect(rpc.call("socialinsider_api.get_profiles")).rejects.toThrow(
      SocialinsiderApiError,
    );
    await expect(rpc.call("socialinsider_api.get_profiles")).rejects.toMatchObject({
      statusCode: 401,
    });
  });

  it("should throw SocialinsiderApiError on JSON-RPC errors", async () => {
    const mockFetch = createMockFetch({
      id: 0,
      error: { code: -32600, message: "Invalid request" },
    });
    const rpc = new RpcClient({
      baseUrl: "https://api.example.com/v1",
      apiKey: API_KEY,
      fetch: mockFetch,
    });

    await expect(rpc.call("socialinsider_api.get_profiles")).rejects.toThrow("Invalid request");
    await expect(rpc.call("socialinsider_api.get_profiles")).rejects.toMatchObject({
      rpcError: { code: -32600, message: "Invalid request" },
    });
  });

  it("should return null when response has neither result nor resp (void endpoints)", async () => {
    const mockFetch = createMockFetch({ id: 0, error: null });
    const rpc = new RpcClient({
      baseUrl: "https://api.example.com/v1",
      apiKey: API_KEY,
      fetch: mockFetch,
    });

    const result = await rpc.call("socialinsider_api.delete_profile");
    expect(result).toBeNull();
  });

  it("should increment request IDs across calls", async () => {
    const mockFetch = createMockFetch({ id: 0, error: null, result: [] });
    const rpc = new RpcClient({
      baseUrl: "https://api.example.com/v1",
      apiKey: API_KEY,
      fetch: mockFetch,
    });

    await rpc.call("socialinsider_api.get_profiles");
    await rpc.call("socialinsider_api.get_profiles");

    const body1 = JSON.parse(mockFetch.mock.calls[0][1].body);
    const body2 = JSON.parse(mockFetch.mock.calls[1][1].body);
    expect(body2.id).toBe(body1.id + 1);
  });
});
