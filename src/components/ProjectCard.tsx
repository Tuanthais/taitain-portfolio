import { Link } from 'react-router-dom';
import { ArrowLeftRight, ArrowRight } from 'lucide-react';
import type { Project, ProjectSystemRef } from '../types/portfolio';
import { categoryAccents } from '../lib/accents';
import { solutionStatusMeta } from '../lib/caseStudyConfig';
import { siteConfig } from '../data/profile';
import {
  cleanPublicText,
  getApprovedProjectCover,
  getDisplayClientName,
  getProjectIdentityOrgLabel,
} from '../lib/contentIntegrity';
import { SafeImage } from './SafeImage';
import { OrganizationLogo, TechnologyLogo } from './assets';
import { ProjectIdentityHeader } from './ProjectIdentityHeader';

export interface ProjectCardLinkState {
  fromProjectsSearch?: string;
}

interface ProjectCardProps {
  project: Project;
  variant?: 'default' | 'compact' | 'list';
  linkState?: ProjectCardLinkState;
}

export function ProjectCard({ project, variant = 'default', linkState }: ProjectCardProps) {
  const accent = categoryAccents[project.category];
  const editorialMode = siteConfig.caseStudyEditorialMode;
  const displayClient = getDisplayClientName(project, editorialMode);
  const orgLogoLabel = getProjectIdentityOrgLabel(project, editorialMode);
  const displayPeriod = cleanPublicText(project.period, editorialMode);
  const displayRole = cleanPublicText(project.roleShort || project.role, editorialMode);
  const displayCapabilities = (project.capabilities || []).slice(0, variant === 'compact' ? 2 : 3);
  const statusInfo = project.solutionStatus ? solutionStatusMeta[project.solutionStatus] : undefined;
  const approvedCover = getApprovedProjectCover(project);

  const systemItems: ProjectSystemRef[] = project.systemLogos?.length
    ? project.systemLogos
    : (project.connectedSystems || []).map((name) => ({ name }));

  if (variant === 'list') {
    return (
      <article className="group surface-card surface-card-interactive rounded-2xl overflow-hidden flex flex-col sm:flex-row">
        {approvedCover ? (
          <Link
            to={`/projects/${project.slug}`}
            state={linkState}
            className="relative block sm:w-64 md:w-72 shrink-0 overflow-hidden bg-surface-muted border-b sm:border-b-0 sm:border-r border-border-subtle aspect-[16/10] sm:aspect-auto"
            aria-label={`View case study: ${displayClient} — ${project.title}`}
          >
            <SafeImage
              src={approvedCover.src}
              alt={approvedCover.alt}
              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              containerClassName="w-full h-full min-h-[150px]"
              fallbackLabel={displayClient}
            />
            {approvedCover.label && (
              <span className="absolute bottom-2.5 left-3 text-[10px] font-medium text-white/95 bg-black/60 backdrop-blur-sm px-2 py-0.5 rounded">
                {approvedCover.label}
              </span>
            )}
          </Link>
        ) : (
          <Link
            to={`/projects/${project.slug}`}
            state={linkState}
            className="block shrink-0"
            aria-label={`View case study: ${displayClient} — ${project.title}`}
          >
            <ProjectIdentityHeader project={project} variant="list" className="h-full" />
          </Link>
        )}

        <div className="p-5 sm:p-6 flex-1 flex flex-col min-w-0">
          {/* Show compact client/meta row when real cover is active */}
          {approvedCover && (
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs mb-2">
              <OrganizationLogo
                name={orgLogoLabel}
                variant="badge"
                containerClassName="w-5 h-5 !rounded !p-0.5 text-[8px]"
              />
              <span className="font-semibold text-ink-secondary truncate">
                {displayClient}
                {project.country ? ` · ${project.country}` : ''}
              </span>
              <span className="text-ink-faint" aria-hidden="true">·</span>
              <span className="font-mono text-[11px] font-semibold" style={{ color: accent.hexVar }}>
                {project.categoryLabel}
              </span>
              {displayPeriod && (
                <>
                  <span className="text-ink-faint" aria-hidden="true">·</span>
                  <span className="text-ink-muted tabular-nums">{displayPeriod}</span>
                </>
              )}
              {statusInfo && (
                <>
                  <span className="text-ink-faint" aria-hidden="true">·</span>
                  <span className="font-medium" style={{ color: statusInfo.accentVar }}>
                    {statusInfo.label}
                  </span>
                </>
              )}
            </div>
          )}

          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="text-title-lg font-bold text-ink leading-snug group-hover:text-primary-ink transition-colors">
              <Link to={`/projects/${project.slug}`} state={linkState}>
                {project.title}
              </Link>
            </h3>
            {!approvedCover && statusInfo && project.category !== 'ai' && (
              <span className="text-xs font-medium shrink-0" style={{ color: statusInfo.accentVar }}>
                {statusInfo.label}
              </span>
            )}
          </div>

          {displayRole && (
            <p className="mt-1 text-xs font-medium text-ink-muted">{displayRole}</p>
          )}

          <p className="mt-2.5 text-sm text-ink-secondary leading-relaxed line-clamp-2">
            {project.summary}
          </p>

          <div className="mt-auto pt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-border-subtle/80">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-ink-muted min-w-0">
              {systemItems.length > 0 && (
                <span className="inline-flex flex-wrap items-center gap-1.5 text-ink-secondary font-mono text-[11px]">
                  {systemItems.map((sys, idx) => (
                    <span key={sys.name} className="inline-flex items-center gap-1.5">
                      <TechnologyLogo name={sys.name} src={sys.logoSrc} size="xs" bare />
                      <span>{sys.name}</span>
                      {idx < systemItems.length - 1 && (
                        <ArrowLeftRight
                          className="w-3 h-3 shrink-0"
                          style={{ color: accent.hexVar }}
                          aria-hidden="true"
                        />
                      )}
                    </span>
                  ))}
                </span>
              )}
              {systemItems.length > 0 && displayCapabilities.length > 0 && (
                <span className="text-ink-faint hidden md:inline" aria-hidden="true">·</span>
              )}
              {displayCapabilities.length > 0 && (
                <span className="text-ink-muted">
                  {displayCapabilities.join(' · ')}
                </span>
              )}
            </div>

            <Link
              to={`/projects/${project.slug}`}
              state={linkState}
              className="inline-flex items-center gap-1.5 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors"
              style={{ color: accent.hexVar }}
            >
              <span>View Case Study</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group surface-card surface-card-interactive rounded-2xl overflow-hidden flex flex-col h-full">
      {/* Real Approved Cover Visual OR Compact Brand-Driven Project Identity Header */}
      {approvedCover ? (
        <Link
          to={`/projects/${project.slug}`}
          state={linkState}
          className="relative block overflow-hidden bg-surface-muted border-b border-border-subtle aspect-[16/10]"
          aria-label={`View case study: ${displayClient} — ${project.title}`}
        >
          <SafeImage
            src={approvedCover.src}
            alt={approvedCover.alt}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            containerClassName="w-full h-full"
            fallbackLabel={displayClient}
          />
          {approvedCover.label && (
            <span className="absolute bottom-2.5 left-3 text-[10px] font-medium text-white/95 bg-black/60 backdrop-blur-sm px-2 py-0.5 rounded">
              {approvedCover.label}
            </span>
          )}
        </Link>
      ) : (
        <Link
          to={`/projects/${project.slug}`}
          state={linkState}
          className="block"
          aria-label={`View case study: ${displayClient} — ${project.title}`}
        >
          <ProjectIdentityHeader project={project} variant="card" />
        </Link>
      )}

      {/* Card Content */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col min-w-0">
        {/* Metadata & Client row only when real cover replaces ProjectIdentityHeader */}
        {approvedCover && (
          <>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs mb-3">
              <span className="font-mono text-[11px] font-semibold" style={{ color: accent.hexVar }}>
                {project.categoryLabel}
              </span>
              {displayPeriod && (
                <>
                  <span className="text-ink-faint" aria-hidden="true">·</span>
                  <span className="text-ink-muted tabular-nums">{displayPeriod}</span>
                </>
              )}
              {statusInfo && (
                <>
                  <span className="text-ink-faint" aria-hidden="true">·</span>
                  <span className="font-medium" style={{ color: statusInfo.accentVar }}>
                    {statusInfo.label}
                  </span>
                </>
              )}
            </div>
            <div className="flex items-center gap-2.5 mb-2.5">
              <OrganizationLogo
                name={orgLogoLabel}
                variant="badge"
                containerClassName="w-7 h-7 !rounded-md !p-0.5 text-[9px]"
              />
              <span className="block text-xs font-semibold text-ink-secondary leading-snug truncate">
                {displayClient}
                {project.country ? ` · ${project.country}` : ''}
              </span>
            </div>
          </>
        )}

        <h3 className="text-title-lg font-bold text-ink leading-snug group-hover:text-primary-ink transition-colors">
          <Link to={`/projects/${project.slug}`} state={linkState}>
            {project.title}
          </Link>
        </h3>

        {displayRole && (
          <p className="mt-1.5 text-xs font-medium text-ink-muted">{displayRole}</p>
        )}

        <p className="mt-2.5 text-sm text-ink-secondary leading-relaxed line-clamp-3">
          {project.summary}
        </p>

        {/* Enterprise domain modules (confirmed context) */}
        {project.category === 'enterprise' && project.erpModules && project.erpModules.length > 0 && (
          <p className="mt-3 text-xs font-mono text-ink-muted leading-relaxed">
            {project.erpModules.join(' · ')}
          </p>
        )}

        {/* Representative Capabilities */}
        {displayCapabilities.length > 0 && variant !== 'compact' && (
          <p className="mt-2.5 text-xs text-ink-muted leading-relaxed">
            {displayCapabilities.join(' · ')}
          </p>
        )}

        {/* Confirmed Systems / Platforms / AI Tools with Logos */}
        {systemItems.length > 0 && (
          <div className="mt-4 pt-3.5 border-t border-border-subtle flex flex-wrap items-center gap-1.5 text-xs text-ink">
            {systemItems.map((sys, idx) => (
              <span key={sys.name} className="inline-flex items-center gap-1.5">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-surface-muted border border-border-subtle font-mono text-[11px] text-ink-secondary">
                  <TechnologyLogo name={sys.name} src={sys.logoSrc} size="xs" bare />
                  <span>{sys.name}</span>
                </span>
                {project.category === 'integration' && idx < systemItems.length - 1 && (
                  <ArrowLeftRight
                    className="w-3.5 h-3.5 shrink-0"
                    style={{ color: accent.hexVar }}
                    aria-hidden="true"
                  />
                )}
              </span>
            ))}
          </div>
        )}

        <div className="mt-auto pt-4 flex items-center justify-between gap-2">
          <Link
            to={`/projects/${project.slug}`}
            state={linkState}
            className="inline-flex items-center gap-1.5 text-sm font-semibold transition-colors"
            style={{ color: accent.hexVar }}
          >
            <span>View Case Study</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
