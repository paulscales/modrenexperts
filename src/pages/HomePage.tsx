import {
  ArrowRight,
  Building2,
  Compass,
  Droplets,
  Hammer,
  LayoutGrid,
  Phone,
  Route,
  ShieldCheck,
  Sprout,
  Star,
  Truck,
  Waves,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  CLIENT_REVIEWS,
  COMPANY_INFO,
  PageId,
  PORTFOLIO_PROJECTS,
  QuoteCategory,
  RATING_BREAKDOWN,
  ServiceItem,
  SERVICES,
} from '../data/siteData';
import { MediaFrame } from '../components/MediaFrame';
import { ReviewCarousel } from '../components/ReviewCarousel';

interface HomePageProps {
  onNavigate: (page: PageId, quoteCategory?: QuoteCategory) => void;
}

const EASE_CURVE: [number, number, number, number] = [0.16, 1, 0.3, 1];

function ServiceIcon({ name }: { name: ServiceItem['iconName'] }) {
  const cls = 'w-5 h-5 text-[#0284C7]';
  switch (name) {
    case 'waves':
      return <Waves className={cls} />;
    case 'building':
      return <Building2 className={cls} />;
    case 'road':
      return <Route className={cls} />;
    case 'layout':
      return <LayoutGrid className={cls} />;
    case 'hammer':
      return <Hammer className={cls} />;
    case 'droplets':
      return <Droplets className={cls} />;
    case 'sprout':
      return <Sprout className={cls} />;
    case 'compass':
      return <Compass className={cls} />;
    case 'truck':
      return <Truck className={cls} />;
  }
}

