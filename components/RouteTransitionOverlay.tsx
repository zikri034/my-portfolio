'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

type RouteMeta = {
  index: string;
  title: string;
  subtitle: string;
};

const ROUTE_META: Record<string, RouteMeta> = {
  '/': {
    index: '00',
    title: 'Zikri Rausyan',
    subtitle: 'Portfolio Index',
  },
  '/about': {
    index: '01',
    title: 'About',
    subtitle: 'Profile & Academic Track',
  },
  '/projects': {
    index: '02',
    title: 'Projects',
    subtitle: 'Shipped Work & GitHub',
  },
  '/experience': {
    index: '03',
    title: 'Experience',
    subtitle: 'Leadership & 25 Credentials',
  },
  '/contact': {
    index: '04',
    title: 'Contact',
    subtitle: 'Start a Conversation',
  },
};

function resolveRouteMeta(pathname: string): RouteMeta {
  if (ROUTE_META[pathname]) return ROUTE_META[pathname];
  const segment = pathname.split('/').filter(Boolean)[0] ?? '';
  const matchedKey = `/${segment}`;
  if (ROUTE_META[matchedKey]) return ROUTE_META[matchedKey];
  return {
    index: '00',
    title: segment ? segment[0].toUpperCase() + segment.slice(1) : 'Portfolio',
    subtitle: 'Zikri Rausyan',
  };
}

type OverlayState = {
  meta: RouteMeta;
  phase: 'enter' | 'exit';
  key: number;
};

export default function RouteTransitionOverlay() {
  const pathname = usePathname();
  const prevPathRef = useRef<string | null>(null);
  const seqRef = useRef(0);
  const [overlay, setOverlay] = useState<OverlayState | null>(null);

  useEffect(() => {
    if (prevPathRef.current === null) {
      prevPathRef.current = pathname;
      return;
    }

    if (prevPathRef.current === pathname) return;
    prevPathRef.current = pathname;

    const meta = resolveRouteMeta(pathname);
    const seq = ++seqRef.current;
    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    let exitTimer = 0;
    let clearTimer = 0;

    const rafId = window.requestAnimationFrame(() => {
      setOverlay({ meta, phase: 'enter', key: seq });

      const holdMs = reduced ? 320 : 480;
      const exitMs = reduced ? 80 : 260;

      exitTimer = window.setTimeout(() => {
        setOverlay((curr) =>
          curr && curr.key === seq ? { ...curr, phase: 'exit' } : curr,
        );
      }, holdMs);

      clearTimer = window.setTimeout(() => {
        setOverlay((curr) => (curr && curr.key === seq ? null : curr));
      }, holdMs + exitMs);
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(exitTimer);
      window.clearTimeout(clearTimer);
    };
  }, [pathname]);

  if (!overlay) return null;

  const isExiting = overlay.phase === 'exit';

  return (
    <div
      data-testid="route-transition-popup"
      role="status"
      aria-live="polite"
      aria-atomic="true"
      className={`pointer-events-none fixed inset-0 z-50 flex items-center justify-center p-4 transition-opacity duration-200 ${
        isExiting
          ? 'bg-[var(--color-bg-deep)]/0 opacity-0'
          : 'bg-[var(--color-bg-deep)]/82 opacity-100'
      }`}
    >
      <div
        className={`relative w-full max-w-xl border border-[var(--color-grid-strong)] bg-[var(--color-bg-deep)] ${
          isExiting ? 'route-popup-exit' : 'route-popup-enter'
        }`}
      >
        <div className="flex items-center justify-between border-b border-[var(--color-grid-line)] px-5 py-3">
          <span className="font-mono-meta text-[var(--color-accent)]">
            {overlay.meta.index} / Route Switch
          </span>
          <span className="font-mono-meta text-[var(--color-text-muted)]">
            zikri.
          </span>
        </div>

        <div className="px-6 py-8 sm:px-10 sm:py-10">
          <p className="font-mono-meta text-[var(--color-text-muted)]">
            {overlay.meta.subtitle}
          </p>
          <p className="mt-2 text-[clamp(2.25rem,5.5vw,4rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-[var(--color-text-primary)]">
            {overlay.meta.title}
            <span className="text-[var(--color-accent)]">.</span>
          </p>
        </div>

        <div className="h-[3px] w-full overflow-hidden bg-[var(--color-grid-line)]">
          <div className="route-popup-bar h-full bg-[var(--color-accent)]" />
        </div>
      </div>
    </div>
  );
}
