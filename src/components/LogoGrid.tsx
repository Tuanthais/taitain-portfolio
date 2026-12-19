import { useState } from 'react';
import { LayoutGrid, Pause, Play } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import type { LogoAsset } from '../types/portfolio';
import { OrganizationLogo } from './assets';

interface LogoGridProps {
  brands: LogoAsset[];
}

export function LogoGrid({ brands }: LogoGridProps) {
  const prefersReduced = useReducedMotion();
  const [viewMode, setViewMode] = useState<'marquee' | 'grid'>('marquee');
  const [paused, setPaused] = useState(false);

  const showGrid = viewMode === 'grid' || Boolean(prefersReduced);

  const renderLogoCard = (brand: LogoAsset, keyPrefix: string, isDuplicate = false) => (
    <div
      key={`${keyPrefix}-${brand.id}`}
      tabIndex={isDuplicate ? -1 : 0}
      aria-hidden={isDuplicate || undefined}
      className="h-20 min-w-[168px] sm:min-w-[186px] px-5 rounded-xl border border-border-subtle bg-surface hover:border-primary/50 hover:-translate-y-0.5 transition-all duration-200 flex flex-col items-center justify-center text-center shadow-sm focus-visible:border-primary focus-visible:outline-none"
    >
      <OrganizationLogo
        organizationId={brand.id}
        name={brand.name}
        shortLabel={brand.shortLabel}
        className="whitespace-nowrap opacity-90 hover:opacity-100 transition-opacity"
      />
    </div>
  );

  return (
    <div className="space-y-5">
      {!prefersReduced && (
        <div className="flex items-center justify-center gap-2">
          {viewMode === 'marquee' && (
            <button
              type="button"
              onClick={() => setPaused((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border-subtle bg-surface text-xs font-medium text-ink-muted hover:text-ink hover:border-border-strong transition-colors cursor-pointer"
              aria-label={paused ? 'Resume logo marquee' : 'Pause logo marquee'}
            >
              {paused ? (
                <>
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Resume</span>
                </>
              ) : (
                <>
                  <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Pause</span>
                </>
              )}
            </button>
          )}
          <button
            type="button"
            onClick={() => setViewMode((prev) => (prev === 'marquee' ? 'grid' : 'marquee'))}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border-subtle bg-surface text-xs font-medium text-ink-muted hover:text-ink hover:border-border-strong transition-colors cursor-pointer"
          >
            <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{viewMode === 'marquee' ? 'View All Grid' : 'Marquee View'}</span>
          </button>
        </div>
      )}

      {!showGrid ? (
        <div className="marquee-container marquee-mask overflow-hidden py-1">
          <div
            className="marquee-track gap-4"
            style={{ animationPlayState: paused ? 'paused' : undefined }}
          >
            <div className="flex items-center gap-4 pr-4">
              {brands.map((brand) => renderLogoCard(brand, 'primary'))}
            </div>
            <div className="flex items-center gap-4 pr-4" aria-hidden="true">
              {brands.map((brand) => renderLogoCard(brand, 'clone', true))}
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4">
          {brands.map((brand) => (
            <div
              key={brand.id}
              className="h-20 rounded-xl border border-border-subtle bg-surface hover:border-primary/50 hover:-translate-y-0.5 transition-all duration-200 px-4 flex flex-col items-center justify-center text-center shadow-sm"
            >
              <OrganizationLogo
                organizationId={brand.id}
                name={brand.name}
                shortLabel={brand.shortLabel}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
