import { Download, ExternalLink, FileText, Lock, Maximize2 } from 'lucide-react';
import type { ProjectArtifact } from '../../types/portfolio';
import { isSafeExternalUrl, resolveAssetUrl } from '../../lib/assetResolver';
import { AssetImage } from './AssetImage';

interface ArtifactPreviewProps {
  artifact: ProjectArtifact;
  onPreview?: (artifact: ProjectArtifact) => void;
}

const CONFIDENTIALITY_LABELS: Record<string, string> = {
  public: 'Public',
  sanitized: 'Sanitized',
  reconstructed: 'Reconstructed',
  illustrative: 'Illustrative',
};

/**
 * Reusable artifact display card supporting confidentiality classification,
 * personal contribution notes, image lightbox preview, PDF viewing, download,
 * and safe external links. Private artifacts must be filtered out before rendering.
 */
export function ArtifactPreview({ artifact, onPreview }: ArtifactPreviewProps) {
  const previewImage = artifact.thumbnailSrc || artifact.imageSrc;
  const canOpenLightbox = Boolean(previewImage && onPreview);
  const typeLabel = artifact.artifactType || artifact.category;
  const resolvedAssetUrl = resolveAssetUrl(artifact.assetUrl);
  const resolvedDownloadUrl = resolveAssetUrl(artifact.downloadUrl);
  const safeExternalUrl = isSafeExternalUrl(artifact.externalUrl)
    ? artifact.externalUrl!.trim()
    : undefined;
  const classLabel =
    artifact.confidentiality && artifact.confidentiality !== 'private'
      ? CONFIDENTIALITY_LABELS[artifact.confidentiality]
      : undefined;

  return (
    <article className="surface-card surface-card-interactive rounded-2xl overflow-hidden flex flex-col">
      {previewImage && (
        <button
          type="button"
          onClick={() => onPreview?.(artifact)}
          className="relative group aspect-[16/10] w-full bg-surface-muted border-b border-border-subtle overflow-hidden text-left cursor-pointer"
          aria-label={`Preview artifact: ${artifact.title}`}
        >
          <AssetImage
            src={previewImage}
            alt={artifact.imageAlt || artifact.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            containerClassName="w-full h-full"
            fallbackLabel={artifact.title}
          />
          {classLabel && (
            <span className="absolute bottom-3 left-3 px-2 py-0.5 rounded-md bg-slate-950/75 backdrop-blur-sm font-mono text-[10px] uppercase tracking-wider text-white">
              {classLabel}
            </span>
          )}
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-950/75 backdrop-blur-sm text-[11px] font-medium text-white opacity-90 group-hover:opacity-100">
            <Maximize2 className="w-3 h-3" aria-hidden="true" />
            <span>{artifact.previewType === 'diagram' ? 'Expand Diagram' : 'Preview'}</span>
          </span>
        </button>
      )}

      <div className="p-5 flex-1 flex flex-col">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-[11px] text-primary-ink font-semibold">{typeLabel}</p>
          {classLabel && !previewImage && (
            <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
              {classLabel}
            </span>
          )}
        </div>
        <h4 className="text-base font-bold text-ink mt-1 leading-snug">{artifact.title}</h4>
        <p className="text-xs sm:text-sm text-ink-secondary mt-2 leading-relaxed">
          {artifact.description}
        </p>

        {artifact.personalContribution && (
          <p className="mt-2.5 text-xs text-ink-secondary leading-relaxed">
            <strong className="text-ink font-semibold">Contribution:</strong>{' '}
            {artifact.personalContribution}
          </p>
        )}

        {artifact.confidentialityNote && (
          <p className="mt-3 text-xs text-ink-muted inline-flex items-center gap-1.5">
            <Lock className="w-3 h-3 shrink-0" aria-hidden="true" />
            <span>{artifact.confidentialityNote}</span>
          </p>
        )}

        {(canOpenLightbox || resolvedAssetUrl || resolvedDownloadUrl || safeExternalUrl) && (
          <div className="mt-auto pt-4 flex flex-wrap items-center gap-4 border-t border-border-subtle/70">
            {canOpenLightbox && (
              <button
                type="button"
                onClick={() => onPreview?.(artifact)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-ink hover:text-primary transition-colors cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Open Preview</span>
              </button>
            )}
            {resolvedAssetUrl && (
              <a
                href={resolvedAssetUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-ink hover:text-primary transition-colors"
              >
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{artifact.previewType === 'pdf' ? 'View PDF' : 'Open File'}</span>
              </a>
            )}
            {resolvedDownloadUrl && (
              <a
                href={resolvedDownloadUrl}
                download
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-ink hover:text-primary transition-colors"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Download</span>
              </a>
            )}
            {safeExternalUrl && (
              <a
                href={safeExternalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-ink hover:text-primary transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                <span>External Link</span>
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
