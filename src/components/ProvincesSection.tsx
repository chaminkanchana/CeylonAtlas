import { PROVINCES, UI_COPY } from '../data/atlasData';
import type { Language } from '../types/atlas';
import { SafeImage } from './SafeImage';

interface ProvincesSectionProps {
  language: Language;
  onSelectProvince: (provinceName: string) => void;
}

export function ProvincesSection({ language, onSelectProvince }: ProvincesSectionProps) {
  const copy = UI_COPY[language];

  return (
    <section className="py-10 md:py-16 bg-warm-sand">
      <div className="max-w-[1280px] mx-auto px-4 md:px-6">
        <div className="flex items-end justify-between gap-4 mb-6">
          <h2 className="font-headline text-[24px] md:text-[40px] font-bold leading-tight tracking-[-0.02em] text-light-on-surface">
            {copy.provinceHeading}
          </h2>
          <span className="font-body text-[13px] text-light-on-surface-variant whitespace-nowrap">
            All 9 provinces
          </span>
        </div>

        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
          {PROVINCES.map((prov) => (
            <button
              key={prov.id}
              type="button"
              onClick={() => onSelectProvince(prov.name)}
              className="shrink-0 w-60 group rounded-[16px] bg-pure-white overflow-hidden border border-light-outline-variant shadow-sm hover:shadow-md transition-shadow text-left cursor-pointer"
            >
              <div className="h-36 overflow-hidden bg-light-surface-container">
                <SafeImage
                  src={prov.image}
                  alt={prov.alt}
                  fallbackTitle={prov.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-3.5">
                <h3 className="font-headline text-[17px] font-bold text-light-on-surface group-hover:text-light-primary transition-colors">
                  {prov.shortName}
                </h3>
                <p className="font-body text-[13px] text-light-on-surface-variant tabular-nums">
                  {prov.destinationsCount} destinations
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
