import type { VisualClassification } from '../../types/portfolio';
import { AssetImage } from './AssetImage';

interface ProjectCoverProps {
  src?: string;
  alt: string;
  title: string;
  classification?: VisualClassification;
  isIllustrative?: boolean;
  aspectClass?: string;
  loading?: 'lazy' | 'eager';
  className?: string;
  imageClassName?: string;
}

const CLASSIFICATION_LABELS: Record<VisualClassification, string> = {
  'actual-screenshot': 'Actual Screenshot',
  'sanitized-screenshot': 'Sanitized Screenshot',
  'ui-prototype': 'UI/UX Prototype',
  'architecture-diagram': 'Architecture Diagram',
  'process-diagram': 'Process Diagram',
  illustrative: 'Illustrative Visual',
  'concept-demo': 'Concept Demo',
};

/**
 * Consistent Project Cover renderer with aspect-ratio stability and honest
 * visual classification badge distinguishing actual screenshots from illustrative visuals.
 */
export function ProjectCover({
  src,
  alt,
  title,
  classification,
  isIllustrative = false,
  aspectClass = 'aspect-[16/10]',
  loading = 'lazy',
  className = '',
  imageClassName = 'w-full h-full object-cover',
}: ProjectCoverProps) {
  if (!src || !src.trim() || isIllustrative) return null;

  const badgeText = classification ? CLASSIFICATION_LABELS[classification] : undefined;

  return (
    <div className={`relative w-full ${aspectClass} overflow-hidden bg-surface-muted ${className}`}>
      <AssetImage
        src={src}
        alt={alt}
        loading={loading}
        className={imageClassName}
        containerClassName="w-full h-full"
        fallbackLabel={title}
      />
      {badgeText && (
        <span className="absolute bottom-2.5 left-2.5 px-2 py-0.5 rounded-md bg-slate-950/75 backdrop-blur-sm font-mono text-[10px] uppercase tracking-wider text-white pointer-events-none">
          {badgeText}
        </span>
      )}
    </div>
  );
}
