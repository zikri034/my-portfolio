'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { supabase } from '@/lib/supabase';
import {
  FALLBACK_PROJECTS,
  type ProjectItem,
} from '@/lib/portfolio-data';
import { ExpandIcon, ExternalArrowIcon } from './Icons';
import Interactive3DArtifact from './Interactive3DArtifact';
import LightboxModal from './LightboxModal';
import Tilt3D from './Tilt3D';

type RawSupabaseProject = {
  id: string;
  title: string;
  description: string;
  image_url?: string;
  tech_stack?: string[];
  github_url?: string;
  demo_url?: string;
};

type CategoryFilter = 'All' | 'Full-Stack' | 'GIS & Data' | 'Game Dev';

const FILTERS: CategoryFilter[] = [
  'All',
  'Full-Stack',
  'GIS & Data',
  'Game Dev',
];

function inferCategory(techStack: string[]): ProjectItem['category'] {
  const joined = techStack.join(' ').toLowerCase();
  if (joined.includes('qgis') || joined.includes('spatial')) {
    return 'GIS & Data';
  }
  if (
    joined.includes('raylib') ||
    joined.includes('c++') ||
    joined.includes('game')
  ) {
    return 'Game Dev';
  }
  return 'Full-Stack';
}

async function fetchSupabaseProjects(): Promise<{
  items: ProjectItem[];
  errorMessage: string | null;
}> {
  if (!supabase) {
    return { items: FALLBACK_PROJECTS, errorMessage: null };
  }

  try {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      return {
        items: FALLBACK_PROJECTS,
        errorMessage:
          'Live project database could not be reached. Showing verified local archive instead.',
      };
    }

    if (data && data.length > 0) {
      const mapped: ProjectItem[] = (data as RawSupabaseProject[]).map(
        (row, idx) => {
          const stack = Array.isArray(row.tech_stack) ? row.tech_stack : [];
          return {
            id: String(row.id),
            index: String(idx + 1).padStart(2, '0'),
            title: row.title,
            category: inferCategory(stack),
            year: '2026',
            summary: row.description,
            description: row.description,
            image_url: row.image_url || '/pess.png',
            image_alt: `${row.title} project preview`,
            tech_stack: stack,
            github_url: row.github_url || undefined,
            demo_url: row.demo_url || undefined,
          };
        },
      );
      return { items: mapped, errorMessage: null };
    }

    return { items: FALLBACK_PROJECTS, errorMessage: null };
  } catch {
    return {
      items: FALLBACK_PROJECTS,
      errorMessage:
        'Network error while syncing live archive. Showing verified local projects.',
    };
  }
}

