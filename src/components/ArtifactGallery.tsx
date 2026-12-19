import { useState } from 'react';
import { Lock } from 'lucide-react';
import type { ProjectArtifact } from '../types/portfolio';
import { getVisibleArtifacts } from '../lib/contentIntegrity';
import { ArtifactPreview } from './assets';
import { DiagramModal } from './DiagramModal';

interface ArtifactGalleryProps {
  artifacts: ProjectArtifact[];
  editorialMode?: boolean;
  confidentialFallback?: boolean;
}

export function ArtifactGallery({
  artifacts,
  editorialMode = false,
  confidentialFallback = false,
}: ArtifactGalleryProps) {
  const [selected, setSelected] = useState<ProjectArtifact | null>(null);
  const visibleArtifacts = getVisibleArtifacts(artifacts, editorialMode);

  if (visibleArtifacts.length === 0) {
    if (!confidentialFallback) return null;
    return (
      <div className="surface-card rounded-2xl p-6 flex items-start gap-3.5">
        <div className="w-10 h-10 rounded-xl bg-surface-muted border border-border-subtle flex items-center justify-center shrink-0 text-ink-muted">
          <Lock className="w-4 h-4" aria-hidden="true" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-ink">
            Internal &amp; Confidential Deliverables Restricted
          </h3>
          <p className="mt-1 text-sm text-ink-secondary leading-relaxed">
            Source specifications, entity mappings, and operational documents for this engagement are excluded to respect client confidentiality. Sanitized visual previews or templates can be added here once approved for public sharing.
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        {visibleArtifacts.map((artifact) => (
          <ArtifactPreview
            key={artifact.id}
            artifact={artifact}
            onPreview={setSelected}
          />
        ))}
      </div>

      <DiagramModal
        isOpen={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.title || ''}
        caption={selected?.description}
        imageSrc={selected?.imageSrc || selected?.thumbnailSrc}
        imageAlt={selected?.imageAlt}
      />
    </>
  );
}