export function HomePage({ onNavigate }: HomePageProps) {
  const featuredProjects = PORTFOLIO_PROJECTS.slice(0, 4);
  const additionalServices = SERVICES.slice(4); // 05 to 09

  return (
    <div className="bg-[#F5F5F3]">
      {/* 1. HERO BANNER WITH CLEAN ARCHITECTURAL POOL BACKGROUND */}
      <section className="relative overflow-hidden bg-[#0B1622] text-white border-b border-stone-200/90">
        <img
          src="/assets/aistudio/image_2f2471db.png"
          alt="Custom mosaic swimming pool with integrated spillover jacuzzi and sheet waterfall built by Modren Experts"
          referrerPolicy="no-referrer"
          loading="eager"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#0B1622]/74 lg:bg-transparent lg:bg-gradient-to-r lg:from-[#0B1622]/94 lg:via-[#0B1622]/72 lg:to-[#0B1622]/20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B1622]/65 via-transparent to-[#0B1622]/30"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-28">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_CURVE }}
            className="max-w-2xl"
          >
            <p className="text-xs sm:text-sm font-medium text-slate-200 mb-4 flex flex-wrap items-center gap-2">
              <span className="font-mono-num font-semibold text-[#38BDF8]">
                {COMPANY_INFO.rating} ★
              </span>
              <span aria-hidden="true">·</span>
              <span>{COMPANY_INFO.reviewCount} Verified Google Reviews</span>
              <span aria-hidden="true">·</span>
              <span>Kampala &amp; East Africa</span>
            </p>

            <h1 className="font-display font-bold tracking-tight text-white text-balance leading-[1.08] text-[clamp(2.25rem,4.1vw,3.55rem)] mb-5">
              Swimming Pools &amp; Premier Construction Built on Trust
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl mb-8">
              {COMPANY_INFO.servicesSubheadline} From dream swimming pools, waterfalls, and
              jacuzzis to residential and commercial buildings, tarmacking, and compound design.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('quotation')}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#38BDF8]"
              >
                Get Quotation
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#0B1622] bg-[#FAFAF8] hover:bg-white rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-white"
              >
                View Completed Builds
              </button>
            </div>

            <div className="mt-8 pt-6 border-t border-white/15 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-200">
              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center gap-2 font-medium text-white hover:text-[#38BDF8] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#38BDF8]" />
                <span className="font-mono-num">{COMPANY_INFO.phoneDisplay}</span>
              </a>
              <span aria-hidden="true" className="text-white/40">
                |
              </span>
              <span>{COMPANY_INFO.hours}</span>
              <span aria-hidden="true" className="text-white/40">
                |
              </span>
              <span>Affordability · Quality · Authenticity</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4-column full-width KPI proof strip */}
      <section className="bg-[#FAFAF8] border-b border-stone-200/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: EASE_CURVE }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8"
          >
            <div>
              <p className="font-mono-num text-2xl sm:text-3xl font-bold text-[#0B1622]">
                4.9 / 5.0
              </p>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Verified Google Rating across 71 client reviews
              </p>
            </div>
            <div>
              <p className="font-mono-num text-2xl sm:text-3xl font-bold text-[#0B1622]">
                9 Services
              </p>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Pools, housing, tarmacking, landscaping &amp; site logistics
              </p>
            </div>
            <div>
              <p className="font-mono-num text-2xl sm:text-3xl font-bold text-[#0B1622]">
                100% Clear
              </p>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Trusted material management from factory to site
              </p>
            </div>
            <div>
              <p className="font-mono-num text-2xl sm:text-3xl font-bold text-[#0B1622]">
                24 Hours
              </p>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Direct WhatsApp &amp; phone support on 0771 841748
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. OUR PREMIER CONSTRUCTION SERVICES */}
      <section className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: EASE_CURVE }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#0284C7] mb-2">Our Services</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1622] text-balance mb-3">
              {COMPANY_INFO.servicesHeadline}
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              {COMPANY_INFO.servicesSubheadline}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1622] hover:text-[#0284C7] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Explore All 9 Services
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>

        {/* Flagship Visual Bento Grid (01 - 04) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          {/* 01. Swimming Pools */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, ease: EASE_CURVE }}
            className="md:col-span-2 bg-[#FAFAF8] rounded-2xl border border-stone-200/90 overflow-hidden flex flex-col justify-between group hover:border-stone-300 transition-colors"
          >
            <div className="grid grid-cols-1 sm:grid-cols-12 h-full">
              <div className="sm:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <p className="font-mono-num text-xs font-semibold text-slate-500 mb-2">
                    01. Swimming Pools
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0B1622] mb-2">
                    {SERVICES[0].title}
                  </h3>
                  <p className="text-sm font-medium text-[#0284C7] mb-3">{SERVICES[0].tagline}</p>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {SERVICES[0].description}
                  </p>
                </div>
                <div className="mt-6 pt-5 border-t border-stone-200 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onNavigate('quotation', 'swimming-pools')}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] hover:text-[#0369A1] cursor-pointer"
                  >
                    Get Pool Quote
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('services')}
                    className="text-xs font-medium text-slate-600 hover:text-[#0B1622] cursor-pointer"
                  >
                    View Scope
                  </button>
                </div>
              </div>
              <div className="sm:col-span-6 min-h-[240px] sm:min-h-full">
                <MediaFrame
                  src="/assets/aistudio/image_f1bf2e09.png"
                  alt={SERVICES[0].imageAlt || SERVICES[0].title}
                  className="w-full h-full"
                  imgClassName="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>
            </div>
          </motion.article>

          {/* 02. Professional Construction Services */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: 0.08, ease: EASE_CURVE }}
            className="md:col-span-1 bg-[#FAFAF8] rounded-2xl border border-stone-200/90 overflow-hidden flex flex-col group hover:border-stone-300 transition-colors"
          >
            <div className="h-52">
              <MediaFrame
                src="/assets/aistudio/image_f4623d79.png"
                alt={SERVICES[1].imageAlt || SERVICES[1].title}
                className="w-full h-full"
                imgClassName="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <p className="font-mono-num text-xs font-semibold text-slate-500 mb-2">
                  02. Building Construction
                </p>
                <h3 className="font-display text-xl font-bold tracking-tight text-[#0B1622] mb-2">
                  {SERVICES[1].title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{SERVICES[1].tagline}</p>
              </div>
              <div className="mt-5 pt-4 border-t border-stone-200">
                <button
                  type="button"
                  onClick={() => onNavigate('quotation', 'construction-services')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] hover:text-[#0369A1] cursor-pointer"
                >
                  Quote Construction
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.article>

          {/* 03. Tarmacking */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: 0.1, ease: EASE_CURVE }}
            className="md:col-span-1 bg-[#FAFAF8] rounded-2xl border border-stone-200/90 p-6 flex flex-col justify-between hover:border-stone-300 transition-colors"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#EAEAE5] flex items-center justify-center mb-4">
                <ServiceIcon name="road" />
              </div>
              <p className="font-mono-num text-xs font-semibold text-slate-500 mb-2">
                03. Tarmacking
              </p>
              <h3 className="font-display text-xl font-bold tracking-tight text-[#0B1622] mb-2">
                {SERVICES[2].title}
              </h3>
              <p className="text-sm font-medium text-[#0284C7] mb-2">{SERVICES[2].tagline}</p>
              <p className="text-sm text-slate-600 leading-relaxed">{SERVICES[2].description}</p>
            </div>
            <div className="mt-5 pt-4 border-t border-stone-200">
              <button
                type="button"
                onClick={() => onNavigate('quotation', 'tarmacking')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] hover:text-[#0369A1] cursor-pointer"
              >
                Quote Tarmacking
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.article>

          {/* 04. Compound Design */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: 0.14, ease: EASE_CURVE }}
            className="md:col-span-2 bg-[#FAFAF8] rounded-2xl border border-stone-200/90 overflow-hidden flex flex-col justify-between group hover:border-stone-300 transition-colors"
          >
            <div className="grid grid-cols-1 sm:grid-cols-12 h-full">
              <div className="sm:col-span-6 min-h-[240px] sm:min-h-full order-2 sm:order-1">
                <MediaFrame
                  src="/assets/aistudio/image_02806a90.png"
                  alt={SERVICES[3].imageAlt || SERVICES[3].title}
                  className="w-full h-full"
                  imgClassName="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>
              <div className="sm:col-span-6 p-6 sm:p-8 flex flex-col justify-between order-1 sm:order-2">
                <div>
                  <p className="font-mono-num text-xs font-semibold text-slate-500 mb-2">
                    04. Compound Design
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0B1622] mb-2">
                    {SERVICES[3].title}
                  </h3>
                  <p className="text-sm font-medium text-[#0284C7] mb-3">{SERVICES[3].tagline}</p>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {SERVICES[3].description}
                  </p>
                </div>
                <div className="mt-6 pt-5 border-t border-stone-200 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onNavigate('quotation', 'compound-design')}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] hover:text-[#0369A1] cursor-pointer"
                  >
                    Quote Compound Design
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('services')}
                    className="text-xs font-medium text-slate-600 hover:text-[#0B1622] cursor-pointer"
                  >
                    All Services
                  </button>
                </div>
              </div>
            </div>
          </motion.article>
        </div>

        {/* Remaining Specialized Services Strip (05 - 09) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {additionalServices.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.05, ease: EASE_CURVE }}
              className="bg-[#FAFAF8] rounded-2xl border border-stone-200/90 p-5 flex flex-col justify-between hover:border-stone-300 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono-num text-xs font-semibold text-slate-500">
                    {item.number}.
                  </span>
                  <ServiceIcon name={item.iconName} />
                </div>
                <h3 className="font-display text-base font-bold text-[#0B1622] mb-1.5">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">{item.tagline}</p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('quotation', item.id)}
                className="mt-4 pt-3 border-t border-stone-200 inline-flex items-center gap-1 text-xs font-semibold text-[#0284C7] hover:text-[#0369A1] cursor-pointer"
              >
                Request Quote
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. MISSION, VISION, VALUES & PARTNERSHIP */}
      <section className="bg-[#0B1622] text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, ease: EASE_CURVE }}
              className="lg:col-span-6 space-y-6"
            >
              <p className="text-xs font-semibold text-[#38BDF8]">About Modren Experts</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-balance">
                Lasting Client Partnerships Through Exceptional Performance
              </h2>
              <p className="text-slate-300 text-base leading-relaxed">
                {COMPANY_INFO.aboutParagraph}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-5 rounded-xl bg-[#122131] border border-white/10">
                  <p className="text-xs font-semibold text-[#38BDF8] mb-1.5">Vision</p>
                  <p className="font-display text-lg font-bold text-white">
                    {COMPANY_INFO.vision}
                  </p>
                </div>
                <div className="p-5 rounded-xl bg-[#122131] border border-white/10">
                  <p className="text-xs font-semibold text-[#38BDF8] mb-1.5">Core Values</p>
                  <p className="font-display text-base font-semibold text-white">
                    Affordability · Quality · Authenticity
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-xl bg-[#122131] border border-white/10">
                <p className="text-xs font-semibold text-[#38BDF8] mb-1.5">Mission</p>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {COMPANY_INFO.mission}
                </p>
              </div>

              <div className="flex items-center gap-4 pt-1">
                <div className="w-14 h-14 rounded-xl overflow-hidden border border-white/15 shrink-0">
                  <MediaFrame
                    src={COMPANY_INFO.founder.image}
                    alt={COMPANY_INFO.founder.alt}
                    className="w-full h-full"
                    imgClassName="w-full h-full object-cover object-top"
                  />
                </div>
                <div>
                  <p className="font-display text-sm font-semibold text-white">
                    {COMPANY_INFO.founder.name}
                  </p>
                  <p className="text-xs text-slate-300">
                    {COMPANY_INFO.founder.role} · {COMPANY_INFO.name}
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: 0.1, ease: EASE_CURVE }}
              className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              <div className="sm:col-span-2 rounded-2xl overflow-hidden border border-white/10 h-64 sm:h-72">
                <MediaFrame
                  src="/assets/aistudio/image_478fbb0d.png"
                  alt="3D architectural pre-construction render showing raised pool, timber deck, and circular jacuzzi"
                  className="w-full h-full"
                />
              </div>
              <div className="rounded-2xl overflow-hidden border border-white/10 h-56">
                <MediaFrame
                  src="/assets/aistudio/image_f4623d79.png"
                  alt="Modren Experts engineers tying structural steel reinforcement columns on site"
                  className="w-full h-full"
                />
              </div>
              <div className="rounded-2xl overflow-hidden border border-white/10 h-56">
                <MediaFrame
                  src="/assets/aistudio/image_393db0e3.png"
                  alt="Waterproof cement plastering and remodeling works on site"
                  className="w-full h-full"
                />
              </div>
              <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-4 pt-2 text-xs sm:text-sm text-slate-300">
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#38BDF8]" />
                  Innovation · Foresight · Integrity · Performance
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#38BDF8] hover:text-white transition-colors cursor-pointer"
                >
                  Read Our Full Story
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. SELECTED PORTFOLIO SNAPSHOT */}
      <section className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-stone-200/90">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold text-[#0284C7] mb-2">Selected Works</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1622]">
              Built Across Kampala &amp; East Africa
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('portfolio')}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0B1622] bg-[#FAFAF8] border border-stone-300/90 hover:border-stone-400 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            View All 12 Case Studies
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.06, ease: EASE_CURVE }}
              onClick={() => onNavigate('portfolio')}
              className="bg-[#FAFAF8] rounded-2xl border border-stone-200/90 overflow-hidden cursor-pointer group hover:border-stone-300 transition-colors"
            >
              <div className="h-64 sm:h-72">
                <MediaFrame
                  src={project.image}
                  alt={project.imageAlt}
                  className="w-full h-full"
                  imgClassName="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <p className="text-xs text-slate-500 mb-1.5">
                  {project.categoryLabel} · {project.location} ·{' '}
                  <span className="font-mono-num">{project.dimensions}</span>
                </p>
                <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#0B1622] mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-slate-600 line-clamp-2">{project.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* 5. CLIENT PROOF & HORIZONTAL SLIDING REVIEWS */}
      <section className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-10">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold text-[#0284C7] mb-2">Verified Client Proof</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1622] text-balance mb-4">
              Trusted by Homeowners &amp; Hoteliers Across Uganda
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Every project is backed by real client accountability—from punctual handover to
              transparent material usage and clean site supervision.
            </p>
          </div>

          <div className="lg:col-span-7 bg-[#FAFAF8] rounded-2xl border border-stone-200/90 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-8">
            <div className="shrink-0">
              <p className="font-mono-num text-5xl font-bold text-[#0B1622]">
                {COMPANY_INFO.rating}
              </p>
              <div className="flex items-center gap-1 text-amber-500 my-2" aria-label="4.9 out of 5 stars">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-xs text-slate-600">
                Based on <span className="font-semibold">{COMPANY_INFO.reviewCount}</span> Google
                reviews
              </p>
            </div>
            <div className="flex-1 w-full space-y-2">
              {RATING_BREAKDOWN.map((row) => (
                <div key={row.stars} className="flex items-center gap-3 text-xs">
                  <span className="font-mono-num w-8 text-slate-600">{row.stars} ★</span>
                  <div className="flex-1 h-2 bg-[#EAEAE5] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#0284C7] rounded-full"
                      style={{ width: `${row.percent}%` }}
                    />
                  </div>
                  <span className="font-mono-num w-9 text-right text-slate-500">
                    {row.percent}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <ReviewCarousel reviews={CLIENT_REVIEWS} />
      </section>

      {/* 6. FINAL CONVERSION CTA */}
      <section className="pb-16 lg:pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: EASE_CURVE }}
          className="bg-[#0B1622] rounded-2xl p-8 sm:p-12 lg:p-14 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-8"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#38BDF8] mb-2">
              Start Your Project · Open 24 Hours
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-balance mb-3">
              Get a Custom Quotation &amp; Schedule a Kampala Site Visit
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Select any of our 9 construction services, enter your location, and send your project
              details directly to our Kampala engineering team on WhatsApp.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('quotation')}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#0B1622] bg-[#FAFAF8] hover:bg-white rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              <Compass className="w-4 h-4 text-[#0284C7]" />
              Get Quotation
            </button>
            <a
              href={COMPANY_INFO.phoneHref}
              className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-white border border-white/20 hover:bg-white/10 rounded-lg transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4" />
              <span className="font-mono-num">{COMPANY_INFO.phoneDisplay}</span>
            </a>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
