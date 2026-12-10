import { afterEach, describe, expect, it, vi } from "vitest";
import { fetchPublicGitHubPulse } from "@/lib/github";

const user = {
  name: "Krishna Shonka",
  followers: 12,
  following: 30,
  public_repos: 2,
  avatar_url: "https://avatars.githubusercontent.com/u/123",
};

const repos = [
  {
    name: "NeuroX",
    description: "MRI analysis",
    fork: false,
    stargazers_count: 3,
    forks_count: 1,
    language: "Python",
    html_url: "https://github.com/KRISHNA-1609/NeuroX",
    pushed_at: "2026-01-02T00:00:00Z",
  },
  {
    name: "FraudGuard",
    description: null,
    fork: false,
    stargazers_count: 2,
    forks_count: 0,
    language: "JavaScript",
    html_url: "https://github.com/KRISHNA-1609/FraudGuard",
    pushed_at: "2026-01-01T00:00:00Z",
  },
];

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("public GitHub pulse fallback", () => {
  it("builds portfolio stats without a token and tolerates unavailable activity", async () => {
    const fetchMock = vi.fn(async (input: RequestInfo | URL, _options?: RequestInit) => {
      const url = String(input);
      if (url.includes("/events/public")) return new Response("", { status: 403 });
      if (url.endsWith("/repos?per_page=100&sort=updated")) {
        return Response.json(repos);
      }
      return Response.json(user);
    });
    vi.stubGlobal("fetch", fetchMock);

    const result = await fetchPublicGitHubPulse();

    expect(fetchMock).toHaveBeenCalledTimes(3);
    expect(fetchMock.mock.calls.every((call) => call[1]?.headers)).toBe(true);
    expect(result.stats).toEqual({ totalStars: 5, totalForks: 1, totalRepos: 2 });
    expect(result.languages).toEqual(expect.arrayContaining([
      { name: "JavaScript", count: 1 },
      { name: "Python", count: 1 },
    ]));
    expect(result.topRepos[0].name).toBe("NeuroX");
    expect(result.recentActivity).toEqual([]);
  });

  it("reports an explicit error when the GitHub profile request fails", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => new Response("", { status: 503 })));

    await expect(fetchPublicGitHubPulse()).rejects.toThrow("GitHub API request failed (503).");
  });
});
