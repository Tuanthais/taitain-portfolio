import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDown,
  ArrowRight,
  Download,
  ExternalLink,
  Globe,
  GraduationCap,
  ImageIcon,
  Languages,
  Maximize2,
} from 'lucide-react';
import { profileData, siteConfig } from '../data/profile';
import { skillCategories } from '../data/skills';
import { certificationsData, educationData } from '../data/education';
import { getProjectBySlug } from '../data/projects';
import { cleanPublicText, getDisplayClientName } from '../lib/contentIntegrity';
import { useCv } from '../components/CvContext';
import { OrganizationLogo, ProfilePortrait } from '../components/assets';
import { SafeImage } from '../components/SafeImage';
import { InteractiveFivePillars } from '../components/InteractiveFivePillars';
import { TechnologyEcosystem } from '../components/TechnologyEcosystem';
import { CertificationsSection } from '../components/CertificationsSection';
import { DiagramModal } from '../components/DiagramModal';
import { ContactSection } from '../components/ContactSection';
import { Reveal, StaggerGroup, StaggerItem } from '../components/motion/MotionPrimitives';

const stageAccent = (index: number): string => {
  const palette = [
    'var(--pillar-tech)',
    'var(--pillar-ba)',
    'var(--pillar-product)',
    'var(--pillar-delivery)',
    'var(--pillar-ai)',
  ];
  return palette[index % palette.length];
};

