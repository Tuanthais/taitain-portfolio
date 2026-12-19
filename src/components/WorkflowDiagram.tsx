import { useState } from 'react';
import { ArrowLeftRight, Layers, Maximize2 } from 'lucide-react';
import type { ProjectDiagram } from '../types/portfolio';
import { cleanLogoSlotLabel } from '../lib/contentIntegrity';
import { DiagramModal } from './DiagramModal';
import { TechnologyLogo } from './assets/TechnologyLogo';
import { getTechnologyAssetId } from '../data/technologyLogos';

interface WorkflowDiagramProps {
  diagram: ProjectDiagram;
  title: string;
  editorialMode?: boolean;
}

export function WorkflowDiagram({ diagram, title, editorialMode = false }: WorkflowDiagramProps) {
  const [modalOpen, setModalOpen] = useState(false);

  const renderDiagramContent = () => (
    <div className="py-4">
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-center gap-4 md:gap-6">
        {diagram.nodes.map((node, index) => {
          const cleanSlot = cleanLogoSlotLabel(node.logoSlot, editorialMode);
          return (
            <div key={`${node.title}-${index}`} className="contents">
              <div className="flex-1 rounded-xl border border-border-subtle bg-surface-elevated p-5 text-center shadow-sm">
                <div className="flex items-center justify-center mb-3">
                  {node.logoSrc || getTechnologyAssetId(node.title) ? (
                    <TechnologyLogo name={node.title} src={node.logoSrc} size="lg" />
                  ) : cleanSlot ? (
                    <span className="inline-block font-mono text-[10px] tracking-wider text-ink-muted px-2.5 py-1 rounded bg-surface-muted border border-border-subtle">
                      {cleanSlot}
                    </span>
                  ) : (
                    <span className="w-9 h-9 rounded-lg border border-border-subtle bg-surface-muted text-ink-muted flex items-center justify-center">
                      <Layers className="w-4 h-4" aria-hidden="true" />
                    </span>
                  )}
                </div>
                <h4 className="text-base font-bold text-ink">{node.title}</h4>
                <p className="text-xs text-ink-muted mt-1">{node.subtitle}</p>
              </div>

              {index < diagram.nodes.length - 1 && (
                <div className="flex flex-col items-center justify-center px-2 py-2 shrink-0">
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-primary/40 bg-primary-soft text-primary-ink">
                    <ArrowLeftRight className="w-4 h-4" aria-hidden="true" />
                    <span className="font-mono text-[11px] font-semibold whitespace-nowrap">
                      {diagram.bridgeLabel || 'Data Flow'}
                    </span>
                  </div>
                  {diagram.bridgeSublabel && (
                    <span className="font-mono text-[10px] text-ink-muted mt-1.5">
                      {diagram.bridgeSublabel}
                    </span>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  const cleanLabel = diagram.label.replace(/\s*\(Placeholder\)/i, '');

  return (
    <>
      <div className="surface-card rounded-2xl overflow-hidden">
        <div className="px-5 py-3.5 border-b border-border-subtle bg-surface-muted/60 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] text-primary-ink font-semibold">
              {editorialMode ? diagram.label : cleanLabel}
            </p>
            <p className="text-[11px] text-ink-muted mt-0.5">{diagram.disclaimer}</p>
          </div>
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border-subtle hover:border-primary bg-surface text-xs font-medium text-ink transition-colors cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Expand Diagram</span>
          </button>
        </div>

        <div className="p-5 sm:p-8 dot-grid-bg">{renderDiagramContent()}</div>

        <div className="px-5 py-3 border-t border-border-subtle bg-surface-muted/40">
          <p className="text-xs text-ink-muted text-center">
            {diagram.caption.replace(/^Caption:\s*/i, '')}
          </p>
        </div>
      </div>

      <DiagramModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={title}
        caption={diagram.caption.replace(/^Caption:\s*/i, '')}
      >
        <div className="max-w-3xl mx-auto py-8">{renderDiagramContent()}</div>
      </DiagramModal>
    </>
  );
}
