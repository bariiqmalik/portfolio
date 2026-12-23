export interface LiveGitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  pushed_at: string;
  fork: boolean;
  archived: boolean;
}

const EXCLUDED_REPOS = new Set([
  'unigrade-pro',
  'netopt',
  'fitcheck',
  'kisan-mandi-connect',
  'cityfix-infrastructure-prioritizer',
  'linkedin-job-apply-bot',
  'bariiqmalik', // profile README repo
  'portfolio',
]);

/**
 * Fetches latest public repositories from GitHub for automatic portfolio updates.
 * Revalidates every hour via Next.js ISR and fails gracefully when offline.
 */
export async function fetchNewGitHubRepos(username = 'bariiqmalik'): Promise<LiveGitHubRepo[]> {
  try {
    const res = await fetch(
      `https://api.github.com/users/${username}/repos?sort=pushed&direction=desc&per_page=30`,
      {
        headers: {
          Accept: 'application/vnd.github+json',
        },
        next: { revalidate: 3600 },
      }
    );

    if (!res.ok) return [];

    const data: LiveGitHubRepo[] = await res.json();
    if (!Array.isArray(data)) return [];

    return data
      .filter((repo) => !repo.fork && !repo.archived)
      .filter((repo) => !EXCLUDED_REPOS.has(repo.name.toLowerCase()))
      .slice(0, 6);
  } catch {
    return [];
  }
}
