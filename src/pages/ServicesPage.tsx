import {
  ArrowRight,
  Building2,
  Check,
  Compass,
  Droplets,
  Hammer,
  LayoutGrid,
  Route,
  Sprout,
  Truck,
  Waves,
  Wrench,
} from 'lucide-react';
import { motion } from 'motion/react';
import { COMPANY_INFO, PageId, QuoteCategory, ServiceItem, SERVICES } from '../data/siteData';
import { MediaFrame } from '../components/MediaFrame';

interface ServicesPageProps {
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

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const photoServices = SERVICES.filter((s) => Boolean(s.image));
  const engineeringServices = SERVICES.filter((s) => !s.image);

  return (
    <div className="bg-[#F5F5F3]">
      {/* Page Header */}
      <section className="relative overflow-hidden bg-[#0B1622] text-white border-b border-stone-200/90">
        <img
          src="/assets/aistudio/image_02806a90.png"
          alt="Dual swimming pools, landscaped lawns, and paved compound built by Modren Experts in Kampala"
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
          className="absolute inset-0 bg-gradient-to-t from-[#0B1622]/60 via-transparent to-[#0B1622]/30"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASE_CURVE }}
          >
            <p className="text-xs font-semibold text-[#38BDF8] mb-3">Our Services</p>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-8">
                <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white text-balance leading-[1.1]">
                  {COMPANY_INFO.servicesHeadline}
                </h1>
              </div>
              <div className="lg:col-span-4">
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                  {COMPANY_INFO.servicesSubheadline}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Build & Construction Services (With Verified Site Photography) */}
      <section className="pt-14 lg:pt-20 pb-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {photoServices.map((service, index) => {
          const isReversed = index % 2 === 1;
          return (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, ease: EASE_CURVE }}
              className="bg-[#FAFAF8] rounded-2xl border border-stone-200/90 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch group"
            >
              <div
                className={`lg:col-span-6 min-h-[280px] sm:min-h-[360px] ${
                  isReversed ? 'lg:order-2' : ''
                }`}
              >
                <MediaFrame
                  src={service.image!}
                  alt={service.imageAlt || service.title}
                  className="w-full h-full"
                  imgClassName="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
              </div>

              <div
                className={`lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between ${
                  isReversed ? 'lg:order-1' : ''
                }`}
              >
                <div>
                  <p className="font-mono-num text-xs font-semibold text-[#0284C7] mb-2">
                    {service.number}. Service Scope
                  </p>

                  <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1622] mb-2">
                    {service.title}
                  </h2>

                  <p className="text-sm font-medium text-[#0284C7] mb-4">{service.tagline}</p>

                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  <div className="border-t border-stone-200 pt-5 space-y-2.5 mb-6">
                    <p className="text-xs font-semibold text-[#0B1622] mb-2">
                      Included Deliverables
                    </p>
                    {service.deliverables.map((item) => (
                      <div key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <Check className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-5 border-t border-stone-200 flex items-center justify-end">
                  <button
                    type="button"
                    onClick={() => onNavigate('quotation', service.id)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B1622] hover:bg-[#0284C7] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Get Quotation
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.article>
          );
        })}
      </section>

      {/* Specialized Groundworks, Civil, Surveying & Logistics Services */}
      <section className="py-10 lg:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8">
          <p className="text-xs font-semibold text-[#0284C7] mb-2">
            Site Infrastructure &amp; Support
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1622]">
            Tarmacking, Irrigation, Surveying &amp; Site Logistics
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {engineeringServices.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.06, ease: EASE_CURVE }}
              className="bg-[#FAFAF8] rounded-2xl border border-stone-200/90 p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono-num text-xs font-semibold text-[#0284C7]">
                    {service.number}. Service Scope
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-[#EAEAE5] flex items-center justify-center">
                    <ServiceIcon name={service.iconName} />
                  </div>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0B1622] mb-2">
                  {service.title}
                </h3>
                <p className="text-sm font-medium text-[#0284C7] mb-3">{service.tagline}</p>
                <p className="text-sm text-slate-600 leading-relaxed mb-5">{service.description}</p>

                <div className="border-t border-stone-200 pt-4 space-y-2 mb-6">
                  {service.deliverables.map((item) => (
                    <div key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-stone-200 flex items-center justify-end">
                <button
                  type="button"
                  onClick={() => onNavigate('quotation', service.id)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B1622] hover:bg-[#0284C7] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  Get Quotation
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Consultation & Direct Contact Band */}
      <section className="pb-16 lg:pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: EASE_CURVE }}
          className="bg-[#0B1622] text-white rounded-2xl p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <div className="lg:col-span-8 space-y-3">
            <p className="text-xs font-semibold text-[#38BDF8] inline-flex items-center gap-2">
              <Wrench className="w-4 h-4" />
              Complete Site Solutions
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
              Need Multiple Services Combined on One Project?
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
              From initial boundary surveying and material haulage to building construction,
              swimming pools, tarmacking, and compound paving—Modren Experts manages everything under
              one accountable team.
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
            <button
              type="button"
              onClick={() => onNavigate('quotation', 'construction-services')}
              className="px-6 py-3 text-sm font-semibold text-[#0B1622] bg-[#FAFAF8] hover:bg-white rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              Get Quotation
            </button>
            <a
              href={COMPANY_INFO.phoneHref}
              className="px-5 py-3 text-sm font-semibold text-white border border-white/20 hover:bg-white/10 rounded-lg transition-colors font-mono-num whitespace-nowrap"
            >
              {COMPANY_INFO.phoneDisplay}
            </a>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
