import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import type { ProjectVisualAsset, VisualClassification } from '../../types/portfolio';
import { getApprovedProjectVisualAssets } from '../../lib/contentIntegrity';
import { AssetImage } from './AssetImage';
import { FullscreenImagePreview, type PreviewSlide } from './FullscreenImagePreview';

const CLASSIFICATION_LABELS: Record<VisualClassification, string> = {
  'actual-screenshot': 'Actual Screenshot',
  'sanitized-screenshot': 'Sanitized Screenshot',
  'ui-prototype': 'UI/UX Prototype',
  'architecture-diagram': 'Architecture Diagram',
  'process-diagram': 'Process Diagram',
  illustrative: 'Illustrative Visual',
  'concept-demo': 'Concept Demo',
};

interface ImageGalleryProps {
  items: ProjectVisualAsset[];
  columns?: 2 | 3;
}

/**
 * Responsive multi-image gallery supporting visual classifications, captions,
 * lazy loading, and keyboard-accessible fullscreen preview.
 * Hides private items and returns null when empty.
 */
export function ImageGallery({ items, columns = 2 }: ImageGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const publicItems = getApprovedProjectVisualAssets(items);

  if (publicItems.length === 0) return null;

  const slides: PreviewSlide[] = publicItems.map((item) => ({
    src: item.src,
    assetId: item.assetId,
    alt: item.alt,
    title: item.title,
    caption: item.caption || item.description,
    meta: CLASSIFICATION_LABELS[item.classification],
  }));

  return (
    <>
      <div
        className={`grid grid-cols-1 ${
          columns === 3 ? 'sm:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-2'
        } gap-4 sm:gap-5`}
      >
        {publicItems.map((item, idx) => (
          <figure
            key={item.id}
            className="surface-card surface-card-interactive rounded-2xl overflow-hidden flex flex-col"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="relative group aspect-[16/10] w-full overflow-hidden bg-surface-muted text-left cursor-pointer"
              aria-label={`Open fullscreen preview: ${item.title}`}
            >
              <AssetImage
                assetId={item.assetId}
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                containerClassName="w-full h-full"
                fallbackLabel={item.title}
              />
              <span className="absolute bottom-2.5 left-2.5 px-2 py-0.5 rounded-md bg-slate-950/75 backdrop-blur-sm font-mono text-[10px] uppercase tracking-wider text-white">
                {CLASSIFICATION_LABELS[item.classification]}
              </span>
              <span className="absolute bottom-2.5 right-2.5 w-7 h-7 rounded-md bg-slate-950/75 backdrop-blur-sm text-white flex items-center justify-center opacity-85 group-hover:opacity-100">
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </button>
            <figcaption className="p-4 space-y-1">
              <p className="text-sm font-bold text-ink leading-snug">{item.title}</p>
              {(item.caption || item.description) && (
                <p className="text-xs text-ink-secondary leading-relaxed">
                  {item.caption || item.description}
                </p>
              )}
              {item.source && (
                <p className="font-mono text-[10px] text-ink-muted pt-1">Source: {item.source}</p>
              )}
            </figcaption>
          </figure>
        ))}
      </div>

      <FullscreenImagePreview
        slides={slides}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={setActiveIndex}
      />
    </>
  );
}
