import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, Check } from 'lucide-react';
import {
  capabilityMatrixData,
  careerEvolutionPhases,
  collaborationRegions,
  experienceData,
  professionalDeliverables,
  stakeholderGroups,
} from '../data/experience';
import { projectsData } from '../data/projects';
import { Icon } from '../components/Icon';
import { CareerTimeline } from '../components/CareerTimeline';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { ContactSection } from '../components/ContactSection';
import {
  AnimatedCounter,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from '../components/motion/MotionPrimitives';

function FlagIcon({ type }: { type: 'vn' | 'us' | 'my' }) {
  if (type === 'vn') {
    return (
      <svg viewBox="0 0 36 24" className="w-7 h-5 rounded-sm border border-border-subtle shrink-0" aria-hidden="true">
        <rect width="36" height="24" fill="#DA251D" />
        <polygon
          points="18,4.5 19.8,10.1 25.7,10.1 20.9,13.5 22.7,19.1 18,15.7 13.3,19.1 15.1,13.5 10.3,10.1 16.2,10.1"
          fill="#FFCD00"
        />
      </svg>
    );
  }
  if (type === 'us') {
    return (
      <svg viewBox="0 0 36 24" className="w-7 h-5 rounded-sm border border-border-subtle shrink-0" aria-hidden="true">
        <rect width="36" height="24" fill="#B22234" />
        <rect y="3" width="36" height="2.2" fill="#FFFFFF" />
        <rect y="7.5" width="36" height="2.2" fill="#FFFFFF" />
        <rect y="12" width="36" height="2.2" fill="#FFFFFF" />
        <rect y="16.5" width="36" height="2.2" fill="#FFFFFF" />
        <rect y="21" width="36" height="2.2" fill="#FFFFFF" />
        <rect width="15" height="12" fill="#3C3B6E" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 36 24" className="w-7 h-5 rounded-sm border border-border-subtle shrink-0" aria-hidden="true">
      <rect width="36" height="24" fill="#CC0001" />
      <rect y="3.4" width="36" height="2" fill="#FFFFFF" />
      <rect y="7.4" width="36" height="2" fill="#FFFFFF" />
      <rect y="11.4" width="36" height="2" fill="#FFFFFF" />
      <rect y="15.4" width="36" height="2" fill="#FFFFFF" />
      <rect y="19.4" width="36" height="2" fill="#FFFFFF" />
      <rect width="16" height="12.5" fill="#010066" />
      <circle cx="7.2" cy="6.2" r="3.2" fill="#FFCC00" />
      <circle cx="8.2" cy="6.2" r="2.6" fill="#010066" />
      <circle cx="11.4" cy="6.2" r="1.4" fill="#FFCC00" />
    </svg>
  );
}

const phaseColors = [
  'var(--pillar-tech)',
  'var(--pillar-ba)',
  'var(--pillar-product)',
  'var(--pillar-ai)',
];

const progressionRibbon = [
  { label: 'Software Development', color: 'var(--pillar-tech)' },
  { label: 'Technology Consulting', color: 'var(--pillar-ba)' },
  { label: 'Business Analysis', color: 'var(--pillar-product)' },
  { label: 'Product & Delivery', color: 'var(--pillar-delivery)' },
  { label: 'AI Enablement', color: 'var(--pillar-ai)' },
];

export function ExperiencePage() {
  const [selectedStakeholderId, setSelectedStakeholderId] = useState<string>(
    stakeholderGroups[0]?.id || 'execs'
  );

  const jumpToExperience = (expId?: string) => {
    if (!expId) return;
    const el = document.getElementById(`exp-${expId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const selectedStakeholder =
    stakeholderGroups.find((g) => g.id === selectedStakeholderId) || stakeholderGroups[0];

  return (
    <div>
      {/* 1. Hero */}
      <section className="relative overflow-hidden border-b border-border-subtle bg-canvas py-14 sm:py-18">
        <div
          className="pointer-events-none absolute -top-24 right-[6%] w-[360px] h-[360px] rounded-full blur-[110px] opacity-20 bg-pillar-delivery"
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <Reveal className="lg:col-span-7">
              <p className="font-mono text-mono-xs tracking-[0.08em] text-pillar-delivery font-semibold mb-3">
                Professional Experience
              </p>
              <h1 className="text-display-lg-mobile sm:text-5xl font-extrabold tracking-tight text-ink leading-[1.08] text-balance">
                From Building Systems to Shaping Digital Products.
              </h1>
              <p className="mt-4 text-body-md sm:text-body-lg text-ink-secondary leading-relaxed max-w-2xl">
                Career progression spanning software development foundations, ERP/e-commerce system integration, technical business analysis, product ownership responsibilities, project delivery, and AI-enabled workflows.
              </p>
            </Reveal>

            {/* Derived counts from centralized data */}
            <Reveal delay={0.1} className="lg:col-span-5 grid grid-cols-3 gap-3">
              <div className="surface-card rounded-2xl p-4 text-center">
                <p className="text-2xl sm:text-3xl font-extrabold text-pillar-tech tabular-nums">
                  <AnimatedCounter value={experienceData.length} />
                </p>
                <p className="font-mono text-[10px] text-ink-muted mt-1">Organizations</p>
              </div>
              <div className="surface-card rounded-2xl p-4 text-center">
                <p className="text-2xl sm:text-3xl font-extrabold text-pillar-product tabular-nums">
                  <AnimatedCounter value={projectsData.length} />
                </p>
                <p className="font-mono text-[10px] text-ink-muted mt-1">Case Entries</p>
              </div>
              <div className="surface-card rounded-2xl p-4 text-center">
                <p className="text-2xl sm:text-3xl font-extrabold text-pillar-ai tabular-nums">
                  <AnimatedCounter value={collaborationRegions.length} />
                </p>
                <p className="font-mono text-[10px] text-ink-muted mt-1">Markets</p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.15} className="mt-10 pt-6 border-t border-border-subtle">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs sm:text-sm font-medium">
              {progressionRibbon.map((step, idx) => (
                <span key={step.label} className="inline-flex items-center gap-3">
                  <span className="inline-flex items-center gap-2 text-ink">
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: step.color }}
                      aria-hidden="true"
                    />
                    <span>{step.label}</span>
                  </span>
                  {idx < progressionRibbon.length - 1 && (
                    <ArrowRight className="w-3.5 h-3.5 text-ink-faint" aria-hidden="true" />
                  )}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Interactive Career Evolution Timeline (links directly to employment entries) */}
      <section className="py-16 md:py-24 border-b border-border-subtle bg-canvas-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal className="max-w-2xl mb-10">
            <p className="font-mono text-mono-xs tracking-[0.08em] text-pillar-tech font-semibold mb-2">
              Career Evolution
            </p>
            <h2 className="text-headline-lg-mobile md:text-headline-lg font-bold tracking-tight text-ink">
              Four Stages of Career Progression
            </h2>
            <p className="mt-2.5 text-sm text-ink-muted">
              Select any stage to jump directly to the corresponding organization record below.
            </p>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {careerEvolutionPhases.map((phase, idx) => {
              const accent = phaseColors[idx % phaseColors.length];
              return (
                <StaggerItem key={phase.period}>
                  <button
                    type="button"
                    onClick={() => jumpToExperience(phase.targetExperienceId)}
                    className="w-full text-left group surface-card surface-card-interactive rounded-2xl p-6 h-full flex flex-col justify-between relative overflow-hidden cursor-pointer"
                  >
                    <div
                      className="pointer-events-none absolute top-0 inset-x-0 h-[2.5px]"
                      style={{ backgroundColor: accent }}
                      aria-hidden="true"
                    />
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span
                          className="font-mono text-xs font-bold tabular-nums"
                          style={{ color: accent }}
                        >
                          {phase.period}
                        </span>
                        <div
                          className="w-9 h-9 rounded-xl border border-border-subtle flex items-center justify-center"
                          style={{
                            backgroundColor: `color-mix(in srgb, ${accent} 14%, transparent)`,
                            color: accent,
                          }}
                        >
                          <Icon name={phase.icon} className="w-4 h-4" />
                        </div>
                      </div>
                      <h3 className="text-base font-bold text-ink leading-snug group-hover:text-primary-ink transition-colors">
                        {phase.title}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm text-ink-secondary leading-relaxed">
                        {phase.description}
                      </p>
                    </div>
                    <span
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold"
                      style={{ color: accent }}
                    >
                      <span>View role details</span>
                      <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </button>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* 3. Detailed Professional Experience */}
      <section className="py-16 md:py-24 border-b border-border-subtle bg-canvas">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal className="max-w-2xl mb-10">
            <p className="font-mono text-mono-xs tracking-[0.08em] text-pillar-product font-semibold mb-2">
              Employment History
            </p>
            <h2 className="text-headline-lg-mobile md:text-headline-lg font-bold tracking-tight text-ink">
              Detailed Professional Experience
            </h2>
            <p className="mt-2.5 text-sm text-ink-muted">
              Official employment titles are preserved alongside functional Product Ownership, Project Delivery, and AI responsibilities.
            </p>
          </Reveal>

          <CareerTimeline items={experienceData} variant="detailed" />
        </div>
      </section>

      {/* 4. Capability Evolution Matrix */}
      <section className="py-16 md:py-24 border-b border-border-subtle bg-canvas-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal className="max-w-2xl mb-8">
            <p className="font-mono text-mono-xs tracking-[0.08em] text-pillar-ba font-semibold mb-2">
              Capability Matrix
            </p>
            <h2 className="text-headline-lg-mobile md:text-headline-lg font-bold tracking-tight text-ink">
              Role &amp; Responsibility Evolution
            </h2>
            <p className="mt-2.5 text-sm text-ink-muted">
              Confirmed capability indicators across organizations (no arbitrary proficiency ratings). Hover or focus a check icon for context.
            </p>
          </Reveal>

          <div className="surface-card rounded-2xl overflow-x-auto">
            <table className="w-full text-left text-sm min-w-[660px]">
              <thead className="bg-surface-muted border-b border-border-subtle font-mono text-[11px] text-ink-muted">
                <tr>
                  <th className="py-4 px-5 font-semibold text-ink">Capability</th>
                  <th className="py-4 px-4 text-center font-medium text-pillar-tech">
                    MWG (2021–22)
                  </th>
                  <th className="py-4 px-4 text-center font-medium text-pillar-ba">
                    Beehexa (2023–25)
                  </th>
                  <th className="py-4 px-4 text-center font-medium text-pillar-product">
                    Magenest (2025–26)
                  </th>
                  <th className="py-4 px-4 text-center font-medium text-pillar-ai">
                    Un-Available (2026+)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {capabilityMatrixData.map((row) => {
                  const cells = [
                    { active: row.mwg, color: 'var(--pillar-tech)', note: row.notes?.mwg },
                    { active: row.beehexa, color: 'var(--pillar-ba)', note: row.notes?.beehexa },
                    { active: row.magenest, color: 'var(--pillar-product)', note: row.notes?.magenest },
                    { active: row.unavailable, color: 'var(--pillar-ai)', note: row.notes?.unavailable },
                  ];
                  return (
                    <tr
                      key={row.capability}
                      className="hover:bg-surface-muted/45 transition-colors"
                    >
                      <td className="py-3.5 px-5 font-medium text-ink">{row.capability}</td>
                      {cells.map((cell, idx) => (
                        <td key={idx} className="py-3.5 px-4 text-center">
                          {cell.active ? (
                            <span
                              title={cell.note || `${row.capability} — Confirmed`}
                              aria-label={cell.note ? `${row.capability}: ${cell.note}` : 'Confirmed'}
                              className="inline-flex w-7 h-7 rounded-full items-center justify-center"
                              style={{
                                backgroundColor: `color-mix(in srgb, ${cell.color} 16%, transparent)`,
                                color: cell.color,
                              }}
                            >
                              <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            </span>
                          ) : (
                            <span className="text-ink-faint/50 text-xs" aria-label="Not primary focus">
                              —
                            </span>
                          )}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-2.5 text-xs text-ink-muted md:hidden">
            Tip: Scroll horizontally to compare all four organizations.
          </p>
        </div>
      </section>

      {/* 5. Stakeholder Collaboration */}
      <section className="py-16 md:py-24 border-b border-border-subtle bg-canvas">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal className="max-w-2xl mb-10">
            <p className="font-mono text-mono-xs tracking-[0.08em] text-pillar-tech font-semibold mb-2">
              Stakeholder Collaboration
            </p>
            <h2 className="text-headline-lg-mobile md:text-headline-lg font-bold tracking-tight text-ink">
              Connecting People, Business &amp; Technology.
            </h2>
            <p className="mt-2.5 text-sm text-ink-muted">
              Select a stakeholder group to highlight how alignment and collaboration happen across engagements.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {stakeholderGroups.map((group, idx) => {
              const accent = phaseColors[idx % phaseColors.length];
              const isSelected = group.id === selectedStakeholderId;
              return (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => setSelectedStakeholderId(group.id)}
                  aria-pressed={isSelected}
                  className={`text-left surface-card surface-card-interactive rounded-2xl p-5 h-full transition-all cursor-pointer ${
                    isSelected ? 'ring-1 ring-primary/60' : ''
                  }`}
                >
                  <div
                    className="w-9 h-9 rounded-xl border border-border-subtle flex items-center justify-center mb-3.5"
                    style={{
                      backgroundColor: `color-mix(in srgb, ${accent} 13%, transparent)`,
                      color: accent,
                    }}
                  >
                    <Icon name={group.icon} className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-ink leading-snug">
                    {group.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-ink-secondary leading-relaxed">
                    {group.description}
                  </p>
                </button>
              );
            })}
          </div>

          {selectedStakeholder && (
            <div className="surface-card rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] text-primary-ink font-semibold">
                  Collaboration Focus
                </p>
                <p className="text-base font-bold text-ink mt-1">{selectedStakeholder.title}</p>
              </div>
              <p className="text-sm text-ink-secondary max-w-2xl leading-relaxed">
                {selectedStakeholder.description}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* 6. Professional Deliverables */}
      <section className="py-16 md:py-24 border-b border-border-subtle bg-canvas-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal className="max-w-2xl mb-10">
            <p className="font-mono text-mono-xs tracking-[0.08em] text-pillar-delivery font-semibold mb-2">
              Professional Deliverables
            </p>
            <h2 className="text-headline-lg-mobile md:text-headline-lg font-bold tracking-tight text-ink">
              From Analysis to Execution.
            </h2>
            <p className="mt-2.5 text-sm text-ink-muted">
              Representative artifact types authored or supported across engagements. Confidential client documents are excluded; items with related Case Studies link directly below.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {professionalDeliverables.map((item) => {
              const content = (
                <div className="h-full surface-card surface-card-interactive rounded-2xl p-5 flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-surface-muted border border-border-subtle flex items-center justify-center shrink-0 text-primary-ink">
                      <Icon name={item.icon} className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-ink">{item.title}</p>
                      {item.description && (
                        <p className="text-xs text-ink-muted mt-1 leading-relaxed">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </div>
                  {item.caseStudySlug && (
                    <ArrowRight
                      className="w-4 h-4 text-primary-ink shrink-0 mt-1"
                      aria-hidden="true"
                    />
                  )}
                </div>
              );

              return item.caseStudySlug ? (
                <Link key={item.title} to={`/projects/${item.caseStudySlug}`}>
                  {content}
                </Link>
              ) : (
                <div key={item.title}>{content}</div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. International Project Collaboration */}
      <section className="py-16 md:py-24 bg-canvas">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal className="max-w-2xl mb-10">
            <p className="font-mono text-mono-xs tracking-[0.08em] text-pillar-ai font-semibold mb-2">
              Global Project Reach
            </p>
            <h2 className="text-headline-lg-mobile md:text-headline-lg font-bold tracking-tight text-ink">
              International Project Collaboration
            </h2>
            <p className="mt-2.5 text-sm text-ink-muted">
              Distinguishing domestic engagements from remote cross-border client collaboration.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {collaborationRegions.map((region) => (
              <article
                key={region.id}
                className="surface-card surface-card-interactive rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-2.5">
                      <FlagIcon type={region.flagType} />
                      <h3 className="text-title-md font-bold text-ink">{region.country}</h3>
                    </div>
                    <span className="font-mono text-[11px] text-primary-ink font-semibold">
                      {region.badge}
                    </span>
                  </div>
                  <p className="text-sm text-ink-secondary leading-relaxed">{region.description}</p>
                  {region.highlights.length > 0 && (
                    <p className="mt-4 pt-3 border-t border-border-subtle text-xs text-ink-muted">
                      {region.highlights.join(' · ')}
                    </p>
                  )}
                </div>

                {region.actionSlug && region.actionLabel && (
                  <Link
                    to={`/projects/${region.actionSlug}`}
                    className="group mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-ink hover:text-primary transition-colors"
                  >
                    <span>{region.actionLabel}</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Professional Recommendations (Hidden automatically until verified) */}
      <TestimonialsSection
        mode="filtered"
        eyebrow="Recommendations"
        headline="Peer & Stakeholder Perspectives"
        subtitle="Verified recommendations filtered by organization."
      />

      <ContactSection />
    </div>
  );
}
