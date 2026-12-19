import { useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { DiagramModal } from '../DiagramModal';
import { AssetImage } from './AssetImage';

export interface PreviewSlide {
  src?: string;
  assetId?: string;
  alt: string;
  title: string;
  caption?: string;
  meta?: string;
}

interface FullscreenImagePreviewProps {
  slides: PreviewSlide[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex?: (nextIndex: number) => void;
}

/**
 * Keyboard-accessible fullscreen image preview (Escape to close, ArrowLeft/ArrowRight
 * to navigate when multiple slides exist). Reuses DiagramModal for consistent chrome.
 */
export function FullscreenImagePreview({
  slides,
  activeIndex,
  onClose,
  onChangeIndex,
}: FullscreenImagePreviewProps) {
  const isOpen = activeIndex !== null && slides[activeIndex] !== undefined;
  const activeSlide = isOpen ? slides[activeIndex!] : undefined;
  const hasMultiple = slides.length > 1 && Boolean(onChangeIndex);

  useEffect(() => {
    if (!isOpen || !hasMultiple || activeIndex === null || !onChangeIndex) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        onChangeIndex((activeIndex + 1) % slides.length);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onChangeIndex((activeIndex - 1 + slides.length) % slides.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, hasMultiple, activeIndex, onChangeIndex, slides.length]);

  return (
    <DiagramModal
      isOpen={isOpen}
      onClose={onClose}
      title={activeSlide?.title || ''}
      caption={
        activeSlide
          ? [activeSlide.meta, activeSlide.caption].filter(Boolean).join(' · ')
          : undefined
      }
    >
      {activeSlide && (
        <div className="relative flex flex-col items-center justify-center gap-4">
          <div className="w-full max-h-[68vh] flex items-center justify-center">
            <AssetImage
              assetId={activeSlide.assetId}
              src={activeSlide.src}
              alt={activeSlide.alt}
              loading="eager"
              className="w-full h-auto max-h-[68vh] object-contain rounded-xl mx-auto"
              containerClassName="min-h-[280px] w-full rounded-xl"
              fallbackLabel={activeSlide.title}
            />
          </div>

          {hasMultiple && activeIndex !== null && onChangeIndex && (
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex - 1 + slides.length) % slides.length)}
                className="w-10 h-10 rounded-lg border border-border-subtle bg-surface hover:border-primary text-ink flex items-center justify-center cursor-pointer transition-colors"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <span className="font-mono text-xs text-ink-muted tabular-nums">
                {activeIndex + 1} / {slides.length}
              </span>
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex + 1) % slides.length)}
                className="w-10 h-10 rounded-lg border border-border-subtle bg-surface hover:border-primary text-ink flex items-center justify-center cursor-pointer transition-colors"
                aria-label="Next image"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      )}
    </DiagramModal>
  );
}
