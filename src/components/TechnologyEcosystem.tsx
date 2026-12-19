import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Layers, X } from 'lucide-react';
import type { SkillCategory, SkillItem } from '../types/portfolio';
import { getProjectBySlug } from '../data/projects';
import { siteConfig } from '../data/profile';
import { getDisplayClientName } from '../lib/contentIntegrity';
import { MOTION_EASE, Reveal } from './motion/MotionPrimitives';
import { TechnologyLogo } from './assets/TechnologyLogo';
import { getTechnologyAssetId } from '../data/technologyLogos';

interface TechnologyEcosystemProps {
  categories: SkillCategory[];
  columns?: 2 | 3;
}

export function TechnologyEcosystem({ categories, columns = 2 }: TechnologyEcosystemProps) {
  const [selected, setSelected] = useState<{ item: SkillItem; categoryTitle: string } | null>(null);
  const editorialMode = siteConfig.caseStudyEditorialMode;

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selected]);

  const relatedProjects = selected?.item.relatedProjectSlugs
    ? selected.item.relatedProjectSlugs
        .map((slug) => getProjectBySlug(slug))
        .filter((p): p is NonNullable<typeof p> => Boolean(p))
    : [];

  return (
    <>
      <div
        className={`grid grid-cols-1 md:grid-cols-2 ${
          columns === 3 ? 'lg:grid-cols-3' : ''
        } gap-5`}
      >
        {categories.map((category) => (
          <Reveal key={category.id} className="surface-card rounded-2xl p-6 flex flex-col">
            <div className="flex items-center justify-between gap-2 mb-4">
              <h3 className="text-title-md font-bold text-ink">{category.title}</h3>
              <span className="font-mono text-[11px] text-ink-faint tabular-nums">
                {category.items.length}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {category.items.map((item) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => setSelected({ item, categoryTitle: category.title })}
                  className={`inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-lg border text-xs sm:text-sm font-medium transition-all duration-150 cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/50 ${
                    item.accent
                      ? 'border-pillar-ai/40 bg-pillar-ai/10 text-pillar-ai hover:border-pillar-ai'
                      : 'border-border-subtle bg-surface-muted/80 text-ink hover:border-primary/60 hover:text-primary-ink'
                  } ${item.mono ? 'font-mono text-xs' : ''}`}
                  aria-label={`View experience details for ${item.name}`}
                >
                  <TechnologyLogo name={item.name} src={item.logoSrc} size="xs" bare />
                  <span>{item.name}</span>
                </button>
              ))}
            </div>
          </Reveal>
        ))}
      </div>

      {/* Accessible Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="tech-detail-title"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.2, ease: MOTION_EASE }}
              className="w-full max-w-lg rounded-2xl border border-border-strong bg-surface shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-border-subtle bg-surface-elevated">
                <div className="flex items-center gap-3 min-w-0">
                  {selected.item.logoSrc || getTechnologyAssetId(selected.item.name) ? (
                    <TechnologyLogo
                      name={selected.item.name}
                      src={selected.item.logoSrc}
                      size="md"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-xl border border-border-subtle bg-surface-muted flex items-center justify-center shrink-0 overflow-hidden text-primary-ink">
                      <Layers className="w-4 h-4" aria-hidden="true" />
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] text-ink-muted">{selected.categoryTitle}</p>
                    <h3 id="tech-detail-title" className="text-lg font-bold text-ink truncate">
                      {selected.item.name}
                    </h3>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="w-9 h-9 rounded-lg border border-border-subtle bg-surface hover:border-primary text-ink flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                  aria-label="Close technology details"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 space-y-5">
                <div>
                  <p className="font-mono text-[11px] text-ink-muted mb-1">Experience Context</p>
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    {selected.item.context}
                  </p>
                </div>

                {selected.item.experienceTypes && selected.item.experienceTypes.length > 0 && (
                  <div>
                    <p className="font-mono text-[11px] text-ink-muted mb-2">Type of Involvement</p>
                    <div className="flex flex-wrap gap-2">
                      {selected.item.experienceTypes.map((expType) => (
                        <span
                          key={expType}
                          className="px-2.5 py-1 rounded-md bg-primary-soft border border-primary/30 text-xs font-medium text-primary-ink"
                        >
                          {expType}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {selected.item.capabilities && selected.item.capabilities.length > 0 && (
                  <div>
                    <p className="font-mono text-[11px] text-ink-muted mb-1.5">
                      Relevant Capabilities
                    </p>
                    <p className="text-sm text-ink-secondary">
                      {selected.item.capabilities.join(' · ')}
                    </p>
                  </div>
                )}

                {relatedProjects.length > 0 && (
                  <div className="pt-4 border-t border-border-subtle">
                    <p className="font-mono text-[11px] text-ink-muted mb-2.5">Related Projects</p>
                    <div className="space-y-2">
                      {relatedProjects.map((project) => (
                        <Link
                          key={project.slug}
                          to={`/projects/${project.slug}`}
                          onClick={() => setSelected(null)}
                          className="group flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border border-border-subtle bg-surface-muted/70 hover:border-primary/50 transition-colors"
                        >
                          <span className="text-xs sm:text-sm font-semibold text-ink truncate group-hover:text-primary-ink transition-colors">
                            {getDisplayClientName(project, editorialMode)} — {project.title}
                          </span>
                          <ArrowRight
                            className="w-4 h-4 text-ink-muted group-hover:text-primary-ink shrink-0"
                            aria-hidden="true"
                          />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
