'use client';

import { useRef, useState } from 'react';
import { PROFILE } from '@/lib/portfolio-data';
import { ArrowRightIcon } from './Icons';

type FormErrors = {
  name?: string;
  email?: string;
  message?: string;
};

export default function ContactForm() {
  const [status, setStatus] = useState<
    'idle' | 'submitting' | 'success' | 'error'
  >('idle');
  const [errors, setErrors] = useState<FormErrors>({});
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    const name = String(formData.get('name') ?? '').trim();
    const email = String(formData.get('email') ?? '').trim();
    const message = String(formData.get('message') ?? '').trim();

    const nextErrors: FormErrors = {};
    if (!name) {
      nextErrors.name = 'Enter your name so I know who to reply to.';
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = 'Enter a valid email address (for example you@domain.com).';
    }
    if (message.length < 10) {
      nextErrors.message = 'Write at least 10 characters about your project or question.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      if (nextErrors.name) {
        nameRef.current?.focus();
      } else if (nextErrors.email) {
        emailRef.current?.focus();
      } else if (nextErrors.message) {
        messageRef.current?.focus();
      }
      return;
    }

    setErrors({});
    setStatus('submitting');

    try {
      const response = await fetch(PROFILE.formspreeEndpoint, {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      });

      if (response.ok) {
        setStatus('success');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex h-full flex-col justify-between bg-[var(--color-bg-deep)] p-6 sm:p-8 lg:p-12"
      >
        <div>
          <p className="font-mono-meta text-[var(--color-accent)]">
            Status / Sent
          </p>
          <h2 className="type-h2 mt-3 font-bold text-[var(--color-text-primary)]">
            Message received.
          </h2>
          <p className="mt-4 max-w-[44ch] text-[var(--color-text-muted)]">
            Your note has been delivered through Formspree. I will reply to the
            email address you provided.
          </p>
        </div>

        <div className="mt-8">
          <button
            type="button"
            onClick={() => setStatus('idle')}
            className="btn-secondary"
          >
            Send Another Message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="flex h-full flex-col justify-between p-6 sm:p-8 lg:p-12"
    >
      <div className="space-y-6">
        <div>
          <label
            htmlFor="contact-name"
            className="font-mono-meta block text-[var(--color-text-primary)]"
          >
            Full Name
          </label>
          <input
            ref={nameRef}
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            placeholder="Your name"
            className="mt-2 min-h-[48px] w-full rounded-[4px] border border-[var(--color-grid-strong)] bg-[var(--color-bg-deep)] px-4 py-3 text-base text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)]/70 focus:border-[var(--color-accent)]"
          />
          {errors.name && (
            <p
              id="contact-name-error"
              role="alert"
              className="mt-2 text-sm font-medium text-[var(--color-accent)]"
            >
              Error: {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="font-mono-meta block text-[var(--color-text-primary)]"
          >
            Email Address
          </label>
          <input
            ref={emailRef}
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            placeholder="you@example.com"
            className="mt-2 min-h-[48px] w-full rounded-[4px] border border-[var(--color-grid-strong)] bg-[var(--color-bg-deep)] px-4 py-3 text-base text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)]/70 focus:border-[var(--color-accent)]"
          />
          {errors.email && (
            <p
              id="contact-email-error"
              role="alert"
              className="mt-2 text-sm font-medium text-[var(--color-accent)]"
            >
              Error: {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="font-mono-meta block text-[var(--color-text-primary)]"
          >
            Message
          </label>
          <textarea
            ref={messageRef}
            id="contact-message"
            name="message"
            rows={5}
            required
            aria-invalid={Boolean(errors.message)}
            aria-describedby={
              errors.message ? 'contact-message-error' : undefined
            }
            placeholder="Share your project scope, role details, or question..."
            className="mt-2 w-full rounded-[4px] border border-[var(--color-grid-strong)] bg-[var(--color-bg-deep)] px-4 py-3 text-base text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)]/70 focus:border-[var(--color-accent)]"
          />
          {errors.message && (
            <p
              id="contact-message-error"
              role="alert"
              className="mt-2 text-sm font-medium text-[var(--color-accent)]"
            >
              Error: {errors.message}
            </p>
          )}
        </div>
      </div>

      <div className="mt-8 space-y-4">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="btn-primary w-full sm:w-auto"
        >
          <span>
            {status === 'submitting' ? 'Sending message...' : 'Send Message'}
          </span>
          {status !== 'submitting' && (
            <ArrowRightIcon size={18} className="cta-arrow" />
          )}
        </button>

        {status === 'error' && (
          <div
            role="alert"
            className="border border-[var(--color-accent)] bg-[var(--color-bg-deep)] p-4 text-sm text-[var(--color-text-primary)]"
          >
            Delivery failed. Try submitting again, or email me directly at{' '}
            <a
              href={`mailto:${PROFILE.email}`}
              className="font-semibold text-[var(--color-accent)] underline underline-offset-4"
            >
              {PROFILE.email}
            </a>
            .
          </div>
        )}
      </div>
    </form>
  );
}