export default function ProjectsClient() {
  const [projects, setProjects] = useState<ProjectItem[]>(
    supabase ? [] : FALLBACK_PROJECTS,
  );
  const [loading, setLoading] = useState<boolean>(Boolean(supabase));
  const [syncError, setSyncError] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('All');
  const [selectedPreview, setSelectedPreview] = useState<{
    src: string;
    alt: string;
    caption: string;
  } | null>(null);

  useEffect(() => {
    if (!supabase) return;
    let active = true;

    fetchSupabaseProjects().then((result) => {
      if (!active) return;
      setProjects(result.items);
      setSyncError(result.errorMessage);
      setLoading(false);
    });

    return () => {
      active = false;
    };
  }, []);

  const handleRetrySync = async () => {
    setLoading(true);
    setSyncError(null);
    const result = await fetchSupabaseProjects();
    setProjects(result.items);
    setSyncError(result.errorMessage);
    setLoading(false);
  };

  const visibleProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((item) => item.category === activeFilter);

  return (
    <>
      <section
        aria-labelledby="projects-heading"
        className="border-b border-[var(--color-grid-line)]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-6 border-b border-[var(--color-grid-line)] p-6 sm:p-8 lg:col-span-7 lg:border-b-0 lg:border-r lg:p-10">
            <div>
              <p className="font-mono-meta text-[var(--color-accent)]">
                01 / Project Archive
              </p>
              <h1
                id="projects-heading"
                className="type-hero mt-3 font-extrabold text-[var(--color-text-primary)]"
              >
                Featured work.
              </h1>
              <p className="mt-4 max-w-[52ch] text-[var(--color-text-muted)]">
                Full-stack web applications, spatial GIS mapping, and desktop game
                engineering built across coursework and independent releases.
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter projects by discipline"
              className="flex flex-wrap gap-2"
            >
              {FILTERS.map((filter) => {
                const active = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setActiveFilter(filter)}
                    className={`min-h-[44px] rounded-[4px] border px-4 text-sm font-semibold transition-colors ${
                      active
                        ? 'border-[var(--color-accent)] bg-[var(--color-accent)] text-[var(--color-accent-ink)]'
                        : 'border-[var(--color-grid-strong)] bg-transparent text-[var(--color-text-primary)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5">
            <Interactive3DArtifact variant="polyhedron" className="h-full" />
          </div>
        </div>

        {syncError && (
          <div
            role="status"
            aria-live="polite"
            className="flex flex-col justify-between gap-4 border-t border-[var(--color-grid-line)] bg-[var(--color-bg-deep)] px-6 py-4 sm:flex-row sm:items-center sm:px-8 lg:px-10"
          >
            <p className="text-sm text-[var(--color-text-primary)]">
              <strong className="font-mono-meta mr-2 text-[var(--color-accent)]">
                Sync Notice:
              </strong>
              {syncError}
            </p>
            <button
              type="button"
              onClick={handleRetrySync}
              className="btn-secondary shrink-0"
            >
              Retry Sync
            </button>
          </div>
        )}
      </section>

      {loading ? (
        <section
          aria-live="polite"
          aria-busy="true"
          className="divide-y divide-[var(--color-grid-line)]"
        >
          <div className="border-b border-[var(--color-grid-line)] bg-[var(--color-bg-deep)] px-6 py-4 sm:px-8 lg:px-10">
            <p className="font-mono-meta text-[var(--color-accent)]">
              Loading project archive...
            </p>
          </div>
          {[1, 2].map((slot) => (
            <div key={slot} className="grid grid-cols-1 lg:grid-cols-12">
              <div className="border-b border-[var(--color-grid-line)] p-6 sm:p-8 lg:col-span-5 lg:border-b-0 lg:border-r lg:p-10">
                <div className="h-4 w-28 bg-[var(--color-bg-elevated)]" />
                <div className="mt-5 h-8 w-3/4 bg-[var(--color-bg-elevated)]" />
                <div className="mt-4 h-20 w-full bg-[var(--color-bg-elevated)]" />
              </div>
              <div className="p-6 sm:p-8 lg:col-span-7 lg:p-10">
                <div className="aspect-[16/10] w-full border border-[var(--color-grid-line)] bg-[var(--color-bg-deep)]" />
              </div>
            </div>
          ))}
        </section>
      ) : visibleProjects.length === 0 ? (
        <section aria-live="polite" className="p-8 sm:p-12 lg:p-16">
          <p className="font-mono-meta text-[var(--color-accent)]">0 Matches</p>
          <h2 className="type-h3 mt-2 font-bold text-[var(--color-text-primary)]">
            No projects match the &ldquo;{activeFilter}&rdquo; filter.
          </h2>
          <p className="mt-2 max-w-[46ch] text-sm text-[var(--color-text-muted)]">
            Reset the category filter to view every project in the archive.
          </p>
          <div className="mt-6">
            <button
              type="button"
              onClick={() => setActiveFilter('All')}
              className="btn-primary"
            >
              Show All Projects
            </button>
          </div>
        </section>
      ) : (
        <div className="divide-y divide-[var(--color-grid-line)]">
          {visibleProjects.map((project, idx) => {
            const mediaFirst = idx % 2 === 1;
            const isRemote = project.image_url.startsWith('http');
            return (
              <article
                key={project.id}
                className="grid grid-cols-1 transition-colors hover:bg-[var(--color-bg-elevated)] lg:grid-cols-12"
              >
                <div
                  className={`flex flex-col justify-between border-b border-[var(--color-grid-line)] p-6 sm:p-8 lg:col-span-5 lg:border-b-0 lg:p-10 ${
                    mediaFirst
                      ? 'lg:order-2 lg:border-l'
                      : 'lg:order-1 lg:border-r'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 border-b border-[var(--color-grid-line)] pb-4">
                      <span className="font-mono-meta text-[var(--color-accent)]">
                        {project.index} / {project.category}
                      </span>
                      <span className="font-mono-meta text-[var(--color-text-muted)]">
                        {project.year}
                      </span>
                    </div>

                    <h2 className="type-h2 mt-5 font-bold text-[var(--color-text-primary)]">
                      {project.title}
                    </h2>

                    <p className="mt-4 max-w-[48ch] text-sm text-[var(--color-text-muted)] sm:text-base">
                      {project.description}
                    </p>

                    <ul
                      aria-label={`Technologies used in ${project.title}`}
                      className="mt-6 flex flex-wrap gap-2"
                    >
                      {project.tech_stack.map((tech) => (
                        <li
                          key={tech}
                          className="font-mono-meta border border-[var(--color-grid-strong)] px-2.5 py-1 text-[var(--color-text-primary)]"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3">
                    {project.demo_url && (
                      <a
                        href={project.demo_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary"
                      >
                        <span>Live Demo</span>
                        <ExternalArrowIcon size={16} />
                      </a>
                    )}
                    {project.github_url && (
                      <a
                        href={project.github_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary"
                      >
                        <span>Source Code</span>
                        <ExternalArrowIcon size={16} />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedPreview({
                          src: project.image_url,
                          alt: project.image_alt,
                          caption: `${project.index} / ${project.title}`,
                        })
                      }
                      className="btn-secondary"
                    >
                      <ExpandIcon size={16} />
                      <span>Inspect Preview</span>
                    </button>
                  </div>
                </div>

                <div
                  className={`bg-[var(--color-bg-deep)] p-4 sm:p-6 lg:col-span-7 lg:p-8 ${
                    mediaFirst ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <Tilt3D maxTilt={4} className="w-full">
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedPreview({
                          src: project.image_url,
                          alt: project.image_alt,
                          caption: `${project.index} / ${project.title}`,
                        })
                      }
                      aria-label={`Open full preview of ${project.title}`}
                      className="group relative block aspect-[16/10] w-full overflow-hidden border border-[var(--color-grid-line)] bg-[var(--color-bg-deep)] text-left transition-colors hover:border-[var(--color-accent)]"
                    >
                      <Image
                        src={project.image_url}
                        alt={project.image_alt}
                        fill
                        unoptimized={isRemote}
                        sizes="(max-width: 1023px) 100vw, 58vw"
                        className="object-contain p-2"
                      />
                      <span className="absolute right-3 bottom-3 inline-flex min-h-[36px] items-center gap-1.5 border border-[var(--color-grid-strong)] bg-[var(--color-bg-deep)]/90 px-3 py-1 font-mono-meta text-[var(--color-text-primary)] transition-colors group-hover:border-[var(--color-accent)] group-hover:text-[var(--color-accent)]">
                        <ExpandIcon size={14} />
                        <span>Full View</span>
                      </span>
                    </button>
                  </Tilt3D>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <LightboxModal
        src={selectedPreview?.src ?? null}
        alt={selectedPreview?.alt ?? ''}
        caption={selectedPreview?.caption}
        onClose={() => setSelectedPreview(null)}
      />
    </>
  );
}
