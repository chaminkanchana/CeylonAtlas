import { Camera } from 'lucide-react';
import { UI_COPY } from '../data/atlasData';
import type { CommunityPhoto, Language } from '../types/atlas';
import { SafeImage } from './SafeImage';

interface CommunitySectionProps {
  language: Language;
  photos: CommunityPhoto[];
  onOpenShareModal: () => void;
}

export function CommunitySection({
  language,
  photos,
  onOpenShareModal,
}: CommunitySectionProps) {
  const copy = UI_COPY[language];

  return (
    <section className="py-10 md:py-16 bg-light-surface border-t border-light-outline-variant">
      <div className="max-w-[1280px] mx-auto px-4 md:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <h2 className="font-headline text-[24px] md:text-[40px] font-bold leading-tight tracking-[-0.02em] text-light-on-surface">
            {copy.communityHeading}
          </h2>
          <button
            type="button"
            onClick={onOpenShareModal}
            className="self-start sm:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-[13px] font-semibold text-light-on-surface hover:bg-light-surface-container transition-colors whitespace-nowrap"
          >
            <Camera className="w-4 h-4 text-light-primary" aria-hidden="true" />
            <span>Share Your Experience</span>
          </button>
        </div>

        <div className="flex gap-3 md:gap-4 overflow-x-auto no-scrollbar pb-1">
          {photos.map((photo) => (
            <figure
              key={photo.id}
              className="group relative shrink-0 w-52 md:w-56 h-64 md:h-72 rounded-[16px] overflow-hidden bg-light-surface-container"
            >
              <SafeImage
                src={photo.image}
                alt={photo.alt}
                fallbackTitle={photo.location}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-dark-charcoal/85 via-dark-charcoal/40 to-transparent text-pure-white opacity-95 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-200">
                <p className="font-headline text-[13px] font-bold leading-tight">{photo.location}</p>
                <p className="font-body text-[11px] text-pure-white/85 mt-0.5 line-clamp-2">
                  {photo.caption}
                </p>
                <p className="font-label text-[11px] text-leaf-sage mt-1">{photo.author}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
