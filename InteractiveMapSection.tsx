import { useState } from 'react';
import { ArrowRight, Map as MapIcon, Minus, Plus, RotateCcw } from 'lucide-react';
import { DESTINATIONS, DISTRICT_PATHS, MAP_PINS, UI_COPY } from '../data/atlasData';
import type { Destination, Language } from '../types/atlas';
import { SafeImage } from './SafeImage';

interface InteractiveMapSectionProps {
  language: Language;
  onExploreDistrict: (districtName: string) => void;
  onOpenDestination: (dest: Destination) => void;
}

export function InteractiveMapSection({
  language,
  onExploreDistrict,
  onOpenDestination,
}: InteractiveMapSectionProps) {
  const copy = UI_COPY[language];
  const [districtSearch, setDistrictSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All experiences');
  const [selectedDistrictId, setSelectedDistrictId] = useState('Matale');
  const [activePinId, setActivePinId] = useState('pin-sigiriya');
  const [mapScale, setMapScale] = useState(1);
  const [mobileMapOpen, setMobileMapOpen] = useState(false);

  const selectedDistrict =
    DISTRICT_PATHS.find((d) => d.id === selectedDistrictId) || DISTRICT_PATHS[12];
  const activePin = MAP_PINS.find((p) => p.id === activePinId);
  const featuredDestination =
    DESTINATIONS.find((d) => d.id === (activePin?.destinationId || selectedDistrict.featuredPlaceId)) ||
    DESTINATIONS[1];

  const query = districtSearch.trim().toLowerCase();

  const matchesFilter = (district: (typeof DISTRICT_PATHS)[number]) => {
    const matchesText =
      !query ||
      district.name.toLowerCase().includes(query) ||
      district.province.toLowerCase().includes(query);
    const matchesCategory =
      categoryFilter === 'All experiences' || district.categoryGroup === categoryFilter;
    return matchesText && matchesCategory;
  };

  const handleSelectDistrict = (district: (typeof DISTRICT_PATHS)[number]) => {
    setSelectedDistrictId(district.id);
    const matchingPin = MAP_PINS.find((p) => p.district.startsWith(district.name));
    setActivePinId(matchingPin ? matchingPin.id : '');
  };

  const handleSelectPin = (pin: (typeof MAP_PINS)[number]) => {
    setActivePinId(pin.id);
    const matchedDistrict = DISTRICT_PATHS.find((d) => pin.district.startsWith(d.name));
    if (matchedDistrict) {
      setSelectedDistrictId(matchedDistrict.id);
    }
  };

  const previewTitle = activePin ? activePin.place : selectedDistrict.name;
  const previewDistrict = activePin ? activePin.district : `${selectedDistrict.name} District`;
  const previewTag = activePin ? activePin.tag : selectedDistrict.tagline;
  const previewImage = activePin ? activePin.image : featuredDestination.image;

  return (
    <section id="explore-map" className="py-8 md:py-[88px] bg-light-surface md:bg-warm-sand">
      <div className="max-w-[1280px] mx-auto px-4 md:px-6">
        {/* Mobile Teaser Card (expands interactive map inline when tapped) */}
        <div className="md:hidden rounded-[20px] bg-warm-sand border border-light-outline-variant p-5 flex flex-col gap-3">
          <h2 className="font-headline text-[20px] font-bold text-light-on-surface">
            {copy.mapHeading1} {copy.mapHeading2}
          </h2>
          <p className="font-body text-[13px] leading-[20px] text-light-on-surface-variant">
            Tap any of Sri Lanka&apos;s 25 districts to discover nearby waterfalls, beaches, and heritage sites.
          </p>
          <button
            type="button"
            onClick={() => setMobileMapOpen((prev) => !prev)}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-[13px] font-semibold"
          >
            <MapIcon className="w-4 h-4" aria-hidden="true" />
            <span>{mobileMapOpen ? 'Hide District Map' : 'Open District Map'}</span>
          </button>
        </div>

        {/* Full Interactive Map Split Grid */}
        <div
          className={`${
            mobileMapOpen ? 'grid mt-6' : 'hidden'
          } md:grid grid-cols-1 lg:grid-cols-12 gap-8 items-center`}
        >
          {/* Left Controls */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="hidden md:flex flex-col gap-3">
              <span className="font-label text-[12px] font-semibold uppercase tracking-[0.08em] text-light-primary">
                {copy.mapKicker}
              </span>
              <h2 className="font-headline text-[40px] font-bold leading-[1.15] tracking-[-0.02em] text-light-on-surface text-balance">
                {copy.mapHeading1}
                <br />
                {copy.mapHeading2}
              </h2>
              <p className="font-body text-[18px] leading-[28px] text-light-on-surface-variant text-pretty">
                {copy.mapSubtitle}
              </p>
            </div>

            <div className="bg-pure-white rounded-[16px] border border-light-outline-variant p-5 md:p-6 shadow-sm flex flex-col gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[13px] font-semibold text-light-on-surface">
                  Search by district
                </span>
                <input
                  type="text"
                  value={districtSearch}
                  onChange={(e) => {
                    const val = e.target.value;
                    setDistrictSearch(val);
                    if (val.trim()) {
                      const match = DISTRICT_PATHS.find((d) =>
                        d.name.toLowerCase().includes(val.trim().toLowerCase())
                      );
                      if (match) handleSelectDistrict(match);
                    }
                  }}
                  placeholder="Type Galle, Matale, Jaffna..."
                  className="w-full rounded-[12px] border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-[15px] text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[13px] font-semibold text-light-on-surface">
                  Filter by category
                </span>
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="w-full rounded-[12px] border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-[15px] text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary cursor-pointer"
                >
                  <option value="All experiences">All experiences</option>
                  <option value="Heritage & Culture">Heritage &amp; Culture</option>
                  <option value="Beaches & Coast">Beaches &amp; Coast</option>
                  <option value="Misty Highlands">Misty Highlands</option>
                  <option value="Wildlife & Safaris">Wildlife &amp; Safaris</option>
                </select>
              </label>

              <button
                type="button"
                onClick={() => onExploreDistrict(selectedDistrict.name)}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-light-primary text-light-on-primary font-label text-[15px] font-semibold hover:bg-deep-jungle-green transition-colors"
              >
                <MapIcon className="w-4 h-4" aria-hidden="true" />
                <span>Explore {selectedDistrict.name} District</span>
              </button>
            </div>
          </div>

          {/* Right Interactive 25-District Sri Lanka SVG Map */}
          <div className="lg:col-span-7 relative rounded-[24px] bg-ocean-blue border border-light-outline-variant p-6 min-h-[460px] md:min-h-[560px] flex items-center justify-center overflow-hidden shadow-sm">
            {/* Zoom Controls */}
            <div className="absolute top-4 right-4 z-20 flex flex-col gap-1 bg-pure-white rounded-[10px] border border-light-outline-variant p-1 shadow-sm">
              <button
                type="button"
                onClick={() => setMapScale((s) => Math.min(1.35, Number((s + 0.1).toFixed(2))))}
                aria-label="Zoom in map"
                className="w-8 h-8 rounded-[6px] hover:bg-light-surface-container flex items-center justify-center text-light-on-surface transition-colors"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setMapScale((s) => Math.max(0.9, Number((s - 0.1).toFixed(2))))}
                aria-label="Zoom out map"
                className="w-8 h-8 rounded-[6px] hover:bg-light-surface-container flex items-center justify-center text-light-on-surface transition-colors"
              >
                <Minus className="w-4 h-4" aria-hidden="true" />
              </button>
              {mapScale !== 1 && (
                <button
                  type="button"
                  onClick={() => setMapScale(1)}
                  aria-label="Reset map zoom"
                  className="w-8 h-8 rounded-[6px] hover:bg-light-surface-container flex items-center justify-center text-light-on-surface transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Active District Pill (Top Left subtle info) */}
            <div className="absolute top-4 left-4 z-20 bg-pure-white/95 rounded-[10px] border border-light-outline-variant px-3 py-1.5 text-[12px] font-label text-dark-charcoal">
              <span className="font-semibold">{selectedDistrict.name}</span>
              <span className="text-light-on-surface-variant mx-1.5">·</span>
              <span className="text-light-on-surface-variant tabular-nums">
                {selectedDistrict.placesCount} places
              </span>
            </div>

            {/* Sri Lanka 25-District SVG Map */}
            <div
              className="transition-transform duration-200 w-full max-w-[360px] md:max-w-[380px]"
              style={{ transform: `scale(${mapScale})` }}
            >
              <svg
                viewBox="0 0 360 500"
                className="w-full h-auto drop-shadow-sm"
                role="img"
                aria-label="Interactive map of Sri Lanka showing 25 districts"
              >
                {DISTRICT_PATHS.map((dist) => {
                  const isSelected = selectedDistrictId === dist.id;
                  const isMatched = matchesFilter(dist);
                  return (
                    <path
                      key={dist.id}
                      d={dist.path}
                      fill={isSelected ? '#16A078' : isMatched ? dist.fill : '#E8F0ED'}
                      stroke="#FFFFFF"
                      strokeWidth={isSelected ? 2 : 1.5}
                      opacity={isMatched || isSelected ? 1 : 0.45}
                      className="cursor-pointer transition-colors duration-150 hover:opacity-90"
                      onClick={() => handleSelectDistrict(dist)}
                    >
                      <title>{`${dist.name} District (${dist.province}) — ${dist.placesCount} places`}</title>
                    </path>
                  );
                })}

                {/* Interactive City Markers */}
                {MAP_PINS.map((pin) => {
                  const isPinSelected =
                    activePinId === pin.id ||
                    (!activePinId && pin.district.startsWith(selectedDistrictId));
                  return (
                    <g
                      key={pin.id}
                      className="cursor-pointer"
                      onClick={() => handleSelectPin(pin)}
                      role="button"
                      tabIndex={0}
                      aria-label={`Select ${pin.place} in ${pin.district}`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleSelectPin(pin);
                        }
                      }}
                    >
                      <circle
                        cx={pin.cx}
                        cy={pin.cy}
                        r={isPinSelected ? 9 : 8}
                        fill={isPinSelected ? '#FF7849' : '#0B4D3C'}
                        stroke="#FFFFFF"
                        strokeWidth={2.5}
                        className="transition-colors duration-150"
                      />
                      <text
                        x={pin.cx + 14}
                        y={pin.cy + 4}
                        fill="#172522"
                        fontSize="11"
                        fontWeight="700"
                        fontFamily="Inter, sans-serif"
                      >
                        {pin.place}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Floating Destination Preview Card */}
            <button
              type="button"
              onClick={() => onOpenDestination(featuredDestination)}
              className="absolute bottom-4 left-4 right-4 sm:right-auto sm:w-80 bg-pure-white rounded-[14px] p-3 shadow-lg border border-light-outline-variant flex items-center gap-3 z-20 text-left hover:border-light-primary transition-colors group"
            >
              <div className="w-16 h-16 rounded-[10px] overflow-hidden shrink-0">
                <SafeImage
                  src={previewImage}
                  alt={previewTitle}
                  fallbackTitle={previewTitle}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col min-w-0 flex-1">
                <span className="font-label text-[11px] font-semibold uppercase tracking-[0.06em] text-light-primary truncate">
                  {previewTag}
                </span>
                <h3 className="font-headline text-[17px] font-bold text-light-on-surface truncate">
                  {previewTitle}
                </h3>
                <span className="font-body text-[12px] text-light-on-surface-variant truncate">
                  {previewDistrict}
                </span>
              </div>
              <ArrowRight
                className="w-4 h-4 text-light-primary shrink-0 group-hover:translate-x-0.5 transition-transform"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
