import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BookOpen,
  Bot,
  FileText,
  Layers,
  ShieldCheck,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import { MOTION_EASE } from './motion/MotionPrimitives';

interface FlowNode {
  id: string;
  step: string;
  title: string;
  tool: string;
  kind: 'conceptual' | 'implemented' | 'human';
  icon: LucideIcon;
  accent: string;
  detail: string;
  output: string;
}

const workflowNodes: FlowNode[] = [
  {
    id: 'inputs',
    step: '01',
    title: 'Source Context',
    tool: 'Specs & Notes',
    kind: 'implemented',
    icon: FileText,
    accent: 'var(--pillar-tech)',
    detail:
      'Sanitized stakeholder notes, API manuals, legacy workflows, and domain references gathered before prompting.',
    output: 'Structured Input Brief',
  },
  {
    id: 'research',
    step: '02',
    title: 'Knowledge Synthesis',
    tool: 'NotebookLM',
    kind: 'implemented',
    icon: BookOpen,
    accent: 'var(--pillar-ba)',
    detail:
      'Synthesizes long system guides and ERP documentation to surface rules, entities, and cross-module dependencies.',
    output: 'Verified Reference Notes',
  },
  {
    id: 'analysis',
    step: '03',
    title: 'BA Analysis & Specs',
    tool: 'ChatGPT',
    kind: 'implemented',
    icon: Bot,
    accent: 'var(--pillar-ai)',
    detail:
      'Assists with use-case breakdown, edge-case discovery, BRD/FRD/SRS drafting, and SQL or API exploration.',
    output: 'Draft Specs & Rules',
  },
  {
    id: 'design',
    step: '04',
    title: 'UI & App Prototyping',
    tool: 'Stitch · Figma · Base44',
    kind: 'conceptual',
    icon: Layers,
    accent: 'var(--pillar-product)',
    detail:
      'Rapidly visualizes requirements into wireframes, clickable layouts, and conceptual prototypes for early alignment.',
    output: 'Interactive Concepts',
  },
  {
    id: 'automation',
    step: '05',
    title: 'Test & Workflow Automation',
    tool: 'n8n Flows',
    kind: 'implemented',
    icon: Workflow,
    accent: 'var(--pillar-delivery)',
    detail:
      'Connects structured inputs to custom AI-assisted QA workflows built with n8n to accelerate scenario preparation.',
    output: 'Draft Test Scenarios',
  },
  {
    id: 'review',
    step: '06',
    title: 'Human Review Gate',
    tool: 'BA / QA Validation',
    kind: 'human',
    icon: ShieldCheck,
    accent: 'var(--success)',
    detail:
      'Every deliverable is reviewed for business accuracy, technical feasibility, edge cases, and confidentiality before handoff.',
    output: 'Approved Deliverables',
  },
];

export function AiWorkflowVisual({ compact = false }: { compact?: boolean }) {
  const [activeId, setActiveId] = useState<string>('analysis');
  const activeNode = workflowNodes.find((n) => n.id === activeId) ?? workflowNodes[0];

  return (
    <div className="surface-card rounded-2xl overflow-hidden">
      {/* Top Bar Legend */}
      <div className="px-5 py-3.5 border-b border-border-subtle bg-surface-muted/60 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-pillar-ai font-semibold">
            Interactive AI Orchestration Flow
          </p>
          <p className="text-xs text-ink-muted mt-0.5">
            Select any node to inspect tools, outputs, and validation gates.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono text-ink-muted">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-pillar-ai" aria-hidden="true" />
            <span>Applied Workflow</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-pillar-product" aria-hidden="true" />
            <span>Conceptual Demo</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-success" aria-hidden="true" />
            <span>Human Gate</span>
          </span>
        </div>
      </div>

      {/* Interactive Node Pipeline */}
      <div className={`${compact ? 'p-4 sm:p-5' : 'p-5 sm:p-7'} dot-grid-bg relative`}>
        {/* Animated directional SVG connector behind desktop grid */}
        <svg
          viewBox="0 0 900 180"
          className="hidden lg:block pointer-events-none absolute inset-x-7 top-1/2 -translate-y-1/2 w-[calc(100%-3.5rem)] h-36 opacity-70"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="aiFlowStroke" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="var(--pillar-tech)" />
              <stop offset="35%" stopColor="var(--pillar-ai)" />
              <stop offset="70%" stopColor="var(--pillar-product)" />
              <stop offset="100%" stopColor="var(--success)" />
            </linearGradient>
          </defs>
          <path
            d="M 60 90 C 160 40, 200 140, 300 90 C 400 40, 460 140, 560 90 C 660 40, 740 140, 840 90"
            fill="none"
            stroke="url(#aiFlowStroke)"
            strokeWidth="2.5"
            className="flow-line-animated"
          />
        </svg>

        <div
          className={`relative grid grid-cols-1 sm:grid-cols-2 ${
            compact ? 'lg:grid-cols-3' : 'lg:grid-cols-6'
          } gap-3`}
          role="tablist"
          aria-label="AI workflow steps"
        >
          {workflowNodes.map((node) => {
            const NodeIcon = node.icon;
            const isActive = node.id === activeId;
            return (
              <button
                key={node.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(node.id)}
                className={`group relative rounded-xl p-4 text-left border transition-all duration-200 cursor-pointer flex flex-col justify-between min-h-[118px] ${
                  isActive
                    ? 'bg-surface-elevated border-transparent shadow-lg -translate-y-0.5'
                    : 'bg-surface/90 border-border-subtle hover:border-border-strong hover:-translate-y-0.5'
                }`}
                style={
                  isActive
                    ? {
                        boxShadow: `0 0 0 1.5px ${node.accent}, 0 12px 28px -12px ${node.accent}`,
                      }
                    : undefined
                }
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className="font-mono text-[10px] font-semibold uppercase tracking-wider"
                    style={{ color: node.accent }}
                  >
                    {node.step}
                  </span>
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center border border-border-subtle/80"
                    style={{
                      backgroundColor: `color-mix(in srgb, ${node.accent} 14%, transparent)`,
                      color: node.accent,
                    }}
                  >
                    <NodeIcon className="w-4 h-4" aria-hidden="true" />
                  </div>
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink leading-snug">{node.title}</p>
                  <p className="font-mono text-[10px] text-ink-muted mt-1">{node.tool}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Animated Detail Panel */}
      <div className="border-t border-border-subtle bg-surface-elevated px-5 py-4 sm:px-6 sm:py-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeNode.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: MOTION_EASE }}
            className="flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2 text-xs mb-1">
                <span
                  className="font-mono font-semibold uppercase tracking-wider"
                  style={{ color: activeNode.accent }}
                >
                  Step {activeNode.step} · {activeNode.title}
                </span>
                <span className="text-ink-faint" aria-hidden="true">·</span>
                <span className="text-ink-muted font-mono text-[11px]">
                  {activeNode.kind === 'human'
                    ? 'Human Validation Checkpoint'
                    : activeNode.kind === 'conceptual'
                      ? 'Conceptual Demonstration'
                      : 'Applied Practice'}
                </span>
              </div>
              <p className="text-sm text-ink-secondary leading-relaxed">{activeNode.detail}</p>
            </div>
            <div className="shrink-0 md:text-right">
              <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                Primary Output
              </p>
              <p className="text-sm font-semibold text-ink mt-0.5">{activeNode.output}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
