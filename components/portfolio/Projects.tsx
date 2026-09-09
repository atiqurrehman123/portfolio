'use client';

import { AnimatePresence, motion } from 'framer-motion';
import {
  Box,
  Calendar,
  Cpu,
  ExternalLink,
  Eye,
  Heart,
  Layers,
  LayoutGrid,
  MessageCircle,
  Mail,
  Mic,
  Monitor,
  Radio,
  Rows3,
  Search,
  SlidersHorizontal,
  Sparkles,
  PlayCircle,
  ShoppingCart,
  Star,
  Zap,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { ProjectModal } from './ProjectModal';
import { PORTFOLIO_DATA } from './data';
import { WhatsAppIcon, WhatsAppLink } from './WhatsAppButton';

const projectIconMap = {
  Zap,
  Cpu,
  Layers,
  Star,
  ExternalLink,
  Monitor,
} as const;

type ProjectIconKey = keyof typeof projectIconMap;

// Category to icon mapping
const categoryIconMap: Record<
  string,
  React.ComponentType<{ size?: number; className?: string }>
> = {
  'E-COMMERCE': ShoppingCart,
  'E-Commerce': ShoppingCart,
  Healthcare: Heart,
  HEALTHCARE: Heart,
  POS: Box,
  'AI / Multimedia': Mic,
  'AI/Multimedia': Mic,
  'SaaS Dashboard': LayoutGrid,
  'SAAS DASHBOARD': LayoutGrid,
  'AI/Generative': MessageCircle,
  'AI-Generative': MessageCircle,
  Enterprise: Monitor,
  'Multi-tenant': Star,
  'Real Estate': ExternalLink,
};

type Project = (typeof PORTFOLIO_DATA.projects)[number] & {
  icon?: ProjectIconKey;
  link?: string;
  images?: readonly string[] | string[];
  videos?: readonly string[] | string[];
};

interface ProjectCardProps {
  project: Project;
  onViewMedia: (project: Project) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onViewMedia }) => {
  const hasMedia =
    (project.images && project.images.length > 0) ||
    (project.videos && project.videos.length > 0);

  const handleEyeClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (hasMedia) {
      onViewMedia(project);
    }
  };

  // Get category icon
  const CategoryIcon = categoryIconMap[project.category] || Monitor;

  // Get first image for preview
  const previewImage =
    project.images && project.images.length > 0 ? project.images[0] : null;

  // Format technologies: show first 3, then "+X more"
  const technologies = project.tags || [];
  const displayedTechs = technologies.slice(0, 3);
  const remainingCount = Math.max(0, technologies.length - 3);

  const cardContent = (
    <>
      {/* Project Image */}
      {previewImage && (
        <div className="relative h-64 overflow-hidden bg-[var(--surface)]">
          <img
            src={previewImage}
            alt={project.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            onError={e => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
          {hasMedia && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <PlayCircle size={56} className="text-white/90 drop-shadow-lg" />
            </div>
          )}
          {project.link && (
            <span className="pointer-events-none absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-emerald-500/95 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-lg">
              <Radio size={11} /> Live
            </span>
          )}
        </div>
      )}

      {/* Project Info */}
      <div className="p-6 pb-5">
        <div className="mb-4 inline-flex items-center gap-3 rounded-full bg-[var(--accent-1)]/10 px-4 py-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--accent-1)]/20 bg-[var(--accent-1)]/10 text-[var(--accent-1)]">
            <CategoryIcon size={18} />
          </div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-1)]">
            {project.category}
          </span>
        </div>

        <h3 className="mb-3 text-xl font-bold tracking-tight text-[var(--foreground)] transition-colors group-hover:text-[var(--accent-2)]">
          {project.name}
        </h3>

        <p className="mb-4 line-clamp-3 text-sm leading-relaxed text-[var(--foreground)]/65">
          {project.description}
        </p>

        {technologies.length > 0 && (
          <div className="mb-4 flex flex-wrap gap-2">
            {displayedTechs.map((tech, i) => (
              <span
                key={i}
                className="rounded-full border border-[var(--border-subtle)] bg-[var(--accent-2)]/10 px-3 py-1 text-xs font-semibold text-[var(--accent-2)]"
              >
                {tech}
              </span>
            ))}
            {remainingCount > 0 && (
              <span className="rounded-full border border-[var(--border-subtle)] px-3 py-1 text-xs font-semibold text-[var(--foreground)]/60">
                +{remainingCount}
              </span>
            )}
          </div>
        )}

        <div className="mt-auto flex items-center justify-between gap-3 pt-1">
        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            onClick={e => {
              e.stopPropagation();
            }}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-2)] transition-colors hover:opacity-80"
          >
            View Live <ExternalLink size={16} />
          </a>
        )}
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--foreground)]/0 transition-colors duration-300 group-hover:text-[var(--accent-1)]">
            <Sparkles size={13} /> Want something like this?
          </span>
        </div>
      </div>

      {/* Eye button overlay for viewing media explicitly */}
      {hasMedia && (
        <motion.button
          onClick={handleEyeClick}
          className="glass absolute right-4 top-4 inline-flex items-center justify-center rounded-full p-2 text-[var(--accent-2)] opacity-0 ring-1 ring-[var(--border-subtle)] transition-all duration-300 group-hover:opacity-100 group-hover:ring-[var(--accent-2)]/60"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          aria-label={`View ${project.name} media`}
        >
          <Eye size={18} />
        </motion.button>
      )}
    </>
  );

  const handleCardClick = () => {
    onViewMedia(project);
  };

  const cardProps = {
    layout: true,
    initial: { opacity: 0, y: 30, scale: 0.96 },
    animate: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, scale: 0.96, transition: { duration: 0.2 } },
    whileHover: {
      y: -8,
      transition: { duration: 0.3 },
    },
    transition: { duration: 0.45 },
    onClick: handleCardClick,
    className:
      'project-card group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl border',
  };

  return <motion.div {...cardProps}>{cardContent}</motion.div>;
};

