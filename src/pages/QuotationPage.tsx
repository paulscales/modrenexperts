import { FormEvent, useMemo, useRef, useState } from 'react';
import { CheckCircle2, Clock, MapPin, MessageSquare, Phone, ShieldCheck, Star, Youtube } from 'lucide-react';
import { motion } from 'motion/react';
import { COMPANY_INFO, QuoteCategory, SERVICES } from '../data/siteData';

interface QuotationPageProps {
  initialCategory?: QuoteCategory;
}

const EASE_CURVE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function QuotationPage({ initialCategory = 'swimming-pools' }: QuotationPageProps) {
  const [selectedService, setSelectedService] = useState<QuoteCategory>(initialCategory);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [locationText, setLocationText] = useState('');
  const [siteStage, setSiteStage] = useState('Ready to start');
  const [details, setDetails] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const whatsappAnchorRef = useRef<HTMLAnchorElement | null>(null);

  const selectedServiceLabel =
    SERVICES.find((s) => s.id === selectedService)?.title ?? 'Swimming Pools, Waterfalls & Jacuzzis';

  const whatsappUrl = useMemo(() => {
    const lines = [
      'Hello Modren Experts, I would like to request a quotation.',
      `Service: ${selectedServiceLabel}`,
      `Name: ${fullName.trim()}`,
      `Phone: ${phone.trim()}`,
      `Location: ${locationText.trim()}`,
      `Project Stage: ${siteStage}`,
      details.trim() ? `Project Details: ${details.trim()}` : '',
    ].filter(Boolean);

    return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
  }, [selectedServiceLabel, fullName, phone, locationText, siteStage, details]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!fullName.trim() || fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your name.';
    }
    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length < 9) {
      nextErrors.phone = 'Please enter a valid phone number (at least 9 digits).';
    }
    if (!locationText.trim()) {
      nextErrors.locationText = 'Please enter your site location.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    whatsappAnchorRef.current?.click();
    setSent(true);
  };

  return (
    <div className="bg-[#F5F5F3] min-h-screen">
      {/* Page Header */}
      <section className="relative overflow-hidden bg-[#0B1622] text-white border-b border-stone-200/90">
        <img
          src="/assets/aistudio/image_4fb4ad28.png"
          alt="Circular two-tier courtyard water fountain and stone-clad residence built by Modren Experts"
          referrerPolicy="no-referrer"
          loading="eager"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#0B1622]/78 lg:bg-transparent lg:bg-gradient-to-r lg:from-[#0B1622]/94 lg:via-[#0B1622]/78 lg:to-[#0B1622]/32"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B1622]/60 via-transparent to-[#0B1622]/30"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASE_CURVE }}
            className="max-w-2xl"
          >
            <p className="text-xs font-semibold text-[#38BDF8] mb-2">Get Quotation</p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white text-balance leading-[1.1] mb-3">
              Request Your Project Quotation via WhatsApp
            </h1>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              Select the service you need, share your location and essential details, and send your
              inquiry straight to our team on{' '}
              <span className="font-mono-num font-semibold text-white">
                {COMPANY_INFO.phoneDisplay}
              </span>
              .
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Simple Form + Direct Contact Sidebar */}
      <section className="py-12 lg:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASE_CURVE }}
            className="lg:col-span-7 bg-[#FAFAF8] rounded-2xl border border-stone-200/90 p-6 sm:p-8 lg:p-10"
          >
            <a
              ref={whatsappAnchorRef}
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden"
              aria-hidden="true"
            >
              WhatsApp Redirect
            </a>

            {sent ? (
              <div className="space-y-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <h2 className="font-display text-2xl font-bold text-[#0B1622]">
                      Ready to Send on WhatsApp
                    </h2>
                    <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                      Your quotation details for{' '}
                      <span className="font-semibold text-[#0B1622]">{selectedServiceLabel}</span>{' '}
                      have been formatted for WhatsApp ({COMPANY_INFO.phoneDisplay}).
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#F2F2EF] border border-stone-200 text-sm space-y-1.5 text-slate-700">
                  <p>
                    <span className="font-semibold text-[#0B1622]">Service:</span>{' '}
                    {selectedServiceLabel}
                  </p>
                  <p>
                    <span className="font-semibold text-[#0B1622]">Name:</span> {fullName}
                  </p>
                  <p>
                    <span className="font-semibold text-[#0B1622]">Phone:</span>{' '}
                    <span className="font-mono-num">{phone}</span>
                  </p>
                  <p>
                    <span className="font-semibold text-[#0B1622]">Location:</span> {locationText}
                  </p>
                  <p>
                    <span className="font-semibold text-[#0B1622]">Project Stage:</span> {siteStage}
                  </p>
                  {details.trim() && (
                    <p>
                      <span className="font-semibold text-[#0B1622]">Details:</span> {details}
                    </p>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-lg transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                    Send to WhatsApp ({COMPANY_INFO.phoneDisplay})
                  </a>
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#0B1622] bg-[#EAEAE5] hover:bg-[#DFDFD9] rounded-lg transition-colors font-mono-num"
                  >
                    <Phone className="w-4 h-4 text-[#0284C7]" />
                    Call Instead
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="text-xs font-medium text-slate-600 hover:text-[#0B1622] cursor-pointer"
                >
                  Edit Your Details
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {/* 1. Service Selection (All 9 Services) */}
                <div>
                  <p
                    id="service-select-label"
                    className="block text-sm font-semibold text-[#0B1622] mb-2.5"
                  >
                    1. Select Service *
                  </p>
                  <div
                    role="group"
                    aria-labelledby="service-select-label"
                    className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
                  >
                    {SERVICES.map((option) => {
                      const active = selectedService === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setSelectedService(option.id)}
                          className={`px-4 py-3 rounded-xl border text-left text-sm font-medium transition-colors cursor-pointer ${
                            active
                              ? 'border-[#0284C7] bg-white ring-1 ring-[#0284C7] text-[#0B1622] font-semibold'
                              : 'border-stone-200 bg-[#F2F2EF] text-slate-700 hover:border-stone-300'
                          }`}
                        >
                          <span className="font-mono-num text-xs text-slate-500 mr-1.5">
                            {option.number}.
                          </span>
                          {option.title}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Essential Contact & Location Details (No Email Needed) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="quote-name"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Your Name *
                    </label>
                    <input
                      id="quote-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Enter your full name"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F2F2EF] border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                    />
                    {errors.fullName && (
                      <p className="text-xs text-rose-600 mt-1">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quote-phone"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="quote-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. 0771 000 000"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F2F2EF] border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                    />
                    {errors.phone && (
                      <p className="text-xs text-rose-600 mt-1">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="quote-location"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Site Location *
                    </label>
                    <input
                      id="quote-location"
                      type="text"
                      value={locationText}
                      onChange={(e) => setLocationText(e.target.value)}
                      placeholder="e.g. Kampala, Uganda"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F2F2EF] border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                    />
                    {errors.locationText && (
                      <p className="text-xs text-rose-600 mt-1">{errors.locationText}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quote-stage"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Project Stage
                    </label>
                    <select
                      id="quote-stage"
                      value={siteStage}
                      onChange={(e) => setSiteStage(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F2F2EF] border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                    >
                      <option>Ready to start</option>
                      <option>Planning &amp; design stage</option>
                      <option>Site currently under construction</option>
                      <option>Renovation or remodeling</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="quote-details"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Essential Project Details (Optional)
                  </label>
                  <textarea
                    id="quote-details"
                    rows={3}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Plot size, pool or building scope, materials to transport, or preferred timeline..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F2F2EF] border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 text-sm font-semibold text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-lg transition-colors cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  Get Quotation
                </button>

                <p className="text-xs text-slate-500 text-center">
                  Tapping Get Quotation sends your details directly to WhatsApp{' '}
                  <span className="font-mono-num font-semibold text-[#0B1622]">
                    {COMPANY_INFO.phoneDisplay}
                  </span>
                  .
                </p>
              </form>
            )}
          </motion.div>

          {/* Right Column: Direct Support & Process */}
          <motion.aside
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08, ease: EASE_CURVE }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="bg-[#0B1622] text-white rounded-2xl p-6 sm:p-8 border border-white/10 space-y-5">
              <div>
                <p className="text-xs font-semibold text-[#38BDF8] mb-1">Direct Kampala Desk</p>
                <h2 className="font-display text-xl font-bold">
                  Fast Response on WhatsApp &amp; Phone
                </h2>
              </div>

              <ul className="space-y-3.5 text-sm text-slate-300">
                <li className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#38BDF8] shrink-0" />
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="font-mono-num font-semibold text-white hover:text-[#38BDF8] transition-colors"
                  >
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-[#38BDF8] shrink-0" />
                  <span>
                    {COMPANY_INFO.city} · {COMPANY_INFO.region}
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-[#38BDF8] shrink-0" />
                  <span>{COMPANY_INFO.hours}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Star className="w-4 h-4 text-amber-400 fill-current shrink-0" />
                  <span>
                    {COMPANY_INFO.rating} Rating ({COMPANY_INFO.reviewCount} Verified Reviews)
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Youtube className="w-4 h-4 text-[#38BDF8] shrink-0" />
                  <a
                    href={COMPANY_INFO.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-[#38BDF8] transition-colors"
                  >
                    YouTube · @gumaruhesimark256
                  </a>
                </li>
              </ul>
            </div>

            <div className="bg-[#FAFAF8] rounded-2xl border border-stone-200/90 p-6 sm:p-8 space-y-4">
              <h3 className="font-display text-base font-bold text-[#0B1622] flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#0284C7]" />
                What Happens Next
              </h3>
              <ol className="space-y-3 text-sm text-slate-600">
                <li>
                  <span className="font-semibold text-[#0B1622]">1. Instant WhatsApp Chat:</span>{' '}
                  Our team receives your selected service and site location immediately.
                </li>
                <li>
                  <span className="font-semibold text-[#0B1622]">2. Site Visit &amp; Survey:</span>{' '}
                  We arrange an inspection and align with your project vision.
                </li>
                <li>
                  <span className="font-semibold text-[#0B1622]">3. Itemized Quotation:</span>{' '}
                  You receive a transparent breakdown reflecting Affordability, Quality, and
                  Authenticity.
                </li>
              </ol>
            </div>
          </motion.aside>
        </div>
      </section>
    </div>
  );
}
