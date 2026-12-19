import { useState } from 'react';
import { getAssetById, getAssetPathForTheme, type LogoSurfaceTone } from '../../data/assets';
import { getOrganizationById, getOrganizationByName } from '../../data/organizations';
import { resolveOrganizationIdFromLabel } from '../../data/technologyLogos';
import { resolveAssetUrl } from '../../lib/assetResolver';
import { useTheme } from '../ThemeContext';

interface OrganizationLogoProps {
  /** Organization ID in src/data/organizations.ts (preferred). */
  organizationId?: string;
  /** Fallback lookup by display name when only name is available. */
  name?: string;
  shortLabel?: string;
  variant?: 'wordmark' | 'badge';
  className?: string;
  /** Optional explicit container surface override. */
  containerClassName?: string;
}

const surfaceClasses = (tone: LogoSurfaceTone | undefined, theme: 'light' | 'dark'): string => {
  if (tone === 'light' && theme === 'dark') {
    return 'bg-white rounded-lg px-2 py-1 shadow-sm';
  }
  if (tone === 'dark' && theme === 'light') {
    return 'bg-slate-900 rounded-lg px-2 py-1 shadow-sm';
  }
  return '';
};

/**
 * Centralized OrganizationLogo shared across Homepage, Projects, Case Studies, About, and Experience.
 * Shows official local logo asset when configured; otherwise displays a refined typographic mark.
 */
export function OrganizationLogo({
  organizationId,
  name,
  shortLabel,
  variant = 'wordmark',
  className = '',
  containerClassName = '',
}: OrganizationLogoProps) {
  const { theme } = useTheme();
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const resolvedOrgId = organizationId || resolveOrganizationIdFromLabel(name);
  const org =
    getOrganizationById(resolvedOrgId) ??
    getOrganizationByName(name);

  const displayName = org?.displayName || name || '';
  const fallbackShort =
    org?.shortLabel ||
    shortLabel ||
    displayName
      .split(/\s+/)
      .map((w) => w[0])
      .join('')
      .slice(0, 3)
      .toUpperCase();

  const asset = org ? getAssetById(org.logoAssetId) : undefined;
  const rawPath = getAssetPathForTheme(asset, theme);
  const resolvedSrc = resolveAssetUrl(rawPath);

  if (resolvedSrc && failedSrc !== resolvedSrc) {
    const toneClass = surfaceClasses(asset?.surfaceTone, theme);
    if (variant === 'badge') {
      return (
        <span
          className={`inline-flex items-center justify-center rounded-xl border border-border-subtle overflow-hidden shrink-0 ${
            asset?.surfaceTone === 'light'
              ? 'bg-white'
              : asset?.surfaceTone === 'dark'
                ? 'bg-slate-900'
                : 'bg-surface-elevated'
          } p-1 ${containerClassName}`}
          title={displayName}
        >
          <img
            src={resolvedSrc}
            alt={asset?.alt || `${displayName} logo`}
            loading="lazy"
            onError={() => setFailedSrc(resolvedSrc)}
            className={`w-full h-full object-contain ${className}`}
          />
        </span>
      );
    }

    return (
      <span
        className={`inline-flex items-center justify-center ${toneClass} ${containerClassName}`}
        title={displayName}
      >
        <img
          src={resolvedSrc}
          alt={asset?.alt || `${displayName} logo`}
          loading="lazy"
          onError={() => setFailedSrc(resolvedSrc)}
          className={`max-h-9 max-w-[136px] w-auto h-auto object-contain ${className}`}
        />
      </span>
    );
  }

  if (variant === 'badge') {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-xl border border-border-subtle bg-surface-muted px-2 py-1 font-mono text-xs font-bold text-ink select-none ${containerClassName} ${className}`}
        title={displayName}
      >
        {fallbackShort}
      </span>
    );
  }

  return (
    <span
      className={`text-sm font-semibold text-ink tracking-tight leading-tight ${className}`}
    >
      {displayName}
    </span>
  );
}
