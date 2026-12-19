import { TechnologyLogo } from '../assets';

interface AiToolBadgeProps {
  name: string;
  shortLabel?: string;
  logoSrc?: string;
  assetId?: string;
  accentVar?: string;
  size?: 'sm' | 'md' | 'lg';
}

/**
 * AI tool logo wrapper delegating to the centralized TechnologyLogo component
 * so official local assets in public/assets/logos/ai-tools/ stay in one registry.
 */
export function AiToolBadge({
  name,
  shortLabel,
  logoSrc,
  assetId,
  accentVar = 'var(--pillar-ai)',
  size = 'md',
}: AiToolBadgeProps) {
  return (
    <TechnologyLogo
      name={name}
      shortLabel={shortLabel}
      src={logoSrc}
      assetId={assetId}
      accentVar={accentVar}
      size={size}
    />
  );
}
