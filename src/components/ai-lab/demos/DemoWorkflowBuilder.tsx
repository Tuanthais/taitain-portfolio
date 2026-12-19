import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  CheckCircle2,
  Clock,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  StepForward,
} from 'lucide-react';
import { workflowOrchestrationScenarios } from '../../../data/aiDemos';
import { MOTION_EASE } from '../../motion/MotionPrimitives';
import { TechnologyLogo } from '../../assets/TechnologyLogo';

export function DemoWorkflowBuilder() {
  const reduceMotion = useReducedMotion();
  const [scenarioId, setScenarioId] = useState(workflowOrchestrationScenarios[0].id);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const intervalRef = useRef<number | null>(null);

  const scenario =
    workflowOrchestrationScenarios.find((s) => s.id === scenarioId) ??
    workflowOrchestrationScenarios[0];
  const activeStage = scenario.stages[activeIndex] ?? scenario.stages[0];

  const stopTimer = () => {
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  useEffect(() => {
    if (!isPlaying) {
      stopTimer();
      return;
    }
    if (reduceMotion) {
      setActiveIndex(scenario.stages.length - 1);
      setIsPlaying(false);
      return;
    }
    intervalRef.current = window.setInterval(() => {
      setActiveIndex((prev) => {
        if (prev + 1 >= scenario.stages.length) {
          setIsPlaying(false);
          return scenario.stages.length - 1;
        }
        return prev + 1;
      });
    }, 1050);
    return () => stopTimer();
  }, [isPlaying, reduceMotion, scenario.stages.length]);

  const handleSwitchScenario = (id: string) => {
    setIsPlaying(false);
    stopTimer();
    setScenarioId(id);
    setActiveIndex(0);
  };

  const handleTogglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
    } else {
      if (activeIndex >= scenario.stages.length - 1) setActiveIndex(0);
      setIsPlaying(true);
    }
  };

  const handleNext = () => {
    setIsPlaying(false);
    setActiveIndex((prev) => Math.min(prev + 1, scenario.stages.length - 1));
  };

  const handleReset = () => {
    setIsPlaying(false);
    stopTimer();
    setActiveIndex(0);
  };

  return (
    <div className="space-y-6">
      {/* Header & Scenario Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-pillar-product font-semibold">
            Demo 04 · Predefined Multi-Tool Scenario Explorer
          </p>
          <h3 className="text-title-lg font-bold text-ink mt-0.5">
            AI Workflow Orchestration
          </h3>
          <p className="text-xs sm:text-sm text-ink-muted mt-1">{scenario.disclaimer}</p>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Workflow orchestration scenarios">
          {workflowOrchestrationScenarios.map((s) => {
            const active = s.id === scenarioId;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => handleSwitchScenario(s.id)}
                aria-pressed={active}
                className={`min-h-[38px] px-3.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'border-pillar-product bg-pillar-product/12 text-ink'
                    : 'border-border-subtle bg-surface text-ink-muted hover:text-ink hover:border-border-strong'
                }`}
              >
                {s.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border-subtle bg-surface p-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleTogglePlay}
            className="min-h-[40px] px-4 rounded-xl bg-primary hover:bg-primary-hover text-on-primary text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            {isPlaying ? (
              <>
                <Pause className="w-4 h-4" aria-hidden="true" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4" aria-hidden="true" />
                <span>{activeIndex >= scenario.stages.length - 1 ? 'Replay Steps' : 'Play Steps'}</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={handleNext}
            disabled={activeIndex >= scenario.stages.length - 1}
            className="min-h-[40px] px-3.5 rounded-xl border border-border-subtle bg-surface hover:bg-surface-hover disabled:opacity-45 text-xs sm:text-sm font-semibold text-ink inline-flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <StepForward className="w-4 h-4" aria-hidden="true" />
            <span>Next Stage</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="min-h-[40px] px-3.5 rounded-xl border border-border-subtle bg-surface hover:bg-surface-hover text-xs sm:text-sm font-semibold text-ink inline-flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>

        <span className="font-mono text-xs text-ink-muted tabular-nums">
          Stage {activeIndex + 1} / {scenario.stages.length} · {scenario.subtitle}
        </span>
      </div>

      {/* Stage Nodes Grid */}
      <div
        className={`grid grid-cols-1 sm:grid-cols-2 ${
          scenario.stages.length >= 8 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
        } gap-3`}
        role="tablist"
        aria-label={`${scenario.subtitle} stages`}
      >
        {scenario.stages.map((stage, idx) => {
          const isSelected = idx === activeIndex;
          const isVisited = idx <= activeIndex;
          const isPlanned = stage.status === 'planned';
          const isHuman = stage.status === 'human-gate';
          return (
            <button
              key={stage.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => {
                setIsPlaying(false);
                setActiveIndex(idx);
              }}
              className={`rounded-2xl p-4 text-left border transition-all cursor-pointer flex flex-col justify-between min-h-[112px] ${
                isSelected
                  ? 'bg-surface-elevated border-transparent shadow-md'
                  : isPlanned
                    ? 'bg-surface/75 border-dashed border-border-strong'
                    : isVisited
                      ? 'bg-surface border-border-strong'
                      : 'bg-surface/90 border-border-subtle hover:border-border-strong'
              }`}
              style={
                isSelected
                  ? { boxShadow: `0 0 0 2px ${stage.accentVar}` }
                  : undefined
              }
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span
                  className="font-mono text-[10px] font-bold"
                  style={{ color: stage.accentVar }}
                >
                  STAGE {stage.step}
                </span>
                {isPlanned ? (
                  <span className="inline-flex items-center gap-1 font-mono text-[9.5px] uppercase tracking-wider text-warning font-semibold">
                    <Clock className="w-3 h-3" aria-hidden="true" />
                    Planned
                  </span>
                ) : isHuman ? (
                  <ShieldCheck className="w-3.5 h-3.5 text-success shrink-0" aria-hidden="true" />
                ) : isVisited ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-pillar-ai shrink-0" aria-hidden="true" />
                ) : null}
              </div>
              <div>
                <p className="text-sm font-bold text-ink leading-snug">{stage.title}</p>
                <p className="inline-flex items-center gap-1.5 font-mono text-[10px] text-ink-muted mt-1">
                  <TechnologyLogo name={stage.tool} size="xs" bare />
                  <span>{stage.tool}</span>
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Stage Inspector */}
      <div className="rounded-2xl border border-border-subtle bg-surface p-5 sm:p-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStage.id}
            initial={reduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: MOTION_EASE }}
            className="space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p
                  className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider font-semibold"
                  style={{ color: activeStage.accentVar }}
                >
                  <TechnologyLogo name={activeStage.tool} size="xs" bare />
                  <span>
                    Stage {activeStage.step} · {activeStage.tool}
                    {activeStage.status === 'planned' ? ' · Planned' : ''}
                  </span>
                </p>
                <h4 className="text-base sm:text-lg font-bold text-ink mt-0.5">
                  {activeStage.title}
                </h4>
              </div>
              {activeStage.status === 'planned' && (
                <span className="px-2.5 py-1 rounded-md border border-warning/40 bg-warning/10 font-mono text-[10px] uppercase tracking-wider text-warning font-semibold">
                  Planned — Pending Confirmation
                </span>
              )}
            </div>

            <p className="text-sm text-ink-secondary leading-relaxed">{activeStage.description}</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              <div className="rounded-xl border border-border-subtle bg-surface-muted/50 p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted font-semibold mb-1">
                  Input
                </p>
                <p className="text-xs sm:text-sm text-ink-secondary">{activeStage.input}</p>
              </div>
              <div className="rounded-xl border border-border-subtle bg-surface-muted/50 p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted font-semibold mb-1">
                  Output
                </p>
                <p className="text-xs sm:text-sm text-ink font-medium">{activeStage.output}</p>
              </div>
              <div className="rounded-xl border border-success/35 bg-success/10 p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-success font-semibold mb-1">
                  Validation Activity
                </p>
                <p className="text-xs sm:text-sm text-ink">{activeStage.validation}</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
