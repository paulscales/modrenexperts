import { useState } from 'react';
import { ArrowRight, Clock, MapPin, Phone, ShieldCheck, Star, Youtube } from 'lucide-react';
import { motion } from 'motion/react';
import {
  CLIENT_REVIEWS,
  COMPANY_INFO,
  PageId,
  QuoteCategory,
  RATING_BREAKDOWN,
} from '../data/siteData';
import { MediaFrame } from '../components/MediaFrame';
import { ReviewCarousel } from '../components/ReviewCarousel';

interface AboutPageProps {
  onNavigate: (page: PageId, quoteCategory?: QuoteCategory) => void;
}

const EASE_CURVE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function AboutPage({ onNavigate }: AboutPageProps) {
  const [reviewFilter, setReviewFilter] = useState<'all' | 'residential' | 'commercial'>('all');

  const filteredReviews = CLIENT_REVIEWS.filter((r) => {
    if (reviewFilter === 'all') return true;
    const pt = r.projectType.toLowerCase();
    const isCommercialOrStructural =
      pt.includes('commercial') || pt.includes('structural') || pt.includes('building');
    return reviewFilter === 'commercial' ? isCommercialOrStructural : !isCommercialOrStructural;
  });

  return (
    <div className="bg-[#F5F5F3]">
      {/* About MODREN EXPERTS Header */}
      <section className="relative overflow-hidden bg-[#0B1622] text-white border-b border-stone-200/90">
        <img
          src="/assets/aistudio/image_f4623d79.png"
          alt="Modren Experts on-site construction engineers tying structural steel reinforcement"
          referrerPolicy="no-referrer"
          loading="eager"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#0B1622]/78 lg:bg-transparent lg:bg-gradient-to-r lg:from-[#0B1622]/94 lg:via-[#0B1622]/78 lg:to-[#0B1622]/28"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B1622]/60 via-transparent to-[#0B1622]/30"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_CURVE }}
            className="max-w-2xl"
          >
            <p className="text-xs font-semibold text-[#38BDF8] mb-3">
              About Modren Experts · Kampala &amp; East Africa
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white text-balance leading-[1.1] mb-5">
              Partnerships Built on Exceptional Performance &amp; Trust
            </h1>
            <p className="text-base text-slate-200 leading-relaxed mb-5">
              {COMPANY_INFO.aboutParagraph}
            </p>
            <p className="text-sm text-slate-300 leading-relaxed mb-8">
              Rated{' '}
              <span className="font-semibold text-white">
                {COMPANY_INFO.rating} ★ across {COMPANY_INFO.reviewCount} verified Google reviews
              </span>
              , our dedicated team serves homeowners, institutions, and commercial developers across
              Uganda and East Africa.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('quotation')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-lg transition-colors cursor-pointer"
              >
                Get Quotation
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#0B1622] bg-[#FAFAF8] hover:bg-white rounded-lg transition-colors font-mono-num"
              >
                <Phone className="w-4 h-4 text-[#0284C7]" />
                {COMPANY_INFO.phoneDisplay}
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CEO & FOUNDER SECTION */}
      <section className="pt-14 lg:pt-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: EASE_CURVE }}
          className="bg-[#FAFAF8] rounded-2xl border border-stone-200/90 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
        >
          <div className="lg:col-span-5 aspect-square lg:aspect-auto min-h-[300px] sm:min-h-[360px]">
            <MediaFrame
              src={COMPANY_INFO.founder.image}
              alt={COMPANY_INFO.founder.alt}
              className="w-full h-full"
              imgClassName="w-full h-full object-cover object-top"
            />
          </div>

          <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-[#0284C7] mb-2">Leadership</p>
              <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#0B1622] mb-1">
                {COMPANY_INFO.founder.name}
              </h2>
              <p className="text-sm font-medium text-slate-600 mb-6">
                {COMPANY_INFO.founder.role} · {COMPANY_INFO.name}
              </p>

              <blockquote className="text-base sm:text-lg text-slate-700 leading-relaxed mb-6">
                “We pledge to establish lasting relationships with our clients by exceeding their
                expectations and earning their trust through exceptional performance by every
                member of our dedicated team, evident in the final products of our work.”
              </blockquote>

              <p className="text-sm text-slate-600 leading-relaxed">
                Under Mark Guma Ruhesi’s leadership, Modren Experts operates on clear values—
                <span className="font-semibold text-[#0B1622]">
                  Affordability, Quality, and Authenticity
                </span>
                —delivering swimming pools, residential and commercial buildings, and site
                infrastructure across Kampala and East Africa.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-stone-200 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
                <span>
                  {COMPANY_INFO.city} · {COMPANY_INFO.hours}
                </span>
                <a
                  href={COMPANY_INFO.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#0B1622] hover:text-[#0284C7] transition-colors"
                >
                  <Youtube className="w-4 h-4 text-rose-600" />
                  <span>YouTube · @gumaruhesimark256</span>
                </a>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('quotation')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0284C7] hover:text-[#0369A1] cursor-pointer"
              >
                Speak With Our Team
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* MISSION, VISION & VALUES */}
      <section className="py-14 lg:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: EASE_CURVE }}
            className="lg:col-span-7 bg-[#FAFAF8] rounded-2xl border border-stone-200/90 p-7 sm:p-9"
          >
            <p className="text-xs font-semibold text-[#0284C7] mb-2">Our Mission</p>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#0B1622] mb-3">
              Superior Construction Services With Purpose
            </h2>
            <p className="text-base text-slate-700 leading-relaxed">{COMPANY_INFO.mission}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.08, ease: EASE_CURVE }}
            className="lg:col-span-5 bg-[#0B1622] text-white rounded-2xl p-7 sm:p-9 flex flex-col justify-between"
          >
            <div>
              <p className="text-xs font-semibold text-[#38BDF8] mb-2">Our Vision</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-balance">
                {COMPANY_INFO.vision}
              </h2>
            </div>
            <p className="text-sm text-slate-300 mt-6 pt-5 border-t border-white/10">
              Guided by innovation, foresight, integrity, and accountable project execution.
            </p>
          </motion.div>
        </div>

        {/* Core Values: Affordability, Quality, Authenticity */}
        <div>
          <div className="max-w-2xl mb-6">
            <p className="text-xs font-semibold text-[#0284C7] mb-2">Our Values</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1622]">
              Affordability, Quality &amp; Authenticity
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {COMPANY_INFO.values.map((val, idx) => (
              <motion.div
                key={val.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.06, ease: EASE_CURVE }}
                className="bg-[#FAFAF8] rounded-2xl border border-stone-200/90 p-6 sm:p-7"
              >
                <p className="font-mono-num text-xs font-semibold text-[#0284C7] mb-3">
                  {val.number}.
                </p>
                <h3 className="font-display text-xl font-bold text-[#0B1622] mb-2">{val.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{val.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* On-Site Structural Craft Gallery */}
      <section className="bg-[#0B1622] text-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold text-[#38BDF8] mb-2">Field Documentation</p>
              <h2 className="font-display text-3xl font-bold tracking-tight">
                Inside Our Structural &amp; Waterproofing Phases
              </h2>
            </div>
            <p className="text-sm text-slate-300 max-w-md">
              Real field photographs from Kampala sites showing rebar cages, Roman step formwork,
              and multi-coat waterproof plastering.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                src: '/assets/aistudio/image_851c8b89.png',
                title: 'Curved Step Formwork & Rubble Sub-Base',
                desc: 'Precision timber shuttering over compacted stone aggregate and steel mesh.',
              },
              {
                src: '/assets/aistudio/image_b43aafb7.png',
                title: 'Monolithic Concrete Shell & Wading Zone',
                desc: 'Poured concrete walls with pre-sleeved hydraulic inlets and shallow splash bench.',
              },
              {
                src: '/assets/aistudio/image_393db0e3.png',
                title: 'Polymer Waterproof Rendering',
                desc: 'Hand-troweled waterproof cementitious barrier tested prior to mosaic tiling.',
              },
            ].map((photo, idx) => (
              <motion.div
                key={photo.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08, ease: EASE_CURVE }}
                className="bg-[#122131] rounded-2xl border border-white/10 overflow-hidden"
              >
                <div className="h-56">
                  <MediaFrame src={photo.src} alt={photo.title} className="w-full h-full" />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-base font-semibold text-white mb-1">
                    {photo.title}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{photo.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Complete Horizontal Sliding Client Reviews */}
      <section className="py-14 lg:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold text-[#0284C7] mb-2">
              {COMPANY_INFO.rating} ★ · {COMPANY_INFO.reviewCount} Google Reviews
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#0B1622]">
              What Clients Say About Working With Us
            </h2>
          </div>

          <div className="inline-flex items-center gap-1 p-1 bg-[#EAEAE5] rounded-lg self-start">
            {(
              [
                { id: 'all', label: 'All Reviews' },
                { id: 'residential', label: 'Residential' },
                { id: 'commercial', label: 'Commercial & Structural' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setReviewFilter(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  reviewFilter === tab.id
                    ? 'bg-[#FAFAF8] text-[#0B1622] shadow-sm font-semibold'
                    : 'text-slate-600 hover:text-[#0B1622]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Rating Summary Bar */}
        <div className="bg-[#FAFAF8] rounded-2xl border border-stone-200/90 p-6 mb-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-4 flex items-center gap-4">
            <p className="font-mono-num text-4xl font-bold text-[#0B1622]">
              {COMPANY_INFO.rating}
            </p>
            <div>
              <div className="flex items-center gap-1 text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-xs text-slate-600 mt-1">
                {COMPANY_INFO.reviewCount} verified Google client reviews
              </p>
            </div>
          </div>
          <div className="md:col-span-8 grid grid-cols-5 gap-3">
            {RATING_BREAKDOWN.map((row) => (
              <div key={row.stars} className="text-xs">
                <div className="flex justify-between text-slate-600 mb-1">
                  <span className="font-mono-num">{row.stars} ★</span>
                  <span className="font-mono-num">{row.percent}%</span>
                </div>
                <div className="h-2 bg-[#EAEAE5] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#0284C7] rounded-full"
                    style={{ width: `${row.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <ReviewCarousel key={reviewFilter} reviews={filteredReviews} />

        {/* Location & Contact Strip */}
        <div className="mt-12 bg-[#FAFAF8] rounded-2xl border border-stone-200/90 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-6 text-sm text-slate-700">
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#0284C7]" />
              {COMPANY_INFO.city} ({COMPANY_INFO.region})
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#0284C7]" />
              {COMPANY_INFO.hours}
            </span>
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#0284C7]" />
              Affordability · Quality · Authenticity
            </span>
            <a
              href={COMPANY_INFO.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-medium text-[#0B1622] hover:text-[#0284C7] transition-colors"
            >
              <Youtube className="w-4 h-4 text-rose-600" />
              YouTube Channel
            </a>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('quotation')}
            className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0B1622] hover:bg-[#0284C7] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Get Quotation
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
