export type GitHubPulse = {
  user: {
    followers: number;
    following: number;
    public_repos: number;
    avatar: string;
    name: string | null;
  };
  stats: { totalStars: number; totalForks: number; totalRepos: number };
  languages: { name: string; count: number }[];
  topRepos: {
    name: string;
    description: string | null;
    stars: number;
    forks: number;
    language: string | null;
    url: string;
    updated: string;
  }[];
  recentActivity: { type: string; repo?: string; created: string }[];
  fetchedAt: string;
};

type GitHubUser = {
  name: string | null;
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

async function getJson<T>(url: string): Promise<T> {
  const response = await fetch(url, {
    headers: { Accept: "application/vnd.github+json" },
  });
  if (!response.ok) {
    throw new Error(`GitHub API request failed (${response.status}).`);
  }
  return response.json() as Promise<T>;
}

export async function fetchPublicGitHubPulse(): Promise<GitHubPulse> {
  const username = "KRISHNA-1609";
  const [user, repos, events] = await Promise.all([
    getJson<GitHubUser>(`https://api.github.com/users/${username}`),
    getJson<GitHubRepo[]>(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`),
    getJson<GitHubEvent[]>(`https://api.github.com/users/${username}/events/public?per_page=30`)
      .catch((): GitHubEvent[] => []),
  ]);

  const languageCounts = new Map<string, number>();
  for (const repo of repos) {
    if (repo.language) {
      languageCounts.set(repo.language, (languageCounts.get(repo.language) ?? 0) + 1);
    }
  }

  const topRepos = repos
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
    }));

  return {
    user: {
      name: user.name,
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
    topRepos,
    recentActivity: events.slice(0, 8).map((event) => ({
      type: event.type,
      repo: event.repo?.name,
      created: event.created_at,
    })),
    fetchedAt: new Date().toISOString(),
  };
}
