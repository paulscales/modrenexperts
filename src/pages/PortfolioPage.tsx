import { useEffect, useState } from 'react';
import { ArrowRight, Check, Maximize2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  PageId,
  PORTFOLIO_PROJECTS,
  PortfolioCategory,
  PortfolioProject,
  QuoteCategory,
} from '../data/siteData';
import { MediaFrame } from '../components/MediaFrame';

interface PortfolioPageProps {
  onNavigate: (page: PageId, quoteCategory?: QuoteCategory) => void;
}

const FILTER_TABS: { id: PortfolioCategory; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'pools', label: 'Swimming Pools' },
  { id: 'waterfalls-fountains', label: 'Waterfalls & Fountains' },
  { id: 'jacuzzis-concepts', label: 'Jacuzzis & 3D Concepts' },
  { id: 'construction', label: 'Under Construction' },
];

const EASE_CURVE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function PortfolioPage({ onNavigate }: PortfolioPageProps) {
  const [activeFilter, setActiveFilter] = useState<PortfolioCategory>('all');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  const filteredProjects =
    activeFilter === 'all'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === activeFilter);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (!selectedProject || typeof document === 'undefined') return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [selectedProject]);

  return (
    <div className="bg-[#F5F5F3] min-h-screen">
      {/* Header & Filter Controls */}
      <section className="relative overflow-hidden bg-[#0B1622] text-white border-b border-stone-200/90">
        <img
          src="/assets/aistudio/image_74a3a09e.png"
          alt="Multi-lane outdoor estate swimming pool with overflow grating and paved surround"
          referrerPolicy="no-referrer"
          loading="eager"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#0B1622]/78 lg:bg-transparent lg:bg-gradient-to-r lg:from-[#0B1622]/94 lg:via-[#0B1622]/78 lg:to-[#0B1622]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B1622]/65 via-transparent to-[#0B1622]/30"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASE_CURVE }}
          >
            <p className="text-xs font-semibold text-[#38BDF8] mb-3">
              Completed Works &amp; Concepts
            </p>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
              <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white text-balance max-w-2xl leading-[1.1]">
                Pools, Fountains &amp; Structural Builds Across East Africa
              </h1>
              <p className="text-sm sm:text-base text-slate-200 max-w-md">
                Inspect finished installations, 3D pre-excavation models, and live construction
                engineering from our Kampala sites.
              </p>
            </div>

            {/* Interactive Segmented Filter Bar */}
            <div
              role="tablist"
              aria-label="Filter portfolio by category"
              className="inline-flex flex-wrap items-center gap-1 p-1.5 bg-[#EAEAE5] rounded-xl"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    aria-selected={isActive}
                    type="button"
                    onClick={() => setActiveFilter(tab.id)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#FAFAF8] text-[#0B1622] shadow-sm font-semibold'
                        : 'text-slate-700 hover:text-[#0B1622]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Bento / Masonry Grid */}
      <section className="py-12 lg:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredProjects.map((project, idx) => {
            const isWide = activeFilter === 'all' && project.featuredSpan === 'wide';
            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.25), ease: EASE_CURVE }}
                className={`bg-[#FAFAF8] rounded-2xl border border-stone-200/90 overflow-hidden flex flex-col justify-between group hover:border-stone-300 transition-colors ${
                  isWide ? 'md:col-span-2' : 'md:col-span-1'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="relative block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0284C7]"
                  aria-label={`Inspect ${project.title}`}
                >
                  <div className={isWide ? 'h-72 sm:h-80' : 'h-60 sm:h-64'}>
                    <MediaFrame
                      src={project.image}
                      alt={project.imageAlt}
                      className="w-full h-full"
                      imgClassName="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <span
                    aria-hidden="true"
                    className="absolute top-3 right-3 p-2 rounded-lg bg-[#0B1622]/75 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-150"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </span>
                </button>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs text-slate-500 mb-1.5">
                      {project.categoryLabel} · {project.location} ·{' '}
                      <span className="font-mono-num">{project.dimensions}</span>
                    </p>
                    <h2 className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#0B1622] mb-2">
                      {project.title}
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-300/60 flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-xs font-semibold text-[#0B1622] hover:text-[#0284C7] cursor-pointer"
                    >
                      View Specifications
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('quotation', project.quoteCategory)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0284C7] hover:text-[#0369A1] cursor-pointer whitespace-nowrap"
                    >
                      Quote Similar
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-title"
            className="fixed inset-0 z-50 bg-[#0B1622]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: EASE_CURVE }}
              className="bg-[#FAFAF8] rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto grid grid-cols-1 lg:grid-cols-12 border border-stone-200 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="lg:col-span-7 bg-[#0B1622] min-h-[280px] lg:min-h-[460px]">
                <MediaFrame
                  src={selectedProject.image}
                  alt={selectedProject.imageAlt}
                  className="w-full h-full"
                  imgClassName="w-full h-full object-cover"
                />
              </div>

              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <p className="text-xs text-slate-500">
                      {selectedProject.categoryLabel} · {selectedProject.location}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(null)}
                      aria-label="Close project lightbox"
                      className="p-2 -mr-2 -mt-2 text-slate-500 hover:text-[#0B1622] hover:bg-[#EAEAE5] rounded-lg cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <h2
                    id="lightbox-title"
                    className="font-display text-2xl font-bold tracking-tight text-[#0B1622] mb-3"
                  >
                    {selectedProject.title}
                  </h2>

                  <div className="grid grid-cols-2 gap-3 py-3 border-y border-slate-300/70 mb-4 text-xs">
                    <div>
                      <p className="text-slate-500">Dimensions</p>
                      <p className="font-mono-num font-semibold text-[#0B1622] mt-0.5">
                        {selectedProject.dimensions}
                      </p>
                    </div>
                    <div>
                      <p className="text-slate-500">Finish Spec</p>
                      <p className="font-semibold text-[#0B1622] mt-0.5">
                        {selectedProject.finish}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed mb-5">
                    {selectedProject.description}
                  </p>

                  <div className="space-y-2 mb-6">
                    <p className="text-xs font-semibold text-[#0B1622]">Engineering Highlights</p>
                    {selectedProject.highlights.map((item) => (
                      <div key={item} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                        <Check className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const category = selectedProject.quoteCategory;
                    setSelectedProject(null);
                    onNavigate('quotation', category);
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-lg transition-colors cursor-pointer"
                >
                  Request Quote for Similar Build
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
