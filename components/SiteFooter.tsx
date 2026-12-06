import Link from 'next/link';
import { PROFILE } from '@/lib/portfolio-data';
import { ExternalArrowIcon } from './Icons';

export default function SiteFooter() {
  return (
    <footer className="w-full border-t border-[var(--color-grid-line)] bg-[var(--color-bg-deep)]">
      <div className="swiss-shell">
        <div className="grid grid-cols-1 border-b border-[var(--color-grid-line)] md:grid-cols-12">
          <div className="border-b border-[var(--color-grid-line)] p-6 sm:p-8 md:col-span-5 md:border-b-0 md:border-r lg:p-10">
            <Link
              href="/"
              className="inline-flex min-h-[44px] min-w-[44px] items-center text-2xl font-bold tracking-[-0.04em] text-[var(--color-text-primary)] hover:text-[var(--color-accent)]"
            >
              <span>zikri</span>
              <span className="text-[var(--color-accent)]">.</span>
            </Link>
            <p className="mt-3 max-w-[38ch] text-sm text-[var(--color-text-muted)]">
              {PROFILE.fullName}. {PROFILE.university}. {PROFILE.location}.
            </p>
          </div>

          <div className="grid grid-cols-2 md:col-span-7">
            <div className="border-r border-[var(--color-grid-line)] p-6 sm:p-8 lg:p-10">
              <p className="font-mono-meta text-[var(--color-text-muted)]">
                Index
              </p>
              <ul className="mt-4 space-y-1">
                {[
                  { label: 'Home', href: '/' },
                  { label: 'About', href: '/about' },
                  { label: 'Projects', href: '/projects' },
                  { label: 'Experience', href: '/experience' },
                  { label: 'Contact', href: '/contact' },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-[44px] min-w-[44px] items-center text-sm font-medium text-[var(--color-text-primary)] transition-colors hover:text-[var(--color-accent)]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 sm:p-8 lg:p-10">
              <p className="font-mono-meta text-[var(--color-text-muted)]">
                Channels
              </p>
              <ul className="mt-4 space-y-1">
                <li>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[var(--color-text-primary)] transition-colors hover:text-[var(--color-accent)] break-all"
                  >
                    <span>Email</span>
                    <ExternalArrowIcon size={14} />
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[var(--color-text-primary)] transition-colors hover:text-[var(--color-accent)]"
                  >
                    <span>GitHub</span>
                    <ExternalArrowIcon size={14} />
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[var(--color-text-primary)] transition-colors hover:text-[var(--color-accent)]"
                  >
                    <span>LinkedIn</span>
                    <ExternalArrowIcon size={14} />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <p className="font-mono-meta text-[var(--color-text-muted)]">
            © 2026 {PROFILE.shortName}
          </p>
          <p className="font-mono-meta text-[var(--color-accent)]">
            {PROFILE.availability}
          </p>
        </div>
      </div>
    </footer>
  );
}
