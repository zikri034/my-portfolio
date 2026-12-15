import Image from 'next/image';
import Link from 'next/link';
import PageTransition from '@/components/PageTransition';
import Interactive3DArtifact from '@/components/Interactive3DArtifact';
import Tilt3D from '@/components/Tilt3D';
import {
  ArrowRightIcon,
  CrosshairMark,
  ExternalArrowIcon,
} from '@/components/Icons';
import {
  CERTIFICATES,
  EXPERIENCES,
  FALLBACK_PROJECTS,
  PROFILE,
  SKILL_GROUPS,
} from '@/lib/portfolio-data';
import { getGithubRepos } from '@/lib/github';

export const revalidate = 1800;

export default async function HomePage() {
  const [featuredProject, ...secondaryProjects] = FALLBACK_PROJECTS;
  const recentHighlights = EXPERIENCES.slice(0, 5);
  const githubData = await getGithubRepos();
  const ownGithubRepos = githubData.repos.filter((repo) => !repo.fork);
  const latestGithubRepos = ownGithubRepos.slice(0, 4);

  return (
    <PageTransition>
      <div className="swiss-shell">
        {/* 00 / Editorial 3-Zone Lookbook Hero */}
        <section
          aria-labelledby="hero-heading"
          className="relative grid grid-cols-1 border-b border-[var(--color-grid-line)] lg:min-h-[calc(100svh-4rem)] lg:grid-cols-12"
        >
          <CrosshairMark className="absolute -bottom-[6px] -left-[4px] z-10" />
          <CrosshairMark className="absolute -bottom-[6px] -right-[4px] z-10" />

          {/* Left Zone: Editorial Headline & Primary CTA */}
          <div className="flex flex-col justify-between border-b border-[var(--color-grid-line)] p-6 sm:p-8 lg:col-span-4 lg:border-b-0 lg:border-r lg:p-10 xl:p-12">
            <div>
              <p className="font-mono-meta text-[var(--color-text-muted)]">
                00 / Portfolio 2026
              </p>
              <h1
                id="hero-heading"
                className="mt-5 text-[clamp(2.5rem,5.4vw+0.9rem,4.25rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-[var(--color-text-primary)] lg:text-[clamp(2.65rem,3.3vw+0.65rem,3.95rem)]"
              >
                Full-stack code.
                <br />
                Applied ML.
                <br />
                Built to ship.
              </h1>
              <p className="mt-6 max-w-[44ch] text-[var(--color-text-muted)]">
                I am {PROFILE.shortName}, an Information Systems student at UPN
                Veteran Yogyakarta. I build web applications with Next.js and
                Supabase, spatial maps in QGIS, and practical ML tools.
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:mt-12">
              <Link href="/projects" className="btn-primary w-full sm:w-auto">
                <span>See My Projects</span>
                <ArrowRightIcon size={18} className="cta-arrow" />
              </Link>
              <Link href="/contact" className="btn-secondary w-full sm:w-auto">
                <span>Contact Me</span>
              </Link>
            </div>
          </div>

          {/* Center + Right Zones: 2-col split on tablet, 5+3 cols on desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-8">
            {/* Center Zone: Editorial Guitar Portrait Framed in Grid Cell */}
            <div className="relative aspect-[3/4] w-full overflow-hidden border-b border-[var(--color-grid-line)] bg-[var(--color-bg-primary)] sm:aspect-auto sm:min-h-[480px] sm:border-b-0 sm:border-r lg:col-span-5 lg:min-h-full">
              <Tilt3D maxTilt={4} className="relative h-full w-full">
                <Image
                  src="/hero-mainz.jpg"
                  alt="Editorial portrait of Zikri Rausyan playing a sunburst electric guitar under warm amber rim light"
                  fill
                  preload
                  loading="eager"
                  fetchPriority="high"
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 42vw"
                  className="object-contain object-center"
                />
                <div
                  aria-hidden="true"
                  className="hero-portrait-fade pointer-events-none absolute inset-0"
                />
              </Tilt3D>
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-[var(--color-grid-line)] bg-[var(--color-bg-primary)]/90 px-4 py-3">
                <span className="font-mono-meta text-[var(--color-text-primary)]">
                  Zikri Rausyan
                </span>
                <span className="font-mono-meta text-[var(--color-text-muted)]">
                  Yogyakarta
                </span>
              </div>
            </div>

            {/* Right Zone: Editorial Metadata Stack */}
            <div className="grid grid-cols-2 sm:grid-cols-1 lg:col-span-3">
              <div className="col-span-2 flex flex-col justify-between border-b border-[var(--color-grid-line)] p-6 sm:col-span-1 lg:p-8">
                <p className="text-3xl font-extrabold tracking-[-0.04em] text-[var(--color-text-primary)]">
                  zikri<span className="text-[var(--color-accent)]">.</span>
                </p>
                <p className="mt-4 text-sm font-medium text-[var(--color-text-muted)]">
                  {PROFILE.role}
                </p>
              </div>

              <div className="border-b border-r border-[var(--color-grid-line)] p-5 sm:border-r-0 sm:p-6 lg:p-8">
                <p className="font-mono-meta text-[var(--color-text-muted)]">
                  Location
                </p>
                <p className="mt-2 text-sm font-semibold text-[var(--color-text-primary)]">
                  {PROFILE.location}
                </p>
              </div>

              <div className="border-b border-[var(--color-grid-line)] p-5 sm:p-6 lg:p-8">
                <p className="font-mono-meta text-[var(--color-text-muted)]">
                  Academic Track
                </p>
                <p className="mt-2 text-sm font-semibold text-[var(--color-text-primary)]">
                  UPN Veteran Yogyakarta
                </p>
                <p className="mt-1 font-mono-meta text-[var(--color-text-muted)]">
                  2024 - Present
                </p>
              </div>

              <div className="col-span-2 flex flex-col justify-between bg-[var(--color-bg-deep)] p-5 sm:col-span-1 sm:p-6 lg:p-8">
                <p className="font-mono-meta text-[var(--color-accent)]">
                  {PROFILE.availability}
                </p>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="mt-3 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[var(--color-text-primary)] underline underline-offset-4 transition-colors hover:text-[var(--color-accent)] break-all"
                >
                  <span>{PROFILE.email}</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 01 / Selected Work (Asymmetric Flagship + 2-Column Archive Cells) */}
        <section
          aria-labelledby="work-heading"
          className="relative border-b border-[var(--color-grid-line)]"
        >
          <CrosshairMark className="absolute -bottom-[6px] -left-[4px] z-10" />
          <CrosshairMark className="absolute -bottom-[6px] -right-[4px] z-10" />

          <div className="flex flex-col justify-between gap-4 border-b border-[var(--color-grid-line)] p-6 sm:flex-row sm:items-end sm:p-8 lg:p-10">
            <div>
              <p className="font-mono-meta text-[var(--color-text-muted)]">
                01 / Selected Work
              </p>
              <h2
                id="work-heading"
                className="type-h2 mt-2 font-bold text-[var(--color-text-primary)]"
              >
                Shipped systems and coursework
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex min-h-[44px] items-center gap-2 self-start text-sm font-semibold text-[var(--color-accent)] underline underline-offset-4 transition-colors hover:text-[var(--color-text-primary)] sm:self-auto"
            >
              <span>Open Full Archive</span>
              <ExternalArrowIcon size={16} />
            </Link>
          </div>

          {/* Flagship Project 01: Wide Asymmetric Split */}
          <article className="grid grid-cols-1 border-b border-[var(--color-grid-line)] transition-colors hover:bg-[var(--color-bg-elevated)] lg:grid-cols-12">
            <div className="border-b border-[var(--color-grid-line)] bg-[var(--color-bg-deep)] p-4 sm:p-6 lg:col-span-7 lg:border-b-0 lg:border-r lg:p-8">
              <Tilt3D maxTilt={4} className="w-full">
                <div className="relative aspect-[16/10] w-full overflow-hidden border border-[var(--color-grid-line)] bg-[var(--color-bg-deep)]">
                  <Image
                    src={featuredProject.image_url}
                    alt={featuredProject.image_alt}
                    fill
                    sizes="(max-width: 1023px) 100vw, 58vw"
                    className="object-cover object-top"
                  />
                </div>
              </Tilt3D>
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-10">
              <div>
                <div className="flex items-center justify-between gap-4 border-b border-[var(--color-grid-line)] pb-4">
                  <span className="font-mono-meta text-[var(--color-accent)]">
                    {featuredProject.index} / {featuredProject.category}
                  </span>
                  <span className="font-mono-meta text-[var(--color-text-muted)]">
                    {featuredProject.year}
                  </span>
                </div>

                <h3 className="type-h3 mt-5 font-bold text-[var(--color-text-primary)]">
                  {featuredProject.title}
                </h3>
                <p className="mt-3 max-w-[46ch] text-sm text-[var(--color-text-muted)] sm:text-base">
                  {featuredProject.summary}
                </p>

                <ul
                  aria-label="Technologies used"
                  className="mt-6 flex flex-wrap gap-2"
                >
                  {featuredProject.tech_stack.map((tech) => (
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
                {featuredProject.demo_url && (
                  <a
                    href={featuredProject.demo_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    <span>Live Demo</span>
                    <ExternalArrowIcon size={16} />
                  </a>
                )}
                {featuredProject.github_url && (
                  <a
                    href={featuredProject.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                  >
                    <span>Source Code</span>
                  </a>
                )}
              </div>
            </div>
          </article>

          {/* Secondary Projects 02 & 03: Hairline 2-Column Split */}
          <div className="grid grid-cols-1 md:grid-cols-2">
            {secondaryProjects.map((project, idx) => (
              <article
                key={project.id}
                className={`flex flex-col justify-between p-6 transition-colors hover:bg-[var(--color-bg-elevated)] sm:p-8 lg:p-10 ${
                  idx === 0
                    ? 'border-b border-[var(--color-grid-line)] md:border-b-0 md:border-r'
                    : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 border-b border-[var(--color-grid-line)] pb-3">
                    <span className="font-mono-meta text-[var(--color-accent)]">
                      {project.index} / {project.category}
                    </span>
                    <span className="font-mono-meta text-[var(--color-text-muted)]">
                      {project.year}
                    </span>
                  </div>

                  <div className="relative mt-5 aspect-[16/10] w-full overflow-hidden border border-[var(--color-grid-line)] bg-[var(--color-bg-deep)]">
                    <Image
                      src={project.image_url}
                      alt={project.image_alt}
                      fill
                      sizes="(max-width: 767px) 100vw, 50vw"
                      className="object-contain p-2"
                    />
                  </div>

                  <h3 className="type-h3 mt-5 font-bold text-[var(--color-text-primary)]">
                    {project.title}
                  </h3>
                  <p className="mt-2 max-w-[46ch] text-sm text-[var(--color-text-muted)]">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6 flex flex-col gap-4 border-t border-[var(--color-grid-line)] pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <ul
                    aria-label={`Technologies used in ${project.title}`}
                    className="flex flex-wrap gap-2"
                  >
                    {project.tech_stack.map((tech) => (
                      <li
                        key={tech}
                        className="font-mono-meta border border-[var(--color-grid-line)] px-2 py-1 text-[var(--color-text-muted)]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  {project.github_url ? (
                    <a
                      href={project.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 text-sm font-semibold text-[var(--color-text-primary)] underline underline-offset-4 hover:text-[var(--color-accent)]"
                    >
                      <span>Source Code</span>
                      <ExternalArrowIcon size={15} />
                    </a>
                  ) : (
                    <Link
                      href="/projects"
                      className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 text-sm font-semibold text-[var(--color-text-primary)] underline underline-offset-4 hover:text-[var(--color-accent)]"
                    >
                      <span>Inspect Map</span>
                      <ExternalArrowIcon size={15} />
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>

          {/* Live GitHub Feed Strip */}
          <div className="border-t border-[var(--color-grid-line)] bg-[var(--color-bg-deep)]">
            <div className="flex flex-col justify-between gap-3 border-b border-[var(--color-grid-line)] px-6 py-5 sm:flex-row sm:items-center sm:px-8 lg:px-10">
              <div>
                <p className="font-mono-meta text-[var(--color-accent)]">
                  Live GitHub Feed / {ownGithubRepos.length} Public Repos
                </p>
                <p className="mt-1 text-sm text-[var(--color-text-muted)]">
                  Recently updated repositories synced from{' '}
                  {PROFILE.githubHandle}.
                </p>
              </div>
              <Link
                href="/projects#github"
                className="inline-flex min-h-[44px] items-center gap-1.5 self-start text-sm font-semibold text-[var(--color-accent)] underline underline-offset-4 hover:text-[var(--color-text-primary)] sm:self-auto"
              >
                <span>Browse All {ownGithubRepos.length} Repos</span>
                <ExternalArrowIcon size={15} />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
              {latestGithubRepos.map((repo, idx) => (
                <article
                  key={repo.id}
                  className="flex min-w-0 flex-col justify-between border-b border-[var(--color-grid-line)] p-5 transition-colors hover:bg-[var(--color-bg-elevated)] sm:border-r sm:p-6 sm:max-lg:[&:nth-child(2n)]:border-r-0 lg:border-b-0 lg:[&:nth-child(4n)]:border-r-0"
                >
                  <div className="min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-meta text-[var(--color-accent)]">
                        {String(idx + 1).padStart(2, '0')} /{' '}
                        {repo.language ?? 'Code'}
                      </span>
                      <span className="font-mono-meta text-[var(--color-text-muted)]">
                        {repo.updated_label}
                      </span>
                    </div>
                    <h3 className="mt-3 break-words text-base font-bold text-[var(--color-text-primary)]">
                      {repo.name}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-sm text-[var(--color-text-muted)]">
                      {repo.description || 'Public repository on GitHub.'}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-grid-line)] pt-3">
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] min-w-[44px] items-center gap-1.5 font-mono-meta text-[var(--color-text-primary)] underline underline-offset-4 hover:text-[var(--color-accent)]"
                    >
                      <span>Repo</span>
                      <ExternalArrowIcon size={13} />
                    </a>
                    {repo.homepage && (
                      <a
                        href={repo.homepage}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] min-w-[44px] items-center gap-1.5 font-mono-meta text-[var(--color-accent)] underline underline-offset-4 hover:text-[var(--color-text-primary)]"
                      >
                        <span>Demo</span>
                        <ExternalArrowIcon size={13} />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 02 & 03 / Capabilities + Activity Ledger (Asymmetric Editorial Split) */}
        <section
          aria-labelledby="capabilities-heading"
          className="relative grid grid-cols-1 border-b border-[var(--color-grid-line)] lg:grid-cols-12"
        >
          <CrosshairMark className="absolute -bottom-[6px] -left-[4px] z-10" />
          <CrosshairMark className="absolute -bottom-[6px] -right-[4px] z-10" />

          {/* Left Column: Disciplines */}
          <div className="border-b border-[var(--color-grid-line)] lg:col-span-5 lg:border-b-0 lg:border-r">
            <div className="border-b border-[var(--color-grid-line)] p-6 sm:p-8 lg:p-10">
              <p className="font-mono-meta text-[var(--color-text-muted)]">
                02 / Technical Scope
              </p>
              <h2
                id="capabilities-heading"
                className="type-h2 mt-2 font-bold text-[var(--color-text-primary)]"
              >
                Core disciplines
              </h2>
            </div>

            <Interactive3DArtifact
              variant="cube-matrix"
              compact
              className="border-b"
            />

            <div className="divide-y divide-[var(--color-grid-line)]">
              {SKILL_GROUPS.map((group) => (
                <div key={group.index} className="p-6 sm:p-8 lg:px-10">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-lg font-bold text-[var(--color-text-primary)]">
                      {group.label}
                    </h3>
                    <span className="font-mono-meta text-[var(--color-accent)]">
                      {group.index}
                    </span>
                  </div>
                  <p className="mt-2 max-w-[44ch] text-sm text-[var(--color-text-muted)]">
                    {group.summary}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="font-mono-meta border border-[var(--color-grid-strong)] px-2.5 py-1 text-[var(--color-text-primary)]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Recent Experience & Programs Ledger */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <div className="flex flex-col justify-between gap-3 border-b border-[var(--color-grid-line)] p-6 sm:flex-row sm:items-end sm:p-8 lg:p-10">
                <div>
                  <p className="font-mono-meta text-[var(--color-text-muted)]">
                    03 / Recent Record
                  </p>
                  <h2 className="type-h2 mt-2 font-bold text-[var(--color-text-primary)]">
                    Training and campus roles
                  </h2>
                </div>
                <Link
                  href="/experience"
                  className="inline-flex min-h-[44px] items-center gap-1.5 self-start text-sm font-semibold text-[var(--color-accent)] underline underline-offset-4 hover:text-[var(--color-text-primary)] sm:self-auto"
                >
                  <span>Full Record</span>
                  <ExternalArrowIcon size={15} />
                </Link>
              </div>

              <ol className="divide-y divide-[var(--color-grid-line)]">
                {recentHighlights.map((item) => (
                  <li
                    key={item.id}
                    className="grid grid-cols-1 gap-2 p-6 transition-colors hover:bg-[var(--color-bg-elevated)] sm:grid-cols-12 sm:gap-4 sm:px-8 lg:px-10"
                  >
                    <div className="sm:col-span-3">
                      <p className="font-mono-meta text-[var(--color-accent)]">
                        {item.period}
                      </p>
                      <p className="mt-1 font-mono-meta text-[var(--color-text-muted)]">
                        {item.category}
                      </p>
                    </div>
                    <div className="sm:col-span-9">
                      <h3 className="text-base font-bold text-[var(--color-text-primary)]">
                        {item.role}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-[var(--color-text-muted)]">
                        {item.organization}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--color-grid-line)] bg-[var(--color-bg-deep)] px-6 py-5 sm:px-8 lg:px-10">
              <p className="text-sm text-[var(--color-text-muted)]">
                Read academic history and all {CERTIFICATES.length} verified
                certificates.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/about" className="btn-secondary">
                  <span>About & Education</span>
                </Link>
                <Link href="/experience" className="btn-secondary">
                  <span>Experience & Certs</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 04 / Direct Contact Strip */}
        <section
          aria-labelledby="contact-band-heading"
          className="grid grid-cols-1 bg-[var(--color-bg-deep)] lg:grid-cols-12"
        >
          <div className="border-b border-[var(--color-grid-line)] p-6 sm:p-8 lg:col-span-6 lg:border-b-0 lg:border-r lg:p-12">
            <p className="font-mono-meta text-[var(--color-accent)]">
              04 / Contact
            </p>
            <h2
              id="contact-band-heading"
              className="type-h2 mt-3 max-w-[16ch] font-bold text-[var(--color-text-primary)]"
            >
              Open for web, data, and UI work.
            </h2>
            <p className="mt-4 max-w-[44ch] text-sm text-[var(--color-text-muted)] sm:text-base">
              Reach out directly by email or use the contact form for internship
              opportunities, freelance builds, or technical collaborations.
            </p>
            <div className="mt-8">
              <Link href="/contact" className="btn-primary">
                <span>Open Contact Form</span>
                <ArrowRightIcon size={18} className="cta-arrow" />
              </Link>
            </div>
          </div>

          <div className="divide-y divide-[var(--color-grid-line)] lg:col-span-6">
            <a
              href={`mailto:${PROFILE.email}`}
              className="flex min-h-[84px] items-center justify-between gap-4 px-6 py-5 transition-colors hover:bg-[var(--color-bg-elevated)] sm:px-8 lg:px-10"
            >
              <div className="min-w-0">
                <p className="font-mono-meta text-[var(--color-text-muted)]">
                  Direct Email
                </p>
                <p className="mt-1 truncate text-base font-semibold text-[var(--color-text-primary)] sm:text-lg">
                  {PROFILE.email}
                </p>
              </div>
              <ExternalArrowIcon
                size={18}
                className="shrink-0 text-[var(--color-accent)]"
              />
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[84px] items-center justify-between gap-4 px-6 py-5 transition-colors hover:bg-[var(--color-bg-elevated)] sm:px-8 lg:px-10"
            >
              <div className="min-w-0">
                <p className="font-mono-meta text-[var(--color-text-muted)]">
                  Code Repositories
                </p>
                <p className="mt-1 truncate text-base font-semibold text-[var(--color-text-primary)] sm:text-lg">
                  {PROFILE.githubHandle}
                </p>
              </div>
              <ExternalArrowIcon
                size={18}
                className="shrink-0 text-[var(--color-accent)]"
              />
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[84px] items-center justify-between gap-4 px-6 py-5 transition-colors hover:bg-[var(--color-bg-elevated)] sm:px-8 lg:px-10"
            >
              <div className="min-w-0">
                <p className="font-mono-meta text-[var(--color-text-muted)]">
                  Professional Profile
                </p>
                <p className="mt-1 truncate text-base font-semibold text-[var(--color-text-primary)] sm:text-lg">
                  LinkedIn / Muhammad Zikri Rausyan
                </p>
              </div>
              <ExternalArrowIcon
                size={18}
                className="shrink-0 text-[var(--color-accent)]"
              />
            </a>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
