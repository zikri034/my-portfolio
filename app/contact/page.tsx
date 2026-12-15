import type { Metadata } from 'next';
import PageTransition from '@/components/PageTransition';
import ContactForm from '@/components/ContactForm';
import Interactive3DArtifact from '@/components/Interactive3DArtifact';
import { ExternalArrowIcon } from '@/components/Icons';
import { PROFILE } from '@/lib/portfolio-data';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact Muhammad Zikri Rausyan Hermawan by email, LinkedIn, GitHub, or the direct message form.',
};

export default function ContactPage() {
  return (
    <PageTransition>
      <div className="swiss-shell">
        <section
          aria-labelledby="contact-heading"
          className="grid grid-cols-1 lg:grid-cols-12"
        >
          {/* Left Column: Direct Info & Channels */}
          <div className="flex flex-col justify-between border-b border-[var(--color-grid-line)] lg:col-span-5 lg:border-b-0 lg:border-r">
            <div className="border-b border-[var(--color-grid-line)] p-6 sm:p-8 lg:p-12">
              <p className="font-mono-meta text-[var(--color-accent)]">
                01 / Contact
              </p>
              <h1
                id="contact-heading"
                className="type-hero mt-4 font-extrabold text-[var(--color-text-primary)]"
              >
                Start a conversation.
              </h1>
              <p className="mt-5 max-w-[44ch] text-[var(--color-text-muted)]">
                Available for internships, full-stack web builds, GIS analysis,
                and applied ML collaborations. Based in {PROFILE.location}.
              </p>
            </div>

            <Interactive3DArtifact
              variant="signal-torus"
              compact
              className="border-b"
            />

            <div className="divide-y divide-[var(--color-grid-line)]">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex min-h-[84px] items-center justify-between gap-4 px-6 py-5 transition-colors hover:bg-[var(--color-bg-elevated)] sm:px-8 lg:px-12"
              >
                <div className="min-w-0">
                  <p className="font-mono-meta text-[var(--color-text-muted)]">
                    Email
                  </p>
                  <p className="mt-1 truncate text-base font-semibold text-[var(--color-text-primary)]">
                    {PROFILE.email}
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
                className="flex min-h-[84px] items-center justify-between gap-4 px-6 py-5 transition-colors hover:bg-[var(--color-bg-elevated)] sm:px-8 lg:px-12"
              >
                <div className="min-w-0">
                  <p className="font-mono-meta text-[var(--color-text-muted)]">
                    LinkedIn
                  </p>
                  <p className="mt-1 truncate text-base font-semibold text-[var(--color-text-primary)]">
                    Muhammad Zikri Rausyan Hermawan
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
                className="flex min-h-[84px] items-center justify-between gap-4 px-6 py-5 transition-colors hover:bg-[var(--color-bg-elevated)] sm:px-8 lg:px-12"
              >
                <div className="min-w-0">
                  <p className="font-mono-meta text-[var(--color-text-muted)]">
                    GitHub
                  </p>
                  <p className="mt-1 truncate text-base font-semibold text-[var(--color-text-primary)]">
                    {PROFILE.githubHandle}
                  </p>
                </div>
                <ExternalArrowIcon
                  size={18}
                  className="shrink-0 text-[var(--color-accent)]"
                />
              </a>
            </div>
          </div>

          {/* Right Column: Accessible Formspree Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
