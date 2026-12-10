const USERNAME = "KRISHNA-1609";

type GitHubUser = {
  name: string | null;
  bio: string | null;
  followers: number;
  following: number;
  public_repos: number;
  avatar_url: string;
};

type GitHubRepo = {
  name: string;
  description: string | null;
  fork: boolean;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  html_url: string;
  pushed_at: string;
};

type GitHubEvent = {
  type: string;
  repo?: { name: string } | null;
  created_at: string;
};

export async function getGitHubPulse() {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "krishna-portfolio",
  };
  const token = Deno.env.get("GITHUB_TOKEN");
  if (token) headers.Authorization = `Bearer ${token}`;

  const [userResponse, reposResponse, eventsResponse] = await Promise.all([
    fetch(`https://api.github.com/users/${USERNAME}`, { headers }),
    fetch(`https://api.github.com/users/${USERNAME}/repos?per_page=100&sort=updated`, { headers }),
    fetch(`https://api.github.com/users/${USERNAME}/events/public?per_page=30`, { headers })
      .catch(() => null),
  ]);
  if (!userResponse.ok) throw new Error(`GitHub profile request failed (${userResponse.status}).`);
  if (!reposResponse.ok) throw new Error(`GitHub repositories request failed (${reposResponse.status}).`);

  const user = await userResponse.json() as GitHubUser;
  const repos = await reposResponse.json() as GitHubRepo[];
  let events: GitHubEvent[] = [];
  if (eventsResponse?.ok) {
    events = await eventsResponse.json() as GitHubEvent[];
  }

  const languageCounts = new Map<string, number>();
  for (const repo of repos) {
    if (repo.language) {
      languageCounts.set(repo.language, (languageCounts.get(repo.language) ?? 0) + 1);
    }
  }

  return {
    user: {
      name: user.name,
      bio: user.bio,
      followers: user.followers,
      following: user.following,
      public_repos: user.public_repos,
      avatar: user.avatar_url,
    },
    stats: {
      totalStars: repos.reduce((total, repo) => total + repo.stargazers_count, 0),
      totalForks: repos.reduce((total, repo) => total + repo.forks_count, 0),
      totalRepos: user.public_repos,
    },
    languages: [...languageCounts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([name, count]) => ({ name, count })),
    topRepos: repos
      .filter((repo) => !repo.fork)
      .sort((a, b) =>
        (b.stargazers_count - a.stargazers_count) ||
        (new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime())
      )
      .slice(0, 6)
      .map((repo) => ({
        name: repo.name,
        description: repo.description,
        stars: repo.stargazers_count,
        forks: repo.forks_count,
        language: repo.language,
        url: repo.html_url,
        updated: repo.pushed_at,
      })),
    recentActivity: events.slice(0, 8).map((event) => ({
      type: event.type,
      repo: event.repo?.name,
      created: event.created_at,
    })),
    fetchedAt: new Date().toISOString(),
  };
}
