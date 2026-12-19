import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Play } from 'lucide-react';
import type { AiApplicationArea, AiDemoId } from '../../types/portfolio';
import { getProjectBySlug } from '../../data/projects';
import { Icon } from '../Icon';
import { MOTION_EASE, Reveal } from '../motion/MotionPrimitives';
import { TechnologyLogo } from '../assets/TechnologyLogo';

interface AiCapabilityBentoProps {
  areas: AiApplicationArea[];
  onLaunchDemo: (demoId: AiDemoId) => void;
}

const demoLabels: Record<AiDemoId, string> = {
  'ba-assistant': 'Try BA Assistant Demo',
  'testing-assistant': 'Try n8n Testing Demo',
  'erp-knowledge': 'Try ERP Assistant Demo',
  'workflow-orchestration': 'Explore Workflow Demo',
};

export function AiCapabilityBento({ areas, onLaunchDemo }: AiCapabilityBentoProps) {
  const reduceMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState<string>(areas[0]?.id ?? '');
  const active = areas.find((a) => a.id === selectedId) ?? areas[0];

  const relatedProjects = (active?.relatedProjectSlugs ?? [])
    .map((slug) => getProjectBySlug(slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="space-y-6">
      {/* Interactive Bento Grid */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        role="tablist"
        aria-label="AI-powered professional capabilities"
      >
        {areas.map((area, idx) => {
          const isSelected = area.id === selectedId;
          const accent = area.accentVar || 'var(--pillar-ai)';
          // Give subtle bento rhythm on large screens for items 0 and 6 (keeps 4-column balance across 2 rows of 10? No, 8 items -> uniform balanced 4x2 with subtle featured top border and active focus, or 12-col bento!)
          const isWide = idx === 3 || idx === 4;
          return (
            <button
              key={area.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls="capability-detail-panel"
              onClick={() => setSelectedId(area.id)}
              className={`group relative rounded-2xl p-5 text-left border transition-all duration-200 cursor-pointer flex flex-col justify-between min-h-[146px] ${
                isWide ? 'lg:col-span-2' : 'lg:col-span-1'
              } ${
                isSelected
                  ? 'bg-surface-elevated border-transparent shadow-md'
                  : 'bg-surface border-border-subtle hover:border-border-strong'
              }`}
              style={
                isSelected
                  ? {
                      boxShadow: `0 0 0 1.5px ${accent}, 0 12px 26px -14px ${accent}`,
                    }
                  : undefined
              }
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3.5">
                  <div
                    className="w-9 h-9 rounded-xl border border-border-subtle flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: `color-mix(in srgb, ${accent} 13%, transparent)`,
                      color: accent,
                    }}
                  >
                    <Icon name={area.icon} className="w-4 h-4" />
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-ink-faint text-right">
                    {area.tag}
                  </span>
                </div>
                <h3 className="text-sm sm:text-base font-bold text-ink leading-snug">
                  {area.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-ink-secondary leading-relaxed">
                  {area.description}
                </p>
              </div>
              <span
                className="mt-4 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider font-semibold"
                style={{ color: isSelected ? accent : 'var(--ink-muted)' }}
              >
                <span>{isSelected ? 'Viewing Details' : 'Inspect Details'}</span>
                <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </button>
          );
        })}
      </div>

      {/* Expandable Inline Detail Panel */}
      {active && (
        <Reveal>
          <div
            id="capability-detail-panel"
            role="tabpanel"
            aria-label={`${active.title} details`}
            className="surface-card rounded-3xl overflow-hidden"
          >
            <div
              className="h-[3px] w-full"
              style={{ backgroundColor: active.accentVar || 'var(--pillar-ai)' }}
              aria-hidden="true"
            />
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: MOTION_EASE }}
                className="p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-border-subtle">
                  <div className="flex items-start gap-3.5 max-w-2xl">
                    <div
                      className="w-11 h-11 rounded-xl border border-border-subtle flex items-center justify-center shrink-0 mt-0.5"
                      style={{
                        backgroundColor: `color-mix(in srgb, ${active.accentVar || 'var(--pillar-ai)'} 14%, transparent)`,
                        color: active.accentVar || 'var(--pillar-ai)',
                      }}
                    >
                      <Icon name={active.icon} className="w-5 h-5" />
                    </div>
                    <div>
                      <p
                        className="font-mono text-[10px] uppercase tracking-[0.12em] font-semibold"
                        style={{ color: active.accentVar || 'var(--pillar-ai)' }}
                      >
                        {active.tag}
                      </p>
                      <h3 className="text-title-lg sm:text-headline-md font-bold text-ink mt-0.5">
                        {active.title}
                      </h3>
                      <p className="text-sm text-ink-secondary leading-relaxed mt-1.5">
                        {active.description}
                      </p>
                    </div>
                  </div>
                  {active.demoId && (
                    <button
                      type="button"
                      onClick={() => onLaunchDemo(active.demoId!)}
                      className="min-h-[42px] px-4 rounded-xl bg-primary hover:bg-primary-hover text-on-primary text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer transition-colors shrink-0"
                    >
                      <Play className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{demoLabels[active.demoId]}</span>
                    </button>
                  )}
                </div>

                {/* Details Grid */}
                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted font-semibold mb-2.5">
                      Representative Use Cases
                    </p>
                    <ul className="space-y-2">
                      {(active.useCases ?? []).map((uc) => (
                        <li key={uc} className="text-xs sm:text-sm text-ink-secondary leading-relaxed flex gap-2">
                          <span
                            className="w-1.5 h-1.5 rounded-full mt-2 shrink-0"
                            style={{ backgroundColor: active.accentVar || 'var(--pillar-ai)' }}
                            aria-hidden="true"
                          />
                          <span>{uc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted font-semibold mb-2.5">
                      Typical Inputs
                    </p>
                    <ul className="space-y-2">
                      {(active.inputs ?? []).map((inp) => (
                        <li key={inp} className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                          {inp}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted font-semibold mb-2.5">
                      Typical Outputs
                    </p>
                    <ul className="space-y-2">
                      {(active.outputs ?? []).map((out) => (
                        <li key={out} className="text-xs sm:text-sm text-ink leading-relaxed font-medium">
                          {out}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted font-semibold mb-2">
                        Deliverables
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {(active.deliverables ?? []).map((del) => (
                          <span
                            key={del}
                            className="px-2.5 py-1 rounded-md bg-surface-muted border border-border-subtle text-xs text-ink-secondary"
                          >
                            {del}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted font-semibold mb-2">
                        Relevant Tools
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {(active.tools ?? []).map((tool) => (
                          <span
                            key={tool}
                            className="inline-flex items-center gap-1.5 font-mono text-[11px] px-2.5 py-1 rounded-md border border-border-subtle bg-surface text-ink"
                          >
                            <TechnologyLogo name={tool} size="xs" bare />
                            <span>{tool}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Related Case Studies */}
                {relatedProjects.length > 0 && (
                  <div className="mt-6 pt-5 border-t border-border-subtle flex flex-wrap items-center gap-3">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted font-semibold">
                      Related Case Studies:
                    </span>
                    {relatedProjects.map((project) => (
                      <Link
                        key={project.slug}
                        to={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border-subtle bg-surface-muted/70 hover:border-pillar-ai text-xs font-semibold text-ink transition-colors"
                      >
                        <span>{project.shortTitle || project.title}</span>
                        <ArrowRight className="w-3 h-3 text-pillar-ai" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      )}
    </div>
  );
}
