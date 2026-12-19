import { ArrowRight, ShieldCheck } from 'lucide-react';
import type { ProjectAiArchitecture } from '../types/portfolio';

interface AiFlowSummaryProps {
  architecture: ProjectAiArchitecture;
  accentVar?: string;
}

/**
 * Reusable Input -> Processing -> Output -> Human Review Gate visualization.
 * Designed for AI Case Studies and reusable inside the AI & Automation Lab.
 */
export function AiFlowSummary({ architecture, accentVar = 'var(--pillar-ai)' }: AiFlowSummaryProps) {
  const stages = [
    { step: '01', title: 'Input', body: architecture.input },
    { step: '02', title: 'Processing', body: architecture.processing },
    { step: '03', title: 'Output', body: architecture.output },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
        {stages.map((stage, idx) => (
          <div key={stage.step} className="relative surface-card rounded-2xl p-5 flex flex-col">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span
                className="font-mono text-xs font-semibold tabular-nums"
                style={{ color: accentVar }}
              >
                {stage.step}. {stage.title}
              </span>
              {idx < stages.length - 1 && (
                <ArrowRight
                  className="w-4 h-4 text-ink-faint hidden md:block"
                  aria-hidden="true"
                />
              )}
            </div>
            <p className="text-sm text-ink-secondary leading-relaxed">{stage.body}</p>
          </div>
        ))}
      </div>

      {/* Mandatory Human-in-the-Loop Validation Gate */}
      <div
        className="rounded-2xl border p-5 flex items-start gap-3"
        style={{
          borderColor: `color-mix(in srgb, ${accentVar} 40%, transparent)`,
          backgroundColor: `color-mix(in srgb, ${accentVar} 8%, transparent)`,
        }}
      >
        <ShieldCheck
          className="w-5 h-5 shrink-0 mt-0.5"
          style={{ color: accentVar }}
          aria-hidden="true"
        />
        <div>
          <p className="text-xs font-semibold text-ink">Human-in-the-Loop Validation Gate</p>
          <p className="text-sm text-ink-secondary mt-1 leading-relaxed">
            {architecture.humanGate}
          </p>
        </div>
      </div>
    </div>
  );
}
