import { ArrowRight } from 'lucide-react';
import { DESTINATIONS, UI_COPY } from '../data/atlasData';
import type { Destination, Language } from '../types/atlas';
import { SafeImage } from './SafeImage';

interface HiddenGemsSectionProps {
  language: Language;
  onOpenDestination: (dest: Destination) => void;
}

export function HiddenGemsSection({ language, onOpenDestination }: HiddenGemsSectionProps) {
  const copy = UI_COPY[language];
  const gems = DESTINATIONS.filter((d) => d.isHiddenGem);
  const featured = gems[0];
  const secondary = gems.slice(1, 5);

  if (!featured) return null;

  return (
    <section className="py-10 md:py-[88px] bg-light-surface">
      <div className="max-w-[1280px] mx-auto md:px-6">
        <div className="flex flex-col gap-1 mb-5 md:mb-8 px-4 md:px-0">
          <h2 className="font-headline text-[20px] md:text-[40px] font-bold leading-tight tracking-[-0.02em] text-light-on-surface">
            {copy.hiddenHeading}
          </h2>
          <p className="font-body text-[13px] md:text-[18px] text-light-on-surface-variant">
            {copy.hiddenSubtitle}
          </p>
        </div>

        {/* Desktop Asymmetric Bento Grid */}
        <div className="hidden md:grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          <button
            type="button"
            onClick={() => onOpenDestination(featured)}
            className="lg:col-span-6 group relative rounded-[16px] overflow-hidden min-h-[420px] lg:min-h-[500px] flex items-end text-left cursor-pointer"
          >
            <SafeImage
              src={featured.image}
              alt={featured.imageAlt}
              fallbackTitle={featured.name}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-charcoal/85 via-dark-charcoal/20 to-transparent" />
            <div className="relative z-10 p-6 w-full flex items-end justify-between gap-4 text-pure-white">
              <div>
                <span className="font-label text-[12px] font-semibold uppercase tracking-[0.06em] text-leaf-sage">
                  {featured.gemLabel}
                </span>
                <h3 className="font-headline text-[28px] font-bold text-pure-white mt-1">
                  {featured.name}
                </h3>
              </div>
              <span className="w-10 h-10 rounded-full bg-pure-white/20 flex items-center justify-center shrink-0 group-hover:bg-pure-white group-hover:text-dark-charcoal transition-colors">
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </span>
            </div>
          </button>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            {secondary.map((gem) => (
              <button
                key={gem.id}
                type="button"
                onClick={() => onOpenDestination(gem)}
                className="group relative rounded-[16px] overflow-hidden min-h-[240px] flex items-end text-left cursor-pointer"
              >
                <SafeImage
                  src={gem.image}
                  alt={gem.imageAlt}
                  fallbackTitle={gem.name}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-charcoal/85 via-dark-charcoal/20 to-transparent" />
                <div className="relative z-10 p-4 w-full flex items-end justify-between gap-2 text-pure-white">
                  <div>
                    <span className="font-label text-[12px] font-semibold text-leaf-sage">
                      {gem.gemLabel}
                    </span>
                    <h3 className="font-headline text-[20px] font-bold leading-snug text-pure-white">
                      {gem.name}
                    </h3>
                  </div>
                  <ArrowRight className="w-4 h-4 shrink-0 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Mobile Horizontal Scroller */}
        <div className="md:hidden flex gap-3 overflow-x-auto no-scrollbar px-4">
          {gems.map((gem) => (
            <button
              key={gem.id}
              type="button"
              onClick={() => onOpenDestination(gem)}
              className="shrink-0 w-60 relative rounded-[16px] overflow-hidden aspect-[4/3] flex items-end p-4 text-left"
            >
              <SafeImage
                src={gem.image}
                alt={gem.imageAlt}
                fallbackTitle={gem.name}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-charcoal/85 to-transparent" />
              <span className="relative z-10 font-headline text-[18px] font-bold text-pure-white">
                {gem.name}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
