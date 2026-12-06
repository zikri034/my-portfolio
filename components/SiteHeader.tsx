'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { PROFILE } from '@/lib/portfolio-data';
import { CloseIcon, MenuBarsIcon } from './Icons';

const NAV_ITEMS = [
  { label: 'About', href: '/about', index: '01' },
  { label: 'Projects', href: '/projects', index: '02' },
  { label: 'Experience', href: '/experience', index: '03' },
  { label: 'Contact', href: '/contact', index: '04' },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const menuOpen = openForPath === pathname;
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    closeRef.current?.focus();
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setOpenForPath(null);
        triggerRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [menuOpen]);

  const handleClose = () => {
    setOpenForPath(null);
    triggerRef.current?.focus();
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[var(--color-grid-line)] bg-[var(--color-bg-primary)]">
      <div className="swiss-shell flex h-16 items-stretch justify-between">
        <div className="flex items-center border-r border-[var(--color-grid-line)] px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex min-h-[44px] min-w-[44px] items-center text-xl font-bold tracking-[-0.04em] text-[var(--color-text-primary)] transition-colors hover:text-[var(--color-accent)]"
          >
            <span>zikri</span>
            <span className="text-[var(--color-accent)]">.</span>
          </Link>
        </div>

        <nav
          aria-label="Primary"
          className="hidden md:flex md:items-stretch"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== '/' && pathname.startsWith(`${item.href}/`));

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`group relative inline-flex min-h-[44px] items-center border-l border-[var(--color-grid-line)] px-6 text-sm font-semibold tracking-[-0.01em] transition-colors ${
                  isActive
                    ? 'bg-[var(--color-bg-elevated)] text-[var(--color-text-primary)]'
                    : 'text-[var(--color-text-muted)] hover:bg-[var(--color-bg-elevated)] hover:text-[var(--color-text-primary)]'
                }`}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-[2px] transition-opacity ${
                    isActive
                      ? 'bg-[var(--color-accent)] opacity-100'
                      : 'bg-[var(--color-accent)] opacity-0 group-hover:opacity-70'
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center border-l border-[var(--color-grid-line)] md:hidden">
          <button
            ref={triggerRef}
            type="button"
            onClick={() => setOpenForPath(pathname)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label="Open navigation menu"
            className="inline-flex min-h-[44px] min-w-[44px] items-center gap-2 px-4 text-sm font-semibold text-[var(--color-text-primary)] transition-colors hover:bg-[var(--color-bg-elevated)] hover:text-[var(--color-accent)]"
          >
            <span className="font-mono-meta">Menu</span>
            <MenuBarsIcon size={20} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 flex flex-col bg-[var(--color-bg-deep)] md:hidden"
        >
          <div className="flex h-16 items-center justify-between border-b border-[var(--color-grid-line)] px-4">
            <Link
              href="/"
              onClick={() => setOpenForPath(null)}
              className="inline-flex min-h-[44px] items-center text-xl font-bold tracking-[-0.04em] text-[var(--color-text-primary)]"
            >
              <span>zikri</span>
              <span className="text-[var(--color-accent)]">.</span>
            </Link>
            <button
              ref={closeRef}
              type="button"
              onClick={handleClose}
              aria-label="Close navigation menu"
              className="inline-flex min-h-[44px] min-w-[44px] items-center gap-2 border border-[var(--color-grid-strong)] rounded-[4px] px-3 text-sm font-semibold text-[var(--color-text-primary)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
            >
              <span className="font-mono-meta">Close</span>
              <CloseIcon size={18} />
            </button>
          </div>

          <nav aria-label="Mobile primary" className="flex flex-1 flex-col">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => setOpenForPath(null)}
                  className={`flex min-h-[72px] items-center justify-between border-b border-[var(--color-grid-line)] px-6 transition-colors ${
                    isActive
                      ? 'bg-[var(--color-bg-elevated)] text-[var(--color-accent)]'
                      : 'text-[var(--color-text-primary)] hover:bg-[var(--color-bg-elevated)]'
                  }`}
                >
                  <span className="text-3xl font-bold tracking-[-0.03em]">
                    {item.label}
                  </span>
                  <span className="font-mono-meta text-[var(--color-text-muted)]">
                    {item.index}
                  </span>
                </Link>
              );
            })}
          </nav>

          <div className="border-t border-[var(--color-grid-line)] px-6 py-6">
            <p className="font-mono-meta text-[var(--color-accent)]">
              {PROFILE.availability}
            </p>
            <a
              href={`mailto:${PROFILE.email}`}
              className="mt-2 inline-flex min-h-[44px] items-center text-base font-medium text-[var(--color-text-primary)] underline underline-offset-4 hover:text-[var(--color-accent)]"
            >
              {PROFILE.email}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
