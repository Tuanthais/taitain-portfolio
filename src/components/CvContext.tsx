import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Info, X } from 'lucide-react';
import { profileData } from '../data/profile';
import { contactConfig } from '../data/siteConfig';
import { getAssetById } from '../data/assets';
import { resolveAssetUrl } from '../lib/assetResolver';
import { MOTION_EASE } from './motion/MotionPrimitives';

interface ToastState {
  message: string;
  detail?: string;
  variant: 'info' | 'success';
}

interface CvContextValue {
  hasCv: boolean;
  downloadCv: () => void;
  showNotice: (message: string, detail?: string, variant?: 'info' | 'success') => void;
  scrollToContact: () => void;
}

const CvContext = createContext<CvContextValue | null>(null);

export function CvProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<ToastState | null>(null);
  const timerRef = useRef<number | null>(null);

  const cvAsset = getAssetById(contactConfig.cvAssetId);
  const resolvedCvUrl = resolveAssetUrl(cvAsset?.path || profileData.cvUrl);
  const hasCv = Boolean(resolvedCvUrl && cvAsset?.visibility !== 'private');

  const dismissToast = useCallback(() => {
    setToast(null);
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const showNotice = useCallback(
    (message: string, detail?: string, variant: 'info' | 'success' = 'info') => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
      setToast({ message, detail, variant });
      timerRef.current = window.setTimeout(() => {
        setToast(null);
        timerRef.current = null;
      }, 4200);
    },
    []
  );

  const downloadCv = useCallback(() => {
    if (resolvedCvUrl) {
      const link = document.createElement('a');
      link.href = resolvedCvUrl;
      link.download = contactConfig.cvFileName || profileData.cvFileName || 'CV.pdf';
      document.body.appendChild(link);
      link.click();
      link.remove();
      showNotice('CV download started', contactConfig.cvFileName || profileData.cvFileName, 'success');
      return;
    }
    showNotice(
      'CV not yet published',
      'Add your PDF to public/documents/ and configure doc-cv-pdf in src/data/assets.ts.',
      'info'
    );
  }, [resolvedCvUrl, showNotice]);

  const scrollToContact = useCallback(() => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  return (
    <CvContext.Provider value={{ hasCv, downloadCv, showNotice, scrollToContact }}>
      {children}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2, ease: MOTION_EASE }}
            className="fixed bottom-20 sm:bottom-6 right-5 z-[90] max-w-sm w-[calc(100vw-2.5rem)] rounded-xl border border-border-strong bg-surface-elevated/95 backdrop-blur-md p-4 shadow-2xl"
            role="status"
            aria-live="polite"
          >
            <div className="flex items-start gap-3">
              {toast.variant === 'success' ? (
                <CheckCircle2 className="w-5 h-5 text-success shrink-0 mt-0.5" aria-hidden="true" />
              ) : (
                <Info className="w-5 h-5 text-primary-ink shrink-0 mt-0.5" aria-hidden="true" />
              )}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-ink leading-snug">{toast.message}</p>
                {toast.detail && (
                  <p className="text-xs text-ink-muted mt-1 leading-relaxed">{toast.detail}</p>
                )}
              </div>
              <button
                type="button"
                onClick={dismissToast}
                className="p-1 text-ink-muted hover:text-ink rounded transition-colors cursor-pointer"
                aria-label="Dismiss notification"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </CvContext.Provider>
  );
}

export function useCv() {
  const ctx = useContext(CvContext);
  if (!ctx) {
    throw new Error('useCv must be used inside CvProvider');
  }
  return ctx;
}
