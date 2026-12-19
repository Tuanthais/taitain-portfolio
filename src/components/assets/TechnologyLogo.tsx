import { useState } from 'react';
import { getAssetById, getAssetPathForTheme, type LogoSurfaceTone } from '../../data/assets';
import { getTechnologyAssetId } from '../../data/technologyLogos';
import { resolveAssetUrl } from '../../lib/assetResolver';
import { useTheme } from '../ThemeContext';

interface TechnologyLogoProps {
  name: string;
  assetId?: string;
  src?: string;
  shortLabel?: string;
  accentVar?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  /** Render bare inline icon without outer square border (great for compact chips). */
  bare?: boolean;
  /** Optional class override on img. */
  className?: string;
}

const containerToneClass = (tone: LogoSurfaceTone | undefined, theme: 'light' | 'dark'): string => {
  if (tone === 'dark') return 'bg-slate-900 border-slate-700';
  if (tone === 'light') {
    return theme === 'dark' ? 'bg-white border-border-subtle' : 'bg-white border-border-subtle';
  }
  return 'bg-surface-elevated border-border-subtle';
};

/**
 * Reusable Technology, System & AI Tool logo badge.
 * Automatically resolves local verified assets via `src/data/technologyLogos.ts` and `src/data/assets.ts`.
 * Falls back cleanly to a typographic monogram when no authentic brand asset is available.
 * Never hotlinks external logo APIs.
 */
export function TechnologyLogo({
  name,
  assetId,
  src,
  shortLabel,
  accentVar = 'var(--pillar-tech)',
  size = 'md',
  bare = false,
  className = '',
}: TechnologyLogoProps) {
  const { theme } = useTheme();
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const resolvedAssetId = assetId || getTechnologyAssetId(name);
  const asset = getAssetById(resolvedAssetId);
  const rawPath = src || getAssetPathForTheme(asset, theme);
  const resolvedSrc = resolveAssetUrl(rawPath);

  const dims =
    size === 'xs'
      ? 'w-4 h-4 rounded-[4px] text-[8px]'
      : size === 'sm'
        ? 'w-8 h-8 rounded-lg text-[10px]'
        : size === 'lg'
          ? 'w-12 h-12 rounded-xl text-xs'
          : 'w-10 h-10 rounded-xl text-[11px]';

  const pad = size === 'xs' ? 'p-[1px]' : size === 'sm' ? 'p-1' : 'p-1.5';

  const fallback =
    shortLabel ||
    name
      .replace(/^Google\s+/i, '')
      .split(/[\s/&.-]+/)
      .filter(Boolean)
      .map((w) => w[0])
      .join('')
      .slice(0, 3)
      .toUpperCase();

  if (resolvedSrc && failedSrc !== resolvedSrc) {
    if (bare) {
      const bareBg =
        asset?.surfaceTone === 'dark' && theme === 'light'
          ? 'bg-slate-900 rounded px-1 py-0.5'
          : asset?.surfaceTone === 'light' && theme === 'dark'
            ? 'bg-white rounded px-1 py-0.5'
            : '';
      return (
        <span className={`inline-flex items-center justify-center shrink-0 ${bareBg}`}>
          <img
            src={resolvedSrc}
            alt={asset?.alt || `${name} logo`}
            loading="lazy"
            onError={() => setFailedSrc(resolvedSrc)}
            className={`${size === 'xs' ? 'w-4 h-4' : size === 'sm' ? 'w-5 h-5' : size === 'lg' ? 'w-8 h-8' : 'w-6 h-6'} object-contain ${className}`}
          />
        </span>
      );
    }

    return (
      <div
        className={`${dims} ${pad} shrink-0 border ${containerToneClass(asset?.surfaceTone, theme)} flex items-center justify-center overflow-hidden`}
      >
        <img
          src={resolvedSrc}
          alt={asset?.alt || `${name} logo`}
          loading="lazy"
          onError={() => setFailedSrc(resolvedSrc)}
          className={`w-full h-full object-contain ${className}`}
        />
      </div>
    );
  }

  if (bare) return null;

  return (
    <div
      className={`${dims} shrink-0 border flex items-center justify-center font-mono font-bold tracking-tight select-none`}
      style={{
        borderColor: `color-mix(in srgb, ${accentVar} 36%, transparent)`,
        backgroundColor: `color-mix(in srgb, ${accentVar} 12%, transparent)`,
        color: accentVar,
      }}
      aria-hidden="true"
    >
      {fallback}
    </div>
  );
}
