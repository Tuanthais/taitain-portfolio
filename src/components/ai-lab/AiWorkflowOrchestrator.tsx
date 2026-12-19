import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import type { AiOrchestrationStep } from '../../types/portfolio';
import { MOTION_EASE } from '../motion/MotionPrimitives';
import { TechnologyLogo } from '../assets/TechnologyLogo';

interface AiWorkflowOrchestratorProps {
  steps: AiOrchestrationStep[];
}

export function AiWorkflowOrchestrator({ steps }: AiWorkflowOrchestratorProps) {
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState<number>(7); // Highlight Human Validation by default
  const activeStep = steps[activeIndex] ?? steps[0];

  return (
    <div className="surface-card rounded-3xl overflow-hidden">
      {/* Header Legend */}
      <div className="px-5 sm:px-6 py-4 border-b border-border-subtle bg-surface-muted/60 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-pillar-ai font-semibold">
            Representative Professional Workflow · Not a Live Connected Automation
          </p>
          <p className="text-xs text-ink-muted mt-0.5">
            Select any of the 9 stages to inspect inputs, processing activity, AI tools, outputs, and validation gates.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] text-ink-muted">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-pillar-ai" aria-hidden="true" />
            <span>AI-assisted Stage</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-success" aria-hidden="true" />
            <span>Mandatory Human Gate</span>
          </span>
        </div>
      </div>

      {/* Node Canvas */}
      <div className="relative p-5 sm:p-7 dot-grid-bg">
        {/* Desktop subtle animated connecting path behind 3x3 grid */}
        <svg
          viewBox="0 0 900 320"
          preserveAspectRatio="none"
          className="hidden lg:block pointer-events-none absolute inset-x-10 inset-y-9 w-[calc(100%-5rem)] h-[calc(100%-4.5rem)] opacity-70"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="orchPathGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--pillar-tech)" />
              <stop offset="50%" stopColor="var(--pillar-ai)" />
              <stop offset="100%" stopColor="var(--success)" />
            </linearGradient>
          </defs>
          {/* Row 1 left -> right, curve down, Row 2 left -> right, curve down, Row 3 left -> right */}
          <path
            d="M 150 52 L 750 52 C 865 52, 865 160, 750 160 L 150 160 C 35 160, 35 268, 150 268 L 750 268"
            fill="none"
            stroke="url(#orchPathGrad)"
            strokeWidth="2.2"
            className={reduceMotion ? '' : 'flow-line-animated'}
          />
        </svg>

        {/* Responsive 3x3 Node Grid (Mobile vertical stack) */}
        <div
          className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          role="tablist"
          aria-label="9-stage AI workflow orchestration"
        >
          {steps.map((s, idx) => {
            // Visually snake row 2 on desktop to follow SVG connector path? Better to keep reading order clear (1-9 left-to-right)!
            const isActive = idx === activeIndex;
            const accent = s.accentVar || 'var(--pillar-ai)';
            const isHuman = s.variant === 'human';
            return (
              <button
                key={s.id || s.step}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`relative rounded-2xl p-4 sm:p-5 text-left border transition-all duration-200 cursor-pointer flex flex-col justify-between min-h-[118px] ${
                  isActive
                    ? 'bg-surface-elevated border-transparent shadow-lg'
                    : 'bg-surface/95 border-border-subtle hover:border-border-strong'
                }`}
                style={
                  isActive
                    ? { boxShadow: `0 0 0 2px ${accent}, 0 12px 24px -14px ${accent}` }
                    : undefined
                }
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span
                    className="font-mono text-[11px] font-bold tracking-wider"
                    style={{ color: accent }}
                  >
                    STAGE {s.step}
                  </span>
                  {isHuman ? (
                    <ShieldCheck className="w-4 h-4 text-success shrink-0" aria-hidden="true" />
                  ) : (
                    <ArrowRight className="w-3.5 h-3.5 text-ink-faint shrink-0" aria-hidden="true" />
                  )}
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-ink leading-snug">
                    {s.title}
                  </h3>
                  <p className="font-mono text-[10px] text-ink-muted mt-1">
                    {s.toolLabel || (s.tools ? s.tools.join(' · ') : 'Structured Stage')}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Node Inspector Panel */}
      {activeStep && (
        <div className="border-t border-border-subtle bg-surface-elevated p-5 sm:p-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep.id || activeStep.step}
              initial={reduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -5 }}
              transition={{ duration: 0.2, ease: MOTION_EASE }}
              className="space-y-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p
                    className="font-mono text-[11px] uppercase tracking-[0.12em] font-semibold"
                    style={{ color: activeStep.accentVar || 'var(--pillar-ai)' }}
                  >
                    Stage {activeStep.step} · {activeStep.title}
                  </p>
                  <p className="mt-1 text-sm text-ink-secondary leading-relaxed max-w-3xl">
                    {activeStep.detail}
                  </p>
                </div>
                {activeStep.tools && activeStep.tools.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {activeStep.tools.map((tool) => (
                      <span
                        key={tool}
                        className="inline-flex items-center gap-1.5 font-mono text-[11px] px-2.5 py-1 rounded-md border border-border-subtle bg-surface-muted text-ink"
                      >
                        <TechnologyLogo name={tool} size="xs" bare />
                        <span>{tool}</span>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
                <div className="rounded-xl border border-border-subtle bg-surface p-4">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted font-semibold mb-1">
                    Input
                  </p>
                  <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                    {activeStep.input}
                  </p>
                </div>
                <div className="rounded-xl border border-border-subtle bg-surface p-4">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted font-semibold mb-1">
                    Processing Activity
                  </p>
                  <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                    {activeStep.processing}
                  </p>
                </div>
                <div className="rounded-xl border border-border-subtle bg-surface p-4">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted font-semibold mb-1">
                    Output
                  </p>
                  <p className="text-xs sm:text-sm text-ink font-medium leading-relaxed">
                    {activeStep.output}
                  </p>
                </div>
                <div className="rounded-xl border border-success/35 bg-success/10 p-4">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-success font-semibold mb-1 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Human Validation</span>
                  </p>
                  <p className="text-xs sm:text-sm text-ink leading-relaxed">
                    {activeStep.humanValidation}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
