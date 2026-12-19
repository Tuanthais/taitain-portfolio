import { useState } from 'react';
import { getAssetById, getAssetPathForTheme } from '../../data/assets';
import { resolveAssetUrl } from '../../lib/assetResolver';
import { profileData } from '../../data/profile';
import { useTheme } from '../ThemeContext';

interface BrandLogoProps {
  className?: string;
}

/**
 * Renders the TAITAIN. theme-aware SVG wordmark from public/assets/branding/,
 * falling back cleanly to the crisp typographic wordmark if unavailable.
 */
export function BrandLogo({ className = 'h-7 w-auto' }: BrandLogoProps) {
  const { theme } = useTheme();
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const asset = getAssetById('brand-wordmark');
  const rawPath = getAssetPathForTheme(asset, theme);
  const src = resolveAssetUrl(rawPath);

  if (src && failedSrc !== src) {
    return (
      <img
        src={src}
        alt={`${profileData.brandName}.`}
        className={`${className} block select-none`}
        loading="eager"
        onError={() => setFailedSrc(src)}
      />
    );
  }

  return (
    <span className="text-lg font-extrabold tracking-tight text-ink whitespace-nowrap shrink-0 inline-flex items-center">
      {profileData.brandName}
      <span className="text-primary">.</span>
    </span>
  );
}
