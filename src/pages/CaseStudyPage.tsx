import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Lightbulb,
  Monitor,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { getProjectBySlug, projectsData } from '../data/projects';
import { siteConfig } from '../data/profile';
import type { ProjectSectionKey } from '../types/portfolio';
import { categoryAccents } from '../lib/accents';
import { categoryCaseStudyConfig, solutionStatusMeta } from '../lib/caseStudyConfig';
import {
  cleanPublicText,
  getApprovedProjectCover,
  getApprovedProjectVisualAssets,
  getDisplayClientName,
  getProjectIdentityOrgLabel,
  getSmartRelatedProjects,
  getVisibleArtifacts,
  hasConfidentialExcludedArtifacts,
  isConfirmedText,
  PROJECTS_STATE_STORAGE_KEY,
} from '../lib/contentIntegrity';
import { SafeImage } from '../components/SafeImage';
import { WorkflowDiagram } from '../components/WorkflowDiagram';
import { AiFlowSummary } from '../components/AiFlowSummary';
import { ArtifactGallery } from '../components/ArtifactGallery';
import { ProjectCard } from '../components/ProjectCard';
import { ContactSection } from '../components/ContactSection';
import { ReadingProgressBar, Reveal } from '../components/motion/MotionPrimitives';
import { ImageGallery, OrganizationLogo } from '../components/assets';
import { ProjectIdentityHeader } from '../components/ProjectIdentityHeader';

interface TocItem {
  id: ProjectSectionKey;
  indexLabel: string;
  label: string;
}

interface LocationState {
  fromProjectsSearch?: string;
}

