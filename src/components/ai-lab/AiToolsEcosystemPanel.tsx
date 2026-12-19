import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ExternalLink, X } from 'lucide-react';
import type { AiApplicationArea, AiToolItem } from '../../types/portfolio';
import { getProjectBySlug } from '../../data/projects';
import { AiToolBadge } from './AiToolBadge';
import { MOTION_EASE, StaggerGroup, StaggerItem } from '../motion/MotionPrimitives';

interface AiToolsEcosystemPanelProps {
  tools: AiToolItem[];
  capabilities: AiApplicationArea[];
}

export function AiToolsEcosystemPanel({ tools, capabilities }: AiToolsEcosystemPanelProps) {
  const reduceMotion = useReducedMotion();
  const [selectedTool, setSelectedTool] = useState<AiToolItem | null>(null);

  useEffect(() => {
    if (!selectedTool) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedTool(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedTool]);

  const relatedCapabilities = (selectedTool?.relatedCapabilityIds ?? [])
    .map((id) => capabilities.find((c) => c.id === id))
    .filter((c): c is AiApplicationArea => Boolean(c));

  const relatedProjects = (selectedTool?.relatedProjectSlugs ?? [])
    .map((slug) => getProjectBySlug(slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <>
      <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {tools.map((tool) => {
          const accent = tool.accentVar || 'var(--pillar-ai)';
          return (
            <StaggerItem key={tool.id}>
              <button
                type="button"
                onClick={() => setSelectedTool(tool)}
                className="w-full h-full surface-card surface-card-interactive rounded-2xl p-6 text-left flex flex-col justify-between cursor-pointer group"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <AiToolBadge
                      name={tool.name}
                      shortLabel={tool.shortLabel}
                      logoSrc={tool.logoSrc}
                      accentVar={accent}
                      size="md"
                    />
                    <span
                      className="font-mono text-[10px] uppercase tracking-wider font-semibold text-right"
                      style={{ color: accent }}
                    >
                      {tool.usageMode === 'hybrid' ? 'Tool & Workflow' : 'Practical Usage'}
                    </span>
                  </div>
                  <h3 className="text-title-md font-bold text-ink">{tool.name}</h3>
                  <p className="font-mono text-[11px] text-ink-muted mt-0.5">{tool.role}</p>
                  <p className="mt-3 text-sm text-ink-secondary leading-relaxed">
                    {tool.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-border-subtle flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono text-[11px] text-ink-muted">{tool.workflowLabel}</span>
                  <span className="font-semibold text-primary-ink inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                    <span>Details</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </button>
            </StaggerItem>
          );
        })}
      </StaggerGroup>

      {/* Accessible Tool Detail Modal */}
      <AnimatePresence>
        {selectedTool && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedTool(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="ai-tool-modal-title"
          >
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.22, ease: MOTION_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[88vh] overflow-y-auto surface-card rounded-3xl p-6 sm:p-8 bg-surface-elevated"
            >
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-border-subtle">
                <div className="flex items-center gap-3.5">
                  <AiToolBadge
                    name={selectedTool.name}
                    shortLabel={selectedTool.shortLabel}
                    logoSrc={selectedTool.logoSrc}
                    accentVar={selectedTool.accentVar}
                    size="lg"
                  />
                  <div>
                    <p
                      className="font-mono text-[10px] uppercase tracking-wider font-semibold"
                      style={{ color: selectedTool.accentVar || 'var(--pillar-ai)' }}
                    >
                      {selectedTool.role}
                    </p>
                    <h3 id="ai-tool-modal-title" className="text-headline-md font-bold text-ink">
                      {selectedTool.name}
                    </h3>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedTool(null)}
                  aria-label="Close tool details"
                  className="w-9 h-9 rounded-lg border border-border-subtle bg-surface hover:bg-surface-hover flex items-center justify-center text-ink-muted hover:text-ink cursor-pointer transition-colors"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-5 space-y-5">
                <p className="text-sm text-ink-secondary leading-relaxed">
                  {selectedTool.description}
                </p>

                {selectedTool.usageNote && (
                  <div className="rounded-xl border border-border-subtle bg-surface-muted/70 px-4 py-3 text-xs text-ink-secondary leading-relaxed">
                    <strong className="text-ink font-semibold">Integration Scope:</strong>{' '}
                    {selectedTool.usageNote}
                  </div>
                )}

                {selectedTool.useCases && selectedTool.useCases.length > 0 && (
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted font-semibold mb-2">
                      Practical Use Cases
                    </p>
                    <ul className="space-y-1.5">
                      {selectedTool.useCases.map((uc) => (
                        <li key={uc} className="text-sm text-ink-secondary flex gap-2 leading-relaxed">
                          <span
                            className="w-1.5 h-1.5 rounded-full mt-2 shrink-0"
                            style={{ backgroundColor: selectedTool.accentVar || 'var(--pillar-ai)' }}
                            aria-hidden="true"
                          />
                          <span>{uc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-border-subtle bg-surface p-4">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted font-semibold mb-2">
                      Typical Inputs
                    </p>
                    <ul className="space-y-1 text-xs text-ink-secondary">
                      {(selectedTool.inputs ?? []).map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-xl border border-border-subtle bg-surface p-4">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted font-semibold mb-2">
                      Typical Outputs
                    </p>
                    <ul className="space-y-1 text-xs text-ink font-medium">
                      {(selectedTool.outputs ?? []).map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {relatedCapabilities.length > 0 && (
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted font-semibold mb-2">
                      Related Capabilities
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {relatedCapabilities.map((cap) => (
                        <span
                          key={cap.id}
                          className="px-2.5 py-1 rounded-md bg-surface-muted border border-border-subtle text-xs text-ink"
                        >
                          {cap.title}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {relatedProjects.length > 0 && (
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted font-semibold mb-2">
                      Related Projects
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {relatedProjects.map((project) => (
                        <Link
                          key={project.slug}
                          to={`/projects/${project.slug}`}
                          onClick={() => setSelectedTool(null)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border-subtle bg-surface hover:border-pillar-ai text-xs font-semibold text-ink transition-colors"
                        >
                          <span>{project.shortTitle || project.title}</span>
                          <ArrowRight className="w-3 h-3 text-pillar-ai" aria-hidden="true" />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {selectedTool.websiteUrl && (
                  <div className="pt-4 border-t border-border-subtle flex items-center justify-between gap-4">
                    <a
                      href={selectedTool.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-ink hover:opacity-80"
                    >
                      <span>Visit Official Website</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setSelectedTool(null)}
                      className="min-h-[38px] px-4 rounded-lg border border-border-subtle bg-surface text-xs font-semibold text-ink hover:bg-surface-hover cursor-pointer transition-colors"
                    >
                      Close
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
