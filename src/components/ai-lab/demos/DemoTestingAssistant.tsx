import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  Pause,
  Play,
  RotateCcw,
  StepForward,
  Terminal,
  XCircle,
} from 'lucide-react';
import { simulatedTestReport, testingWorkflowNodes } from '../../../data/aiDemos';
import { MOTION_EASE } from '../../motion/MotionPrimitives';

export function DemoTestingAssistant() {
  const reduceMotion = useReducedMotion();
  const [currentStep, setCurrentStep] = useState<number>(0); // 0 = idle, 1..7 = executed
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const intervalRef = useRef<number | null>(null);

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
      setCurrentStep(testingWorkflowNodes.length);
      setSelectedIndex(testingWorkflowNodes.length - 1);
      setIsPlaying(false);
      return;
    }
    intervalRef.current = window.setInterval(() => {
      setCurrentStep((prev) => {
        const next = prev + 1;
        if (next >= testingWorkflowNodes.length) {
          setIsPlaying(false);
          setSelectedIndex(testingWorkflowNodes.length - 1);
          return testingWorkflowNodes.length;
        }
        setSelectedIndex(next - 1);
        return next;
      });
    }, 950);
    return () => stopTimer();
  }, [isPlaying, reduceMotion]);

  const handleStartOrResume = () => {
    if (currentStep >= testingWorkflowNodes.length) {
      setCurrentStep(1);
      setSelectedIndex(0);
    } else if (currentStep === 0) {
      setCurrentStep(1);
      setSelectedIndex(0);
    }
    setIsPlaying(true);
  };

  const handlePause = () => setIsPlaying(false);

  const handleNextStep = () => {
    setIsPlaying(false);
    setCurrentStep((prev) => {
      const next = Math.min(prev + 1, testingWorkflowNodes.length);
      setSelectedIndex(Math.max(0, next - 1));
      return next;
    });
  };

  const handleReset = () => {
    setIsPlaying(false);
    stopTimer();
    setCurrentStep(0);
    setSelectedIndex(0);
  };

  const activeNode = testingWorkflowNodes[selectedIndex] ?? testingWorkflowNodes[0];
  const executedLogs = testingWorkflowNodes
    .slice(0, currentStep)
    .flatMap((node) => node.logs.map((line) => ({ step: node.step, line })));
  const showReport = currentStep >= testingWorkflowNodes.length;

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-pillar-delivery font-semibold">
            Demo 02 · Simulated n8n-Inspired Workflow
          </p>
          <h3 className="text-title-lg font-bold text-ink mt-0.5">
            AI Testing Assistant with n8n
          </h3>
          <p className="text-xs sm:text-sm text-ink-muted mt-1">
            Interactive workflow simulation only — does not execute browser automation, call n8n webhooks, or test external systems.
          </p>
        </div>

        <Link
          to="/projects/ai-testing-assistant"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-pillar-ai hover:opacity-80 shrink-0"
        >
          <span>View AI Testing Assistant Case Study</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>

      {/* Playback Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border-subtle bg-surface p-4">
        <div className="flex flex-wrap items-center gap-2">
          {isPlaying ? (
            <button
              type="button"
              onClick={handlePause}
              className="min-h-[40px] px-4 rounded-xl bg-primary hover:bg-primary-hover text-on-primary text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <Pause className="w-4 h-4" aria-hidden="true" />
              <span>Pause</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleStartOrResume}
              className="min-h-[40px] px-4 rounded-xl bg-primary hover:bg-primary-hover text-on-primary text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <Play className="w-4 h-4" aria-hidden="true" />
              <span>
                {currentStep === 0 || currentStep >= testingWorkflowNodes.length
                  ? 'Start Simulation'
                  : 'Resume'}
              </span>
            </button>
          )}
          <button
            type="button"
            onClick={handleNextStep}
            disabled={currentStep >= testingWorkflowNodes.length}
            className="min-h-[40px] px-3.5 rounded-xl border border-border-subtle bg-surface hover:bg-surface-hover disabled:opacity-45 text-xs sm:text-sm font-semibold text-ink inline-flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <StepForward className="w-4 h-4" aria-hidden="true" />
            <span>Next Step</span>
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
          Stage {currentStep} / {testingWorkflowNodes.length} · Simulated
        </span>
      </div>

      {/* n8n-Inspired Node Pipeline */}
      <div className="rounded-2xl border border-border-subtle bg-surface-muted/45 dot-grid-bg p-4 sm:p-5 overflow-x-auto">
        <div className="flex flex-col md:flex-row md:items-stretch gap-3 md:min-w-[820px]">
          {testingWorkflowNodes.map((node, idx) => {
            const isCompleted = currentStep > idx;
            const isCurrent = currentStep === idx + 1;
            const isSelected = selectedIndex === idx;
            return (
              <div key={node.id} className="flex md:flex-1 items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className={`flex-1 w-full rounded-xl p-3.5 text-left border transition-all cursor-pointer min-h-[104px] flex flex-col justify-between ${
                    isSelected
                      ? 'bg-surface-elevated border-transparent shadow-md'
                      : isCompleted
                        ? 'bg-surface border-border-strong'
                        : 'bg-surface/85 border-border-subtle hover:border-border-strong'
                  }`}
                  style={
                    isSelected
                      ? { boxShadow: `0 0 0 2px ${node.accentVar}` }
                      : isCurrent
                        ? { borderColor: node.accentVar }
                        : undefined
                  }
                >
                  <div className="flex items-center justify-between gap-1.5 mb-2">
                    <span
                      className="font-mono text-[10px] font-bold"
                      style={{ color: node.accentVar }}
                    >
                      {node.step}
                    </span>
                    {isCompleted ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-success shrink-0" aria-hidden="true" />
                    ) : (
                      <span
                        className="w-2 h-2 rounded-full bg-border-strong"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-ink leading-snug">{node.title}</p>
                    <p className="font-mono text-[9.5px] text-ink-muted mt-1 leading-tight">
                      {node.nodeType}
                    </p>
                  </div>
                </button>
                {idx < testingWorkflowNodes.length - 1 && (
                  <div
                    className="hidden md:block w-3 h-[2px] shrink-0 transition-colors"
                    style={{
                      backgroundColor: isCompleted ? node.accentVar : 'var(--border-strong)',
                    }}
                    aria-hidden="true"
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Node Preview & Terminal Logs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 rounded-2xl border border-border-subtle bg-surface p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p
                className="font-mono text-[10px] uppercase tracking-wider font-semibold"
                style={{ color: activeNode.accentVar }}
              >
                Node {activeNode.step} · {activeNode.nodeType}
              </p>
              <h4 className="text-base font-bold text-ink mt-0.5">{activeNode.title}</h4>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
            {activeNode.summary}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-xl border border-border-subtle bg-surface-muted/60 p-3.5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted font-semibold mb-1">
                Input Preview (Synthetic)
              </p>
              <p className="font-mono text-[11px] text-ink leading-relaxed break-words">
                {activeNode.inputPreview}
              </p>
            </div>
            <div className="rounded-xl border border-border-subtle bg-surface-muted/60 p-3.5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted font-semibold mb-1">
                Output Preview (Simulated)
              </p>
              <p className="font-mono text-[11px] text-ink leading-relaxed break-words">
                {activeNode.outputPreview}
              </p>
            </div>
          </div>
        </div>

        {/* Simulated Execution Console */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-700/60 bg-slate-950 text-slate-200 p-4 flex flex-col">
          <div className="flex items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-slate-800">
            <span className="font-mono text-[10px] uppercase tracking-wider text-cyan-300 inline-flex items-center gap-1.5 font-semibold">
              <Terminal className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Simulated Execution Log</span>
            </span>
            <span className="font-mono text-[10px] text-slate-400">Local Only</span>
          </div>
          <div className="font-mono text-[11px] leading-relaxed space-y-1.5 max-h-[210px] overflow-y-auto" aria-live="polite">
            {executedLogs.length === 0 ? (
              <p className="text-slate-400">
                Ready. Press Start Simulation or Next Step to emit sample workflow logs.
              </p>
            ) : (
              executedLogs.map((entry, idx) => (
                <p key={`${entry.step}-${idx}`} className="text-slate-200">
                  <span className="text-cyan-400 mr-1.5">#{entry.step}</span>
                  {entry.line}
                </p>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Final Simulated Test Report */}
      <AnimatePresence>
        {showReport && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: MOTION_EASE }}
            className="rounded-2xl border border-pillar-ai/40 bg-surface overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-border-subtle bg-pillar-ai/8 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-pillar-ai font-semibold">
                  Sample Test Report · Synthetic Data Only
                </p>
                <p className="text-xs text-ink-secondary mt-0.5">{simulatedTestReport.summaryNote}</p>
              </div>
              <div className="flex items-center gap-4 font-mono text-xs tabular-nums">
                <span className="text-ink font-bold">Total: {simulatedTestReport.total}</span>
                <span className="text-success font-bold">Passed: {simulatedTestReport.passed}</span>
                <span className="text-warning font-bold">Failed: {simulatedTestReport.failed}</span>
              </div>
            </div>

            <div className="overflow-x-auto p-4 sm:p-5">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-border-subtle font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                    <th className="py-2 pr-3">ID</th>
                    <th className="py-2 pr-3">Case</th>
                    <th className="py-2 pr-3">Status</th>
                    <th className="py-2 pr-3">Expected Result</th>
                    <th className="py-2">Simulated Actual</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-subtle">
                  {simulatedTestReport.findings.map((f) => (
                    <tr key={f.id}>
                      <td className="py-3 pr-3 font-mono text-xs font-bold text-ink whitespace-nowrap">{f.id}</td>
                      <td className="py-3 pr-3">
                        <p className="font-semibold text-ink">{f.caseName}</p>
                        <p className="text-xs text-ink-muted mt-0.5">{f.note}</p>
                      </td>
                      <td className="py-3 pr-3 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1 font-mono text-xs font-semibold ${
                            f.status === 'Passed' ? 'text-success' : 'text-warning'
                          }`}
                        >
                          {f.status === 'Passed' ? (
                            <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          ) : (
                            <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          )}
                          {f.status}
                        </span>
                      </td>
                      <td className="py-3 pr-3 text-ink-secondary">{f.expected}</td>
                      <td className="py-3 text-ink-secondary">{f.actual}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
