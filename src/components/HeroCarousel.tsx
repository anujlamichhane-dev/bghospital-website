import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Phone, Stethoscope, Users } from 'lucide-react';
import type { HospitalInfo, PageId, SliderImage } from '../types/hospital';

interface HeroCarouselProps {
  slides: SliderImage[];
  info: HospitalInfo;
  onNavigate: (page: PageId) => void;
}

export function HeroCarousel({ slides, info, onNavigate }: HeroCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});

  const safeSlides = slides.length > 0 ? slides : [];
  const currentIndex = safeSlides.length > 0 ? activeIndex % safeSlides.length : 0;

  useEffect(() => {
    if (safeSlides.length <= 1 || paused) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % safeSlides.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [safeSlides.length, paused]);

  const goPrev = () => {
    if (safeSlides.length === 0) return;
    setActiveIndex((prev) => (prev - 1 + safeSlides.length) % safeSlides.length);
  };

  const goNext = () => {
    if (safeSlides.length === 0) return;
    setActiveIndex((prev) => (prev + 1) % safeSlides.length);
  };

  const currentSlide = safeSlides[currentIndex];

  return (
    <section
      aria-label="Hospital Highlights Carousel"
      className="relative w-full bg-[#064E20] overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative h-[460px] sm:h-[520px] lg:h-[560px] w-full">
        {safeSlides.map((slide, idx) => {
          const isCurrent = idx === currentIndex;
          const imgFailed = failedImages[slide.id];
          return (
            <div
              key={slide.id}
              aria-hidden={!isCurrent}
              className={`absolute inset-0 transition-opacity duration-500 ${
                isCurrent ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              {!imgFailed ? (
                <img
                  src={slide.image_url}
                  alt={slide.title}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [slide.id]: true }))
                  }
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#064E20] via-[#0F7B2E] to-[#138834] flex items-center justify-end pr-16">
                  <Stethoscope className="w-48 h-48 text-white/10" aria-hidden="true" />
                </div>
              )}

              {/* Measured dark contrast scrim for crisp readability */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#042f14]/92 via-[#042f14]/75 to-[#042f14]/25" />
            </div>
          );
        })}

        {/* Hero Overlay Content */}
        <div className="relative z-20 max-w-7xl mx-auto h-full px-5 sm:px-16 lg:px-20 flex items-center pb-12 sm:pb-0">
          <div className="max-w-2xl text-white">
            <p className="text-xs sm:text-sm font-semibold text-emerald-200 mb-2">
              Estd. {info.estd_year} · {info.address}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight text-white [text-wrap:balance]">
              {currentSlide ? currentSlide.title : info.name}
            </h1>
            <p className="mt-3 sm:mt-4 text-sm sm:text-lg text-emerald-50/95 leading-relaxed max-w-xl">
              {currentSlide ? currentSlide.caption : info.tagline}
            </p>

            {/* Quick Action Buttons navigating to dedicated pages */}
            <div className="mt-6 sm:mt-7 flex flex-wrap items-center gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 text-sm font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] rounded-lg shadow-sm transition-colors whitespace-nowrap min-h-[44px] cursor-pointer"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>24/7 Emergency</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('doctors')}
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 text-sm font-semibold text-[#0A5E22] bg-white hover:bg-[#F0FDF4] rounded-lg shadow-sm transition-colors whitespace-nowrap min-h-[44px] cursor-pointer"
              >
                <Users className="w-4 h-4" aria-hidden="true" />
                <span>Find a Doctor</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 text-sm font-semibold text-white border border-white/60 bg-white/10 hover:bg-white/20 rounded-lg transition-colors whitespace-nowrap min-h-[44px] cursor-pointer"
              >
                <Stethoscope className="w-4 h-4" aria-hidden="true" />
                <span>View Departments</span>
              </button>
            </div>
          </div>
        </div>

        {/* Previous / Next Controls */}
        {safeSlides.length > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous slide"
              className="absolute left-4 bottom-3 sm:bottom-auto sm:left-4 sm:top-1/2 sm:-translate-y-1/2 z-30 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/40 hover:bg-[#0F7B2E] text-white flex items-center justify-center transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next slide"
              className="absolute right-4 bottom-3 sm:bottom-auto sm:right-4 sm:top-1/2 sm:-translate-y-1/2 z-30 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/40 hover:bg-[#0F7B2E] text-white flex items-center justify-center transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Slide Indicators */}
            <div
              className="absolute bottom-6 sm:bottom-5 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2"
              role="tablist"
              aria-label="Carousel slide indicators"
            >
              {safeSlides.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === currentIndex}
                  aria-label={`Go to slide ${idx + 1}: ${slide.title}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    idx === currentIndex
                      ? 'w-8 bg-white'
                      : 'w-2.5 bg-white/50 hover:bg-white/80'
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
