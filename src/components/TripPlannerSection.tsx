import { Route } from 'lucide-react';
import { buildItinerary, IMAGES, UI_COPY } from '../data/atlasData';
import type { Language } from '../types/atlas';
import { SafeImage } from './SafeImage';

interface TripPlannerSectionProps {
  language: Language;
  startLocation: string;
  days: number;
  interest: string;
  onStartLocationChange: (val: string) => void;
  onDaysChange: (val: number) => void;
  onInterestChange: (val: string) => void;
  onOpenFullPlanner: () => void;
}

export function TripPlannerSection({
  language,
  startLocation,
  days,
  interest,
  onStartLocationChange,
  onDaysChange,
  onInterestChange,
  onOpenFullPlanner,
}: TripPlannerSectionProps) {
  const copy = UI_COPY[language];
  const itinerary = buildItinerary(startLocation, days, interest);

  return (
    <section id="trip-planner" className="py-10 md:py-[88px] bg-light-surface">
      <div className="max-w-[1280px] mx-auto px-4 md:px-6">
        <div className="relative rounded-[24px] overflow-hidden md:min-h-[480px] flex items-center">
          <SafeImage
            src={IMAGES.tripTeaTrain}
            alt="Sri Lankan highland train travelling through lush green tea plantations"
            fallbackTitle="Sri Lanka Tea Country"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-deep-jungle-green/95 via-deep-jungle-green/75 to-deep-jungle-green/35" />
          <div className="md:hidden absolute inset-0 bg-gradient-to-t from-deep-jungle-green/95 via-deep-jungle-green/65 to-deep-jungle-green/25" />

          {/* Mobile compact banner */}
          <div className="md:hidden relative z-10 w-full p-6 pt-20 flex flex-col gap-2.5 text-pure-white">
            <h2 className="font-headline text-[22px] font-bold">{copy.plannerHeading}</h2>
            <p className="font-body text-[13px] text-pure-white/85">
              Build your custom Sri Lankan itinerary in minutes.
            </p>
            <button
              type="button"
              onClick={onOpenFullPlanner}
              className="self-start mt-1 px-5 py-2.5 rounded-full bg-pure-white text-dark-charcoal font-label text-[13px] font-semibold"
            >
              {copy.planBtn}
            </button>
          </div>

          {/* Desktop split form + live floating itinerary preview */}
          <div className="hidden md:grid relative z-10 w-full p-8 lg:p-12 grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 flex flex-col gap-6 text-pure-white">
              <div className="flex flex-col gap-2">
                <h2 className="font-headline text-[40px] font-bold leading-tight tracking-[-0.02em] text-pure-white">
                  {copy.plannerHeading}
                </h2>
                <p className="font-body text-[18px] leading-[28px] text-pure-white/90 max-w-xl">
                  {copy.plannerSubtitle}
                </p>
              </div>

              <div className="bg-pure-white text-dark-charcoal rounded-[16px] p-5 grid grid-cols-1 sm:grid-cols-3 gap-4 items-end shadow-lg">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-[12px] font-semibold text-light-on-surface-variant">
                    Starting location
                  </span>
                  <input
                    type="text"
                    value={startLocation}
                    onChange={(e) => onStartLocationChange(e.target.value)}
                    className="rounded-[10px] border border-light-outline-variant px-3 py-2 font-body text-[15px] focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-[12px] font-semibold text-light-on-surface-variant">
                    Number of travel days
                  </span>
                  <select
                    value={days}
                    onChange={(e) => onDaysChange(Number(e.target.value))}
                    className="rounded-[10px] border border-light-outline-variant px-3 py-2 font-body text-[15px] focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary cursor-pointer"
                  >
                    <option value={5}>5 Days</option>
                    <option value={7}>7 Days</option>
                    <option value={10}>10 Days</option>
                    <option value={14}>14 Days</option>
                  </select>
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-[12px] font-semibold text-light-on-surface-variant">
                    Travel interests
                  </span>
                  <select
                    value={interest}
                    onChange={(e) => onInterestChange(e.target.value)}
                    className="rounded-[10px] border border-light-outline-variant px-3 py-2 font-body text-[15px] focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary cursor-pointer"
                  >
                    <option value="Tea Country & Coast">Tea Country &amp; Coast</option>
                    <option value="Wildlife & Heritage">Wildlife &amp; Heritage</option>
                    <option value="Hidden Waterfalls">Hidden Waterfalls</option>
                  </select>
                </label>

                <div className="sm:col-span-3 pt-1">
                  <button
                    type="button"
                    onClick={onOpenFullPlanner}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-[15px] font-semibold hover:bg-deep-jungle-green transition-colors"
                  >
                    <Route className="w-4 h-4" aria-hidden="true" />
                    <span>{copy.planBtn}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right Floating Itinerary Preview Card */}
            <div className="lg:col-span-5">
              <div className="bg-pure-white rounded-[16px] p-6 shadow-xl border border-light-outline-variant flex flex-col gap-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label text-[12px] font-semibold uppercase tracking-[0.06em] text-light-primary">
                    Sample Route • {days} Days
                  </span>
                  <span className="font-label text-[12px] font-semibold px-2.5 py-1 rounded-full bg-light-primary-container text-light-on-primary-container tabular-nums">
                    {itinerary.stops.length} Stops
                  </span>
                </div>
                <h3 className="font-headline text-[20px] font-bold text-light-on-surface">
                  {itinerary.title}
                </h3>

                {/* Miniature Route Map */}
                <div className="rounded-[12px] bg-light-surface-container p-3 flex items-center justify-between gap-2">
                  {itinerary.stops.map((stop, idx) => (
                    <div key={`${stop.name}-${idx}`} className="contents">
                      <div className="flex items-center gap-1.5 shrink-0">
                        <span
                          className={`w-2.5 h-2.5 rounded-full ${
                            stop.highlight ? 'bg-sunset-orange' : 'bg-light-primary'
                          }`}
                        />
                        <span className="font-label text-[12px] font-semibold text-dark-charcoal whitespace-nowrap">
                          {stop.name}
                        </span>
                      </div>
                      {idx < itinerary.stops.length - 1 && (
                        <div className="flex-1 min-w-[12px] border-t-2 border-dashed border-tropical-emerald" />
                      )}
                    </div>
                  ))}
                </div>

                <ul className="flex flex-col gap-2 font-body text-[13px] text-light-on-surface-variant">
                  {itinerary.legs.map((leg) => (
                    <li key={leg.dayLabel} className="flex justify-between gap-3">
                      <span className="truncate">
                        {leg.dayLabel}: {leg.title}
                      </span>
                      <span className="font-label font-semibold text-light-on-surface whitespace-nowrap shrink-0 tabular-nums">
                        {leg.nights}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
