import { useState } from 'react';
import { getAssetById, getAssetPathForTheme } from '../../data/assets';
import { resolveAssetUrl } from '../../lib/assetResolver';
import { profileData } from '../../data/profile';
import { useTheme } from '../ThemeContext';

interface ProfilePortraitProps {
  assetId?: 'portrait-hero' | 'portrait-about' | string;
  src?: string;
  alt?: string;
  aspectClass?: string;
  objectPosition?: string;
  eager?: boolean;
  className?: string;
}

/**
 * Reusable portrait component supporting separate Hero / About / Profile photo slots.
 * Uses a refined typographic monogram fallback when no real photo is supplied.
 * Never fabricates or AI-generates a fictional person as Thai Thanh Tuan.
 */
export function ProfilePortrait({
  assetId = 'portrait-hero',
  src,
  alt,
  aspectClass = 'aspect-[4/5]',
  objectPosition = '50% 20%',
  eager = false,
  className = '',
}: ProfilePortraitProps) {
  const { theme } = useTheme();
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const asset = getAssetById(assetId);
  const rawPath = src || getAssetPathForTheme(asset, theme) || profileData.portraitSrc;
  const resolvedSrc = resolveAssetUrl(rawPath);
  const resolvedAlt = alt || asset?.alt || profileData.portraitAlt;
  const position = asset?.objectPosition || objectPosition;

  if (resolvedSrc && failedSrc !== resolvedSrc) {
    return (
      <div className={`relative w-full ${aspectClass} overflow-hidden rounded-2xl bg-surface-muted ${className}`}>
        <img
          src={resolvedSrc}
          alt={resolvedAlt}
          loading={eager ? 'eager' : 'lazy'}
          onError={() => setFailedSrc(resolvedSrc)}
          style={{ objectPosition: position }}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full ${aspectClass} overflow-hidden rounded-2xl border border-border-subtle bg-gradient-to-br from-pillar-tech/15 via-surface-muted to-pillar-ai/15 flex flex-col items-center justify-center p-6 text-center select-none ${className}`}
      role="img"
      aria-label={resolvedAlt}
    >
      <div className="w-20 h-20 rounded-full border border-border-strong bg-surface/90 shadow-sm flex items-center justify-center mb-3">
        <span className="text-2xl font-extrabold tracking-tight text-ink">
          TT<span className="text-primary">.</span>
        </span>
      </div>
      <p className="text-sm font-bold text-ink">{profileData.fullName}</p>
      <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted mt-1">
        {profileData.portraitBadge}
      </p>
    </div>
  );
}
