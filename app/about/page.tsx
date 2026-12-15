import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import PageTransition from '@/components/PageTransition';
import Interactive3DArtifact from '@/components/Interactive3DArtifact';
import Tilt3D from '@/components/Tilt3D';
import { ArrowRightIcon, CrosshairMark } from '@/components/Icons';
import {
  CERTIFICATES,
  EDUCATION,
  PROFILE,
  SKILL_GROUPS,
} from '@/lib/portfolio-data';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Academic background, technical skills, and profile of Muhammad Zikri Rausyan Hermawan at UPN Veteran Yogyakarta.',
};

export default function AboutPage() {
  return (
    <PageTransition>
      <div className="swiss-shell">
        {/* 01 / Editorial Profile Split */}
        <section
          aria-labelledby="about-heading"
          className="relative grid grid-cols-1 border-b border-[var(--color-grid-line)] lg:grid-cols-12"
        >
          <CrosshairMark className="absolute -bottom-[6px] -left-[4px] z-10" />
          <CrosshairMark className="absolute -bottom-[6px] -right-[4px] z-10" />

          <div className="relative aspect-[4/5] w-full overflow-hidden border-b border-[var(--color-grid-line)] bg-[var(--color-bg-deep)] sm:aspect-[16/10] lg:col-span-5 lg:aspect-auto lg:min-h-[520px] lg:border-b-0 lg:border-r">
            <Tilt3D maxTilt={4} className="relative h-full w-full">
              <Image
                src="/organteng.png"
                alt="Zikri Rausyan outdoors in Yogyakarta highlands"
                fill
                preload
                loading="eager"
                fetchPriority="high"
                sizes="(max-width: 1023px) 100vw, 42vw"
                className="object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="portrait-vignette pointer-events-none absolute inset-0"
              />
            </Tilt3D>
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-[var(--color-grid-line)] bg-[var(--color-bg-primary)]/90 px-5 py-3">
              <span className="font-mono-meta text-[var(--color-text-primary)]">
                01 / Profile
              </span>
              <span className="font-mono-meta text-[var(--color-text-muted)]">
                {PROFILE.location}
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-12">
            <div>
              <p className="font-mono-meta text-[var(--color-accent)]">
                About / {PROFILE.shortName}
              </p>
              <h1
                id="about-heading"
                className="type-hero mt-4 font-extrabold text-[var(--color-text-primary)]"
              >
                Data, systems, and web software.
              </h1>

              <div className="mt-6 space-y-4 max-w-[52ch] text-[var(--color-text-muted)]">
                <p>
                  I am {PROFILE.fullName}, an undergraduate Information Systems
                  student at UPN Veteran Yogyakarta. My coursework and personal
                  projects center on full-stack web engineering, spatial data
                  mapping in QGIS, and applied machine learning.
                </p>
                <p>
                  I prefer shipping concrete tools over slideware: from console
                  rental management apps backed by Supabase to desktop game
                  loops in C++ and Raylib, plus structured Figma prototypes
                  before writing production CSS.
                </p>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-px border border-[var(--color-grid-line)] bg-[var(--color-grid-line)] sm:grid-cols-2">
              <div className="bg-[var(--color-bg-primary)] p-4">
                <p className="font-mono-meta text-[var(--color-text-muted)]">
                  Based In
                </p>
                <p className="mt-1 text-sm font-semibold text-[var(--color-text-primary)]">
                  {PROFILE.location}
                </p>
              </div>
              <div className="bg-[var(--color-bg-primary)] p-4">
                <p className="font-mono-meta text-[var(--color-text-muted)]">
                  Current Degree
                </p>
                <p className="mt-1 text-sm font-semibold text-[var(--color-text-primary)]">
                  Information Systems (2024 - Present)
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 02 / Education & Technical Stack Grid */}
        <section
          aria-labelledby="education-heading"
          className="grid grid-cols-1 border-b border-[var(--color-grid-line)] lg:grid-cols-12"
        >
          {/* Left: Education Timeline */}
          <div className="border-b border-[var(--color-grid-line)] lg:col-span-5 lg:border-b-0 lg:border-r">
            <div className="border-b border-[var(--color-grid-line)] p-6 sm:p-8 lg:p-10">
              <p className="font-mono-meta text-[var(--color-text-muted)]">
                02 / Education
              </p>
              <h2
                id="education-heading"
                className="type-h2 mt-2 font-bold text-[var(--color-text-primary)]"
              >
                Academic track
              </h2>
            </div>

            <Interactive3DArtifact
              variant="topography"
              compact
              className="border-b"
            />

            <ol className="divide-y divide-[var(--color-grid-line)]">
              {EDUCATION.map((item, idx) => (
                <li
                  key={item.id}
                  className="p-6 transition-colors hover:bg-[var(--color-bg-elevated)] sm:p-8 lg:px-10"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono-meta text-[var(--color-accent)]">
                      {item.period}
                    </span>
                    <span className="font-mono-meta border border-[var(--color-grid-line)] px-2 py-0.5 text-[var(--color-text-muted)]">
                      0{idx + 1} / {item.status}
                    </span>
                  </div>
                  <h3 className="mt-3 text-xl font-bold text-[var(--color-text-primary)]">
                    {item.program}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[var(--color-text-muted)]">
                    {item.institution}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          {/* Right: Structured Technical Skills Matrix */}
          <div className="lg:col-span-7">
            <div className="border-b border-[var(--color-grid-line)] p-6 sm:p-8 lg:p-10">
              <p className="font-mono-meta text-[var(--color-text-muted)]">
                03 / Stack
              </p>
              <h2 className="type-h2 mt-2 font-bold text-[var(--color-text-primary)]">
                Tools I build with
              </h2>
            </div>

            <div className="divide-y divide-[var(--color-grid-line)]">
              {SKILL_GROUPS.map((group) => (
                <div
                  key={group.index}
                  className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-12 sm:p-8 lg:p-10"
                >
                  <div className="sm:col-span-5">
                    <span className="font-mono-meta text-[var(--color-accent)]">
                      Domain {group.index}
                    </span>
                    <h3 className="mt-2 text-xl font-bold text-[var(--color-text-primary)]">
                      {group.label}
                    </h3>
                    <p className="mt-2 text-sm text-[var(--color-text-muted)]">
                      {group.summary}
                    </p>
                  </div>

                  <div className="sm:col-span-7">
                    <ul className="grid grid-cols-2 gap-3">
                      {group.items.map((skill) => (
                        <li
                          key={skill}
                          className="flex min-h-[48px] items-center border border-[var(--color-grid-strong)] bg-[var(--color-bg-deep)] px-4 text-sm font-semibold text-[var(--color-text-primary)]"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Next Section Handoff */}
        <section className="flex flex-col justify-between gap-6 bg-[var(--color-bg-deep)] p-6 sm:flex-row sm:items-center sm:p-8 lg:p-10">
          <div>
            <p className="font-mono-meta text-[var(--color-text-muted)]">
              Continue Reading
            </p>
            <h2 className="type-h3 mt-1 font-bold text-[var(--color-text-primary)]">
              Inspect campus leadership, workshops, and all{' '}
              {CERTIFICATES.length} certificates.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/experience" className="btn-primary">
              <span>View Experience</span>
              <ArrowRightIcon size={18} className="cta-arrow" />
            </Link>
            <Link href="/projects" className="btn-secondary">
              <span>See Projects</span>
            </Link>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
