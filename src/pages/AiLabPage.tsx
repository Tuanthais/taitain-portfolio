import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Maximize2,
  Play,
  ShieldCheck,
} from 'lucide-react';
import {
  aiApplicationAreas,
  aiExplorationTopics,
  aiLabConfig,
  aiLayers,
  aiLifecycleSteps,
  aiOrchestrationSteps,
  aiToolsEcosystem,
  responsibleAiFlow,
  responsibleAiPrinciplesDetailed,
} from '../data/aiSolutions';
import { getProjectBySlug } from '../data/projects';
import { solutionStatusMeta } from '../lib/caseStudyConfig';
import { getApprovedProjectCover } from '../lib/contentIntegrity';
import { getTechnologyAssetId } from '../data/technologyLogos';
import type { AiDemoId } from '../types/portfolio';
import { Icon } from '../components/Icon';
import { SafeImage } from '../components/SafeImage';
import { TechnologyLogo } from '../components/assets';
import { DiagramModal } from '../components/DiagramModal';
import { AiFlowSummary } from '../components/AiFlowSummary';
import { ContactSection } from '../components/ContactSection';
import { AiEcosystemHero } from '../components/ai-lab/AiEcosystemHero';
import { AiCapabilityBento } from '../components/ai-lab/AiCapabilityBento';
import { AiToolsEcosystemPanel } from '../components/ai-lab/AiToolsEcosystemPanel';
import { AiWorkflowOrchestrator } from '../components/ai-lab/AiWorkflowOrchestrator';
import { AiPlaygroundSection } from '../components/ai-lab/AiPlaygroundSection';
import {
  MOTION_EASE,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from '../components/motion/MotionPrimitives';

const featuredAiProjectConfig: { slug: string; demoId: AiDemoId; demoLabel: string }[] = [
  {
    slug: 'erp-ai-knowledge-assistant',
    demoId: 'erp-knowledge',
    demoLabel: 'Try Chat Demo',
  },
  {
    slug: 'ai-testing-assistant',
    demoId: 'testing-assistant',
    demoLabel: 'Try n8n Demo',
  },
  {
    slug: 'ai-business-analysis-workflow',
    demoId: 'workflow-orchestration',
    demoLabel: 'Explore Workflow',
  },
];

export function AiLabPage() {
  const reduceMotion = useReducedMotion();
  const [activeDemo, setActiveDemo] = useState<AiDemoId>('ba-assistant');
  const [activeLifecycleIdx, setActiveLifecycleIdx] = useState<number>(1);
  const [diagramModalOpen, setDiagramModalOpen] = useState(false);

  const featuredProjects = featuredAiProjectConfig
    .map((cfg) => {
      const project = getProjectBySlug(cfg.slug);
      return project ? { ...cfg, project } : null;
    })
    .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));

  const visibleExplorationTopics = aiExplorationTopics.filter((t) => t.visible !== false);
  const activeLifecycle = aiLifecycleSteps[activeLifecycleIdx] ?? aiLifecycleSteps[0];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  const handleLaunchDemo = (demoId: AiDemoId) => {
    setActiveDemo(demoId);
    scrollToSection('interactive-demos');
  };

  return (
    <div>
      {/* 1. AI Innovation Lab Hero */}
      <AiEcosystemHero
        tools={aiToolsEcosystem}
        onExploreSolutions={() => scrollToSection('ai-solutions')}
        onTryDemos={() => scrollToSection('interactive-demos')}
      />

      {/* 2. Three Levels of AI Capability */}
      <section className="py-16 md:py-24 border-b border-border-subtle bg-canvas-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal className="max-w-3xl mb-10">
            <p className="font-mono text-mono-xs uppercase tracking-[0.12em] text-pillar-ai font-semibold mb-2">
              Capability Categories
            </p>
            <h2 className="text-headline-lg-mobile md:text-headline-lg font-bold tracking-tight text-ink">
              Three Levels of AI Capability
            </h2>
            <p className="mt-2.5 text-sm sm:text-body-md text-ink-secondary leading-relaxed">
              Presented as complementary capability categories—from personal productivity to orchestrated workflows and practical solution design—rather than proficiency ratings or certification levels.
            </p>
          </Reveal>

          <div className="relative">
            {/* Subtle horizontal progression connector on desktop */}
            <div
              className="hidden md:block pointer-events-none absolute top-11 left-[14%] right-[14%] h-[2px] bg-gradient-to-r from-pillar-ba/45 via-pillar-tech/45 to-pillar-ai/60"
              aria-hidden="true"
            />
            <StaggerGroup className="relative grid grid-cols-1 md:grid-cols-3 gap-5">
              {aiLayers.map((layer) => {
                const accent = layer.accentVar || 'var(--pillar-ai)';
                return (
                  <StaggerItem key={layer.layer}>
                    <article className="surface-card surface-card-interactive rounded-2xl p-6 h-full relative overflow-hidden flex flex-col">
                      <div
                        className="pointer-events-none absolute top-0 inset-x-0 h-[3px]"
                        style={{ backgroundColor: accent }}
                        aria-hidden="true"
                      />
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span
                          className="font-mono text-[11px] uppercase tracking-[0.12em] font-bold"
                          style={{ color: accent }}
                        >
                          {layer.layer}
                        </span>
                        <div
                          className="w-10 h-10 rounded-xl border border-border-subtle flex items-center justify-center"
                          style={{
                            backgroundColor: `color-mix(in srgb, ${accent} 13%, transparent)`,
                            color: accent,
                          }}
                        >
                          <Icon name={layer.icon} className="w-5 h-5" />
                        </div>
                      </div>
                      <h3 className="text-title-lg font-bold text-ink">{layer.title}</h3>
                      <p className="mt-2 text-sm text-ink-secondary leading-relaxed">
                        {layer.description}
                      </p>
                      <ul className="mt-5 pt-4 border-t border-border-subtle space-y-2.5">
                        {layer.items.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-sm text-ink">
                            <CheckCircle2
                              className="w-4 h-4 shrink-0 mt-0.5"
                              style={{ color: accent }}
                              aria-hidden="true"
                            />
                            <span className="leading-snug">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  </StaggerItem>
                );
              })}
            </StaggerGroup>
          </div>
        </div>
      </section>

      {/* 3. Interactive AI Playground (4 Deterministic Frontend Simulations) */}
      <section
        id="interactive-demos"
        className="scroll-mt-20 py-16 md:py-24 border-b border-border-subtle bg-canvas"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal className="max-w-3xl mb-8">
            <p className="font-mono text-mono-xs uppercase tracking-[0.12em] text-pillar-product font-semibold mb-2">
              Interactive AI Playground
            </p>
            <h2 className="text-headline-lg-mobile md:text-headline-lg font-bold tracking-tight text-ink">
              Try Four Interactive AI Simulations
            </h2>
            <p className="mt-2.5 text-sm sm:text-body-md text-ink-secondary leading-relaxed">
              Explore practical AI workflows firsthand across requirement analysis, n8n-inspired QA preparation, ERP knowledge assistance, and multi-tool orchestration.
            </p>
          </Reveal>

          <AiPlaygroundSection activeDemo={activeDemo} onChangeDemo={setActiveDemo} />
        </div>
      </section>

      {/* 4. AI-powered Professional Capabilities (8-Area Interactive Bento) */}
      <section className="py-16 md:py-24 border-b border-border-subtle bg-canvas-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal className="max-w-3xl mb-10">
            <p className="font-mono text-mono-xs uppercase tracking-[0.12em] text-pillar-tech font-semibold mb-2">
              Professional Capabilities
            </p>
            <h2 className="text-headline-lg-mobile md:text-headline-lg font-bold tracking-tight text-ink">
              AI-powered Professional Capabilities
            </h2>
            <p className="mt-2.5 text-sm sm:text-body-md text-ink-secondary leading-relaxed">
              Select any capability tile to inspect representative use cases, tools, typical inputs, outputs, deliverables, and linked case studies without leaving this page.
            </p>
          </Reveal>

          <AiCapabilityBento areas={aiApplicationAreas} onLaunchDemo={handleLaunchDemo} />
        </div>
      </section>

      {/* 5. My AI Ecosystem */}
      <section className="py-16 md:py-24 border-b border-border-subtle bg-canvas">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal className="max-w-3xl mb-10">
            <p className="font-mono text-mono-xs uppercase tracking-[0.12em] text-pillar-ba font-semibold mb-2">
              Toolkit &amp; Roles
            </p>
            <h2 className="text-headline-lg-mobile md:text-headline-lg font-bold tracking-tight text-ink">
              My AI Ecosystem
            </h2>
            <p className="mt-2.5 text-sm sm:text-body-md text-ink-secondary leading-relaxed">
              Specialized tools supporting analysis, research, UI/UX design, rapid prototyping, development, and workflow automation. Select any tool to view usage scope, inputs, outputs, and related projects.
            </p>
          </Reveal>

          <AiToolsEcosystemPanel
            tools={aiToolsEcosystem}
            capabilities={aiApplicationAreas}
          />
        </div>
      </section>

      {/* 6. AI Workflow Orchestration (9-Stage Representative Flow) */}
      <section className="py-16 md:py-24 border-b border-border-subtle bg-canvas-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <Reveal className="max-w-2xl">
              <p className="font-mono text-mono-xs uppercase tracking-[0.12em] text-pillar-ai font-semibold mb-2">
                End-to-End Orchestration
              </p>
              <h2 className="text-headline-lg-mobile md:text-headline-lg font-bold tracking-tight text-ink">
                AI Workflow Orchestration
              </h2>
              <p className="mt-2.5 text-sm text-ink-secondary leading-relaxed">
                Nine representative stages illustrating how AI tools contribute from business requirement intake through validated delivery.
              </p>
            </Reveal>
            <button
              type="button"
              onClick={() => setDiagramModalOpen(true)}
              className="min-h-[44px] px-4 rounded-xl border border-border-subtle hover:border-pillar-ai bg-surface text-sm font-semibold text-ink inline-flex items-center gap-2 shrink-0 cursor-pointer transition-colors"
            >
              <Maximize2 className="w-4 h-4 text-pillar-ai" aria-hidden="true" />
              <span>Fullscreen Preview</span>
            </button>
          </div>

          <AiWorkflowOrchestrator steps={aiOrchestrationSteps} />
        </div>
      </section>

      {/* 7. Featured AI Solutions (Reusing Existing 3 AI Project Records) */}
      <section
        id="ai-solutions"
        className="scroll-mt-20 py-16 md:py-24 border-b border-border-subtle bg-canvas"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal className="max-w-3xl mb-10">
            <p className="font-mono text-mono-xs uppercase tracking-[0.12em] text-pillar-ai font-semibold mb-2">
              Project Showcases
            </p>
            <h2 className="text-headline-lg-mobile md:text-headline-lg font-bold tracking-tight text-ink">
              Featured AI Solutions
            </h2>
            <p className="mt-2.5 text-sm sm:text-body-md text-ink-secondary leading-relaxed">
              Pulled directly from the centralized portfolio project records, with clear maturity status distinguishing conceptual solutions, prototypes, and applied workflows.
            </p>
          </Reveal>

          <div className="space-y-8">
            {featuredProjects.map(({ project, demoId, demoLabel }) => {
              const statusInfo = project.solutionStatus
                ? solutionStatusMeta[project.solutionStatus]
                : null;
              const problemText = project.challenges[0]?.problemDescription || project.contextAndObjectives;
              const toolsList =
                project.connectedSystems && project.connectedSystems.length > 0
                  ? project.connectedSystems
                  : project.existingSystems
                    ? [project.existingSystems]
                    : [];

              const approvedCover = getApprovedProjectCover(project);
              const recognizedTools = toolsList.filter((t) => Boolean(getTechnologyAssetId(t)));

              return (
                <Reveal key={project.slug}>
                  <article className="surface-card rounded-3xl overflow-hidden relative">
                    <div
                      className="pointer-events-none absolute top-0 inset-x-0 h-[3px]"
                      style={{ backgroundColor: statusInfo?.accentVar || 'var(--pillar-ai)' }}
                      aria-hidden="true"
                    />
                    <div className={approvedCover ? 'grid grid-cols-1 lg:grid-cols-12' : ''}>
                      {/* Real Approved Visual Only (omitted when none exists) */}
                      {approvedCover && (
                        <div className="lg:col-span-5 bg-surface-muted border-b lg:border-b-0 lg:border-r border-border-subtle relative min-h-[240px]">
                          <SafeImage
                            src={approvedCover.src}
                            alt={approvedCover.alt}
                            className="w-full h-full object-cover"
                            containerClassName="w-full h-full min-h-[240px]"
                            fallbackLabel={project.title}
                          />
                          {approvedCover.label && (
                            <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-md bg-slate-950/75 backdrop-blur-sm font-mono text-[10px] uppercase tracking-wider text-white">
                              {approvedCover.label}
                            </span>
                          )}
                        </div>
                      )}

                      {/* Content */}
                      <div
                        className={`${
                          approvedCover ? 'lg:col-span-7' : ''
                        } p-6 sm:p-8 flex flex-col justify-between gap-6`}
                      >
                        <div className="space-y-4">
                          {/* Compact Brand / Tool Identity Row */}
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <div className="flex flex-wrap items-center gap-2.5">
                              {recognizedTools.slice(0, 4).map((tool) => (
                                <span key={tool} title={tool} className="inline-flex">
                                  <TechnologyLogo
                                    name={tool}
                                    size="sm"
                                    accentVar={statusInfo?.accentVar || 'var(--pillar-ai)'}
                                  />
                                </span>
                              ))}
                              <span className="font-mono text-xs uppercase tracking-wider text-pillar-ai font-semibold">
                                Role: {project.role}
                              </span>
                            </div>

                            {statusInfo && (
                              <span
                                className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold"
                                style={{ color: statusInfo.accentVar }}
                              >
                                <span
                                  className="w-1.5 h-1.5 rounded-full"
                                  style={{ backgroundColor: statusInfo.accentVar }}
                                  aria-hidden="true"
                                />
                                <span>{statusInfo.label}</span>
                              </span>
                            )}
                          </div>

                          <div>
                            <h3 className="text-title-lg sm:text-headline-md font-bold text-ink">
                              {project.title}
                            </h3>
                            <p className="mt-2 text-sm sm:text-body-md text-ink-secondary leading-relaxed max-w-3xl">
                              {project.summary}
                            </p>
                            {statusInfo && (
                              <p className="mt-1.5 font-mono text-[11px] text-ink-muted">
                                {project.solutionStatusNote || statusInfo.description}
                              </p>
                            )}
                          </div>

                          <div className="rounded-xl border border-border-subtle bg-surface-muted/60 p-4">
                            <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted font-semibold mb-1">
                              Problem Statement
                            </p>
                            <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                              {problemText}
                            </p>
                          </div>

                          {project.aiArchitecture && (
                            <div className="pt-1">
                              <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted font-semibold mb-2.5">
                                Representative Workflow
                              </p>
                              <AiFlowSummary
                                architecture={project.aiArchitecture}
                                accentVar={statusInfo?.accentVar || 'var(--pillar-ai)'}
                              />
                            </div>
                          )}
                        </div>

                        <div className="pt-5 border-t border-border-subtle flex flex-wrap items-center justify-between gap-4">
                          <div className="flex flex-wrap gap-1.5">
                            {toolsList.map((tool) => (
                              <span
                                key={tool}
                                className="inline-flex items-center gap-1.5 font-mono text-[11px] px-2.5 py-1 rounded-md bg-surface-muted border border-border-subtle text-ink-secondary"
                              >
                                <TechnologyLogo name={tool} size="xs" bare />
                                <span>{tool}</span>
                              </span>
                            ))}
                          </div>

                          <div className="flex flex-wrap items-center gap-2.5">
                            <button
                              type="button"
                              onClick={() => handleLaunchDemo(demoId)}
                              className="min-h-[40px] px-3.5 rounded-xl border border-border-strong bg-surface hover:border-pillar-ai text-xs sm:text-sm font-semibold text-ink inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                            >
                              <Play className="w-3.5 h-3.5 text-pillar-ai" aria-hidden="true" />
                              <span>{demoLabel}</span>
                            </button>
                            <Link
                              to={`/projects/${project.slug}`}
                              className="min-h-[40px] px-4 rounded-xl bg-primary hover:bg-primary-hover text-on-primary text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors"
                            >
                              <span>View Case Study</span>
                              <ArrowRight className="w-4 h-4" aria-hidden="true" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. AI-enabled Product & Delivery Lifecycle (7 Interactive Stages) */}
      <section className="py-16 md:py-24 border-b border-border-subtle bg-canvas-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal className="max-w-3xl mb-10">
            <p className="font-mono text-mono-xs uppercase tracking-[0.12em] text-pillar-product font-semibold mb-2">
              Delivery Lifecycle
            </p>
            <h2 className="text-headline-lg-mobile md:text-headline-lg font-bold tracking-tight text-ink">
              AI-enabled Product &amp; Delivery Lifecycle
            </h2>
            <p className="mt-2.5 text-sm sm:text-body-md text-ink-secondary leading-relaxed">
              Select any stage to see how AI assists execution while human judgment retains decision ownership.
            </p>
          </Reveal>

          <div
            className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 mb-5"
            role="tablist"
            aria-label="AI-enabled delivery lifecycle stages"
          >
            {aiLifecycleSteps.map((stage, idx) => {
              const active = idx === activeLifecycleIdx;
              const accent = stage.accentVar || 'var(--pillar-ai)';
              return (
                <button
                  key={stage.id || stage.step}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveLifecycleIdx(idx)}
                  className={`rounded-xl border p-3.5 text-left transition-all cursor-pointer flex flex-col justify-between min-h-[86px] ${
                    active
                      ? 'bg-surface-elevated border-transparent shadow-md'
                      : 'bg-surface border-border-subtle hover:border-border-strong'
                  }`}
                  style={active ? { boxShadow: `0 0 0 2px ${accent}` } : undefined}
                >
                  <span
                    className="font-mono text-[10px] font-bold"
                    style={{ color: active ? accent : 'var(--ink-muted)' }}
                  >
                    {stage.step}
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-ink leading-snug mt-2">
                    {stage.title}
                  </span>
                </button>
              );
            })}
          </div>

          {activeLifecycle && (
            <div className="surface-card rounded-3xl p-6 sm:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeLifecycle.id || activeLifecycle.step}
                  initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.2, ease: MOTION_EASE }}
                  className="space-y-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p
                        className="font-mono text-[11px] uppercase tracking-wider font-bold"
                        style={{ color: activeLifecycle.accentVar || 'var(--pillar-ai)' }}
                      >
                        Stage {activeLifecycle.step} · {activeLifecycle.title}
                      </p>
                      <p className="text-sm text-ink-secondary mt-1">{activeLifecycle.application}</p>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {(activeLifecycle.tools ?? []).map((tool) => (
                        <span
                          key={tool}
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] px-2.5 py-1 rounded-md border border-border-subtle bg-surface-muted text-ink"
                        >
                          <TechnologyLogo name={tool} size="xs" bare />
                          <span>{tool}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="rounded-xl border border-border-subtle bg-surface p-4">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted font-semibold mb-1.5">
                        Professional Activity
                      </p>
                      <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                        {activeLifecycle.professionalActivity}
                      </p>
                    </div>
                    <div className="rounded-xl border border-border-subtle bg-surface p-4">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-pillar-ai font-semibold mb-1.5">
                        AI-assisted Activity
                      </p>
                      <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                        {activeLifecycle.aiActivity}
                      </p>
                    </div>
                    <div className="rounded-xl border border-border-subtle bg-surface p-4">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted font-semibold mb-1.5">
                        Typical Deliverables
                      </p>
                      <ul className="space-y-1 text-xs sm:text-sm text-ink font-medium">
                        {(activeLifecycle.deliverables ?? [activeLifecycle.output]).map((del) => (
                          <li key={del}>• {del}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-xl border border-success/35 bg-success/10 p-4">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-success font-semibold mb-1.5 flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Human Decision Point</span>
                      </p>
                      <p className="text-xs sm:text-sm text-ink leading-relaxed">
                        {activeLifecycle.humanGate}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          )}
        </div>
      </section>

      {/* 9. Responsible AI & Human Validation */}
      <section className="py-16 md:py-24 border-b border-border-subtle bg-canvas">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="surface-card rounded-3xl p-6 sm:p-10 space-y-8">
            <div className="flex items-start gap-3.5 max-w-2xl">
              <div className="w-11 h-11 rounded-xl bg-success/15 text-success flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-success font-semibold">
                  Governance &amp; Accountability
                </p>
                <h2 className="text-headline-md font-bold text-ink mt-0.5">
                  Responsible AI &amp; Human Validation
                </h2>
                <p className="text-sm text-ink-secondary mt-1.5 leading-relaxed">
                  Responsible AI usage is built into every stage of delivery—never added as an afterthought.
                </p>
              </div>
            </div>

            {/* Visual Flow: AI Output -> Human Review -> Validation -> Approved Deliverable */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {responsibleAiFlow.map((node, idx) => (
                <div
                  key={node.step}
                  className="relative rounded-2xl border border-border-subtle bg-surface-muted/60 p-4 flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span
                      className="font-mono text-[10px] font-bold"
                      style={{ color: node.color }}
                    >
                      {node.step}
                    </span>
                    {idx < responsibleAiFlow.length - 1 && (
                      <ArrowRight
                        className="w-4 h-4 text-ink-faint hidden lg:block"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <p className="text-sm font-bold text-ink">{node.label}</p>
                  <p className="text-xs text-ink-secondary mt-1 leading-relaxed">{node.detail}</p>
                </div>
              ))}
            </div>

            {/* 7 Core Working Principles */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-5 pt-4 border-t border-border-subtle">
              {responsibleAiPrinciplesDetailed.map((principle) => (
                <div key={principle.id} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <h3 className="text-sm font-bold text-ink">{principle.title}</h3>
                    <p className="text-xs text-ink-secondary mt-0.5 leading-relaxed">
                      {principle.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10. Continuous AI Exploration (Configurable) */}
      {aiLabConfig.showExplorationSection && visibleExplorationTopics.length > 0 && (
        <section className="py-16 md:py-24 border-b border-border-subtle bg-canvas-subtle">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <Reveal className="max-w-3xl mb-10">
              <p className="font-mono text-mono-xs uppercase tracking-[0.12em] text-pillar-product font-semibold mb-2 inline-flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Exploration Areas &amp; Future Interests</span>
              </p>
              <h2 className="text-headline-lg-mobile md:text-headline-lg font-bold tracking-tight text-ink">
                Continuous AI Exploration
              </h2>
              <p className="mt-2.5 text-sm text-ink-secondary leading-relaxed">
                Ongoing research themes and future areas of interest—distinct from completed projects or confirmed production deployments.
              </p>
            </Reveal>

            <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" stagger={0.04}>
              {visibleExplorationTopics.map((topic) => (
                <StaggerItem key={topic.id}>
                  <article className="rounded-2xl border border-dashed border-border-strong bg-surface p-5 h-full flex flex-col justify-between">
                    <div>
                      <span
                        className="font-mono text-[10px] uppercase tracking-wider font-semibold"
                        style={{ color: topic.accentVar || 'var(--pillar-ai)' }}
                      >
                        {topic.focusLabel}
                      </span>
                      <h3 className="text-sm sm:text-base font-bold text-ink mt-1.5">
                        {topic.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-ink-secondary mt-2 leading-relaxed">
                        {topic.description}
                      </p>
                    </div>
                  </article>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </section>
      )}

      <ContactSection />

      <DiagramModal
        isOpen={diagramModalOpen}
        onClose={() => setDiagramModalOpen(false)}
        title="AI-Powered Business Analysis Ecosystem"
        caption="Representative multi-tool workflow orchestration with human review checkpoints."
      >
        <AiWorkflowOrchestrator steps={aiOrchestrationSteps} />
      </DiagramModal>
    </div>
  );
}
