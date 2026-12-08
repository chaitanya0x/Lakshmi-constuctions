import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  PortfolioCategory,
} from '../data/studioData';
import { filterPortfolioItems, getAdjacentPortfolioIndex } from '../utils/portfolio';
import { ArchitecturalImage } from './ArchitecturalVisuals';

export function PortfolioSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleProjects = filterPortfolioItems(PORTFOLIO_PROJECTS, activeCategory);
  const activeProject = lightboxIndex !== null ? visibleProjects[lightboxIndex] ?? null : null;

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : getAdjacentPortfolioIndex(prev, visibleProjects.length, 'next'),
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : getAdjacentPortfolioIndex(prev, visibleProjects.length, 'prev'),
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, visibleProjects.length]);

  const handleSelectCategory = (category: PortfolioCategory) => {
    setActiveCategory(category);
    setLightboxIndex(null);
  };

  return (
    <section
      id="projects"
      className="scroll-mt-20 py-20 sm:py-28 bg-[#FAF8F4] dark:bg-[#0D0D0C] border-b border-[#E4DDD0] dark:border-[#2D2B27]"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.2em] text-[#9A6F3B] dark:text-[#C6985C] mb-3">
              PORTFOLIO &amp; VISUAL STUDIES
            </p>
            <h2 className="font-display font-semibold text-[#181715] dark:text-[#F5F2EC] text-[clamp(2rem,3.5vw,3rem)] leading-[1.1] tracking-tight text-balance">
              Designed With Vision. Created With Purpose.
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#57524B] dark:text-[#ABA498] max-w-md leading-relaxed">
            Curated architectural concept visualizations illustrating our spatial language across residential, commercial, and interior disciplines.
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <div
          role="group"
          aria-label="Filter architectural studies by category"
          className="flex flex-wrap items-center gap-2 mb-10"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => handleSelectCategory(category)}
                aria-pressed={isSelected}
                className={`px-4 py-2 text-xs sm:text-[13px] font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A6F3B] dark:focus-visible:ring-[#C6985C] ${
                  isSelected
                    ? 'bg-[#181715] dark:bg-[#C6985C] text-[#FAF8F4] dark:text-[#0D0D0C] border-transparent'
                    : 'bg-white dark:bg-[#1D1C1A] text-[#57524B] dark:text-[#ABA498] border-[#E4DDD0] dark:border-[#2D2B27] hover:border-[#9A6F3B] dark:hover:border-[#C6985C] hover:text-[#181715] dark:hover:text-[#F5F2EC]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Responsive Architectural Portfolio Grid */}
        <div
          data-testid="portfolio-grid"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {visibleProjects.map((project, index) => (
            <motion.article
              key={`${activeCategory}-${project.id}`}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18, delay: Math.min(index * 0.03, 0.12) }}
              className={`group rounded-2xl overflow-hidden border border-[#E4DDD0] dark:border-[#2D2B27] bg-white dark:bg-[#1D1C1A] flex flex-col ${
                activeCategory === 'All' && project.featuredSpan === 'wide'
                  ? 'md:col-span-2 lg:col-span-2'
                  : ''
              }`}
            >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#F2EDE4] dark:bg-[#141413]">
                  <ArchitecturalImage
                    src={project.image}
                    alt={project.alt}
                    fallbackTitle={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0D0D0C]/75 via-[#0D0D0C]/15 to-transparent opacity-70 group-hover:opacity-85 transition-opacity"
                  />
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(index)}
                    aria-label={`Open full-screen preview of ${project.title}`}
                    className="absolute bottom-4 right-4 inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg bg-[#0D0D0C]/80 backdrop-blur-sm text-[#FAF8F4] border border-[#FAF8F4]/25 hover:bg-[#C6985C] hover:text-[#0D0D0C] hover:border-transparent transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6985C]"
                  >
                    <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Preview</span>
                  </button>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#9A6F3B] dark:text-[#C6985C] mb-1.5">
                      <span className="font-medium">{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#57524B] dark:text-[#ABA498]">{project.studyType}</span>
                    </div>
                    <h3 className="font-display font-semibold text-xl sm:text-2xl text-[#181715] dark:text-[#F5F2EC] leading-snug">
                      {project.title}
                    </h3>
                  </div>
                  <p className="text-sm text-[#57524B] dark:text-[#ABA498] leading-relaxed">
                    {project.summary}
                  </p>
                </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Full-Screen Lightbox Preview Modal */}
      <AnimatePresence>
        {activeProject && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-project-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#0D0D0C]/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8"
          >
            <div className="flex items-center justify-between gap-4 max-w-[1380px] w-full mx-auto">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-[#E4DDD0]">
                <span className="font-medium text-[#C6985C]">{activeProject.category}</span>
                <span aria-hidden="true">·</span>
                <span>{activeProject.studyType}</span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close full-screen preview"
                className="w-11 h-11 inline-flex items-center justify-center rounded-lg border border-[#FAF8F4]/25 text-[#FAF8F4] hover:bg-[#FAF8F4] hover:text-[#0D0D0C] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6985C]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative flex-1 flex items-center justify-center max-w-[1200px] w-full mx-auto my-4 min-h-0">
              <img
                src={activeProject.image}
                alt={activeProject.alt}
                referrerPolicy="no-referrer"
                className="max-h-[70vh] w-auto max-w-full object-contain rounded-xl border border-[#FAF8F4]/15"
              />
            </div>

            <div className="max-w-[1200px] w-full mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#FAF8F4]/15 pt-4">
              <div>
                <h3
                  id="lightbox-project-title"
                  className="font-display font-semibold text-2xl text-[#FAF8F4]"
                >
                  {activeProject.title}
                </h3>
                <p className="text-sm text-[#ABA498] mt-1 max-w-2xl">{activeProject.summary}</p>
              </div>

              {visibleProjects.length > 1 && (
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((prev) =>
                        prev === null
                          ? null
                          : getAdjacentPortfolioIndex(prev, visibleProjects.length, 'prev'),
                      )
                    }
                    aria-label="Previous project image"
                    className="w-11 h-11 inline-flex items-center justify-center rounded-lg border border-[#FAF8F4]/25 text-[#FAF8F4] hover:bg-[#C6985C] hover:text-[#0D0D0C] hover:border-transparent transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((prev) =>
                        prev === null
                          ? null
                          : getAdjacentPortfolioIndex(prev, visibleProjects.length, 'next'),
                      )
                    }
                    aria-label="Next project image"
                    className="w-11 h-11 inline-flex items-center justify-center rounded-lg border border-[#FAF8F4]/25 text-[#FAF8F4] hover:bg-[#C6985C] hover:text-[#0D0D0C] hover:border-transparent transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
