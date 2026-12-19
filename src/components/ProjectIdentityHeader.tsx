import { ArrowLeftRight, Sparkles } from 'lucide-react';
import type { Project, ProjectSystemRef } from '../types/portfolio';
import { categoryAccents } from '../lib/accents';
import { solutionStatusMeta } from '../lib/caseStudyConfig';
import { siteConfig } from '../data/profile';
import {
  cleanPublicText,
  getDisplayClientName,
  getProjectIdentityOrgLabel,
} from '../lib/contentIntegrity';
import { getTechnologyAssetId } from '../data/technologyLogos';
import { OrganizationLogo, TechnologyLogo } from './assets';

interface ProjectIdentityHeaderProps {
  project: Project;
  variant?: 'card' | 'list' | 'hero';
  className?: string;
}

/**
 * Compact, category-adapted, brand-driven Project Identity Header.
 * Displays authentic client/organization logos and confirmed system/tool logos
 * instead of decorative or AI-generated cover imagery.
 */
export function ProjectIdentityHeader({
  project,
  variant = 'card',
  className = '',
}: ProjectIdentityHeaderProps) {
  const accent = categoryAccents[project.category];
  const editorialMode = siteConfig.caseStudyEditorialMode;
  const displayClient = getDisplayClientName(project, editorialMode);
  const orgLogoLabel = getProjectIdentityOrgLabel(project, editorialMode);
  const displayPeriod = cleanPublicText(project.period, editorialMode);
  const statusInfo = project.solutionStatus ? solutionStatusMeta[project.solutionStatus] : undefined;

  const systemItems: ProjectSystemRef[] = project.systemLogos?.length
    ? project.systemLogos
    : (project.connectedSystems || []).map((name) => ({ name }));

  const recognizedToolItems = systemItems.filter(
    (sys) => Boolean(sys.logoSrc || getTechnologyAssetId(sys.name))
  );

  // Subtle top accent hairline & neutral editorial backdrop
  const topBar = (
    <div
      className="pointer-events-none absolute top-0 inset-x-0 h-[2.5px]"
      style={{ backgroundColor: accent.hexVar }}
      aria-hidden="true"
    />
  );

  // Compact list-view left identity column (replaces empty image box)
  if (variant === 'list') {
    return (
      <div
        className={`relative sm:w-60 md:w-64 shrink-0 bg-surface-muted/50 border-b sm:border-b-0 sm:border-r border-border-subtle p-5 flex flex-col justify-between gap-4 ${className}`}
      >
        {topBar}
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span
              className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em]"
              style={{ color: accent.hexVar }}
            >
              {project.categoryLabel}
            </span>
            {displayPeriod && (
              <span className="font-mono text-[10px] text-ink-muted tabular-nums shrink-0">
                {displayPeriod}
              </span>
            )}
          </div>

          {project.category === 'ai' ? (
            <div className="flex items-center gap-2.5 flex-wrap">
              {recognizedToolItems.length > 0 ? (
                recognizedToolItems.slice(0, 4).map((tool) => (
                  <span
                    key={tool.name}
                    title={tool.name}
                    className="inline-flex items-center justify-center"
                  >
                    <TechnologyLogo
                      name={tool.name}
                      src={tool.logoSrc}
                      size="sm"
                      accentVar={accent.hexVar}
                    />
                  </span>
                ))
              ) : (
                <span
                  className="w-10 h-10 rounded-xl border border-border-subtle flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: `color-mix(in srgb, ${accent.hexVar} 12%, transparent)`,
                    color: accent.hexVar,
                  }}
                >
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                </span>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-3 min-w-0">
              <OrganizationLogo
                name={orgLogoLabel}
                variant="badge"
                containerClassName="w-11 h-11 !rounded-xl !p-1.5 text-[10px]"
              />
              <div className="min-w-0">
                <p className="text-sm font-bold text-ink leading-snug truncate">{displayClient}</p>
                <p className="text-[11px] text-ink-muted truncate">
                  {project.country || project.company || project.categoryLabel}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Category-specific bottom line */}
        {project.category === 'integration' && systemItems.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 pt-3 border-t border-border-subtle/70">
            {systemItems.map((sys, idx) => (
              <span key={sys.name} className="inline-flex items-center gap-1.5">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-surface border border-border-subtle font-mono text-[10px] text-ink-secondary">
                  <TechnologyLogo name={sys.name} src={sys.logoSrc} size="xs" bare />
                  <span className="truncate max-w-[100px]">{sys.name}</span>
                </span>
                {idx < systemItems.length - 1 && (
                  <ArrowLeftRight
                    className="w-3 h-3 shrink-0"
                    style={{ color: accent.hexVar }}
                    aria-hidden="true"
                  />
                )}
              </span>
            ))}
          </div>
        )}

        {project.category === 'enterprise' && project.erpModules && project.erpModules.length > 0 && (
          <p className="pt-3 border-t border-border-subtle/70 text-[11px] text-ink-muted leading-snug">
            {project.erpModules.slice(0, 2).join(' · ')}
          </p>
        )}

        {project.category === 'ai' && statusInfo && (
          <p
            className="pt-3 border-t border-border-subtle/70 font-mono text-[10px] font-semibold"
            style={{ color: statusInfo.accentVar }}
          >
            {statusInfo.label}
          </p>
        )}

        {project.category === 'ecommerce' && project.company && (
          <p className="pt-3 border-t border-border-subtle/70 text-[11px] text-ink-muted truncate">
            {project.country ? `${project.country} · ` : ''}via {project.company}
          </p>
        )}
      </div>
    );
  }

  // Case study hero confirmed system-to-system relationship strip (strictly confirmed data)
  if (variant === 'hero') {
    if (systemItems.length === 0) return null;
    return (
      <div
        className={`relative rounded-2xl border border-border-subtle bg-surface-muted/45 px-5 py-4 overflow-hidden ${className}`}
      >
        {topBar}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            {project.category === 'integration' ? (
              <div className="flex flex-wrap items-center gap-2.5">
                {systemItems.map((sys, idx) => (
                  <span key={sys.name} className="inline-flex items-center gap-2.5">
                    <span className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-surface border border-border-subtle shadow-sm text-xs sm:text-sm font-semibold text-ink">
                      <TechnologyLogo name={sys.name} src={sys.logoSrc} size="xs" bare />
                      <span>{sys.name}</span>
                    </span>
                    {idx < systemItems.length - 1 && (
                      <span
                        className="inline-flex items-center justify-center w-7 h-7 rounded-full border border-border-subtle bg-surface"
                        aria-hidden="true"
                      >
                        <ArrowLeftRight
                          className="w-3.5 h-3.5"
                          style={{ color: accent.hexVar }}
                        />
                      </span>
                    )}
                  </span>
                ))}
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-2">
                {systemItems.map((sys) => (
                  <span
                    key={sys.name}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface border border-border-subtle font-mono text-xs text-ink-secondary"
                  >
                    <TechnologyLogo name={sys.name} src={sys.logoSrc} size="xs" bare />
                    <span>{sys.name}</span>
                  </span>
                ))}
              </div>
            )}
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-muted shrink-0">
            {project.category === 'integration'
              ? 'Confirmed Connected Systems'
              : 'Confirmed Platforms & Tools'}
          </p>
        </div>
      </div>
    );
  }

  // Default card header (compact grid card identity strip)
  return (
    <div
      className={`relative bg-surface-muted/45 border-b border-border-subtle px-5 py-4 flex flex-col gap-3 ${className}`}
    >
      {topBar}
      {/* Top meta row */}
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[11px]">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 min-w-0">
          <span
            className="font-mono font-semibold uppercase tracking-[0.06em]"
            style={{ color: accent.hexVar }}
          >
            {project.categoryLabel}
          </span>
          {statusInfo && (
            <>
              <span className="text-ink-faint" aria-hidden="true">·</span>
              <span className="font-medium" style={{ color: statusInfo.accentVar }}>
                {statusInfo.label}
              </span>
            </>
          )}
        </div>
        {displayPeriod && (
          <span className="font-mono text-ink-muted tabular-nums shrink-0">{displayPeriod}</span>
        )}
      </div>

      {/* Category-specific brand identity row */}
      {project.category === 'ai' ? (
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0 flex-wrap">
            {recognizedToolItems.length > 0 ? (
              recognizedToolItems.slice(0, 4).map((tool) => (
                <span key={tool.name} title={tool.name} className="inline-flex">
                  <TechnologyLogo
                    name={tool.name}
                    src={tool.logoSrc}
                    size="sm"
                    accentVar={accent.hexVar}
                  />
                </span>
              ))
            ) : (
              <span
                className="w-9 h-9 rounded-xl border border-border-subtle flex items-center justify-center shrink-0"
                style={{
                  backgroundColor: `color-mix(in srgb, ${accent.hexVar} 12%, transparent)`,
                  color: accent.hexVar,
                }}
              >
                <Sparkles className="w-4 h-4" aria-hidden="true" />
              </span>
            )}
            <span className="text-xs font-semibold text-ink-secondary ml-0.5 truncate">
              {displayClient}
            </span>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-between gap-3 min-w-0">
          <div className="flex items-center gap-3 min-w-0">
            <OrganizationLogo
              name={orgLogoLabel}
              variant="badge"
              containerClassName="w-11 h-11 !rounded-xl !p-1.5 text-[10px]"
            />
            <div className="min-w-0">
              <p className="text-sm font-bold text-ink leading-snug truncate">{displayClient}</p>
              <p className="text-xs text-ink-muted truncate">
                {project.category === 'enterprise' && project.company
                  ? project.company
                  : project.country || project.company || ''}
              </p>
            </div>
          </div>

          {/* Right-side compact confirmed system pair badge for integration projects */}
          {project.category === 'integration' && recognizedToolItems.length >= 2 && (
            <div
              className="hidden sm:inline-flex items-center gap-1.5 px-2 py-1.5 rounded-xl bg-surface border border-border-subtle shrink-0"
              aria-label={`Connected systems: ${recognizedToolItems.map((t) => t.name).join(' and ')}`}
            >
              <TechnologyLogo
                name={recognizedToolItems[0].name}
                src={recognizedToolItems[0].logoSrc}
                size="xs"
                bare
              />
              <ArrowLeftRight
                className="w-3 h-3 shrink-0"
                style={{ color: accent.hexVar }}
                aria-hidden="true"
              />
              <TechnologyLogo
                name={recognizedToolItems[1].name}
                src={recognizedToolItems[1].logoSrc}
                size="xs"
                bare
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
