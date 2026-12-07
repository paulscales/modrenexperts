import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { ClientReview } from '../data/siteData';

interface ReviewCarouselProps {
  reviews: ClientReview[];
}

export function ReviewCarousel({ reviews }: ReviewCarouselProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  const slideByCard = (direction: 'prev' | 'next') => {
    const el = trackRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild
      ? (el.firstElementChild as HTMLElement).offsetWidth + 20
      : 360;

    if (direction === 'next') {
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 16;
      if (atEnd) {
        el.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        el.scrollBy({ left: cardWidth, behavior: 'smooth' });
      }
    } else {
      const atStart = el.scrollLeft <= 16;
      if (atStart) {
        el.scrollTo({ left: el.scrollWidth, behavior: 'smooth' });
      } else {
        el.scrollBy({ left: -cardWidth, behavior: 'smooth' });
      }
    }
  };

  useEffect(() => {
    if (isPaused) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      slideByCard('next');
    }, 3800);

    return () => window.clearInterval(timer);
  }, [isPaused, reviews.length]);

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      {/* Controls Row */}
      <div className="flex items-center justify-between gap-4 mb-5">
        <p className="text-xs text-slate-600">
          Swipe or use arrows to browse verified Google client feedback
        </p>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => slideByCard('prev')}
            aria-label="Previous review card"
            className="w-10 h-10 rounded-lg bg-[#FAFAF8] border border-stone-300/90 hover:border-[#0284C7] hover:text-[#0284C7] text-[#0B1622] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => slideByCard('next')}
            aria-label="Next review card"
            className="w-10 h-10 rounded-lg bg-[#FAFAF8] border border-stone-300/90 hover:border-[#0284C7] hover:text-[#0284C7] text-[#0B1622] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Sliding Track */}
      <div
        ref={trackRef}
        className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {reviews.map((review, idx) => (
          <motion.blockquote
            key={review.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: Math.min(idx * 0.05, 0.25) }}
            className="snap-start shrink-0 w-[86vw] sm:w-[360px] lg:w-[390px] bg-[#FAFAF8] rounded-2xl border border-stone-200/90 p-6 flex flex-col justify-between hover:border-[#0284C7]/50 transition-colors"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-0.5 text-amber-500" aria-label="5 out of 5 stars">
                  {[...Array(5)].map((_, sIdx) => (
                    <Star key={sIdx} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <span className="text-xs text-slate-500">{review.timeAgo}</span>
              </div>

              <p className="text-xs font-medium text-[#0284C7] mb-2">{review.projectType}</p>

              <p className="text-sm text-slate-700 leading-relaxed">“{review.quote}”</p>

              {review.ownerReply && (
                <div className="mt-4 p-3 rounded-lg bg-[#F2F2EF] border border-stone-200 text-xs text-slate-700">
                  <span className="font-semibold text-[#0B1622]">Modren Experts reply: </span>
                  {review.ownerReply}
                </div>
              )}
            </div>

            <footer className="mt-5 pt-4 border-t border-slate-300/60">
              <p className="font-display text-sm font-semibold text-[#0B1622]">{review.author}</p>
              <p className="text-xs text-slate-500">{review.meta}</p>
            </footer>
          </motion.blockquote>
        ))}
      </div>
    </div>
  );
}
