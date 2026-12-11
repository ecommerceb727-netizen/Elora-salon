import React, {useCallback, useEffect, useRef, useState} from 'react';
import {Link} from 'react-router-dom';
import {AnimatePresence, motion} from 'motion/react';
import {ArrowRight, ChevronLeft, ChevronRight} from 'lucide-react';
import {SALON_CONTACT, SALON_IMAGES} from '../data/salonData';

export interface HeroSlide {
  id: string;
  headline: string;
  subheading: string;
  ctaLabel: string;
  ctaTo: string;
  image: string;
  imageAlt: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    headline: 'Beauty Begins With You.',
    subheading: 'Experience luxury beauty services designed to celebrate your individuality.',
    ctaLabel: 'Explore Our Services',
    ctaTo: '/services',
    image: SALON_IMAGES.heroSalon,
    imageAlt: 'Sunlit architectural interior of Élora Beauty Lounge in Beverly Hills',
  },
  {
    id: 'slide-2',
    headline: 'Your Hair. Your Signature.',
    subheading: 'Discover beautiful color, expert styling, and personalized hair transformations.',
    ctaLabel: 'Discover Hair Services',
    ctaTo: '/services#hair',
    image: SALON_IMAGES.heroSlideHairSignature,
    imageAlt: 'Woman with luminous dimensional caramel-blonde waves in our Beverly Hills studio',
  },
  {
    id: 'slide-3',
    headline: 'The Art of Beautiful Hair.',
    subheading: 'Exceptional artistry. Beautiful results. An experience worth remembering.',
    ctaLabel: 'Meet Our Stylists',
    ctaTo: '/team',
    image: SALON_IMAGES.heroSlideStylistArtistry,
    imageAlt: 'Master stylists shaping and finishing hair beside arched muted gold mirrors',
  },
  {
    id: 'slide-4',
    headline: 'A Little Luxury, Every Day.',
    subheading: 'Shop professional beauty essentials selected to elevate your daily routine.',
    ctaLabel: 'Shop Beauty',
    ctaTo: '/shop',
    image: SALON_IMAGES.heroSlideBeautyEssentials,
    imageAlt: 'Botanical skincare and haircare vessels arranged on honed travertine stone',
  },
  {
    id: 'slide-5',
    headline: 'Your Moment of Beauty Awaits.',
    subheading: 'Make time for yourself with a personalized salon experience.',
    ctaLabel: 'Book Your Experience',
    ctaTo: '/book',
    image: SALON_IMAGES.heroSlideMomentAwaits,
    imageAlt: 'Serene cream bouclé lounge sanctuary with herbal tea service at golden hour',
  },
];

export function HeroSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const goToSlide = useCallback((index: number) => {
    const total = HERO_SLIDES.length;
    setCurrentIndex(((index % total) + total) % total);
  }, []);

  const nextSlide = useCallback(() => {
    goToSlide(currentIndex + 1);
  }, [currentIndex, goToSlide]);

  const prevSlide = useCallback(() => {
    goToSlide(currentIndex - 1);
  }, [currentIndex, goToSlide]);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    if (Math.abs(delta) > 45) {
      if (delta > 0) nextSlide();
      else prevSlide();
    }
    touchStartX.current = null;
  };

  const activeSlide = HERO_SLIDES[currentIndex];

  return (
    <section
      className="relative min-h-[78vh] lg:min-h-[85vh] flex items-end lg:items-center overflow-hidden bg-[#29221F] select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      aria-roledescription="carousel"
      aria-label="Featured Salon Highlights"
    >
      {/* Background Cinematic Fade & Zoom Image Layer */}
      <AnimatePresence mode="sync">
        <motion.div
          key={activeSlide.id}
          initial={{opacity: 0, scale: 1.07}}
          animate={{opacity: 1, scale: 1}}
          exit={{opacity: 0}}
          transition={{
            opacity: {duration: 0.9, ease: [0.16, 1, 0.3, 1]},
            scale: {duration: 5.5, ease: 'easeOut'},
          }}
          className="absolute inset-0"
        >
          <img
            src={activeSlide.image}
            alt={activeSlide.imageAlt}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
        </motion.div>
      </AnimatePresence>

      {/* Measured Contrast Scrim */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#29221F]/80 via-[#29221F]/42 to-[#29221F]/15 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#29221F]/70 via-transparent to-transparent lg:hidden pointer-events-none" />

      {/* Slide Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-14 pt-16 pb-24 lg:py-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide.id}
            initial={{opacity: 0, y: 20}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -12}}
            transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
            className="max-w-2xl space-y-5 text-[#FFFFFF]"
          >
            <p className="text-xs uppercase tracking-[0.26em] text-[#E8DDD0]">
              Beverly Hills, California · {SALON_CONTACT.tagline}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[64px] font-normal leading-[1.06] tracking-tight">
              {activeSlide.headline}
            </h1>
            <p className="text-base sm:text-lg text-[#F8F5F0]/90 leading-relaxed max-w-xl">
              {activeSlide.subheading}
            </p>
            <div className="pt-3 flex flex-wrap items-center gap-4">
              <Link
                to={activeSlide.ctaTo}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#FFFFFF] text-[#29221F] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#E8DDD0] transition-colors whitespace-nowrap shrink-0"
              >
                <span>{activeSlide.ctaLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/book"
                className="inline-flex items-center justify-center px-7 py-3.5 border border-[#F8F5F0]/75 text-[#FFFFFF] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#FFFFFF]/10 transition-colors whitespace-nowrap shrink-0"
              >
                Book Now
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Previous & Next Arrows */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Previous hero slide"
        className="hidden sm:flex absolute left-4 lg:left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 items-center justify-center bg-[#29221F]/45 hover:bg-[#29221F]/80 text-[#FFFFFF] border border-[#F8F5F0]/30 backdrop-blur-xs transition-colors"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next hero slide"
        className="hidden sm:flex absolute right-4 lg:right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 items-center justify-center bg-[#29221F]/45 hover:bg-[#29221F]/80 text-[#FFFFFF] border border-[#F8F5F0]/30 backdrop-blur-xs transition-colors"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Bottom Slide Dots & Mobile Prev/Next */}
      <div className="absolute bottom-6 inset-x-0 z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-14 flex items-center justify-between">
        <div className="flex items-center gap-2.5" role="tablist" aria-label="Hero slides">
          {HERO_SLIDES.map((slide, idx) => {
            const active = idx === currentIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Go to slide ${idx + 1}: ${slide.headline}`}
                onClick={() => goToSlide(idx)}
                className={`h-2.5 transition-all duration-300 rounded-full ${
                  active
                    ? 'w-8 bg-[#FFFFFF]'
                    : 'w-2.5 bg-[#FFFFFF]/45 hover:bg-[#FFFFFF]/75'
                }`}
              />
            );
          })}
        </div>

        <div className="flex sm:hidden items-center gap-2">
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous hero slide"
            className="p-2 bg-[#29221F]/55 text-[#FFFFFF] border border-[#F8F5F0]/30"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next hero slide"
            className="p-2 bg-[#29221F]/55 text-[#FFFFFF] border border-[#F8F5F0]/30"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
