import { useState } from 'react';
import { Award } from 'lucide-react';
import { getAssetById, getAssetPathForTheme } from '../../data/assets';
import { resolveAssetUrl } from '../../lib/assetResolver';
import { useTheme } from '../ThemeContext';

interface CertificationBadgeProps {
  title: string;
  assetId?: string;
  src?: string;
  size?: 'sm' | 'md';
}

/**
 * Displays an official certification badge image when configured in assets.ts,
 * falling back cleanly to a generic Award icon (never fabricates badges).
 */
export function CertificationBadge({
  title,
  assetId,
  src,
  size = 'md',
}: CertificationBadgeProps) {
  const { theme } = useTheme();
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const asset = getAssetById(assetId);
  const rawPath = src || getAssetPathForTheme(asset, theme);
  const resolvedSrc = resolveAssetUrl(rawPath);

  const box = size === 'sm' ? 'w-9 h-9 rounded-lg' : 'w-11 h-11 rounded-xl';
  const imgSize = size === 'sm' ? 'w-6 h-6' : 'w-8 h-8';

  if (resolvedSrc && failedSrc !== resolvedSrc) {
    return (
      <div
        className={`${box} shrink-0 border border-border-subtle bg-white dark:bg-surface-elevated flex items-center justify-center overflow-hidden`}
      >
        <img
          src={resolvedSrc}
          alt={`${title} badge`}
          loading="lazy"
          onError={() => setFailedSrc(resolvedSrc)}
          className={`${imgSize} object-contain`}
        />
      </div>
    );
  }

  return (
    <div
      className={`${box} shrink-0 bg-pillar-delivery/12 text-pillar-delivery flex items-center justify-center`}
      aria-hidden="true"
    >
      <Award className={size === 'sm' ? 'w-4 h-4' : 'w-5 h-5'} />
    </div>
  );
}
