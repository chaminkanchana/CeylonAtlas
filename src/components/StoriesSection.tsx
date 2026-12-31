import { ArrowRight } from 'lucide-react';
import { TRAVEL_STORIES, UI_COPY } from '../data/atlasData';
import type { Language, TravelStory } from '../types/atlas';
import { SafeImage } from './SafeImage';

interface StoriesSectionProps {
  language: Language;
  onOpenStory: (story: TravelStory) => void;
}

export function StoriesSection({ language, onOpenStory }: StoriesSectionProps) {
  const copy = UI_COPY[language];

  return (
    <section id="travel-guides" className="py-10 md:py-[88px] bg-light-surface">
      <div className="max-w-[1280px] mx-auto px-4 md:px-6">
        <h2 className="font-headline text-[24px] md:text-[40px] font-bold leading-tight tracking-[-0.02em] text-light-on-surface mb-6 md:mb-8">
          {copy.storiesHeading}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {TRAVEL_STORIES.map((story) => (
            <article
              key={story.id}
              onClick={() => onOpenStory(story)}
              className="group bg-light-surface-container-low rounded-[16px] border border-light-outline-variant overflow-hidden flex flex-col h-full cursor-pointer hover:shadow-md transition-shadow"
            >
              <div className="aspect-[16/10] overflow-hidden bg-light-surface-container">
                <SafeImage
                  src={story.image}
                  alt={story.alt}
                  fallbackTitle={story.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex flex-col justify-between flex-1 gap-4">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2 text-[12px]">
                    <span className="font-label font-semibold uppercase tracking-[0.06em] text-light-primary">
                      {story.category}
                    </span>
                    <span className="font-body text-light-on-surface-variant">
                      {story.readTime}
                    </span>
                  </div>
                  <h3 className="font-headline text-[20px] font-bold leading-[26px] tracking-[-0.01em] text-light-on-surface group-hover:text-light-primary transition-colors">
                    {story.title}
                  </h3>
                  <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant text-pretty">
                    {story.excerpt}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 font-label text-[13px] font-semibold text-light-primary group-hover:text-deep-jungle-green transition-colors">
                  <span>Read More</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