export function CaseStudyPage() {
  const { slug } = useParams<{ slug: string }>();
  const location = useLocation();
  const project = slug ? getProjectBySlug(slug) : undefined;
  const editorialMode = siteConfig.caseStudyEditorialMode;
  const [activeId, setActiveId] = useState<string>('overview');
  const [mobileTocOpen, setMobileTocOpen] = useState(false);

  // Restore Projects page filter/search query when returning from Case Study
  const projectsReturnPath = useMemo(() => {
    const state = location.state as LocationState | null;
    if (state?.fromProjectsSearch !== undefined) {
      return `/projects${state.fromProjectsSearch}`;
    }
    try {
      const saved = sessionStorage.getItem(PROJECTS_STATE_STORAGE_KEY);
      if (saved) return `/projects${saved}`;
    } catch {
      // Ignore storage access errors
    }
    return '/projects';
  }, [location.state]);

  const prepared = useMemo(() => {
    if (!project) return null;

    const categoryCfg = categoryCaseStudyConfig[project.category];
    const hiddenSet = new Set<ProjectSectionKey>(project.hiddenSections || []);

    const getSectionMeta = (key: ProjectSectionKey) => {
      const base = categoryCfg.sections[key];
      const override = project.sectionOverrides?.[key];
      return {
        eyebrow: override?.eyebrow || base.eyebrow,
        title: override?.title || base.title,
        tocLabel: override?.tocLabel || base.tocLabel,
      };
    };

    const overviewItems = [
      { label: 'Scope', body: cleanPublicText(project.scope, editorialMode) },
      { label: 'Existing Systems', body: cleanPublicText(project.existingSystems, editorialMode) },
      {
        label: 'Context & Objectives',
        body: cleanPublicText(project.contextAndObjectives, editorialMode),
      },
      { label: 'Stakeholders', body: cleanPublicText(project.stakeholders, editorialMode) },
    ].filter((item) => Boolean(item.body));

    const visibleChallenges = editorialMode
      ? project.challenges
      : project.challenges.filter(
          (ch) =>
            isConfirmedText(ch.title) &&
            (isConfirmedText(ch.problemDescription) || isConfirmedText(ch.impactAndConstraints))
        );

    const visibleResponsibilities = editorialMode
      ? project.responsibilities
      : project.responsibilities.filter(
          (r) => isConfirmedText(r.title) && isConfirmedText(r.description)
        );

    const confirmedPersonalScope = cleanPublicText(project.personalVsTeamScope, editorialMode);
    const confirmedCollaboration = cleanPublicText(project.collaborationNotes, editorialMode);
    const visibleDecisions = (project.personalDecisions || []).filter(
      (d) => editorialMode || isConfirmedText(d)
    );

    const visibleDiscovery = project.discoveryPoints.filter(
      (point) => editorialMode || isConfirmedText(point)
    );

    const approvedVisualAssets = getApprovedProjectVisualAssets(project.visualAssets);
    const validDevicePreviews = (project.devicePreviews || []).filter((p) => Boolean(p.imageSrc));
    const validMultiBrandAssets = (project.multiBrandAssets || []).filter((a) =>
      Boolean(a.imageSrc)
    );

    const hasSolutionDesign = Boolean(
      project.diagram ||
        project.aiArchitecture ||
        project.workflowComparison ||
        approvedVisualAssets.length > 0 ||
        validDevicePreviews.length > 0 ||
        validMultiBrandAssets.length > 0
    );

    const visibleFeatures = editorialMode
      ? project.features
      : project.features.filter((f) => isConfirmedText(f.title) && isConfirmedText(f.description));

    const confirmedDeliveryNote = cleanPublicText(project.deliveryNote, editorialMode);
    const hasAiLimitations = Boolean(
      project.aiArchitecture &&
        (project.aiArchitecture.limitations.length > 0 ||
          project.aiArchitecture.improvements.length > 0)
    );
    const showDelivery =
      !hiddenSet.has('delivery') &&
      ((project.showDeliverySection && Boolean(confirmedDeliveryNote)) || hasAiLimitations);

    const visibleArtifacts = getVisibleArtifacts(project.artifacts, editorialMode);
    const confidentialArtifactsNotice =
      visibleArtifacts.length === 0 && hasConfidentialExcludedArtifacts(project);

    const qualBusiness = cleanPublicText(
      project.outcomesQualitative?.business || project.outcomes.business,
      editorialMode
    );
    const qualTechnical = cleanPublicText(
      project.outcomesQualitative?.technical || project.outcomes.technical,
      editorialMode
    );
    const confirmedLegacyMetrics = cleanPublicText(project.outcomes.metrics, editorialMode);
    const verifiedQuantOutcomes = (project.outcomesQuantitative || []).filter(
      (o) => o.verified || editorialMode
    );
    const hasOutcomes =
      Boolean(qualBusiness || qualTechnical || confirmedLegacyMetrics) ||
      verifiedQuantOutcomes.length > 0;

    const learningTech = cleanPublicText(project.learnings.technical, editorialMode);
    const learningConsulting = cleanPublicText(project.learnings.consulting, editorialMode);
    const hasLearnings = Boolean(learningTech || learningConsulting);

    const sectionVisibility: Record<ProjectSectionKey, boolean> = {
      overview: !hiddenSet.has('overview') && overviewItems.length > 0,
      challenges: !hiddenSet.has('challenges') && visibleChallenges.length > 0,
      role:
        !hiddenSet.has('role') &&
        (visibleResponsibilities.length > 0 ||
          Boolean(confirmedPersonalScope) ||
          Boolean(confirmedCollaboration) ||
          visibleDecisions.length > 0),
      discovery: !hiddenSet.has('discovery') && visibleDiscovery.length > 0,
      'solution-design': !hiddenSet.has('solution-design') && hasSolutionDesign,
      features: !hiddenSet.has('features') && visibleFeatures.length > 0,
      delivery: showDelivery,
      artifacts:
        !hiddenSet.has('artifacts') &&
        (visibleArtifacts.length > 0 || confidentialArtifactsNotice),
      outcomes: !hiddenSet.has('outcomes') && hasOutcomes,
      learnings: !hiddenSet.has('learnings') && hasLearnings,
    };

    const orderedKeys: ProjectSectionKey[] = [
      'overview',
      'challenges',
      'role',
      'discovery',
      'solution-design',
      'features',
      'delivery',
      'artifacts',
      'outcomes',
      'learnings',
    ];

    const tocItems: TocItem[] = orderedKeys
      .filter((key) => sectionVisibility[key])
      .map((key, idx) => ({
        id: key,
        indexLabel: String(idx + 1).padStart(2, '0'),
        label: getSectionMeta(key).tocLabel,
      }));

    const indexByKey = Object.fromEntries(
      tocItems.map((item) => [item.id, item.indexLabel])
    ) as Partial<Record<ProjectSectionKey, string>>;

    return {
      categoryCfg,
      getSectionMeta,
      overviewItems,
      visibleChallenges,
      visibleResponsibilities,
      confirmedPersonalScope,
      confirmedCollaboration,
      visibleDecisions,
      visibleDiscovery,
      visibleFeatures,
      confirmedDeliveryNote,
      hasAiLimitations,
      visibleArtifacts,
      confidentialArtifactsNotice,
      approvedVisualAssets,
      validDevicePreviews,
      validMultiBrandAssets,
      qualBusiness,
      qualTechnical,
      confirmedLegacyMetrics,
      verifiedQuantOutcomes,
      learningTech,
      learningConsulting,
      sectionVisibility,
      tocItems,
      indexByKey,
    };
  }, [project, editorialMode]);

  useEffect(() => {
    if (!project || !prepared || prepared.tocItems.length === 0) return;
    setActiveId(prepared.tocItems[0].id);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length > 0) {
          visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0 }
    );

    prepared.tocItems.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [project, prepared]);

  if (!project || !prepared) {
    return (
      <section className="py-24 px-4 sm:px-6 text-center max-w-2xl mx-auto">
        <p className="font-mono text-xs text-primary-ink font-semibold mb-3">
          Case Study Not Found
        </p>
        <h1 className="text-3xl font-bold text-ink">We couldn&apos;t locate that project.</h1>
        <p className="mt-3 text-ink-muted">
          The link may have changed or the case study slug does not exist in the portfolio archive.
        </p>
        <Link
          to={projectsReturnPath}
          className="mt-8 inline-flex items-center gap-2 min-h-[44px] px-6 rounded-xl bg-primary text-on-primary text-sm font-semibold hover:bg-primary-hover transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Projects</span>
        </Link>
      </section>
    );
  }

  const accent = categoryAccents[project.category];
  const displayClient = getDisplayClientName(project, editorialMode);
  const orgLogoLabel = getProjectIdentityOrgLabel(project, editorialMode);
  const displayPeriod = cleanPublicText(project.period, editorialMode);
  const statusInfo = project.solutionStatus ? solutionStatusMeta[project.solutionStatus] : undefined;
  const approvedCover = getApprovedProjectCover(project);

  const metadataCells = [
    { label: 'Client / Context', value: displayClient },
    project.company ? { label: 'Organization', value: project.company } : null,
    { label: 'Role', value: project.role },
    displayPeriod ? { label: 'Period', value: displayPeriod } : null,
    project.country ? { label: 'Country', value: project.country } : null,
    { label: 'Category', value: project.categoryLabel, color: accent.hexVar },
  ].filter(Boolean) as { label: string; value: string; color?: string }[];

  const relatedProjects = getSmartRelatedProjects(project, projectsData, 3);
  const currentIndex = projectsData.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIndex > 0 ? projectsData[currentIndex - 1] : undefined;
  const nextProject =
    currentIndex >= 0 && currentIndex < projectsData.length - 1
      ? projectsData[currentIndex + 1]
      : undefined;

  const scrollToSection = (id: string) => {
    setMobileTocOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div>
      {/* Case Study Reading Progress Indicator */}
      <ReadingProgressBar />

      {/* 1. Breadcrumb & Hero */}
      <section className="relative overflow-hidden border-b border-border-subtle bg-canvas py-10 sm:py-14">
        <div
          className="pointer-events-none absolute -top-24 right-[8%] w-[380px] h-[380px] rounded-full blur-[120px] opacity-20"
          style={{ backgroundColor: accent.hexVar }}
          aria-hidden="true"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <Link
              to={projectsReturnPath}
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-primary-ink hover:text-primary transition-colors"
            >
              <ArrowLeft
                className="w-4 h-4 transition-transform group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              <span>Back to Projects</span>
            </Link>
            <nav aria-label="Breadcrumb" className="text-xs font-mono text-ink-muted">
              <Link to="/" className="hover:text-ink">
                Home
              </Link>
              <span className="mx-2">/</span>
              <Link to={projectsReturnPath} className="hover:text-ink">
                Projects
              </Link>
              <span className="mx-2">/</span>
              <span style={{ color: accent.hexVar }} className="font-semibold">
                {displayClient}
              </span>
            </nav>
          </div>

          <Reveal className="max-w-4xl">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-5">
              <OrganizationLogo
                name={orgLogoLabel}
                variant="badge"
                containerClassName="w-12 h-12 sm:w-14 sm:h-14 !rounded-2xl !p-2 text-xs"
              />
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
                  <span className="font-bold text-ink">{displayClient}</span>
                  {project.country && (
                    <>
                      <span className="text-ink-faint" aria-hidden="true">·</span>
                      <span className="text-ink-muted">{project.country}</span>
                    </>
                  )}
                  <span className="text-ink-faint" aria-hidden="true">·</span>
                  <span className="font-mono font-semibold" style={{ color: accent.hexVar }}>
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
                {project.company && (
                  <p className="text-xs text-ink-muted">Delivered with {project.company}</p>
                )}
              </div>
            </div>

            <h1 className="text-display-lg-mobile sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-ink leading-[1.1] text-balance">
              {project.title}
            </h1>
            {project.subtitle && (
              <p className="mt-2 text-lg font-medium text-ink-secondary">{project.subtitle}</p>
            )}
            <p className="mt-4 text-body-md sm:text-body-lg text-ink-secondary leading-relaxed max-w-3xl">
              {project.summary}
            </p>

            {statusInfo && (
              <p className="mt-3 text-xs text-ink-muted">
                {project.solutionStatusNote || statusInfo.description}
              </p>
            )}
          </Reveal>

          {/* Confirmed Metadata Strip (only renders confirmed fields) */}
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {metadataCells.map((meta) => (
              <div key={meta.label} className="surface-card rounded-xl p-3.5">
                <p className="font-mono text-[10px] text-ink-muted">{meta.label}</p>
                <p
                  className="text-xs sm:text-sm font-semibold mt-1 leading-snug text-ink"
                  style={meta.color ? { color: meta.color } : undefined}
                >
                  {meta.value}
                </p>
              </div>
            ))}
          </div>

          {/* Confirmed System-to-System / Platform Relationship Strip */}
          <ProjectIdentityHeader project={project} variant="hero" className="mt-5" />

          {/* Real Approved Cover Visual (only rendered when a verified public asset exists) */}
          {approvedCover && (
            <div className="mt-8 rounded-2xl overflow-hidden border border-border-subtle bg-surface-muted aspect-[16/9] max-h-[540px] relative shadow-xl">
              <SafeImage
                src={approvedCover.src}
                alt={approvedCover.alt}
                loading="eager"
                className="w-full h-full object-cover"
                containerClassName="w-full h-full"
                fallbackLabel={`${displayClient} — ${project.title}`}
              />
              {approvedCover.label && (
                <span className="absolute bottom-4 left-4 px-3 py-1 rounded-md bg-black/70 backdrop-blur-sm text-[11px] font-medium text-white">
                  {approvedCover.label}
                </span>
              )}
            </div>
          )}
        </div>
      </section>

      {/* 2. Dynamic Sections with Sticky Desktop TOC + Mobile TOC */}
      <section className="py-12 sm:py-16 bg-canvas-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Mobile Collapsible TOC */}
          {prepared.tocItems.length > 1 && (
            <div className="lg:hidden mb-8 surface-card rounded-xl overflow-hidden">
              <button
                type="button"
                onClick={() => setMobileTocOpen((prev) => !prev)}
                className="w-full min-h-[48px] px-4 py-3 flex items-center justify-between text-sm font-semibold text-ink cursor-pointer"
                aria-expanded={mobileTocOpen}
              >
                <span>On This Page</span>
                {mobileTocOpen ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>
              {mobileTocOpen && (
                <nav
                  className="border-t border-border-subtle p-2 flex flex-col gap-1"
                  aria-label="Case study sections"
                >
                  {prepared.tocItems.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      className={`min-h-[40px] px-3 rounded-lg text-left text-xs font-medium transition-colors cursor-pointer ${
                        activeId === item.id
                          ? 'bg-primary-soft text-primary-ink font-semibold'
                          : 'text-ink-muted hover:bg-surface-muted'
                      }`}
                    >
                      {item.indexLabel}. {item.label}
                    </button>
                  ))}
                </nav>
              )}
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Desktop Sticky TOC (only visible sections) */}
            <aside className="hidden lg:block lg:col-span-3 sticky top-24">
              <div className="surface-card rounded-2xl p-5">
                <p className="font-mono text-[11px] text-ink-muted mb-3">On This Page</p>
                <nav className="flex flex-col gap-1" aria-label="Table of contents">
                  {prepared.tocItems.map((item) => {
                    const active = activeId === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => scrollToSection(item.id)}
                        className={`px-3 py-2 rounded-lg text-left text-xs font-medium transition-colors cursor-pointer ${
                          active
                            ? 'bg-primary-soft text-primary-ink font-semibold'
                            : 'text-ink-muted hover:text-ink hover:bg-surface-muted'
                        }`}
                      >
                        <span className="font-mono tabular-nums mr-1.5 opacity-70">
                          {item.indexLabel}.
                        </span>
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </nav>
                <p className="mt-4 pt-3 border-t border-border-subtle text-[11px] text-ink-muted leading-relaxed">
                  {prepared.categoryCfg.focusSummary}
                </p>
              </div>
            </aside>

            {/* Main Content Sections */}
            <div className="lg:col-span-9 space-y-14">
              {/* Overview */}
              {prepared.sectionVisibility.overview && (
                <section id="overview" className="scroll-mt-24">
                  <p
                    className="font-mono text-xs font-semibold mb-1.5"
                    style={{ color: accent.hexVar }}
                  >
                    {prepared.indexByKey.overview}. {prepared.getSectionMeta('overview').eyebrow}
                  </p>
                  <h2 className="text-headline-md font-bold text-ink mb-5">
                    {prepared.getSectionMeta('overview').title}
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {prepared.overviewItems.map((item) => (
                      <div key={item.label} className="surface-card rounded-2xl p-5">
                        <h3 className="font-mono text-[11px] text-ink-muted mb-2">{item.label}</h3>
                        <p className="text-sm text-ink-secondary leading-relaxed">{item.body}</p>
                      </div>
                    ))}
                  </div>
                  {project.erpModules && project.erpModules.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-border-subtle flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-muted">
                      <span className="font-semibold text-ink">Related modules:</span>
                      <span>{project.erpModules.join(' · ')}</span>
                    </div>
                  )}
                </section>
              )}

              {/* Challenges */}
              {prepared.sectionVisibility.challenges && (
                <section
                  id="challenges"
                  className="scroll-mt-24 pt-10 border-t border-border-subtle"
                >
                  <p
                    className="font-mono text-xs font-semibold mb-1.5"
                    style={{ color: accent.hexVar }}
                  >
                    {prepared.indexByKey.challenges}. {prepared.getSectionMeta('challenges').eyebrow}
                  </p>
                  <h2 className="text-headline-md font-bold text-ink mb-5">
                    {prepared.getSectionMeta('challenges').title}
                  </h2>
                  <div className="space-y-4">
                    {prepared.visibleChallenges.map((ch) => (
                      <article key={ch.title} className="surface-card rounded-2xl p-5 sm:p-6">
                        <h3 className="text-base font-bold text-ink mb-3">{ch.title}</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-ink-secondary leading-relaxed">
                          <div>
                            <p
                              className="font-mono text-[11px] font-semibold mb-1"
                              style={{ color: accent.hexVar }}
                            >
                              Problem
                            </p>
                            <p>{ch.problemDescription}</p>
                          </div>
                          <div>
                            <p
                              className="font-mono text-[11px] font-semibold mb-1"
                              style={{ color: accent.hexVar }}
                            >
                              Impact &amp; Constraints
                            </p>
                            <p>{ch.impactAndConstraints}</p>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              )}

              {/* My Role & Personal Contributions (Prominent) */}
              {prepared.sectionVisibility.role && (
                <section id="role" className="scroll-mt-24 pt-10 border-t border-border-subtle">
                  <p
                    className="font-mono text-xs font-semibold mb-1.5"
                    style={{ color: accent.hexVar }}
                  >
                    {prepared.indexByKey.role}. {prepared.getSectionMeta('role').eyebrow}
                  </p>
                  <h2 className="text-headline-md font-bold text-ink mb-3">
                    {prepared.getSectionMeta('role').title}
                  </h2>
                  <p className="text-sm text-ink-secondary mb-6">
                    Official role: <span className="font-semibold text-ink">{project.role}</span>
                    {project.company ? ` · ${project.company}` : ''}
                  </p>

                  {prepared.visibleResponsibilities.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
                      {prepared.visibleResponsibilities.map((resp) => (
                        <div key={resp.title} className="surface-card rounded-2xl p-5">
                          <div className="flex items-start gap-2.5">
                            <CheckCircle2
                              className="w-4 h-4 shrink-0 mt-1"
                              style={{ color: accent.hexVar }}
                              aria-hidden="true"
                            />
                            <div>
                              <h3 className="text-sm font-bold text-ink">{resp.title}</h3>
                              <p className="text-xs sm:text-sm text-ink-secondary mt-1 leading-relaxed">
                                {resp.description}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {prepared.visibleDecisions.length > 0 && (
                    <div className="surface-card rounded-2xl p-5 mb-4">
                      <h3 className="text-xs font-semibold text-ink mb-2.5">
                        Key Decisions &amp; Recommendations
                      </h3>
                      <ul className="space-y-2 text-sm text-ink-secondary">
                        {prepared.visibleDecisions.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span
                              className="mt-2 w-1.5 h-1.5 rounded-full shrink-0"
                              style={{ backgroundColor: accent.hexVar }}
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {(prepared.confirmedPersonalScope || prepared.confirmedCollaboration) && (
                    <div
                      className="rounded-2xl border p-5 space-y-3"
                      style={{
                        borderColor: `color-mix(in srgb, ${accent.hexVar} 35%, transparent)`,
                        backgroundColor: `color-mix(in srgb, ${accent.hexVar} 8%, transparent)`,
                      }}
                    >
                      {prepared.confirmedPersonalScope && (
                        <div>
                          <p
                            className="font-mono text-[11px] font-semibold mb-1"
                            style={{ color: accent.hexVar }}
                          >
                            Personal vs. Team Scope
                          </p>
                          <p className="text-sm text-ink leading-relaxed">
                            {prepared.confirmedPersonalScope}
                          </p>
                        </div>
                      )}
                      {prepared.confirmedCollaboration && (
                        <div>
                          <p
                            className="font-mono text-[11px] font-semibold mb-1"
                            style={{ color: accent.hexVar }}
                          >
                            Collaboration
                          </p>
                          <p className="text-sm text-ink leading-relaxed">
                            {prepared.confirmedCollaboration}
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  {project.capabilities && project.capabilities.length > 0 && (
                    <p className="mt-4 text-xs text-ink-muted">
                      <span className="font-semibold text-ink">Capabilities applied:</span>{' '}
                      {project.capabilities.join(' · ')}
                    </p>
                  )}
                </section>
              )}

              {/* Discovery */}
              {prepared.sectionVisibility.discovery && (
                <section
                  id="discovery"
                  className="scroll-mt-24 pt-10 border-t border-border-subtle"
                >
                  <p
                    className="font-mono text-xs font-semibold mb-1.5"
                    style={{ color: accent.hexVar }}
                  >
                    {prepared.indexByKey.discovery}. {prepared.getSectionMeta('discovery').eyebrow}
                  </p>
                  <h2 className="text-headline-md font-bold text-ink mb-5">
                    {prepared.getSectionMeta('discovery').title}
                  </h2>
                  <div className="surface-card rounded-2xl p-6">
                    <ol className="space-y-3">
                      {prepared.visibleDiscovery.map((point, idx) => (
                        <li
                          key={point}
                          className="flex items-start gap-3 text-sm text-ink-secondary leading-relaxed"
                        >
                          <span
                            className="font-mono text-xs font-semibold tabular-nums mt-0.5 shrink-0"
                            style={{ color: accent.hexVar }}
                          >
                            {String(idx + 1).padStart(2, '0')}.
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </section>
              )}

              {/* Solution Design / Architecture / AI Flow / Previews */}
              {prepared.sectionVisibility['solution-design'] && (
                <section
                  id="solution-design"
                  className="scroll-mt-24 pt-10 border-t border-border-subtle"
                >
                  <p
                    className="font-mono text-xs font-semibold mb-1.5"
                    style={{ color: accent.hexVar }}
                  >
                    {prepared.indexByKey['solution-design']}.{' '}
                    {prepared.getSectionMeta('solution-design').eyebrow}
                  </p>
                  <h2 className="text-headline-md font-bold text-ink mb-5">
                    {prepared.getSectionMeta('solution-design').title}
                  </h2>
                  <div className="space-y-6">
                    {project.diagram && (
                      <WorkflowDiagram
                        diagram={project.diagram}
                        title={`${displayClient} — ${project.title}`}
                        editorialMode={editorialMode}
                      />
                    )}

                    {project.aiArchitecture && (
                      <AiFlowSummary architecture={project.aiArchitecture} accentVar={accent.hexVar} />
                    )}

                    {project.workflowComparison && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="surface-card rounded-2xl p-5">
                          <h3 className="text-xs font-semibold text-ink-muted mb-3">
                            AS-IS Workflow
                          </h3>
                          <ul className="space-y-2 text-sm text-ink-secondary">
                            {project.workflowComparison.asIs.map((item) => (
                              <li key={item}>· {item}</li>
                            ))}
                          </ul>
                        </div>
                        <div className="surface-card rounded-2xl p-5">
                          <h3
                            className="text-xs font-semibold mb-3"
                            style={{ color: accent.hexVar }}
                          >
                            TO-BE Workflow
                          </h3>
                          <ul className="space-y-2 text-sm text-ink">
                            {project.workflowComparison.toBe.map((item) => (
                              <li key={item}>· {item}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}

                    {prepared.approvedVisualAssets.length > 0 && (
                      <ImageGallery items={prepared.approvedVisualAssets} columns={2} />
                    )}

                    {prepared.validDevicePreviews.length > 0 && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {prepared.validDevicePreviews.map((preview) => (
                          <div key={preview.label} className="surface-card rounded-2xl overflow-hidden">
                            <SafeImage
                              src={preview.imageSrc}
                              alt={preview.imageAlt || preview.label}
                              className="w-full aspect-[16/10] object-cover"
                              fallbackLabel={preview.label}
                            />
                            <div className="px-4 py-3 flex items-center gap-2 text-xs text-ink-secondary">
                              {preview.device === 'mobile' ? (
                                <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
                              ) : (
                                <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
                              )}
                              <span>{preview.label}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {prepared.validMultiBrandAssets.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {prepared.validMultiBrandAssets.map((asset) => (
                          <div key={asset.brand} className="surface-card rounded-2xl overflow-hidden">
                            <SafeImage
                              src={asset.imageSrc}
                              alt={asset.imageAlt || asset.brand}
                              className="w-full aspect-[4/3] object-cover"
                              fallbackLabel={asset.brand}
                            />
                            <div className="p-4">
                              <p className="text-sm font-semibold text-ink">{asset.brand}</p>
                              <p className="text-xs text-ink-muted mt-0.5">{asset.label}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </section>
              )}

              {/* Key Features & Business Rules */}
              {prepared.sectionVisibility.features && (
                <section
                  id="features"
                  className="scroll-mt-24 pt-10 border-t border-border-subtle"
                >
                  <p
                    className="font-mono text-xs font-semibold mb-1.5"
                    style={{ color: accent.hexVar }}
                  >
                    {prepared.indexByKey.features}. {prepared.getSectionMeta('features').eyebrow}
                  </p>
                  <h2 className="text-headline-md font-bold text-ink mb-5">
                    {prepared.getSectionMeta('features').title}
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {prepared.visibleFeatures.map((feat) => (
                      <div key={feat.title} className="surface-card rounded-2xl p-5">
                        <h3 className="text-sm sm:text-base font-bold text-ink">{feat.title}</h3>
                        <p className="mt-2 text-xs sm:text-sm text-ink-secondary leading-relaxed">
                          {feat.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Delivery / AI Limitations & Improvements */}
              {prepared.sectionVisibility.delivery && (
                <section
                  id="delivery"
                  className="scroll-mt-24 pt-10 border-t border-border-subtle"
                >
                  <p
                    className="font-mono text-xs font-semibold mb-1.5"
                    style={{ color: accent.hexVar }}
                  >
                    {prepared.indexByKey.delivery}. {prepared.getSectionMeta('delivery').eyebrow}
                  </p>
                  <h2 className="text-headline-md font-bold text-ink mb-5">
                    {prepared.getSectionMeta('delivery').title}
                  </h2>

                  {prepared.hasAiLimitations && project.aiArchitecture ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="surface-card rounded-2xl p-5">
                        <h3 className="inline-flex items-center gap-2 text-sm font-bold text-ink mb-3">
                          <AlertCircle className="w-4 h-4 text-pillar-delivery" aria-hidden="true" />
                          <span>Known Limitations</span>
                        </h3>
                        <ul className="space-y-2 text-sm text-ink-secondary leading-relaxed">
                          {project.aiArchitecture.limitations.map((lim) => (
                            <li key={lim} className="flex items-start gap-2.5">
                              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-pillar-delivery shrink-0" aria-hidden="true" />
                              <span>{lim}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="surface-card rounded-2xl p-5">
                        <h3 className="inline-flex items-center gap-2 text-sm font-bold text-ink mb-3">
                          <Sparkles className="w-4 h-4 text-pillar-ai" aria-hidden="true" />
                          <span>Improvement Opportunities</span>
                        </h3>
                        <ul className="space-y-2 text-sm text-ink-secondary leading-relaxed">
                          {project.aiArchitecture.improvements.map((imp) => (
                            <li key={imp} className="flex items-start gap-2.5">
                              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-pillar-ai shrink-0" aria-hidden="true" />
                              <span>{imp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ) : (
                    <div className="surface-card rounded-2xl p-6 text-sm text-ink-secondary leading-relaxed">
                      {prepared.confirmedDeliveryNote}
                    </div>
                  )}
                </section>
              )}

              {/* Project Artifact Gallery */}
              {prepared.sectionVisibility.artifacts && (
                <section
                  id="artifacts"
                  className="scroll-mt-24 pt-10 border-t border-border-subtle"
                >
                  <p
                    className="font-mono text-xs font-semibold mb-1.5"
                    style={{ color: accent.hexVar }}
                  >
                    {prepared.indexByKey.artifacts}. {prepared.getSectionMeta('artifacts').eyebrow}
                  </p>
                  <h2 className="text-headline-md font-bold text-ink mb-5">
                    {prepared.getSectionMeta('artifacts').title}
                  </h2>
                  <ArtifactGallery
                    artifacts={project.artifacts}
                    editorialMode={editorialMode}
                    confidentialFallback={prepared.confidentialArtifactsNotice}
                  />
                </section>
              )}

              {/* Outcomes & Business Value (Hidden when unverified in public mode) */}
              {prepared.sectionVisibility.outcomes && (
                <section
                  id="outcomes"
                  className="scroll-mt-24 pt-10 border-t border-border-subtle"
                >
                  <p
                    className="font-mono text-xs font-semibold mb-1.5"
                    style={{ color: accent.hexVar }}
                  >
                    {prepared.indexByKey.outcomes}. {prepared.getSectionMeta('outcomes').eyebrow}
                  </p>
                  <h2 className="text-headline-md font-bold text-ink mb-5">
                    {prepared.getSectionMeta('outcomes').title}
                  </h2>

                  {(prepared.qualBusiness || prepared.qualTechnical) && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      {prepared.qualBusiness && (
                        <div className="surface-card rounded-2xl p-5">
                          <h3
                            className="font-mono text-[11px] font-semibold mb-2"
                            style={{ color: accent.hexVar }}
                          >
                            Business Outcomes (Qualitative)
                          </h3>
                          <p className="text-sm text-ink-secondary leading-relaxed">
                            {prepared.qualBusiness}
                          </p>
                        </div>
                      )}
                      {prepared.qualTechnical && (
                        <div className="surface-card rounded-2xl p-5">
                          <h3
                            className="font-mono text-[11px] font-semibold mb-2"
                            style={{ color: accent.hexVar }}
                          >
                            Technical Outcomes (Qualitative)
                          </h3>
                          <p className="text-sm text-ink-secondary leading-relaxed">
                            {prepared.qualTechnical}
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  {prepared.verifiedQuantOutcomes.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                      {prepared.verifiedQuantOutcomes.map((metric) => (
                        <div key={metric.label} className="surface-card rounded-2xl p-5">
                          <p className="text-2xl font-bold text-ink tabular-nums">
                            {metric.value}
                          </p>
                          <p className="text-xs font-semibold text-ink-secondary mt-1">
                            {metric.label}
                          </p>
                          {metric.context && (
                            <p className="text-xs text-ink-muted mt-1">{metric.context}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {prepared.confirmedLegacyMetrics && (
                    <div className="surface-card rounded-2xl p-5">
                      <h3
                        className="font-mono text-[11px] font-semibold mb-2"
                        style={{ color: accent.hexVar }}
                      >
                        Verified Metrics
                      </h3>
                      <p className="text-sm text-ink-secondary leading-relaxed">
                        {prepared.confirmedLegacyMetrics}
                      </p>
                    </div>
                  )}
                </section>
              )}

              {/* Key Learnings */}
              {prepared.sectionVisibility.learnings && (
                <section
                  id="learnings"
                  className="scroll-mt-24 pt-10 border-t border-border-subtle"
                >
                  <p
                    className="font-mono text-xs font-semibold mb-1.5"
                    style={{ color: accent.hexVar }}
                  >
                    {prepared.indexByKey.learnings}. {prepared.getSectionMeta('learnings').eyebrow}
                  </p>
                  <h2 className="text-headline-md font-bold text-ink mb-5">
                    {prepared.getSectionMeta('learnings').title}
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {prepared.learningTech && (
                      <div className="rounded-2xl border border-border-subtle bg-surface p-5">
                        <h3 className="inline-flex items-center gap-2 text-sm font-bold text-ink mb-2">
                          <Lightbulb className="w-4 h-4" style={{ color: accent.hexVar }} aria-hidden="true" />
                          <span>Technical Takeaway</span>
                        </h3>
                        <p className="text-sm text-ink-secondary leading-relaxed">
                          {prepared.learningTech}
                        </p>
                      </div>
                    )}
                    {prepared.learningConsulting && (
                      <div className="rounded-2xl border border-border-subtle bg-surface p-5">
                        <h3 className="inline-flex items-center gap-2 text-sm font-bold text-ink mb-2">
                          <Lightbulb className="w-4 h-4" style={{ color: accent.hexVar }} aria-hidden="true" />
                          <span>Consulting &amp; Product Takeaway</span>
                        </h3>
                        <p className="text-sm text-ink-secondary leading-relaxed">
                          {prepared.learningConsulting}
                        </p>
                      </div>
                    )}
                  </div>
                </section>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Smart Related Projects & Prev/Next */}
      <section className="py-16 border-t border-border-subtle bg-canvas">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {relatedProjects.length > 0 && (
            <div className="mb-12">
              <div className="flex items-center justify-between gap-4 mb-6">
                <h2 className="text-headline-md font-bold text-ink">Related Case Studies</h2>
                <Link
                  to={projectsReturnPath}
                  className="text-sm font-semibold text-primary-ink hover:text-primary inline-flex items-center gap-1"
                >
                  <span>Back to All Projects</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {relatedProjects.map((rel) => (
                  <ProjectCard
                    key={rel.slug}
                    project={rel}
                    variant="compact"
                    linkState={location.state as LocationState | undefined}
                  />
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-8 border-t border-border-subtle">
            {prevProject ? (
              <Link
                to={`/projects/${prevProject.slug}`}
                state={location.state}
                className="surface-card surface-card-interactive rounded-2xl p-5 group"
              >
                <span className="font-mono text-[11px] text-ink-muted inline-flex items-center gap-1.5">
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Previous Project</span>
                </span>
                <p className="mt-1.5 text-sm sm:text-base font-bold text-ink group-hover:text-primary-ink transition-colors">
                  {getDisplayClientName(prevProject, editorialMode)} — {prevProject.title}
                </p>
              </Link>
            ) : (
              <div />
            )}

            {nextProject && (
              <Link
                to={`/projects/${nextProject.slug}`}
                state={location.state}
                className="surface-card surface-card-interactive rounded-2xl p-5 sm:text-right group"
              >
                <span className="font-mono text-[11px] text-ink-muted inline-flex items-center gap-1.5 sm:justify-end">
                  <span>Next Project</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
                <p className="mt-1.5 text-sm sm:text-base font-bold text-ink group-hover:text-primary-ink transition-colors">
                  {getDisplayClientName(nextProject, editorialMode)} — {nextProject.title}
                </p>
              </Link>
            )}
          </div>
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