export function AboutPage() {
  const { hasCv, downloadCv } = useCv();
  const editorialMode = siteConfig.caseStudyEditorialMode;
  const showCvAction = hasCv || editorialMode;
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    alt: string;
    title: string;
    caption?: string;
  } | null>(null);

  const degrees = educationData.filter((e) => e.type === 'degree');
  const international = educationData.filter((e) => e.type === 'international');

  return (
    <div>
      {/* 1. Personal Hero */}
      <section className="relative overflow-hidden border-b border-border-subtle bg-canvas py-14 sm:py-20">
        <div
          className="pointer-events-none absolute -top-20 right-[8%] w-[360px] h-[360px] rounded-full blur-[110px] opacity-25 bg-pillar-ba"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-0 left-[4%] w-[300px] h-[300px] rounded-full blur-[100px] opacity-15 bg-pillar-product"
          aria-hidden="true"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <Reveal className="lg:col-span-7">
              <p className="font-mono text-mono-xs tracking-[0.08em] text-pillar-ba font-semibold mb-3">
                {profileData.brandName}. · About Me
              </p>
              <h1 className="text-display-lg-mobile sm:text-5xl font-extrabold tracking-tight text-ink leading-[1.08] text-balance">
                Hi, I&apos;m Thai Thanh Tuan.
              </h1>
              <p className="mt-4 text-lg sm:text-xl font-semibold text-accent-gradient">
                Technology-driven. Business-oriented. Product-minded. AI-enabled.
              </p>
              <p className="mt-4 text-body-md sm:text-body-lg text-ink-secondary leading-relaxed max-w-2xl">
                {profileData.aboutPageDescription}
              </p>

              {/* Actions */}
              <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5">
                <Link
                  to="/projects"
                  className="group min-h-[46px] px-6 rounded-xl bg-primary text-on-primary text-sm font-semibold hover:bg-primary-hover transition-all inline-flex items-center justify-center gap-2 shadow-sm"
                >
                  <span>Explore Projects</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  to="/experience"
                  className="min-h-[46px] px-6 rounded-xl border border-border-strong bg-surface hover:border-primary/60 text-ink text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2"
                >
                  <span>View Experience</span>
                </Link>
                {showCvAction && (
                  <button
                    type="button"
                    onClick={downloadCv}
                    className="min-h-[46px] px-4 text-sm font-semibold text-primary-ink hover:text-primary transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>Download CV</span>
                  </button>
                )}
              </div>

              {/* Confirmed Identity Facts */}
              <div className="mt-8 pt-6 border-t border-border-subtle flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono text-ink-muted">
                <span>{profileData.brandName}.</span>
                <span aria-hidden="true">·</span>
                <span>{profileData.location}</span>
                <span aria-hidden="true">·</span>
                <span>{profileData.educationSummary} (MBA graduation pending)</span>
              </div>
            </Reveal>

            {/* Portrait Slot */}
            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="relative max-w-md mx-auto">
                <div
                  className="pointer-events-none absolute -inset-2 rounded-3xl blur-2xl opacity-30"
                  style={{
                    background:
                      'linear-gradient(135deg, var(--pillar-ba), var(--pillar-tech), var(--pillar-product))',
                  }}
                  aria-hidden="true"
                />
                <div className="relative glass-panel rounded-3xl p-4 sm:p-5 shadow-2xl">
                  <ProfilePortrait
                    assetId="portrait-about"
                    aspectClass="aspect-[4/4.5]"
                    eager
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. Professional Story — Horizontal Desktop / Vertical Mobile */}
      <section className="py-16 md:py-24 border-b border-border-subtle bg-canvas-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal className="max-w-3xl mb-10">
            <p className="font-mono text-mono-xs tracking-[0.08em] text-pillar-tech font-semibold mb-2">
              Professional Story
            </p>
            <h2 className="text-headline-lg-mobile md:text-headline-lg font-bold tracking-tight text-ink">
              From Code to Business, Product &amp; AI.
            </h2>
            <p className="mt-3 text-sm sm:text-body-md text-ink-muted">
              Five interconnected stages showing how each chapter expanded earlier capabilities rather than replacing them. These represent capability growth rather than formal job titles.
            </p>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 lg:grid-cols-5 gap-4 lg:gap-3 items-stretch">
            {profileData.storyStages.map((stage, idx) => {
              const accent = stageAccent(idx);
              const stageLabel = stage.stage.replace(/^STAGE\s*/i, 'Stage ');
              return (
                <StaggerItem key={stage.stage} className="relative flex flex-col">
                  <article className="surface-card surface-card-interactive rounded-2xl p-5 h-full flex flex-col justify-between relative overflow-hidden">
                    <div
                      className="pointer-events-none absolute top-0 inset-x-0 h-[2.5px]"
                      style={{ backgroundColor: accent }}
                      aria-hidden="true"
                    />
                    <span
                      className="font-mono text-[11px] font-semibold"
                      style={{ color: accent }}
                    >
                      {stageLabel}
                    </span>
                    <div className="mt-4">
                      <h3 className="text-base font-bold text-ink leading-snug">{stage.title}</h3>
                      <p className="mt-2 text-xs sm:text-sm text-ink-secondary leading-relaxed">
                        {stage.description}
                      </p>
                    </div>
                  </article>
                  {idx < profileData.storyStages.length - 1 && (
                    <>
                      <span
                        className="hidden lg:flex absolute -right-2.5 top-1/2 -translate-y-1/2 z-10 w-5 h-5 rounded-full bg-canvas border border-border-subtle items-center justify-center text-ink-muted"
                        aria-hidden="true"
                      >
                        <ArrowRight className="w-3 h-3" />
                      </span>
                      <span
                        className="lg:hidden flex justify-center py-1 text-ink-faint"
                        aria-hidden="true"
                      >
                        <ArrowDown className="w-4 h-4" />
                      </span>
                    </>
                  )}
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* 3. Interactive Five Pillars */}
      <section className="py-16 md:py-24 border-b border-border-subtle bg-canvas">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal className="max-w-2xl mb-10">
            <p className="font-mono text-mono-xs tracking-[0.08em] text-pillar-product font-semibold mb-2">
              Multidisciplinary Identity
            </p>
            <h2 className="text-headline-lg-mobile md:text-headline-lg font-bold tracking-tight text-ink">
              Interactive Five Pillars
            </h2>
            <p className="mt-2.5 text-sm sm:text-body-md text-ink-muted">
              Select or focus any capability pillar around TAITAIN. to explore core skills, deliverables, and related Case Studies.
            </p>
          </Reveal>

          <InteractiveFivePillars pillars={profileData.pillars} />
        </div>
      </section>

      {/* 4. Cross-Industry Business Understanding */}
      <section className="py-16 md:py-24 border-b border-border-subtle bg-canvas-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal className="max-w-3xl mb-10">
            <p className="font-mono text-mono-xs tracking-[0.08em] text-pillar-ba font-semibold mb-2">
              Industry Exposure
            </p>
            <h2 className="text-headline-lg-mobile md:text-headline-lg font-bold tracking-tight text-ink">
              Cross-Industry Business Understanding
            </h2>
            <p className="mt-2.5 text-sm sm:text-body-md text-ink-muted">
              Practical business process knowledge across six domains, clearly distinguishing direct implementation and BA work from system research exposure.
            </p>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {profileData.domainKnowledge.map((domain, idx) => {
              const accent = stageAccent(idx);
              const linkedProjects = (domain.relatedProjectSlugs || [])
                .map((slug) => getProjectBySlug(slug))
                .filter((p): p is NonNullable<typeof p> => Boolean(p));

              return (
                <StaggerItem key={domain.id}>
                  <article className="surface-card surface-card-interactive rounded-2xl p-6 h-full flex flex-col">
                    <span
                      className="font-mono text-[11px] font-semibold tabular-nums"
                      style={{ color: accent }}
                    >
                      0{idx + 1}
                    </span>
                    <h3 className="text-title-md font-bold text-ink mt-1.5">{domain.title}</h3>
                    <p className="mt-2 text-sm text-ink-secondary leading-relaxed">
                      {domain.description}
                    </p>

                    {domain.processes && domain.processes.length > 0 && (
                      <div className="mt-4">
                        <p className="font-mono text-[10px] text-ink-muted mb-1">Key Processes</p>
                        <p className="text-xs text-ink-secondary">{domain.processes.join(' · ')}</p>
                      </div>
                    )}

                    {domain.systems && domain.systems.length > 0 && (
                      <div className="mt-3">
                        <p className="font-mono text-[10px] text-ink-muted mb-1">
                          Relevant Systems
                        </p>
                        <p className="text-xs font-mono text-ink-muted">
                          {domain.systems.join(' · ')}
                        </p>
                      </div>
                    )}

                    {domain.involvementNote && (
                      <p className="mt-3 pt-3 border-t border-border-subtle text-xs text-ink-muted leading-relaxed">
                        {domain.involvementNote}
                      </p>
                    )}

                    {linkedProjects.length > 0 && (
                      <div className="mt-auto pt-4 flex flex-wrap gap-x-3 gap-y-1.5 text-xs">
                        {linkedProjects.slice(0, 2).map((p) => (
                          <Link
                            key={p.slug}
                            to={`/projects/${p.slug}`}
                            className="inline-flex items-center gap-1 font-semibold text-primary-ink hover:text-primary transition-colors"
                          >
                            <span>{getDisplayClientName(p, editorialMode)}</span>
                            <ArrowRight className="w-3 h-3" aria-hidden="true" />
                          </Link>
                        ))}
                      </div>
                    )}
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* 5. Interactive Technology Ecosystem */}
      <section className="py-16 md:py-24 border-b border-border-subtle bg-canvas">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal className="max-w-2xl mb-10">
            <p className="font-mono text-mono-xs tracking-[0.08em] text-pillar-tech font-semibold mb-2">
              Platforms, Languages &amp; Tools
            </p>
            <h2 className="text-headline-lg-mobile md:text-headline-lg font-bold tracking-tight text-ink">
              Interactive Technology Ecosystem
            </h2>
            <p className="mt-2.5 text-sm text-ink-muted">
              Select any platform, language, or tool to inspect experience context, confirmed involvement type, and related projects.
            </p>
          </Reveal>

          <TechnologyEcosystem categories={skillCategories} columns={2} />
        </div>
      </section>

      {/* 6. Working Philosophy — Clean Editorial Numbered Layout */}
      <section className="py-16 md:py-24 border-b border-border-subtle bg-canvas-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal className="max-w-2xl mb-10">
            <p className="font-mono text-mono-xs tracking-[0.08em] text-pillar-delivery font-semibold mb-2">
              Guiding Principles
            </p>
            <h2 className="text-headline-lg-mobile md:text-headline-lg font-bold tracking-tight text-ink">
              How I Think. How I Work.
            </h2>
          </Reveal>

          <div className="border-t border-border-subtle divide-y divide-border-subtle">
            {profileData.philosophy.map((p, idx) => (
              <Reveal
                key={p.number}
                delay={idx * 0.03}
                className="py-5 sm:py-6 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline"
              >
                <span
                  className="md:col-span-1 font-mono text-sm font-bold tabular-nums"
                  style={{ color: stageAccent(idx) }}
                >
                  {p.number}
                </span>
                <h3 className="md:col-span-4 text-base sm:text-title-md font-bold text-ink leading-snug">
                  {p.title}
                </h3>
                <p className="md:col-span-7 text-sm sm:text-base text-ink-secondary leading-relaxed">
                  {p.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Education & International Experience */}
      <section className="py-16 md:py-24 border-b border-border-subtle bg-canvas">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-16">
          {/* Degrees */}
          <div>
            <Reveal className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-pillar-tech/12 text-pillar-tech flex items-center justify-center">
                <GraduationCap className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-mono text-[11px] text-pillar-tech font-semibold">
                  Academic Background
                </p>
                <h2 className="text-headline-md font-bold text-ink">Education</h2>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {degrees.map((edu) => (
                <article
                  key={edu.id}
                  className="surface-card surface-card-interactive rounded-2xl overflow-hidden flex flex-col"
                >
                  {edu.photoSrc ? (
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxImage({
                          src: edu.photoSrc!,
                          alt: edu.institution,
                          title: edu.degree,
                          caption: `${edu.institution} · ${edu.period}`,
                        })
                      }
                      className="relative group aspect-[16/7] w-full bg-surface-muted border-b border-border-subtle overflow-hidden cursor-pointer"
                    >
                      <SafeImage
                        src={edu.photoSrc}
                        alt={edu.institution}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        fallbackLabel={edu.institution}
                      />
                      <span className="absolute bottom-3 right-3 p-1.5 rounded-md bg-black/65 text-white">
                        <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </button>
                  ) : editorialMode ? (
                    <div className="aspect-[16/6] bg-surface-muted border-b border-dashed border-border-strong flex flex-col items-center justify-center text-center p-4">
                      <ImageIcon className="w-5 h-5 text-ink-faint mb-1.5" aria-hidden="true" />
                      <span className="font-mono text-[10px] text-ink-muted">
                        {edu.photoSlotLabel || 'Optional Academic Photo Slot'}
                      </span>
                    </div>
                  ) : null}

                  <div className="p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="font-mono text-[11px] text-pillar-tech font-semibold tabular-nums">
                        {edu.period}
                      </span>
                      <span className="font-mono text-[11px] text-ink-muted">{edu.statusOrGpa}</span>
                    </div>
                    <h3 className="text-title-lg font-bold text-ink">{edu.degree}</h3>
                    <div className="mt-2.5 flex items-center gap-3">
                      <OrganizationLogo
                        name={edu.institution}
                        variant="badge"
                        containerClassName="w-10 h-10 !p-1"
                      />
                      <p className="text-sm text-ink-secondary">{edu.institution}</p>
                    </div>
                    {edu.credentialUrl && (
                      <a
                        href={edu.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary-ink hover:text-primary"
                      >
                        <span>View Credential</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                    {editorialMode && (
                      <p className="font-mono text-[10px] text-ink-faint mt-4">{edu.logoSlot}</p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* International Experience */}
          <div>
            <Reveal className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-pillar-ai/12 text-pillar-ai flex items-center justify-center">
                <Globe className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-mono text-[11px] text-pillar-ai font-semibold">
                  Global Academic Exposure
                </p>
                <h2 className="text-headline-md font-bold text-ink">
                  International Experience (Japan)
                </h2>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {international.map((item) => (
                <article
                  key={item.id}
                  className="surface-card surface-card-interactive rounded-2xl overflow-hidden flex flex-col"
                >
                  {item.galleryImages && item.galleryImages.length > 0 ? (
                    <div className="grid grid-cols-2 gap-0.5 bg-border-subtle border-b border-border-subtle">
                      {item.galleryImages.slice(0, 2).map((img) => (
                        <button
                          key={img.src}
                          type="button"
                          onClick={() =>
                            setLightboxImage({
                              src: img.src,
                              alt: img.alt,
                              title: item.degree,
                              caption: img.caption || item.institution,
                            })
                          }
                          className="relative group aspect-[4/3] overflow-hidden cursor-pointer bg-surface-muted"
                        >
                          <SafeImage
                            src={img.src}
                            alt={img.alt}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                            fallbackLabel={item.institution}
                          />
                        </button>
                      ))}
                    </div>
                  ) : editorialMode ? (
                    <div className="aspect-[16/7] bg-surface-muted border-b border-dashed border-border-strong flex flex-col items-center justify-center text-center p-4">
                      <ImageIcon className="w-5 h-5 text-ink-faint mb-1.5" aria-hidden="true" />
                      <span className="font-mono text-[10px] text-ink-muted">
                        {item.photoSlotLabel || 'Replaceable Gallery Slot'}
                      </span>
                    </div>
                  ) : null}

                  <div className="p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="font-mono text-[11px] text-pillar-ai font-semibold tabular-nums">
                        {item.period}
                      </span>
                      <span className="font-mono text-[11px] text-ink-muted">
                        {item.programMode || item.statusOrGpa}
                      </span>
                    </div>
                    <h3 className="text-title-lg font-bold text-ink">{item.degree}</h3>
                    <div className="mt-2.5 flex items-center gap-3">
                      <OrganizationLogo
                        name={item.institution}
                        variant="badge"
                        containerClassName="w-12 h-10 !p-1"
                      />
                      <p className="text-sm text-ink-secondary">
                        {item.institution}
                        {item.country && !item.institution.includes(item.country)
                          ? ` · ${item.country}`
                          : ''}
                      </p>
                    </div>
                    {editorialMode && (
                      <p className="font-mono text-[10px] text-ink-faint mt-4">{item.logoSlot}</p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Certifications & Achievements */}
      <section className="py-16 md:py-24 border-b border-border-subtle bg-canvas-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal className="max-w-2xl mb-10">
            <p className="font-mono text-mono-xs tracking-[0.08em] text-pillar-delivery font-semibold mb-2">
              Credentials
            </p>
            <h2 className="text-headline-lg-mobile md:text-headline-lg font-bold tracking-tight text-ink">
              Certifications &amp; Achievements
            </h2>
          </Reveal>

          <CertificationsSection
            education={educationData}
            certifications={certificationsData}
            compact={false}
          />
        </div>
      </section>

      {/* 9. Languages & Personal Interests */}
      <section className="py-16 md:py-24 bg-canvas">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Reveal className="surface-card rounded-2xl p-6 sm:p-7">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-9 h-9 rounded-xl bg-pillar-ba/12 text-pillar-ba flex items-center justify-center">
                <Languages className="w-4 h-4" aria-hidden="true" />
              </div>
              <h2 className="text-title-lg font-bold text-ink">Languages</h2>
            </div>
            <div className="space-y-3.5">
              {profileData.languages.map((lang) => {
                // Keep confirmed part of Japanese certificate note while hiding raw "[Editable...]" brackets in public mode
                const cleanedNote = editorialMode
                  ? lang.note
                  : lang.note
                      .replace(/\[Editable[^\]]*\]/gi, '')
                      .trim();
                return (
                  <div
                    key={lang.id}
                    className="p-4 rounded-xl border border-border-subtle bg-surface-muted/60"
                  >
                    <p className="text-sm font-semibold text-ink">{lang.name}</p>
                    {cleanedNote && (
                      <p className="text-xs text-ink-muted mt-1 leading-relaxed">{cleanedNote}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={0.08} className="surface-card rounded-2xl p-6 sm:p-7">
            <h2 className="text-title-lg font-bold text-ink mb-6">Beyond Work</h2>
            <div className="space-y-3.5">
              {profileData.interests.map((interest) => {
                const cleanedNote = cleanPublicText(interest.note, editorialMode);
                return (
                  <div
                    key={interest.id}
                    className="p-4 rounded-xl border border-border-subtle bg-surface-muted/60 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3.5">
                      {interest.imageSrc && (
                        <img
                          src={interest.imageSrc}
                          alt={interest.title}
                          className="w-11 h-11 rounded-lg object-cover border border-border-subtle shrink-0"
                          loading="lazy"
                        />
                      )}
                      <div>
                        <p className="text-sm font-semibold text-ink">{interest.title}</p>
                        {cleanedNote && (
                          <p className="text-xs text-ink-muted mt-1">{cleanedNote}</p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      <DiagramModal
        isOpen={Boolean(lightboxImage)}
        onClose={() => setLightboxImage(null)}
        title={lightboxImage?.title || ''}
        caption={lightboxImage?.caption}
        imageSrc={lightboxImage?.src}
        imageAlt={lightboxImage?.alt}
      />

      <ContactSection />
    </div>
  );
}
