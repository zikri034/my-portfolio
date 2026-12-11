export type GithubRepo = {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  topics: string[];
  homepage: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  archived: boolean;
  pushed_at: string;
  updated_label: string;
};

export type GithubReposResult = {
  repos: GithubRepo[];
  username: string;
  source: 'live' | 'fallback';
  syncedAt: string;
  error: string | null;
};

type RawGithubRepo = {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  topics?: string[];
  homepage: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  archived: boolean;
  pushed_at: string;
  private?: boolean;
};

export const GITHUB_USERNAME = process.env.GITHUB_USERNAME || 'zikri034';

function formatMonthYear(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

function normalizeHomepage(url: string | null): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (!trimmed) return null;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

function mapRawRepo(raw: RawGithubRepo): GithubRepo {
  return {
    id: raw.id,
    name: raw.name,
    full_name: raw.full_name,
    html_url: raw.html_url,
    description: raw.description ? raw.description.trim() : null,
    language: raw.language || null,
    topics: Array.isArray(raw.topics) ? raw.topics : [],
    homepage: normalizeHomepage(raw.homepage),
    stargazers_count: raw.stargazers_count ?? 0,
    forks_count: raw.forks_count ?? 0,
    fork: Boolean(raw.fork),
    archived: Boolean(raw.archived),
    pushed_at: raw.pushed_at,
    updated_label: formatMonthYear(raw.pushed_at),
  };
}

// Verified snapshot from github.com/zikri034 used only if the GitHub API is unreachable or rate-limited.
export const FALLBACK_GITHUB_REPOS: GithubRepo[] = [
  {
    id: 1,
    name: 'bi-stunting-dashboard',
    full_name: 'zikri034/bi-stunting-dashboard',
    html_url: 'https://github.com/zikri034/bi-stunting-dashboard',
    description: null,
    language: 'Python',
    topics: [],
    homepage: null,
    stargazers_count: 0,
    forks_count: 0,
    fork: false,
    archived: false,
    pushed_at: '2026-12-11T00:00:00Z',
    updated_label: 'Dec 2026',
  },
  {
    id: 2,
    name: 'my-portfolio',
    full_name: 'zikri034/my-portfolio',
    html_url: 'https://github.com/zikri034/my-portfolio',
    description: 'zikris-portfolio, you can use it as a template if you want',
    language: 'TypeScript',
    topics: [],
    homepage: 'https://my-portfolio-ecru-five-17.vercel.app',
    stargazers_count: 0,
    forks_count: 0,
    fork: false,
    archived: false,
    pushed_at: '2026-12-06T00:00:00Z',
    updated_label: 'Dec 2026',
  },
  {
    id: 3,
    name: 'PandoraCRM',
    full_name: 'zikri034/PandoraCRM',
    html_url: 'https://github.com/zikri034/PandoraCRM',
    description: null,
    language: 'TypeScript',
    topics: [],
    homepage: 'https://pandora-crm.vercel.app',
    stargazers_count: 0,
    forks_count: 0,
    fork: false,
    archived: false,
    pushed_at: '2026-11-30T09:54:38Z',
    updated_label: 'Nov 2026',
  },
  {
    id: 4,
    name: 'NoCheating',
    full_name: 'zikri034/NoCheating',
    html_url: 'https://github.com/zikri034/NoCheating',
    description:
      'Sebuah projek akhir untuk mata kuliah pemrograman aplikasi mobile',
    language: 'Dart',
    topics: [],
    homepage: null,
    stargazers_count: 0,
    forks_count: 0,
    fork: false,
    archived: false,
    pushed_at: '2026-11-12T00:00:00Z',
    updated_label: 'Nov 2026',
  },
  {
    id: 5,
    name: 'SmartCustomerFeedbackResolutionSystem',
    full_name: 'zikri034/SmartCustomerFeedbackResolutionSystem',
    html_url:
      'https://github.com/zikri034/SmartCustomerFeedbackResolutionSystem',
    description: 'A Capstone Project',
    language: 'JavaScript',
    topics: [],
    homepage: null,
    stargazers_count: 0,
    forks_count: 0,
    fork: false,
    archived: false,
    pushed_at: '2026-10-31T00:00:00Z',
    updated_label: 'Oct 2026',
  },
  {
    id: 6,
    name: 'playzone-rental',
    full_name: 'zikri034/playzone-rental',
    html_url: 'https://github.com/zikri034/playzone-rental',
    description: 'a website for booking a playstation',
    language: 'TypeScript',
    topics: [],
    homepage: 'https://playzone-rental.vercel.app',
    stargazers_count: 0,
    forks_count: 0,
    fork: false,
    archived: false,
    pushed_at: '2026-04-25T00:00:00Z',
    updated_label: 'Apr 2026',
  },
  {
    id: 7,
    name: 'tetris-cpp-raylib',
    full_name: 'zikri034/tetris-cpp-raylib',
    html_url: 'https://github.com/zikri034/tetris-cpp-raylib',
    description: 'a new upgraded 1 : 1 tetris clone',
    language: 'C++',
    topics: [],
    homepage: null,
    stargazers_count: 0,
    forks_count: 0,
    fork: false,
    archived: false,
    pushed_at: '2026-05-04T00:00:00Z',
    updated_label: 'May 2026',
  },
];

export async function getGithubRepos(options?: {
  fresh?: boolean;
}): Promise<GithubReposResult> {
  const username = GITHUB_USERNAME;
  const endpoint = `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=pushed&type=owner`;

  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'zikri-portfolio',
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const fetchOptions: RequestInit & { next?: { revalidate: number } } =
      options?.fresh
        ? { headers, cache: 'no-store' }
        : { headers, next: { revalidate: 1800 } };

    const response = await fetch(endpoint, fetchOptions);

    if (!response.ok) {
      return {
        repos: FALLBACK_GITHUB_REPOS,
        username,
        source: 'fallback',
        syncedAt: new Date().toISOString(),
        error:
          response.status === 403
            ? 'GitHub API rate limit reached. Showing cached repository snapshot.'
            : `GitHub API returned status ${response.status}. Showing cached repository snapshot.`,
      };
    }

    const rawList = (await response.json()) as RawGithubRepo[];
    const repos = rawList
      .filter((repo) => !repo.private && repo.name.toLowerCase() !== username.toLowerCase())
      .map(mapRawRepo)
      .sort(
        (a, b) =>
          new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime(),
      );

    return {
      repos,
      username,
      source: 'live',
      syncedAt: new Date().toISOString(),
      error: null,
    };
  } catch {
    return {
      repos: FALLBACK_GITHUB_REPOS,
      username,
      source: 'fallback',
      syncedAt: new Date().toISOString(),
      error:
        'Could not connect to GitHub API right now. Showing cached repository snapshot.',
    };
  }
}
