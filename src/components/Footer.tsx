import { Phone, MapPin, Clock, Youtube } from 'lucide-react';
import { COMPANY_INFO, PageId } from '../data/siteData';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#0B1622] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="md:col-span-5 space-y-4">
            <img
              src="/assets/aistudio/image_d832ebf8.png"
              alt="Modren Experts logo"
              className="h-14 w-auto object-contain brightness-0 invert"
            />
            <p className="text-sm leading-relaxed text-slate-300 max-w-md">
              {COMPANY_INFO.fullName}. Your trusted partner for swimming pools, residential &amp;
              commercial construction, eco-friendly tarmacking, compound design, renovations, water
              harvesting, irrigation, surveying, and site logistics.
            </p>
            <p className="text-xs text-slate-400">
              Rated {COMPANY_INFO.rating} / 5.0 across {COMPANY_INFO.reviewCount} verified Google
              reviews
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="font-display text-sm font-semibold text-white">Navigation</h3>
            <ul className="space-y-2.5 text-sm">
              {(
                [
                  { id: 'home', label: 'Home' },
                  { id: 'services', label: 'Services & Specs' },
                  { id: 'portfolio', label: 'Completed Portfolio' },
                  { id: 'about', label: 'About Us & Reviews' },
                  { id: 'quotation', label: 'Request a Quotation' },
                ] as { id: PageId; label: string }[]
              ).map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="text-slate-300 hover:text-white transition-colors duration-150 focus-visible:outline-none focus-visible:underline"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="font-display text-sm font-semibold text-white">Kampala Headquarters</h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                <span>Kampala, Uganda · Serving Residential &amp; Commercial Clients Across East Africa</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#38BDF8] shrink-0" />
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="font-mono-num text-white hover:text-[#38BDF8] transition-colors"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#38BDF8] shrink-0" />
                <span>{COMPANY_INFO.hours}</span>
              </li>
              <li className="flex items-center gap-2.5">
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
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} Modren Experts East Africa. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={COMPANY_INFO.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Modren Experts YouTube Channel"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Youtube className="w-4 h-4 text-[#38BDF8]" />
              <span>YouTube</span>
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={COMPANY_INFO.phoneHref}
              className="hover:text-white transition-colors"
            >
              Call {COMPANY_INFO.phoneDisplay}
            </a>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onNavigate('quotation')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Book Free Site Inspection
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
