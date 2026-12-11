'use client';

import { useMemo, useState } from 'react';
import type { GithubReposResult } from '@/lib/github';
import { ExternalArrowIcon } from './Icons';

const INITIAL_VISIBLE = 12;

type GithubReposSectionProps = {
  initialData: GithubReposResult;
};

export default function GithubReposSection({
  initialData,
}: GithubReposSectionProps) {
  const [data, setData] = useState<GithubReposResult>(initialData);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedLang, setSelectedLang] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [includeForks, setIncludeForks] = useState(false);
  const [showAll, setShowAll] = useState(false);

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      const response = await fetch('/api/github-repos?fresh=1', {
        cache: 'no-store',
      });
      if (response.ok) {
        const nextData = (await response.json()) as GithubReposResult;
        setData(nextData);
      } else {
        setData((prev) => ({
          ...prev,
          source: 'fallback',
          error: `Refresh failed with status ${response.status}. Showing last loaded repositories.`,
        }));
      }
    } catch {
      setData((prev) => ({
        ...prev,
        source: 'fallback',
        error: 'Network error while refreshing GitHub repositories.',
      }));
    } finally {
      setRefreshing(false);
    }
  };

  const baseRepos = useMemo(
    () =>
      includeForks ? data.repos : data.repos.filter((repo) => !repo.fork),
    [data.repos, includeForks],
  );

  const languages = useMemo(() => {
    const counts = new Map<string, number>();
    for (const repo of baseRepos) {
      if (repo.language) {
        counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
      }
    }
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([lang, count]) => ({ lang, count }));
  }, [baseRepos]);

  const filteredRepos = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    return baseRepos.filter((repo) => {
      if (selectedLang !== 'All' && repo.language !== selectedLang) {
        return false;
      }
      if (!normalizedQuery) return true;
      const haystack = [
        repo.name,
        repo.description ?? '',
        repo.language ?? '',
        ...repo.topics,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [baseRepos, selectedLang, searchQuery]);

  const hasActiveFilters =
    selectedLang !== 'All' || searchQuery.trim().length > 0;
  const displayedRepos =
    showAll || hasActiveFilters
      ? filteredRepos
      : filteredRepos.slice(0, INITIAL_VISIBLE);

  const forkCount = useMemo(
    () => data.repos.filter((repo) => repo.fork).length,
    [data.repos],
  );

  const handleResetFilters = () => {
    setSelectedLang('All');
    setSearchQuery('');
  };

  return (
    <section
      id="github"
      aria-labelledby="github-repos-heading"
      className="border-t border-[var(--color-grid-line)]"
    >
      {/* Section Header */}
      <div className="flex flex-col justify-between gap-6 border-b border-[var(--color-grid-line)] p-6 sm:p-8 lg:flex-row lg:items-end lg:p-10">
        <div>
          <p className="font-mono-meta text-[var(--color-accent)]">
            02 / GitHub Sync
          </p>
          <h2
            id="github-repos-heading"
            className="type-h2 mt-2 font-bold text-[var(--color-text-primary)]"
          >
            GitHub repositories ({filteredRepos.length})
          </h2>
          <p className="mt-3 max-w-[56ch] text-sm text-[var(--color-text-muted)] sm:text-base">
            Connected directly to{' '}
            <span className="font-semibold text-[var(--color-text-primary)]">
              github.com/{data.username}
            </span>
            . New public repositories and updates sync automatically.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 lg:shrink-0">
          <button
            type="button"
            onClick={handleRefresh}
            disabled={refreshing}
            className="btn-secondary"
          >
            <span>{refreshing ? 'Syncing GitHub...' : 'Refresh Sync'}</span>
          </button>
          <a
            href={`https://github.com/${data.username}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <span>Open GitHub</span>
            <ExternalArrowIcon size={16} />
          </a>
        </div>
      </div>

      {/* Sync Error / Fallback Notice */}
      {data.error && (
        <div
          role="status"
          aria-live="polite"
          className="flex flex-col justify-between gap-4 border-b border-[var(--color-grid-line)] bg-[var(--color-bg-deep)] px-6 py-4 sm:flex-row sm:items-center sm:px-8 lg:px-10"
        >
          <p className="text-sm text-[var(--color-text-primary)]">
            <strong className="font-mono-meta mr-2 text-[var(--color-accent)]">
              Sync Notice:
            </strong>
            {data.error}
          </p>
          <button
            type="button"
            onClick={handleRefresh}
            disabled={refreshing}
            className="btn-secondary shrink-0"
          >
            {refreshing ? 'Retrying...' : 'Retry Sync'}
          </button>
        </div>
      )}

      {/* Search & Language Filter Controls */}
      <div className="grid grid-cols-1 gap-6 border-b border-[var(--color-grid-line)] bg-[var(--color-bg-deep)] p-6 sm:p-8 lg:grid-cols-12 lg:items-end lg:px-10">
        <div className="lg:col-span-4">
          <label
            htmlFor="github-repo-search"
            className="font-mono-meta block text-[var(--color-text-primary)]"
          >
            Search Repositories
          </label>
          <input
            id="github-repo-search"
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Filter by repo name, stack, or keyword..."
            className="mt-2 min-h-[44px] w-full rounded-[4px] border border-[var(--color-grid-strong)] bg-[var(--color-bg-primary)] px-4 py-2.5 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)]/75 focus:border-[var(--color-accent)]"
          />
        </div>

        <div className="lg:col-span-8">
          <p className="font-mono-meta mb-2 text-[var(--color-text-muted)]">
            Filter by Language
          </p>
          <div
            role="group"
            aria-label="Filter GitHub repositories by language"
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              aria-pressed={selectedLang === 'All'}
              onClick={() => setSelectedLang('All')}
              className={`min-h-[44px] rounded-[4px] border px-3.5 text-sm font-semibold transition-colors ${
                selectedLang === 'All'
                  ? 'border-[var(--color-accent)] bg-[var(--color-accent)] text-[var(--color-accent-ink)]'
                  : 'border-[var(--color-grid-strong)] bg-transparent text-[var(--color-text-primary)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]'
              }`}
            >
              All ({baseRepos.length})
            </button>

            {languages.map(({ lang, count }) => {
              const active = selectedLang === lang;
              return (
                <button
                  key={lang}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedLang(lang)}
                  className={`min-h-[44px] rounded-[4px] border px-3.5 text-sm font-semibold transition-colors ${
                    active
                      ? 'border-[var(--color-accent)] bg-[var(--color-accent)] text-[var(--color-accent-ink)]'
                      : 'border-[var(--color-grid-strong)] bg-transparent text-[var(--color-text-primary)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]'
                  }`}
                >
                  {lang} ({count})
                </button>
              );
            })}

            {forkCount > 0 && (
              <button
                type="button"
                aria-pressed={includeForks}
                onClick={() => setIncludeForks((prev) => !prev)}
                className={`min-h-[44px] rounded-[4px] border px-3.5 text-sm font-semibold transition-colors ${
                  includeForks
                    ? 'border-[var(--color-text-primary)] bg-[var(--color-text-primary)] text-[var(--color-bg-primary)]'
                    : 'border-[var(--color-grid-line)] bg-transparent text-[var(--color-text-muted)] hover:border-[var(--color-grid-strong)] hover:text-[var(--color-text-primary)]'
                }`}
              >
                {includeForks ? `Showing Forks (+${forkCount})` : `Include Forks (+${forkCount})`}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Loading / Empty / Repository Grid */}
      {refreshing ? (
        <div
          aria-live="polite"
          aria-busy="true"
          className="p-6 sm:p-8 lg:p-10"
        >
          <p className="font-mono-meta text-[var(--color-accent)]">
            Syncing repositories from github.com/{data.username}...
          </p>
          <div className="mt-6 grid grid-cols-1 gap-px border border-[var(--color-grid-line)] bg-[var(--color-grid-line)] md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((slot) => (
              <div
                key={slot}
                className="bg-[var(--color-bg-primary)] p-6"
              >
                <div className="h-4 w-28 bg-[var(--color-bg-elevated)]" />
                <div className="mt-4 h-6 w-2/3 bg-[var(--color-bg-elevated)]" />
                <div className="mt-3 h-12 w-full bg-[var(--color-bg-elevated)]" />
              </div>
            ))}
          </div>
        </div>
      ) : displayedRepos.length === 0 ? (
        <div aria-live="polite" className="p-8 sm:p-12 lg:p-16">
          <p className="font-mono-meta text-[var(--color-accent)]">0 Matches</p>
          <h3 className="type-h3 mt-2 font-bold text-[var(--color-text-primary)]">
            No repositories match{' '}
            {searchQuery.trim() ? `"${searchQuery.trim()}"` : 'the active filter'}
            {selectedLang !== 'All' ? ` in ${selectedLang}` : ''}.
          </h3>
          <p className="mt-2 max-w-[46ch] text-sm text-[var(--color-text-muted)]">
            Clear your search term or switch back to all languages to view every
            synced repository.
          </p>
          <div className="mt-6">
            <button
              type="button"
              onClick={handleResetFilters}
              className="btn-primary"
            >
              Reset Filters
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {displayedRepos.map((repo, idx) => (
              <article
                key={repo.id}
                className="flex min-w-0 flex-col justify-between border-b border-[var(--color-grid-line)] p-6 transition-colors hover:bg-[var(--color-bg-elevated)] sm:p-7 md:border-r md:max-lg:[&:nth-child(2n)]:border-r-0 lg:[&:nth-child(3n)]:border-r-0"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-grid-line)] pb-3">
                    <span className="font-mono-meta text-[var(--color-accent)]">
                      {String(idx + 1).padStart(2, '0')} /{' '}
                      {repo.language ?? 'Code'}
                    </span>
                    <span className="font-mono-meta text-[var(--color-text-muted)]">
                      {repo.updated_label}
                    </span>
                  </div>

                  <h3 className="mt-4 break-words text-lg font-bold leading-snug text-[var(--color-text-primary)]">
                    {repo.name}
                  </h3>

                  <p className="mt-2 text-sm text-[var(--color-text-muted)]">
                    {repo.description || 'No description added on GitHub yet.'}
                  </p>

                  {(repo.topics.length > 0 || repo.fork || repo.stargazers_count > 0) && (
                    <ul
                      aria-label={`Metadata for ${repo.name}`}
                      className="mt-4 flex flex-wrap gap-1.5"
                    >
                      {repo.fork && (
                        <li className="font-mono-meta border border-[var(--color-grid-line)] px-2 py-0.5 text-[var(--color-text-muted)]">
                          Fork
                        </li>
                      )}
                      {repo.stargazers_count > 0 && (
                        <li className="font-mono-meta border border-[var(--color-grid-strong)] px-2 py-0.5 text-[var(--color-accent)]">
                          {repo.stargazers_count}{' '}
                          {repo.stargazers_count === 1 ? 'Star' : 'Stars'}
                        </li>
                      )}
                      {repo.topics.slice(0, 4).map((topic) => (
                        <li
                          key={topic}
                          className="font-mono-meta border border-[var(--color-grid-line)] px-2 py-0.5 text-[var(--color-text-muted)]"
                        >
                          {topic}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-grid-line)] pt-4">
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] min-w-[44px] items-center gap-1.5 font-mono-meta text-[var(--color-text-primary)] underline underline-offset-4 transition-colors hover:text-[var(--color-accent)]"
                  >
                    <span>Repository</span>
                    <ExternalArrowIcon size={13} />
                  </a>

                  {repo.homepage && (
                    <a
                      href={repo.homepage}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] min-w-[44px] items-center gap-1.5 font-mono-meta text-[var(--color-accent)] underline underline-offset-4 transition-colors hover:text-[var(--color-text-primary)]"
                    >
                      <span>Live Site</span>
                      <ExternalArrowIcon size={13} />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>

          {!hasActiveFilters && filteredRepos.length > INITIAL_VISIBLE && (
            <div className="flex flex-col items-start justify-between gap-4 bg-[var(--color-bg-deep)] px-6 py-5 sm:flex-row sm:items-center sm:px-8 lg:px-10">
              <p className="font-mono-meta text-[var(--color-text-muted)]">
                Showing {displayedRepos.length} of {filteredRepos.length}{' '}
                repositories ({data.source === 'live' ? 'live GitHub sync' : 'cached snapshot'})
              </p>
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="btn-secondary"
              >
                {showAll
                  ? 'Show Fewer Repositories'
                  : `Show All ${filteredRepos.length} Repositories`}
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
