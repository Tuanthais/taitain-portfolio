import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Check, CheckCircle2, Copy, Play, RotateCcw, ShieldAlert } from 'lucide-react';
import { baAnalysisStages, baDemoScenarios } from '../../../data/aiDemos';
import { MOTION_EASE } from '../../motion/MotionPrimitives';

type BaOutputTab =
  | 'summary'
  | 'use-cases'
  | 'business-rules'
  | 'edge-cases'
  | 'acceptance-criteria'
  | 'test-cases';

const OUTPUT_TABS: { id: BaOutputTab; label: string }[] = [
  { id: 'summary', label: 'Requirement Summary' },
  { id: 'use-cases', label: 'Use Cases' },
  { id: 'business-rules', label: 'Business Rules' },
  { id: 'edge-cases', label: 'Edge Cases' },
  { id: 'acceptance-criteria', label: 'Acceptance Criteria' },
  { id: 'test-cases', label: 'Test Cases' },
];

export function DemoBusinessAnalysis() {
  const reduceMotion = useReducedMotion();
  const [scenarioId, setScenarioId] = useState(baDemoScenarios[0].id);
  const [phase, setPhase] = useState<'idle' | 'analyzing' | 'done'>('idle');
  const [completedStages, setCompletedStages] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<BaOutputTab>('summary');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  const scenario = baDemoScenarios.find((s) => s.id === scenarioId) ?? baDemoScenarios[0];

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => () => clearTimer(), []);

  const handleSelectScenario = (id: string) => {
    clearTimer();
    setScenarioId(id);
    setPhase('idle');
    setCompletedStages(0);
    setActiveTab('summary');
    setCopiedKey(null);
  };

  const handleAnalyze = () => {
    clearTimer();
    setCopiedKey(null);
    if (reduceMotion) {
      setCompletedStages(baAnalysisStages.length);
      setPhase('done');
      return;
    }
    setPhase('analyzing');
    setCompletedStages(1);
    let current = 1;
    timerRef.current = window.setInterval(() => {
      current += 1;
      setCompletedStages(current);
      if (current >= baAnalysisStages.length) {
        clearTimer();
        setPhase('done');
      }
    }, 320);
  };

  const handleReset = () => {
    clearTimer();
    setPhase('idle');
    setCompletedStages(0);
    setActiveTab('summary');
    setCopiedKey(null);
  };

  const buildCopyText = (tab: BaOutputTab): string => {
    switch (tab) {
      case 'summary':
        return `${scenario.label} — Requirement Summary\nObjective: ${scenario.summary.objective}\nActors: ${scenario.summary.primaryActors.join(', ')}\nIn Scope:\n${scenario.summary.inScope.map((i) => `- ${i}`).join('\n')}\nOut of Scope:\n${scenario.summary.outOfScope.map((i) => `- ${i}`).join('\n')}`;
      case 'use-cases':
        return scenario.useCases
          .map((u) => `${u.id} | ${u.name} (${u.actor})\nFlow: ${u.flow}`)
          .join('\n\n');
      case 'business-rules':
        return scenario.businessRules
          .map((r) => `${r.id}: ${r.rule}\nRationale: ${r.rationale}`)
          .join('\n\n');
      case 'edge-cases':
        return scenario.edgeCases
          .map((e) => `${e.id}: ${e.scenario}\nHandling: ${e.handling}`)
          .join('\n\n');
      case 'acceptance-criteria':
        return scenario.acceptanceCriteria.map((ac, i) => `${i + 1}. ${ac}`).join('\n');
      case 'test-cases':
        return scenario.testCases
          .map((tc) => `${tc.id} [${tc.type}] ${tc.title} -> Expected: ${tc.expected}`)
          .join('\n');
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildCopyText(activeTab));
      setCopiedKey(activeTab);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      setCopiedKey(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Scenario Picker */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-pillar-ai font-semibold">
            Demo 01 · Deterministic Frontend Simulation
          </p>
          <h3 className="text-title-lg font-bold text-ink mt-0.5">
            AI Business Analysis Assistant
          </h3>
          <p className="text-xs sm:text-sm text-ink-muted mt-1">
            Select a synthetic business scenario to preview deterministic requirement structuring. Does not analyze arbitrary free-text via live AI.
          </p>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Sample requirement scenarios">
          {baDemoScenarios.map((s) => {
            const active = s.id === scenarioId;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => handleSelectScenario(s.id)}
                aria-pressed={active}
                className={`min-h-[38px] px-3.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'border-pillar-ai bg-pillar-ai/12 text-ink'
                    : 'border-border-subtle bg-surface text-ink-muted hover:text-ink hover:border-border-strong'
                }`}
              >
                {s.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Requirement Input Preview + Actions */}
      <div className="rounded-2xl border border-border-subtle bg-surface p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted font-semibold">
            Synthetic Requirement Input · {scenario.domain}
          </span>
          <span className="font-mono text-[10px] text-warning font-semibold">
            Predefined Sample Data
          </span>
        </div>
        <p className="text-sm text-ink leading-relaxed bg-surface-muted/70 border border-border-subtle rounded-xl p-4">
          {scenario.inputRequirement}
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleAnalyze}
              disabled={phase === 'analyzing'}
              className="min-h-[42px] px-4 rounded-xl bg-primary hover:bg-primary-hover disabled:opacity-60 text-on-primary text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer transition-colors"
            >
              <Play className="w-4 h-4" aria-hidden="true" />
              <span>{phase === 'analyzing' ? 'Simulating Analysis...' : phase === 'done' ? 'Re-run Simulation' : 'Analyze Requirement'}</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="min-h-[42px] px-3.5 rounded-xl border border-border-subtle bg-surface hover:bg-surface-hover text-xs sm:text-sm font-semibold text-ink inline-flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-warning/35 bg-warning/10 text-xs font-semibold text-ink">
            <ShieldAlert className="w-3.5 h-3.5 text-warning shrink-0" aria-hidden="true" />
            <span>Human Review Required</span>
          </div>
        </div>
      </div>

      {/* Simulated 6-Stage Progress */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5" aria-live="polite">
        {baAnalysisStages.map((stage, idx) => {
          const isCompleted = completedStages > idx;
          const isCurrent = phase === 'analyzing' && completedStages === idx + 1;
          return (
            <div
              key={stage.id}
              className={`rounded-xl border p-3 transition-colors ${
                isCompleted
                  ? 'border-pillar-ai/45 bg-pillar-ai/8'
                  : 'border-border-subtle bg-surface-muted/40'
              }`}
            >
              <div className="flex items-center justify-between gap-1 mb-1">
                <span className="font-mono text-[10px] font-bold text-ink-muted">
                  0{idx + 1}
                </span>
                {isCompleted ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-pillar-ai shrink-0" aria-hidden="true" />
                ) : (
                  <span
                    className={`w-2 h-2 rounded-full ${isCurrent ? 'bg-pillar-ai' : 'bg-border-strong'}`}
                    aria-hidden="true"
                  />
                )}
              </div>
              <p className="text-[11px] font-semibold text-ink leading-snug">{stage.label}</p>
            </div>
          );
        })}
      </div>

      {/* Structured Output Tabs */}
      <AnimatePresence>
        {phase === 'done' ? (
          <motion.div
            key={`output-${scenario.id}`}
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: MOTION_EASE }}
            className="rounded-2xl border border-border-subtle bg-surface overflow-hidden"
          >
            <div className="px-4 py-3 border-b border-border-subtle bg-surface-muted/60 flex flex-wrap items-center justify-between gap-3">
              <div
                className="flex items-center gap-1 overflow-x-auto no-scrollbar max-w-full"
                role="tablist"
                aria-label="Simulated BA output tabs"
              >
                {OUTPUT_TABS.map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTab(tab.id)}
                      className={`min-h-[34px] px-3 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                        isActive
                          ? 'bg-surface border border-border-strong text-ink shadow-xs'
                          : 'text-ink-muted hover:text-ink'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="min-h-[34px] px-3 rounded-lg border border-border-subtle bg-surface hover:border-pillar-ai text-xs font-semibold text-ink inline-flex items-center gap-1.5 cursor-pointer transition-colors shrink-0"
              >
                {copiedKey === activeTab ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-success" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-ink-muted" aria-hidden="true" />
                    <span>Copy Output</span>
                  </>
                )}
              </button>
            </div>

            <div className="p-5 sm:p-6">
              {activeTab === 'summary' && (
                <div className="space-y-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted font-semibold mb-1">
                      Objective
                    </p>
                    <p className="text-sm text-ink leading-relaxed">{scenario.summary.objective}</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="rounded-xl border border-border-subtle bg-surface-muted/50 p-4">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-pillar-tech font-semibold mb-2">
                        Primary Actors
                      </p>
                      <ul className="space-y-1 text-xs sm:text-sm text-ink">
                        {scenario.summary.primaryActors.map((a) => (
                          <li key={a}>{a}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-xl border border-border-subtle bg-surface-muted/50 p-4">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-success font-semibold mb-2">
                        In Scope
                      </p>
                      <ul className="space-y-1.5 text-xs sm:text-sm text-ink-secondary">
                        {scenario.summary.inScope.map((item) => (
                          <li key={item}>• {item}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-xl border border-border-subtle bg-surface-muted/50 p-4">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted font-semibold mb-2">
                        Out of Scope
                      </p>
                      <ul className="space-y-1.5 text-xs sm:text-sm text-ink-secondary">
                        {scenario.summary.outOfScope.map((item) => (
                          <li key={item}>• {item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'use-cases' && (
                <div className="space-y-3">
                  {scenario.useCases.map((uc) => (
                    <div key={uc.id} className="rounded-xl border border-border-subtle bg-surface-muted/40 p-4">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="font-mono text-xs font-bold text-pillar-ai">{uc.id}</span>
                        <span className="text-sm font-bold text-ink">{uc.name}</span>
                        <span className="font-mono text-[11px] text-ink-muted">· {uc.actor}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">{uc.flow}</p>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'business-rules' && (
                <div className="space-y-3">
                  {scenario.businessRules.map((br) => (
                    <div key={br.id} className="rounded-xl border border-border-subtle bg-surface-muted/40 p-4">
                      <p className="text-sm font-semibold text-ink">
                        <span className="font-mono text-xs font-bold text-pillar-ba mr-2">{br.id}</span>
                        {br.rule}
                      </p>
                      <p className="text-xs text-ink-muted mt-1">{br.rationale}</p>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'edge-cases' && (
                <div className="space-y-3">
                  {scenario.edgeCases.map((ec) => (
                    <div key={ec.id} className="rounded-xl border border-border-subtle bg-surface-muted/40 p-4">
                      <p className="text-sm font-semibold text-ink">
                        <span className="font-mono text-xs font-bold text-pillar-delivery mr-2">{ec.id}</span>
                        {ec.scenario}
                      </p>
                      <p className="text-xs sm:text-sm text-ink-secondary mt-1">
                        <strong className="text-ink">Suggested Handling:</strong> {ec.handling}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'acceptance-criteria' && (
                <ul className="space-y-2.5">
                  {scenario.acceptanceCriteria.map((ac, idx) => (
                    <li
                      key={ac}
                      className="rounded-xl border border-border-subtle bg-surface-muted/40 p-3.5 text-sm text-ink flex items-start gap-2.5"
                    >
                      <span className="font-mono text-xs font-bold text-pillar-product mt-0.5">
                        AC-{String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="leading-relaxed">{ac}</span>
                    </li>
                  ))}
                </ul>
              )}

              {activeTab === 'test-cases' && (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="border-b border-border-subtle font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                        <th className="py-2.5 pr-4">ID</th>
                        <th className="py-2.5 pr-4">Type</th>
                        <th className="py-2.5 pr-4">Scenario</th>
                        <th className="py-2.5">Expected Outcome</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border-subtle">
                      {scenario.testCases.map((tc) => (
                        <tr key={tc.id}>
                          <td className="py-3 pr-4 font-mono text-xs font-bold text-pillar-ai whitespace-nowrap">{tc.id}</td>
                          <td className="py-3 pr-4 font-mono text-xs text-ink-muted whitespace-nowrap">{tc.type}</td>
                          <td className="py-3 pr-4 font-semibold text-ink">{tc.title}</td>
                          <td className="py-3 text-ink-secondary">{tc.expected}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </motion.div>
        ) : phase === 'idle' ? (
          <div className="rounded-2xl border border-dashed border-border-strong bg-surface-muted/35 p-6 text-center text-sm text-ink-muted">
            Click <strong className="text-ink">Analyze Requirement</strong> to run the predefined deterministic simulation for{' '}
            <strong className="text-ink">{scenario.label}</strong>.
          </div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
