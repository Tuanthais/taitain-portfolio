import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Bot, Bug, ClipboardCheck, Info, Workflow } from 'lucide-react';
import type { AiDemoId } from '../../types/portfolio';
import { DemoBusinessAnalysis } from './demos/DemoBusinessAnalysis';
import { DemoTestingAssistant } from './demos/DemoTestingAssistant';
import { DemoErpKnowledge } from './demos/DemoErpKnowledge';
import { DemoWorkflowBuilder } from './demos/DemoWorkflowBuilder';
import { MOTION_EASE } from '../motion/MotionPrimitives';

interface AiPlaygroundSectionProps {
  activeDemo: AiDemoId;
  onChangeDemo: (demo: AiDemoId) => void;
}

const PLAYGROUND_TABS: {
  id: AiDemoId;
  label: string;
  shortLabel: string;
  icon: typeof ClipboardCheck;
  accentVar: string;
}[] = [
  {
    id: 'ba-assistant',
    label: 'AI Business Analysis Assistant',
    shortLabel: '01 · BA Assistant',
    icon: ClipboardCheck,
    accentVar: 'var(--pillar-ai)',
  },
  {
    id: 'testing-assistant',
    label: 'AI Testing Assistant (n8n)',
    shortLabel: '02 · n8n Testing',
    icon: Bug,
    accentVar: 'var(--pillar-delivery)',
  },
  {
    id: 'erp-knowledge',
    label: 'ERP AI Knowledge Assistant',
    shortLabel: '03 · ERP Chat',
    icon: Bot,
    accentVar: 'var(--pillar-tech)',
  },
  {
    id: 'workflow-orchestration',
    label: 'AI Workflow Orchestration',
    shortLabel: '04 · Workflows',
    icon: Workflow,
    accentVar: 'var(--pillar-product)',
  },
];

export function AiPlaygroundSection({ activeDemo, onChangeDemo }: AiPlaygroundSectionProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="space-y-6">
      {/* Always-Visible Simulation Transparency Banner */}
      <div className="rounded-2xl border border-pillar-ai/35 bg-pillar-ai/8 px-4 py-3.5 sm:px-5 flex items-start gap-3">
        <Info className="w-4 h-4 text-pillar-ai shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-xs sm:text-sm text-ink leading-relaxed">
          <strong className="font-bold">Interactive Simulation Notice:</strong> All four demonstrations below run completely in your browser using predefined, deterministic, synthetic sample data. No live AI APIs, external webhooks, API keys, or confidential business documents are used.
        </p>
      </div>

      {/* Segmented Demo Tabs */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
        role="tablist"
        aria-label="Interactive AI playground modules"
      >
        {PLAYGROUND_TABS.map((tab) => {
          const TabIcon = tab.icon;
          const isActive = activeDemo === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls="ai-playground-panel"
              onClick={() => onChangeDemo(tab.id)}
              className={`rounded-2xl border p-4 text-left transition-all cursor-pointer flex items-center gap-3 ${
                isActive
                  ? 'bg-surface-elevated border-transparent shadow-md'
                  : 'bg-surface border-border-subtle hover:border-border-strong'
              }`}
              style={
                isActive
                  ? { boxShadow: `0 0 0 2px ${tab.accentVar}` }
                  : undefined
              }
            >
              <div
                className="w-9 h-9 rounded-xl border border-border-subtle flex items-center justify-center shrink-0"
                style={{
                  backgroundColor: `color-mix(in srgb, ${tab.accentVar} 14%, transparent)`,
                  color: tab.accentVar,
                }}
              >
                <TabIcon className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p
                  className="font-mono text-[10px] uppercase tracking-wider font-semibold"
                  style={{ color: isActive ? tab.accentVar : 'var(--ink-muted)' }}
                >
                  {tab.shortLabel}
                </p>
                <p className="text-xs sm:text-sm font-bold text-ink truncate">{tab.label}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Demo Container */}
      <div
        id="ai-playground-panel"
        role="tabpanel"
        className="surface-card rounded-3xl p-5 sm:p-8 bg-surface-elevated/70"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeDemo}
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: MOTION_EASE }}
          >
            {activeDemo === 'ba-assistant' && <DemoBusinessAnalysis />}
            {activeDemo === 'testing-assistant' && <DemoTestingAssistant />}
            {activeDemo === 'erp-knowledge' && <DemoErpKnowledge />}
            {activeDemo === 'workflow-orchestration' && <DemoWorkflowBuilder />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
