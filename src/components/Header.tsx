import { useEffect, useState } from 'react';
import { Heart, SlidersHorizontal } from 'lucide-react';
import type { Language } from '../types/atlas';
import { Logo } from './Logo';

interface HeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  savedCount: number;
  onOpenSaved: () => void;
  onOpenMobileFilters: () => void;
}

export function Header({
  language,
  onLanguageChange,
  savedCount,
  onOpenSaved,
  onOpenMobileFilters,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Desktop transparent-to-white sticky header */}
      <header
        className={`hidden md:block fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
          scrolled
            ? 'bg-pure-white text-dark-charcoal shadow-sm border-b border-light-outline-variant'
            : 'bg-transparent text-pure-white'
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-6 h-20 flex items-center justify-between gap-6">
          <a
            href="#top"
            className="flex items-center gap-2 shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-tropical-emerald rounded-md"
          >
            <Logo strokeColor={scrolled ? '#0B4D3C' : 'currentColor'} sizeClass="w-8 h-8" />
            <span className="font-headline text-[20px] font-bold leading-none tracking-[-0.02em]">
              CeylonAtlas
            </span>
          </a>

          <nav aria-label="Primary" className="hidden lg:flex items-center gap-6">
            <a href="#top" className="font-label text-[13px] font-semibold tracking-[0.01em] hover:opacity-75 transition-opacity whitespace-nowrap shrink-0">
              Home
            </a>
            <a href="#destinations" className="font-label text-[13px] font-semibold tracking-[0.01em] hover:opacity-75 transition-opacity whitespace-nowrap shrink-0">
              Destinations
            </a>
            <a href="#explore-map" className="font-label text-[13px] font-semibold tracking-[0.01em] hover:opacity-75 transition-opacity whitespace-nowrap shrink-0">
              Explore Map
            </a>
            <a href="#trip-planner" className="font-label text-[13px] font-semibold tracking-[0.01em] hover:opacity-75 transition-opacity whitespace-nowrap shrink-0">
              Trip Planner
            </a>
            <a href="#travel-guides" className="font-label text-[13px] font-semibold tracking-[0.01em] hover:opacity-75 transition-opacity whitespace-nowrap shrink-0">
              Travel Guides
            </a>
            <a href="#travel-guides" className="font-label text-[13px] font-semibold tracking-[0.01em] hover:opacity-75 transition-opacity whitespace-nowrap shrink-0">
              Blog
            </a>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <label className="sr-only" htmlFor="nav-lang">
              Language
            </label>
            <select
              id="nav-lang"
              value={language}
              onChange={(e) => onLanguageChange(e.target.value as Language)}
              className={`bg-transparent border-0 font-label text-[13px] font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-tropical-emerald rounded-md cursor-pointer py-1.5 pr-1 ${
                scrolled ? 'text-dark-charcoal' : 'text-pure-white'
              }`}
            >
              <option value="en" className="text-dark-charcoal bg-pure-white">EN</option>
              <option value="si" className="text-dark-charcoal bg-pure-white">සිං</option>
              <option value="ta" className="text-dark-charcoal bg-pure-white">தமிழ்</option>
            </select>

            <button
              type="button"
              onClick={onOpenSaved}
              aria-label={`Saved places (${savedCount})`}
              className={`relative inline-flex items-center justify-center w-10 h-10 rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-tropical-emerald ${
                scrolled ? 'hover:bg-light-surface-container' : 'hover:bg-pure-white/15'
              }`}
            >
              <Heart className="w-[19px] h-[19px]" aria-hidden="true" />
              <span className="absolute -top-0.5 -right-0.5 inline-flex items-center justify-center min-w-5 h-5 px-1 rounded-full bg-sunset-orange text-dark-charcoal font-label text-[11px] font-semibold tabular-nums leading-none">
                {savedCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile compact white header */}
      <header className="md:hidden fixed top-0 inset-x-0 z-40 bg-pure-white/95 backdrop-blur-sm border-b border-light-outline-variant">
        <div className="px-4 h-14 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-2 text-dark-charcoal whitespace-nowrap shrink-0">
            <Logo strokeColor="#0B4D3C" sizeClass="w-7 h-7" />
            <span className="font-headline text-[18px] font-bold tracking-[-0.01em]">CeylonAtlas</span>
          </a>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenMobileFilters}
              aria-label="Open filters"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[38px] rounded-full bg-light-surface-container border border-light-outline-variant font-label text-[12px] font-semibold text-light-on-surface whitespace-nowrap shrink-0"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Filters</span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
