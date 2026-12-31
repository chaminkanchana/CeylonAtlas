import { COLLECTIONS, UI_COPY } from '../data/atlasData';
import type { Language } from '../types/atlas';
import { SafeImage } from './SafeImage';

interface CollectionsSectionProps {
  language: Language;
  onSelectCollection: (collectionTitle: string) => void;
}

export function CollectionsSection({ language, onSelectCollection }: CollectionsSectionProps) {
  const copy = UI_COPY[language];

  return (
    <section className="hidden md:block py-16 bg-warm-sand">
      <div className="max-w-[1280px] mx-auto px-6">
        <h2 className="font-headline text-[40px] font-bold leading-tight tracking-[-0.02em] text-light-on-surface mb-8">
          {copy.escapesHeading}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {COLLECTIONS.map((col) => (
            <button
              key={col.id}
              type="button"
              onClick={() => onSelectCollection(col.title)}
              className="group relative rounded-[16px] overflow-hidden aspect-[16/10] flex items-end p-4 text-left cursor-pointer"
            >
              <SafeImage
                src={col.image}
                alt={col.alt}
                fallbackTitle={col.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-charcoal/80 via-dark-charcoal/20 to-transparent" />
              <span className="relative z-10 font-headline text-[18px] font-bold text-pure-white">
                {col.title}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
