import { useState, type ReactNode } from 'react';
import { ImageIcon } from 'lucide-react';
import { getAssetById, getAssetPathForTheme } from '../../data/assets';
import { resolveAssetUrl } from '../../lib/assetResolver';
import { useTheme } from '../ThemeContext';

interface AssetImageProps {
  /** Reference an ID in src/data/assets.ts. */
  assetId?: string;
  /** Optional direct local path or verified external URL override. */
  src?: string;
  lightSrc?: string;
  darkSrc?: string;
  alt?: string;
  objectPosition?: string;
  className?: string;
  containerClassName?: string;
  loading?: 'lazy' | 'eager';
  fallbackLabel?: string;
  fallback?: ReactNode;
}

/**
 * Theme-aware, GitHub Pages-compatible image renderer backed by the centralized Asset Registry.
 * Never renders broken image icons or raw file paths to visitors.
 */
export function AssetImage({
  assetId,
  src,
  lightSrc,
  darkSrc,
  alt,
  objectPosition,
  className = 'w-full h-full object-cover',
  containerClassName = '',
  loading = 'lazy',
  fallbackLabel,
  fallback,
}: AssetImageProps) {
  const { theme } = useTheme();
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const record = getAssetById(assetId);
  const rawCandidate =
    (theme === 'dark' ? darkSrc : lightSrc) ||
    src ||
    getAssetPathForTheme(record, theme);
  const resolvedSrc = resolveAssetUrl(rawCandidate);
  const resolvedAlt = alt || record?.alt || fallbackLabel || 'Portfolio visual';
  const position = objectPosition || record?.objectPosition;

  if (!resolvedSrc || failedSrc === resolvedSrc) {
    if (fallback) return <>{fallback}</>;
    return (
      <div
        className={`flex flex-col items-center justify-center bg-surface-muted text-ink-muted p-4 text-center select-none ${containerClassName}`}
        role="img"
        aria-label={resolvedAlt}
      >
        <div className="w-9 h-9 rounded-xl bg-surface border border-border-subtle flex items-center justify-center mb-2 text-primary-ink">
          <ImageIcon className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
        </div>
        {fallbackLabel && (
          <span className="text-xs font-medium text-ink-muted max-w-[200px] leading-snug">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={resolvedSrc}
      alt={resolvedAlt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailedSrc(resolvedSrc)}
      style={position ? { objectPosition: position } : undefined}
      className={className}
    />
  );
}
