'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  CERTIFICATES,
  EXPERIENCES,
  type CertificateCategory,
  type CertificateItem,
} from '@/lib/portfolio-data';
import { ExpandIcon, ExternalArrowIcon } from './Icons';
import Interactive3DArtifact from './Interactive3DArtifact';
import LightboxModal from './LightboxModal';
import Tilt3D from './Tilt3D';

type FilterTab = 'All' | 'Leadership' | 'Technical Programs';
type CertFilter = 'All' | CertificateCategory;

const TABS: FilterTab[] = ['All', 'Technical Programs', 'Leadership'];
const CERT_FILTERS: CertFilter[] = [
  'All',
  'AI & Agents',
  'Data & Cloud',
  'Software & Python',
  'Campus & General',
];

export default function ExperienceClient() {
  const [activeTab, setActiveTab] = useState<FilterTab>('All');
  const [certFilter, setCertFilter] = useState<CertFilter>('All');
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(
    null,
  );

  const filteredExperiences =
    activeTab === 'All'
      ? EXPERIENCES
      : EXPERIENCES.filter((item) => item.category === activeTab);

  const filteredCerts =
    certFilter === 'All'
      ? CERTIFICATES
      : CERTIFICATES.filter((cert) => cert.category === certFilter);

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const nextIndex =
      event.key === 'ArrowRight'
        ? (index + 1) % TABS.length
        : (index - 1 + TABS.length) % TABS.length;
    setActiveTab(TABS[nextIndex]);
    const nextButton = document.getElementById(`exp-tab-${nextIndex}`);
    nextButton?.focus();
  };

  return (
    <>
      {/* 01 / Experience & Activities Ledger */}
      <section
        id="experience"
        aria-labelledby="exp-ledger-heading"
        className="border-b border-[var(--color-grid-line)]"
      >
        <div className="grid grid-cols-1 border-b border-[var(--color-grid-line)] lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-6 border-b border-[var(--color-grid-line)] p-6 sm:p-8 lg:col-span-7 lg:border-b-0 lg:border-r lg:p-10">
            <div>
              <p className="font-mono-meta text-[var(--color-accent)]">
                01 / Experience & Activities
              </p>
              <h1
                id="exp-ledger-heading"
                className="type-hero mt-3 font-extrabold text-[var(--color-text-primary)]"
              >
                Leadership and technical record.
              </h1>
              <p className="mt-4 max-w-[52ch] text-[var(--color-text-muted)]">
                Student association leadership at UPN Veteran Yogyakarta alongside
                verified technical training in AI agents, cloud data science, QA
                testing, and UI/UX.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter experience by category"
              className="flex flex-wrap gap-2 lg:shrink-0"
            >
              {TABS.map((tab, idx) => {
                const selected = activeTab === tab;
                return (
                  <button
                    key={tab}
                    id={`exp-tab-${idx}`}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls="experience-panel"
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActiveTab(tab)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                    className={`min-h-[44px] rounded-[4px] border px-4 text-sm font-semibold transition-colors ${
                      selected
                        ? 'border-[var(--color-accent)] bg-[var(--color-accent)] text-[var(--color-accent-ink)]'
                        : 'border-[var(--color-grid-strong)] bg-transparent text-[var(--color-text-primary)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5">
            <Interactive3DArtifact variant="orbital-rings" className="h-full" />
          </div>
        </div>

        <div
          id="experience-panel"
          role="tabpanel"
          aria-labelledby={`exp-tab-${TABS.indexOf(activeTab)}`}
        >
          <ol className="divide-y divide-[var(--color-grid-line)]">
            {filteredExperiences.map((item, idx) => (
              <li
                key={item.id}
                className="grid grid-cols-1 gap-3 p-6 transition-colors hover:bg-[var(--color-bg-elevated)] sm:grid-cols-12 sm:gap-6 sm:px-8 lg:px-10"
              >
                <div className="flex items-center justify-between sm:col-span-3 sm:block">
                  <span className="font-mono-meta text-[var(--color-accent)]">
                    {String(idx + 1).padStart(2, '0')} / {item.period}
                  </span>
                  <p className="font-mono-meta text-[var(--color-text-muted)] sm:mt-1.5">
                    {item.category}
                  </p>
                </div>

                <div className="sm:col-span-5">
                  <h2 className="text-lg font-bold text-[var(--color-text-primary)]">
                    {item.role}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-[var(--color-text-muted)]">
                    {item.organization}
                  </p>
                </div>

                <div className="sm:col-span-4">
                  <p className="text-sm text-[var(--color-text-muted)]">
                    {item.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 02 / Licenses & Certifications Grid */}
      <section aria-labelledby="certifications-heading">
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--color-grid-line)] p-6 sm:p-8 lg:flex-row lg:items-end lg:p-10">
          <div>
            <p className="font-mono-meta text-[var(--color-text-muted)]">
              02 / Licenses & Certifications
            </p>
            <h2
              id="certifications-heading"
              className="type-h2 mt-2 font-bold text-[var(--color-text-primary)]"
            >
              Verified credentials ({filteredCerts.length})
            </h2>
            <p className="mt-2 font-mono-meta text-[var(--color-text-muted)]">
              Inspect any preview or open the original PDF
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter certifications by track"
            className="flex flex-wrap gap-2 lg:shrink-0"
          >
            {CERT_FILTERS.map((filter) => {
              const active = certFilter === filter;
              const count =
                filter === 'All'
                  ? CERTIFICATES.length
                  : CERTIFICATES.filter((c) => c.category === filter).length;
              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCertFilter(filter)}
                  className={`min-h-[44px] rounded-[4px] border px-3.5 text-sm font-semibold transition-colors ${
                    active
                      ? 'border-[var(--color-accent)] bg-[var(--color-accent)] text-[var(--color-accent-ink)]'
                      : 'border-[var(--color-grid-strong)] bg-transparent text-[var(--color-text-primary)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]'
                  }`}
                >
                  {filter} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {filteredCerts.length === 0 ? (
          <div aria-live="polite" className="p-8 sm:p-12">
            <p className="text-base font-semibold text-[var(--color-text-primary)]">
              No certificates in this category.
            </p>
            <button
              type="button"
              onClick={() => setCertFilter('All')}
              className="btn-primary mt-4"
            >
              Show All Certificates
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {filteredCerts.map((cert, idx) => (
              <article
                key={cert.id}
                className="flex flex-col justify-between border-b border-[var(--color-grid-line)] p-5 transition-colors hover:bg-[var(--color-bg-elevated)] sm:border-r sm:p-6 sm:max-lg:[&:nth-child(2n)]:border-r-0 lg:[&:nth-child(4n)]:border-r-0"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 pb-3">
                    <span className="font-mono-meta text-[var(--color-accent)]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="font-mono-meta text-[var(--color-text-muted)]">
                      {cert.issued}
                    </span>
                  </div>

                  <Tilt3D maxTilt={4} className="w-full">
                    <button
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      aria-label={`Inspect full certificate: ${cert.title}`}
                      className="group relative block aspect-[4/3] w-full overflow-hidden border border-[var(--color-grid-line)] bg-[var(--color-bg-deep)] text-left transition-colors hover:border-[var(--color-accent)]"
                    >
                      <Image
                        src={cert.image}
                        alt={`${cert.title} certificate issued by ${cert.issuer}`}
                        fill
                        sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                        className="object-contain p-1.5"
                      />
                      <span className="absolute right-2 bottom-2 inline-flex min-h-[36px] items-center gap-1.5 border border-[var(--color-grid-strong)] bg-[var(--color-bg-deep)]/95 px-2.5 py-1 font-mono-meta text-[var(--color-text-primary)] transition-colors group-hover:border-[var(--color-accent)] group-hover:text-[var(--color-accent)]">
                        <ExpandIcon size={14} />
                        <span>Inspect</span>
                      </span>
                    </button>
                  </Tilt3D>

                  <h3 className="mt-4 text-base font-bold leading-snug text-[var(--color-text-primary)]">
                    {cert.title}
                  </h3>
                  <p className="mt-1.5 font-mono-meta text-[var(--color-text-muted)]">
                    {cert.issuer}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-grid-line)] pt-3">
                  <a
                    href={cert.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] min-w-[44px] items-center gap-1.5 font-mono-meta text-[var(--color-text-primary)] underline underline-offset-4 transition-colors hover:text-[var(--color-accent)]"
                  >
                    <span>PDF</span>
                    <ExternalArrowIcon size={13} />
                  </a>
                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] min-w-[44px] items-center gap-1.5 font-mono-meta text-[var(--color-accent)] underline underline-offset-4 transition-colors hover:text-[var(--color-text-primary)]"
                    >
                      <span>Verify</span>
                      <ExternalArrowIcon size={13} />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <LightboxModal
        src={selectedCert?.image ?? null}
        alt={
          selectedCert
            ? `${selectedCert.title} certificate from ${selectedCert.issuer}`
            : ''
        }
        caption={
          selectedCert
            ? `${selectedCert.title} / ${selectedCert.issuer} (${selectedCert.issued})`
            : undefined
        }
        pdfUrl={selectedCert?.pdfUrl}
        verifyUrl={selectedCert?.verifyUrl}
        onClose={() => setSelectedCert(null)}
      />
    </>
  );
}
