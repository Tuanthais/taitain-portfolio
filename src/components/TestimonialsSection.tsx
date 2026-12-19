import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Quote, User } from 'lucide-react';
import { testimonialsData } from '../data/testimonials';
import { SafeImage } from './SafeImage';
import { MOTION_EASE } from './motion/MotionPrimitives';

interface TestimonialsSectionProps {
  mode?: 'carousel' | 'filtered';
  eyebrow?: string;
  headline?: string;
  subtitle?: string;
}

export function TestimonialsSection({
  mode = 'carousel',
  eyebrow = 'Endorsements & Perspectives',
  headline = 'Professional Recommendations',
  subtitle = 'Verified recommendations from managers, clients, and collaborators.',
}: TestimonialsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [offset, setOffset] = useState(0);

  // Content integrity: strictly display verified, consented, and visible recommendations on the public site.
  const visibleData = testimonialsData.filter(
    (item) =>
      item.verified &&
      item.visible !== false &&
      (item.consentStatus ? item.consentStatus === 'approved' : true) &&
      item.quote.trim().length > 0 &&
      item.fullName.trim().length > 0
  );

  if (visibleData.length === 0) {
    return null;
  }

  const companies = ['All', ...Array.from(new Set(visibleData.map((t) => t.company)))];

  const orderedItems =
    mode === 'filtered'
      ? activeFilter === 'All'
        ? visibleData
        : visibleData.filter((item) => item.company === activeFilter)
      : visibleData.map((_, idx) => visibleData[(idx + offset) % visibleData.length]);

  const handlePrev = () => {
    setOffset((prev) => (prev - 1 + visibleData.length) % visibleData.length);
  };

  const handleNext = () => {
    setOffset((prev) => (prev + 1) % visibleData.length);
  };

  return (
    <section className="py-16 md:py-24 border-t border-border-subtle bg-canvas transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono text-mono-xs uppercase tracking-[0.12em] text-pillar-product font-semibold mb-2">
              {eyebrow}
            </p>
            <h2 className="text-headline-lg-mobile md:text-headline-lg font-bold tracking-tight text-ink">
              {headline}
            </h2>
            <p className="mt-2.5 text-sm sm:text-body-md text-ink-muted max-w-2xl">{subtitle}</p>
          </div>

          {mode === 'carousel' && visibleData.length > 1 && (
            <div className="flex items-center gap-3 shrink-0">
              <div className="flex items-center gap-1.5 mr-1">
                {visibleData.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setOffset(idx)}
                    aria-label={`Focus recommendation ${idx + 1}`}
                    className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                      idx === offset ? 'w-6 bg-primary' : 'w-2 bg-border-strong hover:bg-primary/50'
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={handlePrev}
                className="w-10 h-10 rounded-lg border border-border-subtle bg-surface hover:border-primary text-ink flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Previous recommendation"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="w-10 h-10 rounded-lg border border-border-subtle bg-surface hover:border-primary text-ink flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Next recommendation"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}

          {mode === 'filtered' && companies.length > 2 && (
            <div
              className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
              role="tablist"
              aria-label="Filter recommendations by company"
            >
              {companies.map((company) => {
                const selected = activeFilter === company;
                return (
                  <button
                    key={company}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveFilter(company)}
                    className={`min-h-[40px] px-4 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                      selected
                        ? 'bg-primary-soft text-primary-ink border-primary/50'
                        : 'bg-surface text-ink-muted border-border-subtle hover:text-ink'
                    }`}
                  >
                    {company}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={`${mode}-${activeFilter}-${offset}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: MOTION_EASE }}
            className="grid grid-cols-1 md:grid-cols-3 gap-5"
          >
            {orderedItems.map((item) => (
              <article
                key={item.id}
                className="surface-card rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-primary-ink font-semibold">
                      {item.company}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                      {item.relationship}
                    </span>
                  </div>
                  <Quote className="w-5 h-5 text-pillar-product/70 mb-3" aria-hidden="true" />
                  <p className="text-sm text-ink-secondary leading-relaxed">{item.quote}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-border-subtle flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-full overflow-hidden border border-border-subtle bg-surface-muted flex items-center justify-center shrink-0 text-ink-muted">
                      {item.avatarSrc ? (
                        <SafeImage
                          src={item.avatarSrc}
                          alt={item.fullName}
                          className="w-full h-full object-cover"
                          fallbackLabel={item.fullName}
                        />
                      ) : (
                        <User className="w-4 h-4" aria-hidden="true" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-ink truncate">{item.fullName}</p>
                      <p className="text-xs text-ink-muted truncate">{item.jobTitle}</p>
                    </div>
                  </div>
                  {item.linkedInUrl && (
                    <a
                      href={item.linkedInUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg text-ink-muted hover:text-primary-ink hover:bg-surface-muted transition-colors shrink-0"
                      aria-label={`${item.fullName} on LinkedIn`}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
