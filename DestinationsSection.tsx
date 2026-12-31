import { ArrowRight, Heart, MapPin, Star, X } from 'lucide-react';
import { UI_COPY } from '../data/atlasData';
import type { CategoryId, Destination, Language } from '../types/atlas';
import { SafeImage } from './SafeImage';

interface DestinationsSectionProps {
  language: Language;
  destinations: Destination[];
  savedIds: string[];
  activeCategory: CategoryId | '';
  activeDistrict: string;
  activeProvince: string;
  activeCollection: string;
  searchQuery: string;
  showAll: boolean;
  onToggleShowAll: () => void;
  onClearFilters: () => void;
  onToggleSave: (id: string) => void;
  onOpenDestination: (dest: Destination) => void;
}

export function DestinationsSection({
  language,
  destinations,
  savedIds,
  activeCategory,
  activeDistrict,
  activeProvince,
  activeCollection,
  searchQuery,
  showAll,
  onToggleShowAll,
  onClearFilters,
  onToggleSave,
  onOpenDestination,
}: DestinationsSectionProps) {
  const copy = UI_COPY[language];
  const hasFilters = Boolean(
    activeCategory || activeDistrict || activeProvince || activeCollection || searchQuery.trim()
  );

  const displayed = hasFilters || showAll ? destinations : destinations.filter((d) => d.isTrending).slice(0, 8);

  return (
    <section id="destinations" className="py-10 md:py-[88px] bg-light-surface">
      <div className="max-w-[1280px] mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 md:gap-4 mb-6 md:mb-8">
          <div className="flex flex-col gap-1">
            <span className="font-label text-[12px] font-semibold uppercase tracking-[0.08em] text-light-primary">
              {copy.popularKicker}
            </span>
            <h2 className="font-headline text-[28px] md:text-[40px] font-bold leading-[1.18] tracking-[-0.02em] text-light-on-surface">
              {copy.popularHeading}
            </h2>
          </div>

          <div className="hidden md:flex items-center gap-4">
            {hasFilters && (
              <button
                type="button"
                onClick={onClearFilters}
                className="inline-flex items-center gap-1 font-label text-[13px] font-semibold text-light-on-surface-variant hover:text-dark-charcoal transition-colors"
              >
                <X className="w-4 h-4" aria-hidden="true" />
                <span>Clear filters</span>
              </button>
            )}
            <button
              type="button"
              onClick={onToggleShowAll}
              className="inline-flex items-center gap-1.5 font-label text-[15px] font-semibold text-light-primary hover:text-deep-jungle-green transition-colors whitespace-nowrap"
            >
              <span>{showAll && !hasFilters ? 'Show trending' : copy.viewAll}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Active filter summary line */}
        {hasFilters && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 py-2.5 px-4 rounded-[12px] bg-light-primary-container text-light-on-primary-container text-[13px]">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-semibold tabular-nums">
                {destinations.length} {destinations.length === 1 ? 'place' : 'places'} found
              </span>
              {searchQuery.trim() && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>“{searchQuery.trim()}”</span>
                </>
              )}
              {activeCategory && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{activeCategory}</span>
                </>
              )}
              {activeDistrict && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{activeDistrict} District</span>
                </>
              )}
              {activeProvince && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{activeProvince}</span>
                </>
              )}
              {activeCollection && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{activeCollection}</span>
                </>
              )}
            </div>
            <button
              type="button"
              onClick={onClearFilters}
              className="font-semibold underline underline-offset-2 hover:text-light-primary"
            >
              Reset
            </button>
          </div>
        )}

        {displayed.length === 0 ? (
          <div className="rounded-[16px] border border-light-outline-variant bg-pure-white p-10 text-center flex flex-col items-center gap-3">
            <h3 className="font-headline text-[20px] font-bold text-light-on-surface">
              No destinations match those filters
            </h3>
            <p className="font-body text-[15px] text-light-on-surface-variant max-w-md">
              Try broadening your search term or resetting the selected district, province, or category.
            </p>
            <button
              type="button"
              onClick={onClearFilters}
              className="mt-2 px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-[14px] font-semibold hover:bg-deep-jungle-green transition-colors"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 items-stretch">
            {displayed.map((dest) => {
              const isSaved = savedIds.includes(dest.id);
              return (
                <article
                  key={dest.id}
                  onClick={() => onOpenDestination(dest)}
                  className="group bg-light-surface-container-low rounded-[14px] md:rounded-[16px] border border-light-outline-variant overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col h-full cursor-pointer"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-light-surface-container">
                    <SafeImage
                      src={dest.image}
                      alt={dest.imageAlt}
                      fallbackTitle={dest.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="hidden md:inline-block absolute top-3 left-3 px-3 py-1 rounded-full bg-pure-white text-dark-charcoal font-label text-[11px] font-semibold tracking-[0.02em]">
                      {dest.category}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleSave(dest.id);
                      }}
                      aria-label={isSaved ? `Remove ${dest.name} from saved` : `Save ${dest.name}`}
                      className={`absolute top-2 right-2 md:top-3 md:right-3 w-8 h-8 md:w-9 md:h-9 rounded-full bg-pure-white flex items-center justify-center shadow-sm hover:scale-105 transition-transform ${
                        isSaved ? 'text-sunset-orange' : 'text-dark-charcoal'
                      }`}
                    >
                      <Heart
                        className="w-4 h-4 md:w-[18px] md:h-[18px]"
                        fill={isSaved ? '#FF7849' : 'none'}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {/* Desktop card body */}
                  <div className="hidden md:flex p-4 flex-col gap-2 flex-1 justify-between">
                    <div>
                      <h3 className="font-headline text-[18px] font-bold leading-[24px] tracking-[-0.01em] text-light-on-surface group-hover:text-light-primary transition-colors">
                        {dest.name}
                      </h3>
                      <p className="font-body text-[13px] text-light-on-surface-variant flex items-center gap-1 mt-1">
                        <MapPin className="w-3.5 h-3.5 text-light-primary shrink-0" aria-hidden="true" />
                        <span>{dest.district} District</span>
                      </p>
                    </div>
                    <div className="flex items-center justify-between pt-2.5 border-t border-light-outline-variant">
                      <span className="font-label text-[13px] font-semibold text-light-on-surface flex items-center gap-1 tabular-nums">
                        <Star className="w-3.5 h-3.5 text-sunset-orange shrink-0" fill="#FF7849" aria-hidden="true" />
                        <span>
                          {dest.rating.toFixed(1)} ({dest.reviewCount.toLocaleString()})
                        </span>
                      </span>
                      <span className="font-body text-[13px] text-light-on-surface-variant">
                        {dest.duration}
                      </span>
                    </div>
                  </div>

                  {/* Mobile compact card body */}
                  <div className="md:hidden p-2.5 flex flex-col gap-1 flex-1 justify-between">
                    <div>
                      <h3 className="font-headline text-[14px] font-bold leading-snug text-light-on-surface line-clamp-1">
                        {dest.shortName}
                      </h3>
                      <p className="font-body text-[12px] text-light-on-surface-variant line-clamp-1">
                        {dest.district}
                      </p>
                    </div>
                    <span className="font-label text-[12px] font-semibold text-light-on-surface flex items-center gap-1 tabular-nums pt-0.5">
                      <Star className="w-3 h-3 text-sunset-orange shrink-0" fill="#FF7849" aria-hidden="true" />
                      <span>{dest.rating.toFixed(1)}</span>
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
