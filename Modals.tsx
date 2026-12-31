import { useState } from 'react';
import {
  Bookmark,
  Calendar,
  Check,
  Clock,
  Heart,
  MapPin,
  Route,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { buildItinerary, DESTINATIONS, IMAGES, PROVINCES } from '../data/atlasData';
import type {
  CategoryId,
  CommunityPhoto,
  Destination,
  SavedTrip,
  TravelStory,
} from '../types/atlas';
import { SafeImage } from './SafeImage';

/* ---------------- Destination Detail Modal ---------------- */
interface DestinationModalProps {
  destination: Destination | null;
  isSaved: boolean;
  onClose: () => void;
  onToggleSave: (id: string) => void;
  onAddToTrip: (dest: Destination) => void;
}

export function DestinationModal({
  destination,
  isSaved,
  onClose,
  onToggleSave,
  onAddToTrip,
}: DestinationModalProps) {
  if (!destination) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-dark-charcoal/60 backdrop-blur-[2px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dest-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-pure-white rounded-[24px] shadow-2xl border border-light-outline-variant"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/9] bg-light-surface-container">
          <SafeImage
            src={destination.image}
            alt={destination.imageAlt}
            fallbackTitle={destination.name}
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close destination details"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-pure-white/95 text-dark-charcoal flex items-center justify-center shadow-md hover:bg-pure-white"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
          <span className="absolute bottom-4 left-4 px-3 py-1 rounded-full bg-pure-white/95 text-dark-charcoal font-label text-[12px] font-semibold">
            {destination.category}
          </span>
        </div>

        <div className="p-6 flex flex-col gap-5">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
            <div>
              <h2 id="dest-modal-title" className="font-headline text-[24px] md:text-[28px] font-bold text-light-on-surface leading-tight">
                {destination.name}
              </h2>
              <p className="font-body text-[14px] text-light-on-surface-variant flex items-center gap-1.5 mt-1">
                <MapPin className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
                <span>
                  {destination.district} District · {destination.province}
                </span>
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0 text-[13px] font-label tabular-nums">
              <span className="inline-flex items-center gap-1 font-semibold text-light-on-surface">
                <Star className="w-4 h-4 text-sunset-orange" fill="#FF7849" aria-hidden="true" />
                {destination.rating.toFixed(1)} ({destination.reviewCount.toLocaleString()})
              </span>
            </div>
          </div>

          <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant">
            {destination.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-light-surface-container rounded-[14px] p-4 text-[13px]">
            <div className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-light-primary mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-label font-semibold text-light-on-surface">Suggested duration</p>
                <p className="font-body text-light-on-surface-variant">{destination.duration}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Calendar className="w-4 h-4 text-light-primary mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-label font-semibold text-light-on-surface">Best time to visit</p>
                <p className="font-body text-light-on-surface-variant">{destination.bestTime}</p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-label text-[12px] font-semibold uppercase tracking-[0.06em] text-light-primary mb-2">
              Highlights
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {destination.highlights.map((item) => (
                <li
                  key={item}
                  className="text-[13px] font-body text-light-on-surface bg-mist-green/60 px-3 py-2 rounded-[10px]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2 border-t border-light-outline-variant">
            <button
              type="button"
              onClick={() => onToggleSave(destination.id)}
              className={`flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full font-label text-[14px] font-semibold border transition-colors ${
                isSaved
                  ? 'bg-sunset-orange/15 border-sunset-orange text-dark-charcoal'
                  : 'bg-pure-white border-light-outline-variant text-dark-charcoal hover:bg-light-surface-container'
              }`}
            >
              <Heart
                className="w-4 h-4"
                fill={isSaved ? '#FF7849' : 'none'}
                stroke={isSaved ? '#FF7849' : 'currentColor'}
                aria-hidden="true"
              />
              <span>{isSaved ? 'Saved to List' : 'Save Destination'}</span>
            </button>
            <button
              type="button"
              onClick={() => onAddToTrip(destination)}
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-[14px] font-semibold hover:bg-deep-jungle-green transition-colors"
            >
              <Route className="w-4 h-4" aria-hidden="true" />
              <span>Add to Trip Planner</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Saved Places Slide-Over Drawer ---------------- */
interface SavedDrawerProps {
  open: boolean;
  savedIds: string[];
  savedTrips: SavedTrip[];
  onClose: () => void;
  onRemoveSaved: (id: string) => void;
  onOpenDestination: (dest: Destination) => void;
  onDeleteTrip: (tripId: string) => void;
}

export function SavedDrawer({
  open,
  savedIds,
  savedTrips,
  onClose,
  onRemoveSaved,
  onOpenDestination,
  onDeleteTrip,
}: SavedDrawerProps) {
  if (!open) return null;
  const savedPlaces = DESTINATIONS.filter((d) => savedIds.includes(d.id));

  return (
    <div
      className="fixed inset-0 z-50 bg-dark-charcoal/50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Saved places and trips"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md h-full bg-pure-white shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-5 border-b border-light-outline-variant flex items-center justify-between">
          <div>
            <h2 className="font-headline text-[20px] font-bold text-light-on-surface">
              Saved Places
            </h2>
            <p className="font-body text-[12px] text-light-on-surface-variant tabular-nums">
              {savedPlaces.length} destinations · {savedTrips.length} saved trips
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close saved places"
            className="w-9 h-9 rounded-full bg-light-surface-container flex items-center justify-center hover:bg-light-outline-variant/40"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-6">
          {savedPlaces.length === 0 ? (
            <div className="rounded-[14px] bg-light-surface-container p-6 text-center">
              <p className="font-body text-[14px] text-light-on-surface-variant">
                Tap the heart icon on any destination to save it for your Sri Lanka trip.
              </p>
            </div>
          ) : (
            <ul className="flex flex-col gap-3">
              {savedPlaces.map((place) => (
                <li
                  key={place.id}
                  className="flex items-center gap-3 p-2.5 rounded-[14px] border border-light-outline-variant bg-light-surface-container-low"
                >
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenDestination(place);
                    }}
                    className="flex items-center gap-3 flex-1 min-w-0 text-left"
                  >
                    <div className="w-14 h-14 rounded-[10px] overflow-hidden shrink-0">
                      <SafeImage
                        src={place.image}
                        alt={place.imageAlt}
                        fallbackTitle={place.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="font-headline text-[14px] font-bold text-light-on-surface truncate">
                        {place.name}
                      </p>
                      <p className="font-body text-[12px] text-light-on-surface-variant">
                        {place.district} District · {place.duration}
                      </p>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemoveSaved(place.id)}
                    aria-label={`Remove ${place.name}`}
                    className="w-8 h-8 rounded-full hover:bg-light-surface-container flex items-center justify-center text-light-on-surface-variant hover:text-red-600 shrink-0"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}

          {savedTrips.length > 0 && (
            <div className="flex flex-col gap-3 pt-4 border-t border-light-outline-variant">
              <h3 className="font-label text-[12px] font-semibold uppercase tracking-[0.06em] text-light-primary">
                Saved Itineraries
              </h3>
              {savedTrips.map((trip) => (
                <div
                  key={trip.id}
                  className="p-3.5 rounded-[14px] bg-warm-sand border border-light-outline-variant flex items-start justify-between gap-2"
                >
                  <div>
                    <p className="font-headline text-[15px] font-bold text-light-on-surface">
                      {trip.title}
                    </p>
                    <p className="font-body text-[12px] text-light-on-surface-variant tabular-nums">
                      {trip.days} Days · From {trip.startLocation}
                    </p>
                    <p className="font-body text-[12px] text-light-primary mt-1">
                      {trip.stops.join(' → ')}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeleteTrip(trip.id)}
                    aria-label={`Delete ${trip.title}`}
                    className="w-8 h-8 rounded-full hover:bg-pure-white flex items-center justify-center text-light-on-surface-variant hover:text-red-600 shrink-0"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------------- Story Reader Modal ---------------- */
interface StoryModalProps {
  story: TravelStory | null;
  onClose: () => void;
  onOpenDestination: (dest: Destination) => void;
}

export function StoryModal({ story, onClose, onOpenDestination }: StoryModalProps) {
  if (!story) return null;
  const related = DESTINATIONS.filter((d) => story.relatedDestinationIds.includes(d.id));

  return (
    <div
      className="fixed inset-0 z-50 bg-dark-charcoal/60 backdrop-blur-[2px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="story-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-pure-white rounded-[24px] shadow-2xl border border-light-outline-variant"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/9] bg-light-surface-container">
          <SafeImage
            src={story.image}
            alt={story.alt}
            fallbackTitle={story.title}
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close travel guide"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-pure-white/95 text-dark-charcoal flex items-center justify-center shadow-md"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 md:p-8 flex flex-col gap-5">
          <div>
            <div className="flex items-center gap-2 text-[12px] font-label text-light-on-surface-variant mb-2">
              <span className="uppercase font-semibold tracking-[0.06em] text-light-primary">
                {story.category}
              </span>
              <span aria-hidden="true">·</span>
              <span>{story.readTime}</span>
              <span aria-hidden="true">·</span>
              <span>{story.publishedDate}</span>
            </div>
            <h2 id="story-modal-title" className="font-headline text-[24px] md:text-[30px] font-bold text-light-on-surface leading-tight">
              {story.title}
            </h2>
            <p className="font-body text-[13px] text-light-on-surface-variant mt-1">
              By {story.author}
            </p>
          </div>

          <div className="flex flex-col gap-4 font-body text-[15px] leading-[26px] text-light-on-surface">
            {story.paragraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <div className="bg-mist-green rounded-[16px] p-5 flex flex-col gap-2.5">
            <h3 className="font-headline text-[16px] font-bold text-deep-jungle-green">
              Practical tips
            </h3>
            <ul className="flex flex-col gap-2 text-[14px] font-body text-light-on-surface">
              {story.tips.map((tip) => (
                <li key={tip} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-tropical-emerald mt-1 shrink-0" aria-hidden="true" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          {related.length > 0 && (
            <div>
              <h3 className="font-label text-[12px] font-semibold uppercase tracking-[0.06em] text-light-primary mb-3">
                Featured places in this guide
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {related.map((dest) => (
                  <button
                    key={dest.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenDestination(dest);
                    }}
                    className="flex flex-col rounded-[12px] border border-light-outline-variant overflow-hidden text-left hover:border-light-primary transition-colors"
                  >
                    <div className="aspect-[4/3] w-full">
                      <SafeImage src={dest.image} alt={dest.imageAlt} className="w-full h-full object-cover" />
                    </div>
                    <span className="p-2 font-headline text-[13px] font-bold text-light-on-surface truncate">
                      {dest.shortName}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------------- Trip Planner Full Modal ---------------- */
interface PlannerModalProps {
  open: boolean;
  startLocation: string;
  days: number;
  interest: string;
  customStops: string[];
  onClose: () => void;
  onStartLocationChange: (v: string) => void;
  onDaysChange: (v: number) => void;
  onInterestChange: (v: string) => void;
  onRemoveCustomStop: (name: string) => void;
  onSaveTrip: (trip: SavedTrip) => void;
}

export function PlannerModal({
  open,
  startLocation,
  days,
  interest,
  customStops,
  onClose,
  onStartLocationChange,
  onDaysChange,
  onInterestChange,
  onRemoveCustomStop,
  onSaveTrip,
}: PlannerModalProps) {
  if (!open) return null;
  const itinerary = buildItinerary(startLocation, days, interest);
  const allStopNames = Array.from(new Set([...itinerary.stops.map((s) => s.name), ...customStops]));

  const handleSave = () => {
    onSaveTrip({
      id: `trip-${Date.now()}`,
      title: itinerary.title,
      startLocation: startLocation.trim() || 'Colombo',
      days,
      interest,
      stops: allStopNames,
      createdAt: new Date().toLocaleDateString(),
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-dark-charcoal/60 backdrop-blur-[2px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="planner-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-pure-white rounded-[24px] shadow-2xl border border-light-outline-variant p-6 flex flex-col gap-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="font-label text-[12px] font-semibold uppercase tracking-[0.06em] text-light-primary">
              Custom Itinerary Builder
            </span>
            <h2 id="planner-modal-title" className="font-headline text-[24px] font-bold text-light-on-surface mt-0.5">
              {itinerary.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close trip planner"
            className="w-9 h-9 rounded-full bg-light-surface-container flex items-center justify-center"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <label className="flex flex-col gap-1">
            <span className="font-label text-[12px] font-semibold text-light-on-surface-variant">Start</span>
            <input
              type="text"
              value={startLocation}
              onChange={(e) => onStartLocationChange(e.target.value)}
              className="rounded-[10px] border border-light-outline-variant px-3 py-2 font-body text-[14px]"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="font-label text-[12px] font-semibold text-light-on-surface-variant">Duration</span>
            <select
              value={days}
              onChange={(e) => onDaysChange(Number(e.target.value))}
              className="rounded-[10px] border border-light-outline-variant px-3 py-2 font-body text-[14px]"
            >
              <option value={5}>5 Days</option>
              <option value={7}>7 Days</option>
              <option value={10}>10 Days</option>
              <option value={14}>14 Days</option>
            </select>
          </label>
          <label className="flex flex-col gap-1">
            <span className="font-label text-[12px] font-semibold text-light-on-surface-variant">Focus</span>
            <select
              value={interest}
              onChange={(e) => onInterestChange(e.target.value)}
              className="rounded-[10px] border border-light-outline-variant px-3 py-2 font-body text-[14px]"
            >
              <option value="Tea Country & Coast">Tea Country &amp; Coast</option>
              <option value="Wildlife & Heritage">Wildlife &amp; Heritage</option>
              <option value="Hidden Waterfalls">Hidden Waterfalls</option>
            </select>
          </label>
        </div>

        <div className="rounded-[14px] bg-light-surface-container p-4 flex flex-col gap-3">
          <p className="font-label text-[12px] font-semibold uppercase tracking-[0.06em] text-light-primary">
            Route Breakdown
          </p>
          {itinerary.legs.map((leg) => (
            <div key={leg.dayLabel} className="flex items-start justify-between gap-4 pb-3 border-b border-light-outline-variant last:border-b-0 last:pb-0">
              <div>
                <p className="font-headline text-[15px] font-bold text-light-on-surface">
                  {leg.dayLabel}: {leg.title}
                </p>
                <p className="font-body text-[13px] text-light-on-surface-variant">{leg.note}</p>
              </div>
              <span className="font-label text-[12px] font-semibold text-light-primary whitespace-nowrap shrink-0 tabular-nums">
                {leg.nights}
              </span>
            </div>
          ))}
        </div>

        {customStops.length > 0 && (
          <div>
            <p className="font-label text-[12px] font-semibold uppercase tracking-[0.06em] text-light-primary mb-2">
              Your Added Stops
            </p>
            <div className="flex flex-wrap gap-2">
              {customStops.map((stop) => (
                <button
                  key={stop}
                  type="button"
                  onClick={() => onRemoveCustomStop(stop)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-mist-green text-deep-jungle-green font-label text-[12px] font-semibold"
                >
                  <span>{stop}</span>
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-full border border-light-outline-variant font-label text-[14px] font-semibold text-dark-charcoal hover:bg-light-surface-container"
          >
            Close
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-[14px] font-semibold hover:bg-deep-jungle-green transition-colors"
          >
            <Bookmark className="w-4 h-4" aria-hidden="true" />
            <span>Save Itinerary</span>
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Share Community Photo Modal ---------------- */
interface SharePhotoModalProps {
  open: boolean;
  onClose: () => void;
  onAddPhoto: (photo: CommunityPhoto) => void;
}

const PRESET_GALLERY_CHOICES = [
  { label: 'Sigiriya Dawn', url: IMAGES.heroSigiriya },
  { label: 'Ella Highland Train', url: IMAGES.heroEllaTrain },
  { label: 'Mirissa Coastline', url: IMAGES.destMirissaCoconut },
  { label: 'Galle Lighthouse', url: IMAGES.destGalleFort },
];

export function SharePhotoModal({ open, onClose, onAddPhoto }: SharePhotoModalProps) {
  const [location, setLocation] = useState('');
  const [author, setAuthor] = useState('');
  const [caption, setCaption] = useState('');
  const [selectedImage, setSelectedImage] = useState(PRESET_GALLERY_CHOICES[0].url);
  const [error, setError] = useState('');

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!location.trim() || !caption.trim()) {
      setError('Please enter both a location and a short caption.');
      return;
    }
    onAddPhoto({
      id: `user-${Date.now()}`,
      image: selectedImage,
      alt: `Traveller photo from ${location.trim()}`,
      location: location.trim(),
      author: author.trim() ? (author.trim().startsWith('@') ? author.trim() : `@${author.trim()}`) : '@traveller',
      caption: caption.trim(),
    });
    setLocation('');
    setAuthor('');
    setCaption('');
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-dark-charcoal/60 backdrop-blur-[2px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-modal-title"
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-pure-white rounded-[24px] shadow-2xl border border-light-outline-variant p-6 flex flex-col gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h2 id="share-modal-title" className="font-headline text-[20px] font-bold text-light-on-surface">
            Share your experience
          </h2>
          <button type="button" onClick={onClose} aria-label="Close modal" className="w-9 h-9 rounded-full bg-light-surface-container flex items-center justify-center">
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-4 gap-2">
          {PRESET_GALLERY_CHOICES.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => setSelectedImage(preset.url)}
              className={`aspect-square rounded-[10px] overflow-hidden border-2 transition-colors ${
                selectedImage === preset.url ? 'border-light-primary' : 'border-transparent'
              }`}
              aria-label={`Choose ${preset.label}`}
            >
              <SafeImage src={preset.url} alt={preset.label} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>

        <label className="flex flex-col gap-1">
          <span className="font-label text-[12px] font-semibold text-light-on-surface">Location</span>
          <input
            type="text"
            value={location}
            onChange={(e) => {
              setLocation(e.target.value);
              setError('');
            }}
            placeholder="e.g. Haputale, Badulla"
            className="rounded-[10px] border border-light-outline-variant px-3.5 py-2 font-body text-[14px]"
          />
        </label>

        <label className="flex flex-col gap-1">
          <span className="font-label text-[12px] font-semibold text-light-on-surface">Your handle (optional)</span>
          <input
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="@yourname"
            className="rounded-[10px] border border-light-outline-variant px-3.5 py-2 font-body text-[14px]"
          />
        </label>

        <label className="flex flex-col gap-1">
          <span className="font-label text-[12px] font-semibold text-light-on-surface">Caption</span>
          <textarea
            rows={2}
            value={caption}
            onChange={(e) => {
              setCaption(e.target.value);
              setError('');
            }}
            placeholder="Share a memory from this place..."
            className="rounded-[10px] border border-light-outline-variant px-3.5 py-2 font-body text-[14px] resize-none"
          />
        </label>

        {error && <p className="text-[13px] text-red-700 font-body">{error}</p>}

        <button
          type="submit"
          className="w-full py-3 rounded-full bg-light-primary text-light-on-primary font-label text-[14px] font-semibold hover:bg-deep-jungle-green transition-colors"
        >
          Add to Gallery
        </button>
      </form>
    </div>
  );
}

/* ---------------- Mobile Filter Bottom Sheet ---------------- */
interface MobileFilterSheetProps {
  open: boolean;
  selectedProvince: string;
  selectedCategory: CategoryId | '';
  onClose: () => void;
  onApply: (province: string, category: CategoryId | '') => void;
}

export function MobileFilterSheet({
  open,
  selectedProvince,
  selectedCategory,
  onClose,
  onApply,
}: MobileFilterSheetProps) {
  const [province, setProvince] = useState(selectedProvince);
  const [category, setCategory] = useState<CategoryId | ''>(selectedCategory);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-dark-charcoal/50 flex items-end md:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Filter destinations"
      onClick={onClose}
    >
      <div
        className="w-full bg-pure-white rounded-t-[24px] p-6 flex flex-col gap-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h3 className="font-headline text-[20px] font-bold text-light-on-surface">
            Filter destinations
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close filters"
            className="w-9 h-9 rounded-full bg-light-surface-container flex items-center justify-center"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-col gap-4">
          <label className="flex flex-col gap-1">
            <span className="font-label text-[13px] font-semibold text-light-on-surface">Province</span>
            <select
              value={province}
              onChange={(e) => setProvince(e.target.value)}
              className="rounded-[12px] border border-light-outline-variant px-4 py-2.5 font-body text-[15px]"
            >
              <option value="">All 9 Provinces</option>
              {PROVINCES.map((prov) => (
                <option key={prov.id} value={prov.name}>
                  {prov.name}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-label text-[13px] font-semibold text-light-on-surface">Category</span>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as CategoryId | '')}
              className="rounded-[12px] border border-light-outline-variant px-4 py-2.5 font-body text-[15px]"
            >
              <option value="">All categories</option>
              <option value="Beaches">Beaches</option>
              <option value="Mountains">Mountains</option>
              <option value="Waterfalls">Waterfalls</option>
              <option value="Wildlife">Wildlife</option>
              <option value="Heritage">Heritage</option>
              <option value="Hiking">Hiking</option>
              <option value="Religious Places">Religious Places</option>
              <option value="Hidden Gems">Hidden Gems</option>
            </select>
          </label>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                setProvince('');
                setCategory('');
                onApply('', '');
                onClose();
              }}
              className="flex-1 py-3 rounded-full border border-light-outline-variant font-label text-[14px] font-semibold text-dark-charcoal"
            >
              Reset
            </button>
            <button
              type="button"
              onClick={() => {
                onApply(province, category);
                onClose();
              }}
              className="flex-1 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-[14px] font-semibold"
            >
              Apply Filters
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
