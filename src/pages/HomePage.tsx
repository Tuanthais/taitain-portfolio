import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Award, Download, GraduationCap } from 'lucide-react';
import { profileData, siteConfig } from '../data/profile';
import { projectsData } from '../data/projects';
import { skillCategories } from '../data/skills';
import { experienceData } from '../data/experience';
import { certificationsData, educationData } from '../data/education';
import { aiApplicationAreas } from '../data/aiSolutions';
import type { Project, ProjectCategory } from '../types/portfolio';
import { categoryAccents, pillarAccents } from '../lib/accents';
import { useCv } from '../components/CvContext';
import { ProfilePortrait } from '../components/assets';
import { LogoGrid } from '../components/LogoGrid';
import { Icon } from '../components/Icon';
import { CapabilityCard } from '../components/CapabilityCard';
import { ProjectCard } from '../components/ProjectCard';
import { CareerTimeline } from '../components/CareerTimeline';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { ContactSection } from '../components/ContactSection';
import { SkillChip } from '../components/SkillChip';
import { AiWorkflowVisual } from '../components/AiWorkflowVisual';
import {
  AnimatedCounter,
  MOTION_EASE,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from '../components/motion/MotionPrimitives';

const rotatingCapabilities = [
  { label: 'Technical & System Analysis', color: 'var(--pillar-tech)' },
  { label: 'Business Analysis & Consulting', color: 'var(--pillar-ba)' },
  { label: 'Product Ownership', color: 'var(--pillar-product)' },
  { label: 'Project Management & Delivery', color: 'var(--pillar-delivery)' },
  { label: 'AI & Intelligent Automation', color: 'var(--pillar-ai)' },
];

/** Exact 6 curated featured case studies mapped to existing project slugs */
const FEATURED_SLUGS = [
  'elmich-sapo-netsuite',
  'next-level-apparel',
  'abbott-ecommerce',
  'jollibee-ecommerce',
  'enterprise-rfid-tracking',
  'ai-testing-assistant',
] as const;

const featuredTabs: { id: 'all' | ProjectCategory; label: string; color: string }[] = [
  { id: 'all', label: 'All Featured', color: 'var(--primary)' },
  { id: 'integration', label: 'System Integration', color: categoryAccents.integration.hexVar },
  { id: 'ecommerce', label: 'E-commerce', color: categoryAccents.ecommerce.hexVar },
  { id: 'enterprise', label: 'Enterprise Systems', color: categoryAccents.enterprise.hexVar },
  { id: 'ai', label: 'AI & Automation', color: categoryAccents.ai.hexVar },
];

const statAccentById: Record<string, string> = {
  orgs: 'var(--pillar-tech)',
  projects: 'var(--pillar-product)',
  certs: 'var(--pillar-delivery)',
  edu: 'var(--pillar-ba)',
};

const careerProgression = [
  { label: 'Software Development', color: 'var(--pillar-tech)' },
  { label: 'Technology Consulting', color: 'var(--pillar-ba)' },
  { label: 'Business Analysis', color: 'var(--pillar-product)' },
  { label: 'Product Ownership & Project Delivery', color: 'var(--pillar-delivery)' },
  { label: 'AI Enablement', color: 'var(--pillar-ai)' },
];

const aiAreaAccent = (index: number): string => {
  const palette = [
    'var(--pillar-tech)',
    'var(--pillar-product)',
    'var(--pillar-ba)',
    'var(--pillar-ai)',
    'var(--pillar-ai)',
    'var(--pillar-delivery)',
    'var(--pillar-tech)',
    'var(--pillar-ba)',
  ];
  return palette[index % palette.length];
};

export function HomePage() {
  const { hasCv, downloadCv } = useCv();
  const showCvAction = hasCv || siteConfig.caseStudyEditorialMode;
  const prefersReduced = useReducedMotion();
  const [capIndex, setCapIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<'all' | ProjectCategory>('all');

  useEffect(() => {
    if (prefersReduced) return;
    const interval = window.setInterval(() => {
      setCapIndex((prev) => (prev + 1) % rotatingCapabilities.length);
    }, 3200);
    return () => window.clearInterval(interval);
  }, [prefersReduced]);

  const curatedFeatured = useMemo<Project[]>(() => {
    return FEATURED_SLUGS.map((slug) => projectsData.find((p) => p.slug === slug)).filter(
      (item): item is Project => Boolean(item)
    );
  }, []);

  const visibleFeatured = useMemo(() => {
    if (selectedCategory === 'all') return curatedFeatured;
    return curatedFeatured.filter((p) => p.category === selectedCategory);
  }, [curatedFeatured, selectedCategory]);

  const activeCapability = rotatingCapabilities[capIndex];
  const primaryDegrees = educationData.filter((e) => e.type === 'degree');
  const internationalPrograms = educationData.filter((e) => e.type === 'international');
  const oracleCerts = certificationsData.filter((c) => c.issuer.includes('Oracle'));

  return (
    <div>
      {/* 1. Hero & Personal Branding */}
      <section className="relative overflow-hidden border-b border-border-subtle bg-canvas">
        <div className="pointer-events-none absolute inset-0 dot-grid-bg opacity-65" aria-hidden="true" />
        <div
          className="hero-orb-a pointer-events-none absolute -top-28 right-[4%] w-[480px] h-[480px] rounded-full blur-[110px]"
          style={{
            background:
              'radial-gradient(circle, rgba(59,130,246,0.36) 0%, rgba(139,92,246,0.2) 55%, transparent 75%)',
          }}
          aria-hidden="true"
        />
        <div
          className="hero-orb-b pointer-events-none absolute -bottom-24 left-[8%] w-[380px] h-[380px] rounded-full blur-[100px]"
          style={{
            background:
              'radial-gradient(circle, rgba(34,211,238,0.22) 0%, rgba(20,184,166,0.16) 55%, transparent 75%)',
          }}
          aria-hidden="true"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42, ease: MOTION_EASE }}
                className="text-base sm:text-lg font-semibold text-ink mb-3 tracking-tight"
              >
                Hello, I&apos;m <span className="text-primary-ink">Thai Thanh Tuan</span>.
              </motion.p>

              <motion.h1
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.52, delay: 0.06, ease: MOTION_EASE }}
                className="text-display-lg-mobile sm:text-5xl lg:text-display-lg font-extrabold tracking-tight text-ink leading-[1.06]"
              >
                Bridging Business,{' '}
                <span className="text-accent-gradient">Technology &amp; Product</span>.
              </motion.h1>

              {/* Rotating Capability Indicator — fixed min-height prevents layout shift */}
              <div className="mt-5 min-h-[28px] flex items-center" aria-live="polite">
                {prefersReduced ? (
                  <p className="font-mono text-xs sm:text-sm text-ink-muted">
                    Technical &amp; System Analysis · Business Analysis · Product Ownership · Project Delivery · AI &amp; Automation
                  </p>
                ) : (
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeCapability.label}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.28, ease: MOTION_EASE }}
                      className="inline-flex items-center gap-2.5 text-sm sm:text-base font-medium"
                    >
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: activeCapability.color }}
                        aria-hidden="true"
                      />
                      <span className="font-mono text-xs sm:text-sm uppercase tracking-[0.08em] font-semibold" style={{ color: activeCapability.color }}>
                        {activeCapability.label}
                      </span>
                    </motion.div>
                  </AnimatePresence>
                )}
              </div>

              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, delay: 0.14, ease: MOTION_EASE }}
                className="mt-5 text-body-md sm:text-body-lg text-ink-secondary leading-relaxed max-w-2xl"
              >
                {profileData.heroDescription}
              </motion.p>

              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, delay: 0.22, ease: MOTION_EASE }}
                className="mt-9 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5"
              >
                <Link
                  to="/projects"
                  className="group min-h-[48px] px-6 rounded-xl bg-primary text-on-primary text-sm font-semibold hover:bg-primary-hover transition-all duration-200 hover:-translate-y-0.5 shadow-md hover:shadow-lg inline-flex items-center justify-center gap-2"
                >
                  <span>Explore Projects</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
                {showCvAction && (
                  <button
                    type="button"
                    onClick={downloadCv}
                    className="min-h-[48px] px-6 rounded-xl border border-border-strong bg-surface/85 backdrop-blur-sm hover:border-primary/60 text-ink text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>Download CV</span>
                  </button>
                )}
                <Link
                  to="/ai-automation"
                  className="group min-h-[48px] px-4 text-sm font-semibold text-pillar-ai hover:opacity-85 transition-opacity inline-flex items-center justify-center gap-1.5"
                >
                  <span>AI &amp; Automation Lab</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </motion.div>

              <motion.div
                initial={prefersReduced ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.55, delay: 0.3, ease: MOTION_EASE }}
                className="mt-9 pt-6 border-t border-border-subtle flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-ink-muted font-mono"
              >
                <span>{profileData.brandName}.</span>
                <span aria-hidden="true">·</span>
                <span>{profileData.location}</span>
                <span aria-hidden="true">·</span>
                <span>{profileData.educationSummary}</span>
              </motion.div>
            </div>

            {/* Right Portrait Slot with Refined Ambient Framing */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.97, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12, ease: MOTION_EASE }}
              className="lg:col-span-5"
            >
              <div className="relative max-w-sm lg:max-w-[392px] mx-auto">
                <div
                  className="pointer-events-none absolute -inset-2.5 rounded-[28px] blur-2xl opacity-35"
                  style={{
                    background:
                      'linear-gradient(135deg, var(--pillar-tech), var(--pillar-product), var(--pillar-ai))',
                  }}
                  aria-hidden="true"
                />
                <div className="relative glass-panel rounded-3xl p-4 sm:p-5 shadow-2xl">
                  <ProfilePortrait
                    assetId="portrait-hero"
                    aspectClass="aspect-[4/4.5]"
                    eager
                  />
                  <div className="mt-4 px-1 flex items-center justify-between text-xs font-mono">
                    <span className="text-ink-muted">{profileData.location}</span>
                    <span className="font-semibold text-primary-ink">{profileData.portraitBadge}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Brands & Organizations */}
      <section className="py-14 md:py-16 border-b border-border-subtle bg-canvas-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal>
            <p className="font-mono text-mono-xs uppercase tracking-[0.12em] text-ink-muted text-center mb-2">
              Project &amp; Ecosystem Experience
            </p>
            <h2 className="sr-only">Brands and Organizations</h2>
            <p className="text-center text-xs text-ink-faint mb-6 max-w-xl mx-auto">
              Organizations and brands encountered across consulting, integration, and business analysis engagements.
            </p>
          </Reveal>
          <LogoGrid brands={profileData.brands} />
        </div>
      </section>

      {/* 3. Professional Snapshot */}
      <section className="py-16 md:py-24 border-b border-border-subtle bg-canvas">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <Reveal className="lg:col-span-5">
              <p className="font-mono text-mono-xs uppercase tracking-[0.12em] text-pillar-ba font-semibold mb-3">
                Professional Snapshot
              </p>
              <h2 className="text-headline-lg-mobile md:text-headline-lg font-bold tracking-tight text-ink">
                {profileData.aboutHeadline}
              </h2>
              <p className="mt-4 text-body-md text-ink-secondary leading-relaxed">
                {profileData.aboutSummary}
              </p>
              <Link
                to="/about"
                className="group mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-ink hover:text-primary transition-colors"
              >
                <span>About Me &amp; Full Background</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </Reveal>

            <StaggerGroup className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {profileData.stats.map((stat) => {
                const accent = statAccentById[stat.id] || 'var(--primary)';
                return (
                  <StaggerItem key={stat.id}>
                    <div className="surface-card surface-card-interactive rounded-2xl p-6 h-full">
                      <div
                        className="w-10 h-10 rounded-xl border border-border-subtle flex items-center justify-center mb-4"
                        style={{
                          backgroundColor: `color-mix(in srgb, ${accent} 12%, transparent)`,
                          color: accent,
                        }}
                      >
                        <Icon name={stat.icon} className="w-5 h-5" />
                      </div>
                      <p className="text-title-lg font-bold text-ink tracking-tight">
                        {stat.id === 'orgs' ? (
                          <>
                            <AnimatedCounter value={4} /> Organizations
                          </>
                        ) : stat.id === 'projects' ? (
                          <>
                            <AnimatedCounter value={10} suffix="+" /> Project Experiences
                          </>
                        ) : stat.id === 'certs' ? (
                          <>
                            <AnimatedCounter value={3} /> Oracle NetSuite Certifications
                          </>
                        ) : (
                          stat.value
                        )}
                      </p>
                      <p className="mt-1.5 text-xs sm:text-sm text-ink-muted leading-relaxed">
                        {stat.description}
                      </p>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerGroup>
          </div>
        </div>
      </section>

      {/* 4. Five Pillars of Capability */}
      <section className="py-16 md:py-24 border-b border-border-subtle bg-canvas-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal className="max-w-2xl mb-10">
            <p className="font-mono text-mono-xs uppercase tracking-[0.12em] text-primary-ink font-semibold mb-2">
              Core Capabilities
            </p>
            <h2 className="text-headline-lg-mobile md:text-headline-lg font-bold tracking-tight text-ink">
              Five Pillars of Capability
            </h2>
            <p className="mt-3 text-body-md text-ink-muted">
              A multidisciplinary profile connecting technical feasibility, business clarity, product value, structured delivery, and practical AI workflows.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono">
              {Object.values(pillarAccents).map((p) => (
                <span key={p.id} className="inline-flex items-center gap-1.5 text-ink-muted">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: p.hexVar }}
                    aria-hidden="true"
                  />
                  <span>{p.label}</span>
                </span>
              ))}
            </div>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 lg:grid-cols-6 gap-5" stagger={0.07}>
            {profileData.pillars.map((pillar) => (
              <CapabilityCard key={pillar.id} pillar={pillar} />
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 5. Featured Case Studies (Curated 6) */}
      <section className="py-16 md:py-24 border-b border-border-subtle bg-canvas">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <p className="font-mono text-mono-xs uppercase tracking-[0.12em] text-pillar-product font-semibold mb-2">
                Selected Work
              </p>
              <h2 className="text-headline-lg-mobile md:text-headline-lg font-bold tracking-tight text-ink">
                Featured Case Studies
              </h2>
              <p className="mt-2.5 text-body-md text-ink-muted max-w-2xl">
                Six representative engagements across system integration, e-commerce platforms, enterprise digital transformation, and AI-assisted testing.
              </p>
            </div>
            <Link
              to="/projects"
              className="group min-h-[44px] px-5 rounded-xl border border-border-strong bg-surface hover:border-primary/60 text-sm font-semibold text-ink transition-all inline-flex items-center justify-center gap-2 shrink-0"
            >
              <span>View All {projectsData.length} Projects</span>
              <ArrowRight
                className="w-4 h-4 text-primary-ink transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </Reveal>

          {/* Animated Category Filter Tabs */}
          <div
            className="inline-flex max-w-full items-center gap-1 p-1.5 rounded-xl bg-surface-muted border border-border-subtle overflow-x-auto no-scrollbar mb-9"
            role="tablist"
            aria-label="Filter featured case studies"
          >
            {featuredTabs.map((tab) => {
              const active = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`relative min-h-[38px] px-4 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active ? 'text-ink font-semibold' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="home-featured-tab"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-surface shadow-sm border border-border-subtle"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-2">
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: tab.color }}
                      aria-hidden="true"
                    />
                    <span>{tab.label}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: MOTION_EASE }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {visibleFeatured.map((project) => (
                <ProjectCard key={project.slug} project={project} variant="compact" />
              ))}
            </motion.div>
          </AnimatePresence>

          <div className="mt-10 text-center">
            <Link
              to="/projects"
              className="group inline-flex items-center gap-2 min-h-[48px] px-6 rounded-xl bg-primary-soft border border-primary/35 hover:bg-primary hover:text-on-primary text-sm font-semibold text-primary-ink transition-all duration-200"
            >
              <span>Browse Complete Portfolio ({projectsData.length} Projects)</span>
              <ArrowRight
                className="w-4 h-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. AI & Intelligent Automation */}
      <section className="py-16 md:py-24 border-b border-border-subtle bg-canvas-subtle relative overflow-hidden">
        <div
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[280px] rounded-full blur-[120px] opacity-20"
          style={{ background: 'linear-gradient(90deg, var(--pillar-tech), var(--pillar-ai))' }}
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="font-mono text-mono-xs uppercase tracking-[0.12em] text-pillar-ai font-semibold mb-2">
                AI &amp; Intelligent Automation
              </p>
              <h2 className="text-headline-lg-mobile md:text-headline-lg font-bold tracking-tight text-ink">
                Practical AI Workflows &amp; Solutions
              </h2>
              <p className="mt-2.5 text-body-md text-ink-muted max-w-2xl">
                Integrating AI as a practical capability across documentation, design, analysis, knowledge access, testing workflows, and technical research—clearly separating applied workflows from conceptual demonstrations.
              </p>
            </div>
            <Link
              to="/ai-automation"
              className="group min-h-[44px] px-5 rounded-xl border border-pillar-ai/45 bg-pillar-ai/10 hover:bg-pillar-ai/20 text-sm font-semibold text-pillar-ai transition-colors inline-flex items-center justify-center gap-2 shrink-0"
            >
              <span>Explore AI &amp; Automation Lab</span>
              <ArrowRight
                className="w-4 h-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </Reveal>

          <Reveal className="mb-10">
            <AiWorkflowVisual />
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" stagger={0.04}>
            {aiApplicationAreas.map((area, idx) => {
              const accent = aiAreaAccent(idx);
              return (
                <StaggerItem key={area.id}>
                  <div className="surface-card surface-card-interactive rounded-2xl p-5 h-full">
                    <div className="flex items-center justify-between gap-2 mb-3.5">
                      <div
                        className="w-9 h-9 rounded-xl border border-border-subtle flex items-center justify-center"
                        style={{
                          backgroundColor: `color-mix(in srgb, ${accent} 13%, transparent)`,
                          color: accent,
                        }}
                      >
                        <Icon name={area.icon} className="w-4 h-4" />
                      </div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-ink-faint">
                        {area.tag}
                      </span>
                    </div>
                    <h3 className="text-sm sm:text-base font-bold text-ink leading-snug">
                      {area.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-ink-secondary leading-relaxed">
                      {area.homeDescription}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* 7. Career Journey */}
      <section className="py-16 md:py-24 border-b border-border-subtle bg-canvas">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <p className="font-mono text-mono-xs uppercase tracking-[0.12em] text-pillar-delivery font-semibold mb-2">
                Experience
              </p>
              <h2 className="text-headline-lg-mobile md:text-headline-lg font-bold tracking-tight text-ink">
                Career Journey
              </h2>
            </div>
            <Link
              to="/experience"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-primary-ink hover:text-primary transition-colors shrink-0"
            >
              <span>View Detailed Experience</span>
              <ArrowRight
                className="w-4 h-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </Reveal>

          {/* Visual Progression Ribbon */}
          <Reveal className="mb-10 surface-card rounded-2xl px-5 py-4">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs sm:text-sm font-medium">
              {careerProgression.map((step, idx) => (
                <span key={step.label} className="inline-flex items-center gap-3">
                  <span className="inline-flex items-center gap-2 text-ink">
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: step.color }}
                      aria-hidden="true"
                    />
                    <span>{step.label}</span>
                  </span>
                  {idx < careerProgression.length - 1 && (
                    <ArrowRight className="w-3.5 h-3.5 text-ink-faint shrink-0" aria-hidden="true" />
                  )}
                </span>
              ))}
            </div>
          </Reveal>

          <CareerTimeline items={experienceData} variant="summary" />
        </div>
      </section>

      {/* 8. Technology Ecosystem (All 6 Categories) */}
      <section className="py-16 md:py-24 border-b border-border-subtle bg-canvas-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal className="max-w-2xl mb-10">
            <p className="font-mono text-mono-xs uppercase tracking-[0.12em] text-pillar-tech font-semibold mb-2">
              Technology Ecosystem
            </p>
            <h2 className="text-headline-lg-mobile md:text-headline-lg font-bold tracking-tight text-ink">
              Platforms, Systems &amp; Tools
            </h2>
            <p className="mt-2 text-sm text-ink-muted">
              Hover, focus, or tap any item to see practical context—distinguishing hands-on development, integration work, system research, and daily tool usage.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {skillCategories.map((category) => (
              <Reveal key={category.id} className="surface-card rounded-2xl p-6 flex flex-col">
                <h3 className="text-title-md font-bold text-ink mb-4">{category.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <SkillChip
                      key={item.name}
                      name={item.name}
                      context={item.context}
                      logoSrc={item.logoSrc}
                      mono={item.mono}
                      accentClass={
                        item.accent
                          ? 'border-pillar-ai/40 bg-pillar-ai/10 text-pillar-ai hover:border-pillar-ai'
                          : undefined
                      }
                    />
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Education & Certifications (Concise Highlights) */}
      <section className="py-16 md:py-24 bg-canvas">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="font-mono text-mono-xs uppercase tracking-[0.12em] text-pillar-delivery font-semibold mb-2">
                Credentials
              </p>
              <h2 className="text-headline-lg-mobile md:text-headline-lg font-bold tracking-tight text-ink">
                Education &amp; Certifications
              </h2>
            </div>
            <Link
              to="/about"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-primary-ink hover:text-primary transition-colors shrink-0"
            >
              <span>Full Academic &amp; Credential Details</span>
              <ArrowRight
                className="w-4 h-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Reveal className="surface-card rounded-2xl p-6 sm:p-7">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-pillar-tech/12 text-pillar-tech flex items-center justify-center">
                  <GraduationCap className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-title-lg font-bold text-ink">Academic &amp; Global Exposure</h3>
              </div>
              <div className="space-y-3">
                {primaryDegrees.map((edu) => (
                  <div
                    key={edu.id}
                    className="p-4 rounded-xl border border-border-subtle bg-surface-muted/60"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <p className="text-sm font-semibold text-ink">{edu.degree}</p>
                      <span className="font-mono text-[11px] text-pillar-tech font-medium tabular-nums">
                        {edu.period}
                      </span>
                    </div>
                    <p className="text-xs text-ink-muted mt-1">
                      {edu.institution} · {edu.statusOrGpa}
                    </p>
                  </div>
                ))}
                <p className="pt-2 text-xs text-ink-muted leading-relaxed">
                  International programs in Japan:{' '}
                  {internationalPrograms.map((p) => p.institution).join(' · ')}.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.06} className="surface-card rounded-2xl p-6 sm:p-7">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-pillar-delivery/12 text-pillar-delivery flex items-center justify-center">
                  <Award className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-title-lg font-bold text-ink">Oracle NetSuite Certifications</h3>
              </div>
              <div className="space-y-3">
                {oracleCerts.map((cert) => (
                  <div
                    key={cert.id}
                    className="p-4 rounded-xl border border-border-subtle bg-surface-muted/60 flex items-start justify-between gap-3"
                  >
                    <div>
                      <p className="text-sm font-semibold text-ink leading-snug">{cert.title}</p>
                      <p className="text-xs text-ink-muted mt-1">{cert.issuer}</p>
                    </div>
                    <span className="font-mono text-[11px] text-ink-muted shrink-0 tabular-nums">
                      {cert.date}
                    </span>
                  </div>
                ))}
                <p className="pt-2 text-xs text-ink-muted">
                  Plus Japanese Language Certificate equivalent to N3 (HUTECH, March 2023) and Talented Student recognition (2018).
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 10. Testimonials (Automatically hidden when zero verified entries exist) */}
      <TestimonialsSection mode="carousel" />

      {/* 11. Contact & Download CV */}
      <ContactSection />
    </div>
  );
}
