import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'motion/react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import type { ExperienceItem } from '../types/portfolio';
import { siteConfig } from '../data/profile';
import { getProjectBySlug } from '../data/projects';
import { categoryAccents } from '../lib/accents';
import { cleanPublicText, getDisplayClientName } from '../lib/contentIntegrity';
import { MOTION_EASE, VIEWPORT_ONCE } from './motion/MotionPrimitives';
import { OrganizationLogo, TechnologyLogo } from './assets';

interface CareerTimelineProps {
  items: ExperienceItem[];
  variant?: 'detailed' | 'summary';
}

const experienceAccent = (id: string): string => {
  if (id === 'unavailable') return 'var(--pillar-ai)';
  if (id === 'magenest') return 'var(--pillar-product)';
  if (id === 'beehexa') return 'var(--pillar-ba)';
  return 'var(--pillar-tech)';
};

const cleanSystemLabel = (raw: string, editorialMode: boolean): string => {
  if (editorialMode) return raw;
  return raw.replace(/^\[Logo\]\s*/i, '').trim();
};

export function CareerTimeline({ items, variant = 'detailed' }: CareerTimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const editorialMode = siteConfig.caseStudyEditorialMode;
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 70%'],
  });
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  if (variant === 'summary') {
    return (
      <div ref={containerRef} className="relative pl-7 sm:pl-10 space-y-6">
        <div
          className="absolute left-[11px] sm:left-[15px] top-3 bottom-3 w-[2px] bg-border-subtle rounded-full"
          aria-hidden="true"
        />
        <motion.div
          style={{ scaleY: lineScale }}
          className="origin-top absolute left-[11px] sm:left-[15px] top-3 bottom-3 w-[2px] rounded-full bg-gradient-to-b from-pillar-ai via-pillar-product to-pillar-tech"
          aria-hidden="true"
        />

        {items.map((item, idx) => {
          const accent = experienceAccent(item.id);
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.42, delay: idx * 0.05, ease: MOTION_EASE }}
              className="relative"
            >
              <span
                className="absolute -left-[22px] sm:-left-[30px] top-6 w-3.5 h-3.5 rounded-full border-2 border-canvas shadow-sm"
                style={{
                  backgroundColor: item.isCurrent ? accent : 'var(--surface-muted)',
                  boxShadow: item.isCurrent
                    ? `0 0 0 4px color-mix(in srgb, ${accent} 22%, transparent)`
                    : undefined,
                  borderColor: accent,
                }}
                aria-hidden="true"
              />
              <article className="surface-card surface-card-interactive rounded-2xl p-5 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                  <div className="flex items-start gap-3.5">
                    <OrganizationLogo
                      organizationId={item.id}
                      name={item.companyName}
                      shortLabel={item.companyShort}
                      variant="badge"
                      containerClassName="w-10 h-10 !p-1"
                    />
                    <div>
                      <h3 className="text-title-md sm:text-title-lg font-bold text-ink">
                        {item.companyName}
                      </h3>
                      <p className="text-sm font-medium mt-0.5" style={{ color: accent }}>
                        {item.officialRole}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-ink-muted shrink-0 sm:pt-1 tabular-nums">
                    {item.period}
                  </span>
                </div>
                <p className="mt-3.5 text-sm text-ink-secondary leading-relaxed">
                  {item.homeSummary}
                </p>
                {item.relatedProjects.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.relatedProjects.slice(0, 4).map((proj) =>
                      proj.slug ? (
                        <Link
                          key={proj.title}
                          to={`/projects/${proj.slug}`}
                          className="text-xs px-2.5 py-1 rounded-md bg-surface-muted border border-border-subtle text-ink-secondary hover:border-primary/50 hover:text-primary-ink transition-colors"
                        >
                          {proj.title}
                        </Link>
                      ) : (
                        <span
                          key={proj.title}
                          className="text-xs px-2.5 py-1 rounded-md bg-surface-muted border border-border-subtle text-ink-secondary"
                        >
                          {proj.title}
                        </span>
                      )
                    )}
                  </div>
                )}
              </article>
            </motion.div>
          );
        })}
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative pl-6 sm:pl-9 space-y-8">
      <div
        className="absolute left-[9px] sm:left-[13px] top-6 bottom-6 w-[2px] bg-border-subtle rounded-full"
        aria-hidden="true"
      />
      <motion.div
        style={{ scaleY: lineScale }}
        className="origin-top absolute left-[9px] sm:left-[13px] top-6 bottom-6 w-[2px] rounded-full bg-gradient-to-b from-pillar-ai via-pillar-product via-pillar-ba to-pillar-tech"
        aria-hidden="true"
      />

      {items.map((item, idx) => {
        const accent = experienceAccent(item.id);
        const publicOptionalNote = cleanPublicText(item.optionalNote, editorialMode);
        const publicArtifactsStatus = cleanPublicText(item.artifactsStatus, editorialMode);

        return (
          <motion.div
            key={item.id}
            id={`exp-${item.id}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.44, delay: idx * 0.04, ease: MOTION_EASE }}
            className="relative scroll-mt-24"
          >
            <span
              className="absolute -left-[22px] sm:-left-[30px] top-8 w-3.5 h-3.5 rounded-full border-2"
              style={{
                backgroundColor: item.isCurrent ? accent : 'var(--surface)',
                borderColor: accent,
                boxShadow: item.isCurrent
                  ? `0 0 0 4px color-mix(in srgb, ${accent} 22%, transparent)`
                  : undefined,
              }}
              aria-hidden="true"
            />
            <article className="surface-card rounded-2xl p-6 sm:p-8 overflow-hidden relative">
              <div
                className="pointer-events-none absolute top-0 inset-x-0 h-[2.5px]"
                style={{ backgroundColor: accent }}
                aria-hidden="true"
              />

              {/* Header */}
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-6 border-b border-border-subtle">
                <div className="flex items-start gap-4">
                  <OrganizationLogo
                    organizationId={item.id}
                    name={item.companyName}
                    shortLabel={item.companyShort}
                    variant="badge"
                    containerClassName="w-12 h-12 !p-1.5"
                  />
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-title-lg sm:text-headline-md font-bold text-ink tracking-tight">
                        {item.companyName}
                      </h3>
                      {item.isCurrent && (
                        <span
                          className="font-mono text-[11px] font-semibold"
                          style={{ color: accent }}
                        >
                          · Current
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-ink-muted mt-1">
                      Official Title:{' '}
                      <span className="text-sm font-semibold" style={{ color: accent }}>
                        {item.officialRole}
                      </span>
                    </p>
                    <p className="text-xs sm:text-sm text-ink-secondary mt-1.5 leading-relaxed">
                      {item.focusSummary}
                    </p>
                  </div>
                </div>
                <div className="md:text-right shrink-0">
                  <p className="font-mono text-xs font-medium text-ink tabular-nums">
                    {item.period}
                  </p>
                  <p className="font-mono text-[11px] text-ink-muted mt-1">{item.focusDomain}</p>
                  {publicArtifactsStatus && (
                    <p className="font-mono text-[10px] text-ink-faint mt-1.5">
                      {publicArtifactsStatus}
                    </p>
                  )}
                </div>
              </div>

              {/* Functional Scope Callout (distinguishes functional PO/PM work from official title) */}
              {item.functionalHighlights && item.functionalHighlights.length > 0 && (
                <div className="mt-5 pb-5 border-b border-border-subtle">
                  <p className="font-mono text-[11px] text-ink-muted mb-2">
                    Functional Scope &amp; Highlights
                  </p>
                  <ul className="flex flex-wrap gap-x-5 gap-y-1.5 text-xs sm:text-sm text-ink">
                    {item.functionalHighlights.map((hl) => (
                      <li key={hl} className="inline-flex items-center gap-2">
                        <span
                          className="w-1.5 h-1.5 rounded-full shrink-0"
                          style={{ backgroundColor: accent }}
                          aria-hidden="true"
                        />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Responsibilities */}
              {item.responsibilities.length > 0 ? (
                <div className="mt-6">
                  <h4 className="font-mono text-[11px] text-ink-muted mb-4">
                    Key Responsibilities
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-3">
                    {item.responsibilities.map((resp) => (
                      <li
                        key={resp}
                        className="flex items-start gap-2.5 text-sm text-ink-secondary leading-snug"
                      >
                        <CheckCircle2
                          className="w-4 h-4 shrink-0 mt-0.5"
                          style={{ color: accent }}
                          aria-hidden="true"
                        />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <p className="mt-5 text-sm text-ink-secondary leading-relaxed">
                  {item.homeSummary}
                </p>
              )}

              {publicOptionalNote && (
                <p className="mt-4 text-xs font-mono text-ink-muted bg-surface-muted border border-dashed border-border-strong rounded-lg px-3.5 py-2.5">
                  {publicOptionalNote}
                </p>
              )}

              {/* Related Projects connected dynamically to centralized projectsData */}
              {item.relatedProjects.length > 0 && item.relatedProjectLayout !== 'none' && (
                <div className="mt-7 pt-6 border-t border-border-subtle">
                  <h4 className="font-mono text-[11px] text-ink-muted mb-1.5">
                    {item.relatedProjectsHeading}
                  </h4>
                  {item.relatedProjectsDescription && (
                    <p className="text-xs text-ink-muted mb-4">{item.relatedProjectsDescription}</p>
                  )}

                  {item.relatedProjectLayout === 'chips' && (
                    <div className="flex flex-wrap gap-2.5">
                      {item.relatedProjects.map((proj) => (
                        <Link
                          key={proj.title}
                          to={proj.slug ? `/projects/${proj.slug}` : '/projects'}
                          className="px-3 py-2 rounded-lg border border-border-subtle bg-surface-muted hover:border-primary/50 transition-colors text-xs"
                        >
                          <span className="font-medium text-ink">{proj.title}</span>
                          <span className="text-ink-muted ml-2">· {proj.subtitle}</span>
                        </Link>
                      ))}
                    </div>
                  )}

                  {(item.relatedProjectLayout === 'grid' ||
                    item.relatedProjectLayout === 'list') && (
                    <div
                      className={`grid grid-cols-1 ${
                        item.relatedProjectLayout === 'grid'
                          ? 'sm:grid-cols-2 lg:grid-cols-3'
                          : 'md:grid-cols-2'
                      } gap-3`}
                    >
                      {item.relatedProjects.map((proj) => {
                        const linked = proj.slug ? getProjectBySlug(proj.slug) : undefined;
                        const catAccent = linked
                          ? categoryAccents[linked.category].hexVar
                          : accent;
                        const displayClient = linked
                          ? getDisplayClientName(linked, editorialMode)
                          : proj.title;
                        return (
                          <Link
                            key={proj.title}
                            to={proj.slug ? `/projects/${proj.slug}` : '/projects'}
                            className="p-4 rounded-xl border border-border-subtle bg-surface-muted/80 hover:border-primary/50 transition-all flex items-start justify-between gap-3 group"
                          >
                            <div className="min-w-0 space-y-1">
                              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px]">
                                {linked && (
                                  <span
                                    className="font-mono font-semibold"
                                    style={{ color: catAccent }}
                                  >
                                    {linked.categoryLabel}
                                  </span>
                                )}
                                {proj.roleLabel && (
                                  <span className="text-ink-muted">· {proj.roleLabel}</span>
                                )}
                              </div>
                              <div className="flex items-center gap-2">
                                <OrganizationLogo
                                  name={displayClient}
                                  variant="badge"
                                  containerClassName="w-7 h-7 !rounded-md !p-0.5 text-[9px]"
                                />
                                <p className="text-sm font-semibold text-ink group-hover:text-primary-ink transition-colors leading-snug truncate">
                                  {displayClient}
                                </p>
                              </div>
                              <p className="text-xs text-ink-muted leading-snug">
                                {linked ? linked.title : proj.subtitle}
                              </p>
                              {linked?.connectedSystems && linked.connectedSystems.length > 0 && (
                                <p className="font-mono text-[10px] text-ink-faint pt-0.5">
                                  {linked.connectedSystems.join(' ↔ ')}
                                </p>
                              )}
                            </div>
                            <ArrowRight
                              className="w-4 h-4 text-ink-muted group-hover:text-primary-ink group-hover:translate-x-0.5 transition-all shrink-0 mt-1"
                              aria-hidden="true"
                            />
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {/* Systems & Skills */}
              {item.systemsAndSkills.length > 0 && (
                <div className="mt-6 pt-5 border-t border-border-subtle flex flex-wrap gap-2">
                  {item.systemsAndSkills.map((tag) => {
                    const label = cleanSystemLabel(tag, editorialMode);
                    return (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1.5 font-mono text-[11px] px-2.5 py-1 rounded-md bg-surface-muted border border-border-subtle text-ink-secondary"
                      >
                        <TechnologyLogo name={cleanSystemLabel(tag, false)} size="xs" bare />
                        <span>{label}</span>
                      </span>
                    );
                  })}
                </div>
              )}
            </article>
          </motion.div>
        );
      })}
    </div>
  );
}
