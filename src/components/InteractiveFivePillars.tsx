import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import type { CapabilityPillar } from '../types/portfolio';
import { getPillarAccentById } from '../lib/accents';
import { getProjectBySlug } from '../data/projects';
import { siteConfig } from '../data/profile';
import { getDisplayClientName } from '../lib/contentIntegrity';
import { Icon } from './Icon';
import { MOTION_EASE } from './motion/MotionPrimitives';

interface InteractiveFivePillarsProps {
  pillars: CapabilityPillar[];
}

/** Coordinates on a 480x420 viewBox around center (240, 210) */
const nodePositions = [
  { x: 240, y: 54 },   // Top — Technology
  { x: 404, y: 158 },  // Top-right — Business
  { x: 344, y: 346 },  // Bottom-right — Product
  { x: 136, y: 346 },  // Bottom-left — Delivery
  { x: 76, y: 158 },   // Top-left — AI & Automation
];

export function InteractiveFivePillars({ pillars }: InteractiveFivePillarsProps) {
  const [selectedId, setSelectedId] = useState<string>(pillars[0]?.id || 'technology');
  const editorialMode = siteConfig.caseStudyEditorialMode;

  const activePillar = useMemo(
    () => pillars.find((p) => p.id === selectedId) || pillars[0],
    [pillars, selectedId]
  );

  const activeAccent = activePillar ? getPillarAccentById(activePillar.id) : getPillarAccentById('tech');

  const relatedProjects = useMemo(() => {
    if (!activePillar?.relatedProjectSlugs) return [];
    return activePillar.relatedProjectSlugs
      .map((slug) => getProjectBySlug(slug))
      .filter((p): p is NonNullable<typeof p> => Boolean(p));
  }, [activePillar]);

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedId(pillars[(idx + 1) % pillars.length].id);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedId(pillars[(idx - 1 + pillars.length) % pillars.length].id);
    }
  };

  if (!activePillar) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
      {/* Desktop Interactive Hub Diagram */}
      <div className="hidden lg:block lg:col-span-6">
        <div
          className="relative surface-card rounded-3xl p-4 overflow-hidden"
          role="tablist"
          aria-label="Interactive five professional pillars"
        >
          <div className="pointer-events-none absolute inset-0 dot-grid-bg opacity-45" aria-hidden="true" />
          <div className="relative aspect-[480/420] w-full max-w-[520px] mx-auto">
            {/* SVG Connector Lines */}
            <svg
              viewBox="0 0 480 420"
              className="absolute inset-0 w-full h-full pointer-events-none"
              aria-hidden="true"
            >
              <circle
                cx="240"
                cy="210"
                r="148"
                fill="none"
                stroke="var(--border-subtle)"
                strokeWidth="1"
                strokeDasharray="4 6"
              />
              {pillars.slice(0, 5).map((pillar, idx) => {
                const pos = nodePositions[idx];
                const accent = getPillarAccentById(pillar.id);
                const isSelected = pillar.id === activePillar.id;
                return (
                  <line
                    key={pillar.id}
                    x1="240"
                    y1="210"
                    x2={pos.x}
                    y2={pos.y}
                    stroke={isSelected ? accent.hexVar : 'var(--border-strong)'}
                    strokeWidth={isSelected ? 2.5 : 1.25}
                    strokeOpacity={isSelected ? 0.95 : 0.45}
                  />
                );
              })}
            </svg>

            {/* Center TAITAIN. Hub */}
            <div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28 rounded-full border-2 bg-surface shadow-xl flex flex-col items-center justify-center text-center transition-colors duration-300"
              style={{ borderColor: activeAccent.hexVar }}
            >
              <span className="text-base font-extrabold tracking-tight text-ink">
                TAITAIN<span className="text-primary">.</span>
              </span>
              <span className="font-mono text-[10px] text-ink-muted mt-0.5">5 Pillars</span>
            </div>

            {/* Five Interactive Pillar Nodes */}
            {pillars.slice(0, 5).map((pillar, idx) => {
              const pos = nodePositions[idx];
              const accent = getPillarAccentById(pillar.id);
              const isSelected = pillar.id === activePillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`pillar-panel-${pillar.id}`}
                  onClick={() => setSelectedId(pillar.id)}
                  onMouseEnter={() => setSelectedId(pillar.id)}
                  onFocus={() => setSelectedId(pillar.id)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  style={{
                    left: `${(pos.x / 480) * 100}%`,
                    top: `${(pos.y / 420) * 100}%`,
                    borderColor: isSelected ? accent.hexVar : 'var(--border-subtle)',
                    boxShadow: isSelected
                      ? `0 0 0 4px color-mix(in srgb, ${accent.hexVar} 18%, transparent)`
                      : undefined,
                  }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 w-[134px] rounded-2xl border bg-surface px-3 py-2.5 text-center shadow-sm transition-all duration-200 hover:scale-[1.03] focus:outline-none cursor-pointer"
                >
                  <div
                    className="w-8 h-8 rounded-lg mx-auto mb-1.5 flex items-center justify-center"
                    style={{
                      backgroundColor: `color-mix(in srgb, ${accent.hexVar} 15%, transparent)`,
                      color: accent.hexVar,
                    }}
                  >
                    <Icon name={pillar.icon} className="w-4 h-4" />
                  </div>
                  <span className="block text-xs font-semibold text-ink leading-tight">
                    {pillar.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Tablet / Mobile Fallback Selector */}
      <div className="lg:hidden flex flex-wrap gap-2" role="tablist" aria-label="Select capability pillar">
        {pillars.map((pillar, idx) => {
          const accent = getPillarAccentById(pillar.id);
          const isSelected = pillar.id === activePillar.id;
          return (
            <button
              key={pillar.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`pillar-panel-${pillar.id}`}
              onClick={() => setSelectedId(pillar.id)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={`min-h-[42px] px-3.5 rounded-xl border text-xs sm:text-sm font-medium inline-flex items-center gap-2 transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-surface text-ink font-semibold shadow-sm'
                  : 'bg-surface-muted border-border-subtle text-ink-muted hover:text-ink'
              }`}
              style={isSelected ? { borderColor: accent.hexVar } : undefined}
            >
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: accent.hexVar }}
                aria-hidden="true"
              />
              <span>{pillar.label}</span>
            </button>
          );
        })}
      </div>

      {/* Active Pillar Detail Panel */}
      <div className="lg:col-span-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePillar.id}
            id={`pillar-panel-${activePillar.id}`}
            role="tabpanel"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: MOTION_EASE }}
            className="surface-card rounded-3xl p-6 sm:p-8 relative overflow-hidden"
          >
            <div
              className="pointer-events-none absolute top-0 inset-x-0 h-[3px]"
              style={{ backgroundColor: activeAccent.hexVar }}
              aria-hidden="true"
            />
            <div className="flex items-center gap-3.5 mb-4">
              <div
                className="w-11 h-11 rounded-xl border border-border-subtle flex items-center justify-center shrink-0"
                style={{
                  backgroundColor: `color-mix(in srgb, ${activeAccent.hexVar} 14%, transparent)`,
                  color: activeAccent.hexVar,
                }}
              >
                <Icon name={activePillar.icon} className="w-5 h-5" />
              </div>
              <div>
                <p
                  className="font-mono text-xs font-semibold"
                  style={{ color: activeAccent.hexVar }}
                >
                  {activePillar.label}
                </p>
                <h3 className="text-title-lg sm:text-headline-md font-bold text-ink leading-snug">
                  {activePillar.title}
                </h3>
              </div>
            </div>

            {activePillar.description && (
              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                {activePillar.description}
              </p>
            )}

            {/* Skills */}
            <div className="mt-6">
              <p className="font-mono text-[11px] text-ink-muted mb-2.5">Relevant Capabilities</p>
              <div className="flex flex-wrap gap-2">
                {activePillar.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-md bg-surface-muted border border-border-subtle text-xs text-ink-secondary"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Deliverables */}
            {activePillar.deliverables && activePillar.deliverables.length > 0 && (
              <div className="mt-5 pt-4 border-t border-border-subtle">
                <p className="font-mono text-[11px] text-ink-muted mb-2">
                  Representative Deliverables
                </p>
                <p className="text-xs sm:text-sm text-ink-secondary">
                  {activePillar.deliverables.join(' · ')}
                </p>
              </div>
            )}

            {/* Related Projects */}
            {relatedProjects.length > 0 && (
              <div className="mt-5 pt-4 border-t border-border-subtle">
                <p className="font-mono text-[11px] text-ink-muted mb-2.5">Related Case Studies</p>
                <div className="flex flex-col gap-2">
                  {relatedProjects.map((project) => (
                    <Link
                      key={project.slug}
                      to={`/projects/${project.slug}`}
                      className="group flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border border-border-subtle bg-surface-muted/70 hover:border-primary/50 transition-colors"
                    >
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm font-semibold text-ink truncate group-hover:text-primary-ink transition-colors">
                          {getDisplayClientName(project, editorialMode)} — {project.title}
                        </p>
                        <p className="text-[11px] text-ink-muted truncate">{project.role}</p>
                      </div>
                      <ArrowRight
                        className="w-4 h-4 text-ink-muted group-hover:text-primary-ink group-hover:translate-x-0.5 transition-all shrink-0"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
