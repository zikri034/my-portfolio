'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { CloseIcon } from './Icons';

type LightboxModalProps = {
  src: string | null;
  alt: string;
  caption?: string;
  onClose: () => void;
};

export default function LightboxModal({
  src,
  alt,
  caption,
  onClose,
}: LightboxModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!src) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
      previousFocusRef.current?.focus();
    };
  }, [src, onClose]);

  if (!src) return null;

  const isRemote = src.startsWith('http');

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={caption ? `Preview: ${caption}` : `Preview: ${alt}`}
      className="fixed inset-0 z-50 flex flex-col bg-[var(--color-bg-deep)]/96 p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col border border-[var(--color-grid-line)] bg-[var(--color-bg-primary)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-[var(--color-grid-line)] px-4 py-3 sm:px-6">
          <p className="font-mono-meta truncate text-[var(--color-text-muted)]">
            {caption || alt}
          </p>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close image preview"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-[4px] border border-[var(--color-grid-strong)] px-3 text-sm font-semibold text-[var(--color-text-primary)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
          >
            <span className="hidden sm:inline font-mono-meta">Close</span>
            <CloseIcon size={18} />
          </button>
        </div>

        <div className="flex flex-1 items-center justify-center p-4 sm:p-8">
          <div className="relative h-[74svh] w-full max-w-5xl border border-[var(--color-grid-line)] bg-[var(--color-bg-deep)]">
            <Image
              src={src}
              alt={alt}
              fill
              unoptimized={isRemote}
              sizes="92vw"
              className="object-contain p-2"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