const COLUMN_OPTIONS = [2, 3, 4] as const;
type ColumnOption = (typeof COLUMN_OPTIONS)[number];

const columnClassMap: Record<ColumnOption, string> = {
  2: 'grid-cols-1 md:grid-cols-2',
  3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
  4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
};

const ROWS_STEP = 2;

type SortKey = 'featured' | 'live' | 'name';

const SORT_OPTIONS: { key: SortKey; label: string }[] = [
  { key: 'featured', label: 'Featured' },
  { key: 'live', label: 'Live demos first' },
  { key: 'name', label: 'A–Z' },
];

export const Projects: React.FC = () => {
  const { sections, projects, personalInfo } = PORTFOLIO_DATA;
  const projectsSection = sections.projects;

  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [liveOnly, setLiveOnly] = useState(false);
  const [sortKey, setSortKey] = useState<SortKey>('featured');
  const [columns, setColumns] = useState<ColumnOption>(3);
  const [rowsShown, setRowsShown] = useState(ROWS_STEP);

  const [currentProjectIndex, setCurrentProjectIndex] = useState<number>(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const allProjects = projects as readonly Project[];

  // Headline proof numbers, derived from the real data
  const proofStats = useMemo(() => {
    const liveCount = allProjects.filter(p => p.link).length;
    const techCount = new Set(allProjects.flatMap(p => p.tags || [])).size;
    return [
      { value: `${allProjects.length}`, label: 'Projects shipped' },
      { value: `${liveCount}`, label: 'Live demos you can click' },
      { value: `${techCount}`, label: 'Technologies used' },
      { value: '100%', label: 'Job success on Upwork' },
    ];
  }, [allProjects]);

  // Categories derived from the data, with per-category counts
  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    allProjects.forEach(p => {
      counts.set(p.category, (counts.get(p.category) || 0) + 1);
    });
    return [
      { name: 'All', count: allProjects.length },
      ...Array.from(counts, ([name, count]) => ({ name, count })).sort((a, b) =>
        a.name.localeCompare(b.name)
      ),
    ];
  }, [allProjects]);

  // Most-used technologies   clients search by their own stack
  const topTags = useMemo(() => {
    const counts = new Map<string, number>();
    allProjects.forEach(p =>
      (p.tags || []).forEach(t => counts.set(t, (counts.get(t) || 0) + 1))
    );
    return Array.from(counts, ([name, count]) => ({ name, count }))
      .filter(t => t.count > 1)
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
      .slice(0, 12);
  }, [allProjects]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const result = allProjects.filter(p => {
      if (activeCategory !== 'All' && p.category !== activeCategory) {
        return false;
      }
      const projectTags: readonly string[] = p.tags || [];
      if (activeTag && !projectTags.includes(activeTag)) {
        return false;
      }
      if (liveOnly && !p.link) {
        return false;
      }
      if (!q) return true;
      const haystack = [p.name, p.description, p.category, ...(p.tags || [])]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });

    if (sortKey === 'name') {
      return [...result].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sortKey === 'live') {
      return [...result].sort(
        (a, b) => (b.link ? 1 : 0) - (a.link ? 1 : 0)
      );
    }
    return result;
  }, [allProjects, activeCategory, activeTag, liveOnly, query, sortKey]);

  const visibleCount = columns * rowsShown;
  const visibleProjects = filtered.slice(0, visibleCount);
  const hasMore = filtered.length > visibleCount;
  const isExpanded = rowsShown > ROWS_STEP;
  const hasActiveFilters =
    activeCategory !== 'All' || activeTag !== null || liveOnly || query !== '';

  const resetRows = () => setRowsShown(ROWS_STEP);

  const handleCategoryChange = (name: string) => {
    setActiveCategory(name);
    resetRows();
  };

  const handleTagChange = (name: string) => {
    setActiveTag(current => (current === name ? null : name));
    resetRows();
  };

  const handleColumnsChange = (value: ColumnOption) => {
    setColumns(value);
    resetRows();
  };

  const clearFilters = () => {
    setActiveCategory('All');
    setActiveTag(null);
    setLiveOnly(false);
    setQuery('');
    resetRows();
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  };

  const handleViewMedia = (project: Project) => {
    const projectIndex = allProjects.findIndex(p => p.name === project.name);
    if (projectIndex !== -1) {
      setCurrentProjectIndex(projectIndex);
      setIsModalOpen(true);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <section id={projectsSection.id} className="bg-background py-20 md:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <span className="gradient-text mb-4 block font-mono text-lg font-bold">
              {projectsSection.number}.
            </span>
            <h2 className="text-4xl font-black md:text-5xl lg:text-6xl text-[var(--foreground)]">
              {projectsSection.title}
            </h2>
          </motion.div>

          {/* Proof bar   real numbers pulled from the project data */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mx-auto mb-12 grid max-w-4xl grid-cols-2 gap-4 md:grid-cols-4"
          >
            {proofStats.map(stat => (
              <div
                key={stat.label}
                className="glass rounded-2xl border border-[var(--border-subtle)] px-4 py-5 text-center"
              >
                <div className="gradient-text text-3xl font-black md:text-4xl">
                  {stat.value}
                </div>
                <div className="mt-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--foreground)]/55">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>

          {/* Search + column layout controls */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between"
          >
            <div className="relative w-full md:max-w-sm">
              <Search
                size={16}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[var(--foreground)]/40"
              />
              <input
                type="text"
                value={query}
                onChange={e => {
                  setQuery(e.target.value);
                  resetRows();
                }}
                placeholder="Search projects, tech, keywords..."
                aria-label="Search projects"
                className="w-full rounded-full border border-[var(--border-subtle)] bg-[var(--surface)] py-2.5 pl-11 pr-4 text-sm text-[var(--foreground)] outline-none transition-colors placeholder:text-[var(--foreground)]/40 focus:border-[var(--accent-2)]"
              />
            </div>

            <div className="flex items-center gap-3">
              <span className="hidden items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--foreground)]/50 sm:inline-flex">
                <SlidersHorizontal size={14} /> Layout
              </span>
              <button
                onClick={() => {
                  setLiveOnly(v => !v);
                  resetRows();
                }}
                aria-pressed={liveOnly}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-all ${
                  liveOnly
                    ? 'border-emerald-500 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                    : 'border-[var(--border-subtle)] text-[var(--foreground)]/60 hover:text-[var(--foreground)]'
                }`}
              >
                <Radio size={13} /> Live only
              </button>

              <select
                value={sortKey}
                onChange={e => {
                  setSortKey(e.target.value as SortKey);
                  resetRows();
                }}
                aria-label="Sort projects"
                className="rounded-full border border-[var(--border-subtle)] bg-[var(--surface)] px-3.5 py-2 text-xs font-semibold text-[var(--foreground)]/70 outline-none transition-colors focus:border-[var(--accent-2)]"
              >
                {SORT_OPTIONS.map(o => (
                  <option key={o.key} value={o.key}>
                    {o.label}
                  </option>
                ))}
              </select>

              <div className="inline-flex rounded-full border border-[var(--border-subtle)] bg-[var(--surface)] p-1">
                {COLUMN_OPTIONS.map(option => (
                  <button
                    key={option}
                    onClick={() => handleColumnsChange(option)}
                    aria-pressed={columns === option}
                    aria-label={`Show ${option} cards per row`}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      columns === option
                        ? 'bg-[var(--accent-2)] text-white'
                        : 'text-[var(--foreground)]/60 hover:text-[var(--foreground)]'
                    }`}
                  >
                    {option} col
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Category filters */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10 flex flex-wrap justify-center gap-2"
          >
            {categories.map(cat => {
              const Icon = categoryIconMap[cat.name] || Layers;
              const isActive = activeCategory === cat.name;
              return (
                <button
                  key={cat.name}
                  onClick={() => handleCategoryChange(cat.name)}
                  aria-pressed={isActive}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
                    isActive
                      ? 'border-[var(--accent-1)] bg-[var(--accent-1)]/15 text-[var(--accent-1)]'
                      : 'border-[var(--border-subtle)] text-[var(--foreground)]/60 hover:border-[var(--accent-1)]/50 hover:text-[var(--foreground)]'
                  }`}
                >
                  {cat.name === 'All' ? (
                    <Layers size={14} />
                  ) : (
                    <Icon size={14} />
                  )}
                  {cat.name}
                  <span className="rounded-full bg-[var(--foreground)]/10 px-1.5 py-0.5 text-[10px] font-bold">
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </motion.div>

          {/* Tech stack filter   clients look for their own stack */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <div className="mb-3 text-center text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--foreground)]/45">
              Filter by technology
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              {topTags.map(tag => {
                const isActive = activeTag === tag.name;
                return (
                  <button
                    key={tag.name}
                    onClick={() => handleTagChange(tag.name)}
                    aria-pressed={isActive}
                    className={`rounded-lg border px-3 py-1.5 font-mono text-[11px] font-semibold transition-all ${
                      isActive
                        ? 'border-[var(--accent-2)] bg-[var(--accent-2)] text-white'
                        : 'border-[var(--border-subtle)] text-[var(--foreground)]/55 hover:border-[var(--accent-2)]/50 hover:text-[var(--accent-2)]'
                    }`}
                  >
                    {tag.name}
                    <span className="ml-1.5 opacity-60">{tag.count}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>

          <div className="mb-6 text-center text-sm text-[var(--foreground)]/55">
            Showing{' '}
            <span className="font-semibold text-[var(--foreground)]">
              {visibleProjects.length}
            </span>{' '}
            of {filtered.length} project{filtered.length === 1 ? '' : 's'}
            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="ml-3 font-semibold text-[var(--accent-2)] underline-offset-4 transition-opacity hover:underline hover:opacity-80"
              >
                Clear filters
              </button>
            )}
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface)] py-20 text-center">
              <p className="text-lg font-semibold text-[var(--foreground)]">
                No projects match your filters
              </p>
              <button
                onClick={clearFilters}
                className="mt-4 text-sm font-semibold text-[var(--accent-2)] transition-opacity hover:opacity-80"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className={`grid gap-8 ${columnClassMap[columns]}`}
            >
              <AnimatePresence mode="popLayout">
                {visibleProjects.map(project => (
                  <ProjectCard
                    key={project.name}
                    project={project}
                    onViewMedia={handleViewMedia}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          )}

          {(hasMore || isExpanded) && (
            <div className="mt-12 flex flex-wrap justify-center gap-3">
              {hasMore && (
                <button
                  onClick={() => setRowsShown(r => r + ROWS_STEP)}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-2)] bg-[var(--accent-2)]/10 px-6 py-3 text-sm font-semibold text-[var(--accent-2)] transition-all hover:bg-[var(--accent-2)] hover:text-white"
                >
                  <Rows3 size={16} /> Show More
                </button>
              )}
              {isExpanded && (
                <button
                  onClick={resetRows}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] px-6 py-3 text-sm font-semibold text-[var(--foreground)]/70 transition-colors hover:text-[var(--foreground)]"
                >
                  Show Less
                </button>
              )}
            </div>
          )}
          {/* Closing CTA   the point of the whole section */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass mt-20 overflow-hidden rounded-3xl border border-[var(--border-subtle)] px-6 py-12 text-center md:px-12"
          >
            <h3 className="text-2xl font-black text-[var(--foreground)] md:text-3xl">
              Have a project like one of these?
            </h3>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[var(--foreground)]/65 md:text-base">
              Every project above was shipped end to end   backend, frontend and
              deployment. Tell me what you&apos;re building and I&apos;ll walk
              you through how I&apos;d approach it, free of charge.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={PORTFOLIO_DATA.footer.ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold text-white transition-transform hover:scale-105"
              >
                <Calendar size={17} /> Book a free 30-min call
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] px-7 py-3.5 text-sm font-bold text-[var(--foreground)]/75 transition-colors hover:border-[var(--accent-2)] hover:text-[var(--accent-2)]"
              >
                <Mail size={17} /> Email me directly
              </a>
              <WhatsAppLink
                message="Hi Atiq, I saw your project showcase and would like to discuss something similar."
                className="inline-flex items-center gap-2 rounded-full border border-[#25D366] bg-[#25D366]/10 px-7 py-3.5 text-sm font-bold text-[#128C7E] transition-all hover:bg-[#25D366] hover:text-white dark:text-[#25D366] dark:hover:text-white"
              >
                <WhatsAppIcon size={17} /> WhatsApp me
              </WhatsAppLink>
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-semibold text-[var(--foreground)]/50">
              <span className="inline-flex items-center gap-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                Available for new projects
              </span>
              <span>Usually replies within a few hours</span>
            </div>
          </motion.div>

        </div>
      </section>

      {allProjects.length > 0 && (
        <ProjectModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          projects={allProjects}
          currentProjectIndex={currentProjectIndex}
          onProjectChange={setCurrentProjectIndex}
        />
      )}
    </>
  );
};
