import { useEffect, useMemo } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpDown,
  Briefcase,
  LayoutGrid,
  List,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import {
  projectCategoryOptions,
  projectCategoryOverview,
  projectsData,
} from '../data/projects';
import { siteConfig } from '../data/profile';
import type { ProjectCategory } from '../types/portfolio';
import { categoryAccents } from '../lib/accents';
import { getDisplayClientName, PROJECTS_STATE_STORAGE_KEY } from '../lib/contentIntegrity';
import { ProjectCard } from '../components/ProjectCard';
import { ContactSection } from '../components/ContactSection';
import {
  MOTION_EASE,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from '../components/motion/MotionPrimitives';

type SortMode = 'featured' | 'newest' | 'oldest' | 'az';
type ViewMode = 'grid' | 'list';

const VALID_CATEGORIES = new Set<string>(['all', 'integration', 'ecommerce', 'enterprise', 'ai']);
const VALID_SORTS = new Set<string>(['featured', 'newest', 'oldest', 'az']);
const VALID_VIEWS = new Set<string>(['grid', 'list']);

const overviewCategoryOrder: ProjectCategory[] = ['integration', 'ecommerce', 'enterprise', 'ai'];

const categoryColor = (id: 'all' | ProjectCategory): string => {
  if (id === 'all') return 'var(--primary)';
  return categoryAccents[id].hexVar;
};

export function ProjectsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();

  // Derive controlled state directly from HashRouter query parameters
  const rawCategory = searchParams.get('category') || 'all';
  const selectedCategory: 'all' | ProjectCategory = VALID_CATEGORIES.has(rawCategory)
    ? (rawCategory as 'all' | ProjectCategory)
    : 'all';
  const selectedRole = searchParams.get('role') || 'all';
  const searchQuery = searchParams.get('q') || '';
  const rawSort = searchParams.get('sort') || 'featured';
  const sortMode: SortMode = VALID_SORTS.has(rawSort) ? (rawSort as SortMode) : 'featured';
  const rawView = searchParams.get('view') || 'grid';
  const viewMode: ViewMode = VALID_VIEWS.has(rawView) ? (rawView as ViewMode) : 'grid';

  // Persist current discovery query string in sessionStorage for safe return from Case Study
  useEffect(() => {
    try {
      sessionStorage.setItem(PROJECTS_STATE_STORAGE_KEY, location.search);
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  }, [location.search]);

  const updateParams = (updates: Record<string, string | undefined>) => {
    const next = new URLSearchParams(searchParams);
    for (const [key, value] of Object.entries(updates)) {
      if (
        !value ||
        (key === 'category' && value === 'all') ||
        (key === 'role' && value === 'all') ||
        (key === 'sort' && value === 'featured') ||
        (key === 'view' && value === 'grid')
      ) {
        next.delete(key);
      } else {
        next.set(key, value);
      }
    }
    setSearchParams(next, { replace: true });
  };

  // Distinct confirmed roles derived strictly from projectsData
  const roleOptions = useMemo(() => {
    const roles = new Set<string>();
    for (const p of projectsData) {
      if (p.role) roles.add(p.role);
    }
    return Array.from(roles);
  }, []);

  const hasActiveFilters =
    selectedCategory !== 'all' ||
    selectedRole !== 'all' ||
    searchQuery.trim() !== '' ||
    sortMode !== 'featured';

  const filteredAndSortedProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const editorialMode = siteConfig.caseStudyEditorialMode;

    const filtered = projectsData.filter((project) => {
      if (selectedCategory !== 'all' && project.category !== selectedCategory) return false;
      if (selectedRole !== 'all' && project.role !== selectedRole) return false;
      if (!q) return true;

      const haystack = [
        project.title,
        project.client,
        getDisplayClientName(project, editorialMode),
        project.company || '',
        project.country || '',
        project.categoryLabel,
        project.role,
        project.summary,
        project.searchKeywords,
        ...(project.connectedSystems || []),
        ...(project.capabilities || []),
        ...(project.erpModules || []),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });

    const sorted = [...filtered].sort((a, b) => {
      if (sortMode === 'featured') {
        return (a.featuredPriority ?? 999) - (b.featuredPriority ?? 999);
      }
      if (sortMode === 'az') {
        const aName = `${getDisplayClientName(a, editorialMode)} ${a.title}`.toLowerCase();
        const bName = `${getDisplayClientName(b, editorialMode)} ${b.title}`.toLowerCase();
        return aName.localeCompare(bName);
      }
      // Date sorts place projects without confirmed dates strictly at the end
      const aDate = a.sortStartDate || '';
      const bDate = b.sortStartDate || '';
      if (!aDate && !bDate) {
        return (a.featuredPriority ?? 999) - (b.featuredPriority ?? 999);
      }
      if (!aDate) return 1;
      if (!bDate) return -1;
      return sortMode === 'newest' ? bDate.localeCompare(aDate) : aDate.localeCompare(bDate);
    });

    return sorted;
  }, [selectedCategory, selectedRole, searchQuery, sortMode]);

  const handleReset = () => {
    setSearchParams({}, { replace: true });
  };

  const linkState = { fromProjectsSearch: location.search };

  return (
    <div>
      {/* 1. Page Hero */}
      <section className="relative overflow-hidden border-b border-border-subtle bg-canvas py-14 sm:py-18">
        <div
          className="pointer-events-none absolute -top-20 right-[10%] w-[360px] h-[360px] rounded-full blur-[110px] opacity-25 bg-pillar-product"
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal className="max-w-3xl">
            <p className="font-mono text-mono-xs tracking-[0.08em] text-pillar-product font-semibold mb-3">
              Portfolio &amp; Case Studies
            </p>
            <h1 className="text-display-lg-mobile sm:text-5xl font-extrabold tracking-tight text-ink leading-[1.08] text-balance">
              Projects &amp; Case Studies
            </h1>
            <p className="mt-4 text-body-md sm:text-body-lg text-ink-secondary leading-relaxed">
              An evidence-oriented archive of {projectsData.length} engagements spanning system integration, e-commerce digital products, enterprise systems digitalization, and practical AI solutions.
            </p>
          </Reveal>

          {/* 4-Card Interactive Category Overview */}
          <StaggerGroup className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {projectCategoryOverview.map((cat, idx) => {
              const catId = overviewCategoryOrder[idx];
              const color = categoryAccents[catId].hexVar;
              const isSelected = selectedCategory === catId;
              const count = projectsData.filter((p) => p.category === catId).length;
              return (
                <StaggerItem key={cat.code}>
                  <button
                    type="button"
                    onClick={() => updateParams({ category: isSelected ? 'all' : catId })}
                    className={`w-full text-left surface-card surface-card-interactive rounded-2xl p-5 h-full relative overflow-hidden cursor-pointer transition-all ${
                      isSelected ? 'ring-1 ring-primary/50' : ''
                    }`}
                    aria-pressed={isSelected}
                  >
                    <div
                      className="pointer-events-none absolute top-0 inset-x-0 h-[2.5px]"
                      style={{ backgroundColor: color }}
                      aria-hidden="true"
                    />
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-mono text-xs font-semibold" style={{ color }}>
                        {cat.code}
                      </p>
                      <span className="font-mono text-[11px] text-ink-muted tabular-nums">
                        {count}
                      </span>
                    </div>
                    <p className="mt-2 text-xs sm:text-sm text-ink-secondary leading-relaxed">
                      {cat.description}
                    </p>
                  </button>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* 2. Discovery Toolbar + Grid / List Results */}
      <section className="py-12 sm:py-16 bg-canvas-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="surface-card rounded-2xl p-4 sm:p-5 mb-8 space-y-4">
            {/* Row 1: Search, Role, Sort, View Toggle */}
            <div className="flex flex-col xl:flex-row xl:items-center gap-3">
              {/* Live Search */}
              <div className="relative flex-1 min-w-0">
                <Search
                  className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => updateParams({ q: e.target.value })}
                  placeholder="Search title, client, organization, system, technology, or role..."
                  aria-label="Search projects"
                  className="w-full min-h-[44px] pl-10 pr-10 rounded-xl border border-border-subtle bg-surface-muted/70 text-sm text-ink placeholder:text-ink-faint focus:outline-none focus:border-primary transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => updateParams({ q: undefined })}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-ink-muted hover:text-ink cursor-pointer"
                    aria-label="Clear search query"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                {/* Role Filter */}
                <label className="relative flex items-center sm:w-56">
                  <Briefcase
                    className="w-4 h-4 text-ink-muted absolute left-3 pointer-events-none"
                    aria-hidden="true"
                  />
                  <select
                    value={selectedRole}
                    onChange={(e) => updateParams({ role: e.target.value })}
                    aria-label="Filter by professional role"
                    className="w-full min-h-[44px] pl-9 pr-8 rounded-xl border border-border-subtle bg-surface-muted/70 text-xs sm:text-sm text-ink focus:outline-none focus:border-primary transition-colors cursor-pointer"
                  >
                    <option value="all">All Roles</option>
                    {roleOptions.map((role) => (
                      <option key={role} value={role}>
                        {role}
                      </option>
                    ))}
                  </select>
                </label>

                {/* Sort Select */}
                <label className="relative flex items-center sm:w-56">
                  <ArrowUpDown
                    className="w-4 h-4 text-ink-muted absolute left-3 pointer-events-none"
                    aria-hidden="true"
                  />
                  <select
                    value={sortMode}
                    onChange={(e) => updateParams({ sort: e.target.value })}
                    aria-label="Sort projects"
                    className="w-full min-h-[44px] pl-9 pr-8 rounded-xl border border-border-subtle bg-surface-muted/70 text-xs sm:text-sm text-ink focus:outline-none focus:border-primary transition-colors cursor-pointer"
                  >
                    <option value="featured">Featured Priority</option>
                    <option value="newest">Newest Confirmed Date</option>
                    <option value="oldest">Oldest Confirmed Date</option>
                    <option value="az">Client / Title (A–Z)</option>
                  </select>
                </label>

                {/* Grid / List View Switch */}
                <div
                  className="inline-flex items-center p-1 rounded-xl bg-surface-muted border border-border-subtle self-start sm:self-auto"
                  role="group"
                  aria-label="Project layout view"
                >
                  <button
                    type="button"
                    onClick={() => updateParams({ view: 'grid' })}
                    aria-pressed={viewMode === 'grid'}
                    aria-label="Grid view"
                    className={`min-h-[36px] min-w-[40px] px-2.5 rounded-lg inline-flex items-center justify-center transition-colors cursor-pointer ${
                      viewMode === 'grid'
                        ? 'bg-surface text-ink shadow-sm border border-border-subtle'
                        : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    <LayoutGrid className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => updateParams({ view: 'list' })}
                    aria-pressed={viewMode === 'list'}
                    aria-label="Compact list view"
                    className={`min-h-[36px] min-w-[40px] px-2.5 rounded-lg inline-flex items-center justify-center transition-colors cursor-pointer ${
                      viewMode === 'list'
                        ? 'bg-surface text-ink shadow-sm border border-border-subtle'
                        : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    <List className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            {/* Row 2: Category Tabs + Counter + Clear */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div
                className="flex items-center gap-1.5 p-1 rounded-xl bg-surface-muted overflow-x-auto no-scrollbar"
                role="tablist"
                aria-label="Filter projects by category"
              >
                {projectCategoryOptions.map((option) => {
                  const active = selectedCategory === option.id;
                  const count =
                    option.id === 'all'
                      ? projectsData.length
                      : projectsData.filter((p) => p.category === option.id).length;
                  const dotColor = categoryColor(option.id);
                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => updateParams({ category: option.id })}
                      className={`relative min-h-[38px] px-3.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer inline-flex items-center gap-2 ${
                        active ? 'text-ink font-semibold' : 'text-ink-muted hover:text-ink'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="projects-filter-pill"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-lg bg-surface shadow-sm border border-border-subtle"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10 inline-flex items-center gap-2">
                        <span
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ backgroundColor: dotColor }}
                          aria-hidden="true"
                        />
                        <span>{option.label}</span>
                        <span className="font-mono text-[10px] opacity-75 tabular-nums">{count}</span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between lg:justify-end gap-4 shrink-0 px-1">
                <p className="font-mono text-xs text-ink-muted tabular-nums" aria-live="polite">
                  Showing{' '}
                  <span className="text-ink font-semibold">
                    {filteredAndSortedProjects.length}
                  </span>{' '}
                  of {projectsData.length} projects
                </p>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-ink hover:text-primary transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Clear Filters</span>
                  </button>
                )}
              </div>
            </div>

            {(sortMode === 'newest' || sortMode === 'oldest') && (
              <p className="text-xs text-ink-muted px-1">
                Note: Only engagements with confirmed dates are ordered chronologically. Projects without confirmed dates appear at the end.
              </p>
            )}
          </div>

          {/* Grid / List / Empty State */}
          <AnimatePresence mode="wait">
            {filteredAndSortedProjects.length > 0 ? (
              <motion.div
                key={`${selectedCategory}-${selectedRole}-${sortMode}-${viewMode}-${searchQuery}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: MOTION_EASE }}
                className={
                  viewMode === 'list'
                    ? 'flex flex-col gap-5'
                    : 'grid grid-cols-1 md:grid-cols-2 gap-6'
                }
              >
                {filteredAndSortedProjects.map((project) => (
                  <ProjectCard
                    key={project.slug}
                    project={project}
                    variant={viewMode === 'list' ? 'list' : 'default'}
                    linkState={linkState}
                  />
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="rounded-2xl border border-dashed border-border-strong bg-surface p-12 text-center"
              >
                <p className="text-base font-bold text-ink">
                  No projects match your current filters
                </p>
                <p className="text-sm text-ink-muted mt-2 max-w-md mx-auto">
                  {searchQuery
                    ? `No results found for "${searchQuery}". `
                    : ''}
                  Try broadening your search, choosing another role or category, or clearing filters.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-6 min-h-[44px] px-5 rounded-xl bg-primary text-on-primary text-sm font-semibold hover:bg-primary-hover transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>Clear Filters</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
