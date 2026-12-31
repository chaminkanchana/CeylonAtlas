import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Compass,
  MapPin,
  Search,
} from 'lucide-react';
import { ALL_DISTRICTS, HERO_SLIDES, UI_COPY } from '../data/atlasData';
import type { CategoryId, Language } from '../types/atlas';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  language: Language;
  searchQuery: string;
  selectedCategory: CategoryId | '';
  selectedDistrict: string;
  onSearchQueryChange: (val: string) => void;
  onCategoryChange: (val: CategoryId | '') => void;
  onDistrictChange: (val: string) => void;
  onSearchSubmit: () => void;
  onQuickTrendingClick: (term: string) => void;
  onInspectHeroDestination: (destId: string) => void;
}

const TRENDING_LINKS = ['Ella', 'Sigiriya', 'Mirissa', 'Galle', 'Kandy'];

export function HeroSection({
  language,
  searchQuery,
  selectedCategory,
  selectedDistrict,
  onSearchQueryChange,
  onCategoryChange,
  onDistrictChange,
  onSearchSubmit,
  onQuickTrendingClick,
  onInspectHeroDestination,
}: HeroSectionProps) {
  const [slideIdx, setSlideIdx] = useState(0);
  const copy = UI_COPY[language];
  const activeSlide = HERO_SLIDES[slideIdx];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 9000);
    return () => window.clearInterval(timer);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit();
  };

  return (
    <>
      {/* Desktop Full-Screen Cinematic Hero */}
      <section className="hidden md:flex relative min-h-[760px] flex-col justify-center overflow-hidden bg-deep-jungle-green text-pure-white pt-20">
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-500 ${
              idx === slideIdx ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <SafeImage
              src={slide.image}
              alt={slide.alt}
              loading="eager"
              className="w-full h-full object-cover"
              fallbackTitle={slide.locationLabel}
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-dark-charcoal/70 via-dark-charcoal/55 to-dark-charcoal/80" />

        <div className="relative z-10 max-w-[1280px] w-full mx-auto px-6 py-12 flex flex-col items-center text-center gap-6">
          <div className="flex flex-col items-center gap-3 max-w-3xl">
            <span className="font-label text-[12px] font-semibold uppercase tracking-[0.12em] text-pure-white bg-dark-charcoal/45 px-3.5 py-1 rounded-full">
              {copy.kicker}
            </span>
            <h1 className="font-headline text-[54px] lg:text-[64px] font-extrabold leading-[1.08] tracking-[-0.025em] text-pure-white text-balance">
              {copy.heroLine1}
              <br />
              {copy.heroLine2Prefix}{' '}
              <em className="font-display italic font-semibold tracking-[-0.01em]">
                {copy.heroAccent}
              </em>
            </h1>
            <p className="font-body text-[18px] leading-[28px] text-pure-white/95 max-w-xl text-pretty">
              {copy.heroSubtitle}
            </p>
          </div>

          {/* Floating White Search Bar */}
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-4xl bg-pure-white text-dark-charcoal rounded-[20px] p-3 shadow-xl grid grid-cols-12 gap-2 items-center"
          >
            <div className="col-span-5 flex items-center gap-2.5 px-3 py-1 border-r border-light-outline-variant">
              <Compass className="w-5 h-5 text-light-primary shrink-0" aria-hidden="true" />
              <div className="flex flex-col text-left w-full min-w-0">
                <label htmlFor="search-where" className="font-label text-[11px] font-semibold tracking-[0.04em] text-light-on-surface-variant">
                  Destination
                </label>
                <input
                  id="search-where"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchQueryChange(e.target.value)}
                  placeholder={copy.searchPlaceholder}
                  className="w-full border-0 p-0 bg-transparent font-body text-[15px] text-dark-charcoal placeholder:text-light-on-surface-variant/80 focus:outline-none focus:ring-0"
                />
              </div>
            </div>

            <div className="col-span-3 flex flex-col text-left px-3 py-1 border-r border-light-outline-variant">
              <label htmlFor="search-category" className="font-label text-[11px] font-semibold tracking-[0.04em] text-light-on-surface-variant">
                Category
              </label>
              <select
                id="search-category"
                value={selectedCategory}
                onChange={(e) => onCategoryChange(e.target.value as CategoryId | '')}
                className="w-full border-0 p-0 bg-transparent font-body text-[15px] text-dark-charcoal focus:outline-none focus:ring-0 cursor-pointer"
              >
                <option value="">All categories</option>
                <option value="Beaches">Beaches</option>
                <option value="Mountains">Mountains</option>
                <option value="Waterfalls">Waterfalls</option>
                <option value="Wildlife">Wildlife</option>
                <option value="Heritage">Heritage</option>
                <option value="Hiking">Hiking</option>
                <option value="Religious Places">Religious Places</option>
                <option value="Camping">Camping</option>
                <option value="Viewpoints">Viewpoints</option>
                <option value="Hidden Gems">Hidden Gems</option>
              </select>
            </div>

            <div className="col-span-2 flex flex-col text-left px-3 py-1">
              <label htmlFor="search-district" className="font-label text-[11px] font-semibold tracking-[0.04em] text-light-on-surface-variant">
                District
              </label>
              <select
                id="search-district"
                value={selectedDistrict}
                onChange={(e) => onDistrictChange(e.target.value)}
                className="w-full border-0 p-0 bg-transparent font-body text-[15px] text-dark-charcoal focus:outline-none focus:ring-0 cursor-pointer"
              >
                <option value="">All 25</option>
                {ALL_DISTRICTS.map((dist) => (
                  <option key={dist} value={dist}>
                    {dist}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-span-2 flex justify-end">
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-3.5 rounded-[12px] bg-light-primary text-light-on-primary font-label text-[15px] font-semibold hover:bg-deep-jungle-green transition-colors whitespace-nowrap"
              >
                <Search className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{copy.searchBtn}</span>
              </button>
            </div>
          </form>

          {/* Trending quick links */}
          <div className="flex flex-wrap items-center justify-center gap-2 text-pure-white/90">
            <span className="font-label text-[13px] font-semibold text-pure-white/80">Trending:</span>
            {TRENDING_LINKS.map((term, idx) => (
              <span key={term} className="inline-flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onQuickTrendingClick(term)}
                  className="font-body text-[13px] hover:text-leaf-sage transition-colors cursor-pointer"
                >
                  {term}
                </button>
                {idx < TRENDING_LINKS.length - 1 && (
                  <span aria-hidden="true" className="text-pure-white/60">•</span>
                )}
              </span>
            ))}
          </div>
        </div>

        {/* Hero Bottom Controls */}
        <div className="relative z-10 max-w-[1280px] w-full mx-auto px-6 pb-6 mt-auto flex items-center justify-between">
          <button
            type="button"
            onClick={() => onInspectHeroDestination(activeSlide.destinationId)}
            className="flex items-center gap-1.5 text-pure-white/95 hover:text-leaf-sage transition-colors cursor-pointer"
          >
            <MapPin className="w-4 h-4 text-sunset-orange shrink-0" aria-hidden="true" />
            <span className="font-label text-[13px] font-semibold">{activeSlide.locationLabel}</span>
          </button>

          <a
            href="#categories"
            aria-label="Scroll down to explore categories"
            className="inline-flex flex-col items-center gap-0.5 text-pure-white/80 hover:text-pure-white transition-colors"
          >
            <span className="font-label text-[11px] font-semibold uppercase tracking-[0.1em]">Scroll</span>
            <ChevronDown className="w-4 h-4" aria-hidden="true" />
          </a>

          <div className="flex items-center gap-2.5">
            <span className="font-label text-[13px] font-semibold tabular-nums text-pure-white/90">
              {activeSlide.counter}
            </span>
            <button
              type="button"
              onClick={() => setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
              aria-label="Previous hero image"
              className="w-9 h-9 rounded-full bg-pure-white/20 hover:bg-pure-white/30 text-pure-white flex items-center justify-center transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
              aria-label="Next hero image"
              className="w-9 h-9 rounded-full bg-pure-white/20 hover:bg-pure-white/30 text-pure-white flex items-center justify-center transition-colors"
            >
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Mobile Simplified Hero */}
      <section className="md:hidden relative min-h-[460px] mt-14 flex flex-col justify-end overflow-hidden bg-deep-jungle-green text-pure-white">
        <SafeImage
          src={activeSlide.image}
          alt={activeSlide.alt}
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover"
          fallbackTitle={activeSlide.locationLabel}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-charcoal/90 via-dark-charcoal/35 to-dark-charcoal/25" />

        <div className="relative z-10 p-4 flex flex-col gap-3">
          <span className="font-label text-[11px] font-semibold uppercase tracking-[0.1em] text-leaf-sage">
            PEARL OF THE INDIAN OCEAN
          </span>
          <h1 className="font-headline text-[32px] font-extrabold leading-[38px] tracking-[-0.02em] text-pure-white text-balance">
            {copy.heroLine1} {copy.heroLine2Prefix}{' '}
            <em className="font-display italic font-semibold">{copy.heroAccent}</em>
          </h1>

          <form
            onSubmit={handleSubmit}
            className="bg-pure-white text-dark-charcoal rounded-[12px] p-2 shadow-lg flex items-center gap-2"
          >
            <Search className="w-4 h-4 text-light-primary ml-1.5 shrink-0" aria-hidden="true" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchQueryChange(e.target.value)}
              placeholder={copy.searchPlaceholder}
              className="flex-1 min-w-0 border-0 p-1 bg-transparent font-body text-[14px] text-dark-charcoal placeholder:text-light-on-surface-variant focus:outline-none"
            />
            <button
              type="submit"
              className="px-3.5 py-2 rounded-[8px] bg-light-primary text-light-on-primary font-label text-[12px] font-semibold whitespace-nowrap shrink-0"
            >
              Go
            </button>
          </form>

          <button
            type="button"
            onClick={() => onInspectHeroDestination(activeSlide.destinationId)}
            className="self-start flex items-center gap-1 text-pure-white/85 font-label text-[12px] font-semibold"
          >
            <MapPin className="w-3.5 h-3.5 text-sunset-orange shrink-0" aria-hidden="true" />
            <span>{activeSlide.locationLabel.replace('Rock Fortress ', '').replace(' • Ella,', ' •')}</span>
          </button>
        </div>
      </section>
    </>
  );
}
