import { useEffect, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { SafeImage } from './SafeImage';
import { MOTION_EASE } from './motion/MotionPrimitives';

interface DiagramModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  caption?: string;
  imageSrc?: string;
  imageAlt?: string;
  children?: ReactNode;
}

export function DiagramModal({
  isOpen,
  onClose,
  title,
  caption,
  imageSrc,
  imageAlt,
  children,
}: DiagramModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-slate-950/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="diagram-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.22, ease: MOTION_EASE }}
            className="w-full max-w-5xl max-h-[90vh] flex flex-col rounded-2xl border border-border-strong bg-surface shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-border-subtle bg-surface-elevated">
              <div className="min-w-0">
                <h3 id="diagram-modal-title" className="text-sm sm:text-base font-semibold text-ink truncate">
                  {title}
                </h3>
                {caption && <p className="text-xs text-ink-muted mt-0.5 truncate">{caption}</p>}
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-9 h-9 rounded-lg border border-border-subtle bg-surface hover:border-primary text-ink flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                aria-label="Close fullscreen preview"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-auto p-4 sm:p-6 bg-canvas-subtle">
              {imageSrc ? (
                <SafeImage
                  src={imageSrc}
                  alt={imageAlt || title}
                  className="w-full h-auto max-h-[70vh] object-contain mx-auto rounded-xl"
                  containerClassName="min-h-[300px] rounded-xl"
                  fallbackLabel={title}
                />
              ) : (
                children
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
