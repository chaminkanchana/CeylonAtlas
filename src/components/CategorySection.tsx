import { CATEGORIES, UI_COPY } from '../data/atlasData';
import type { CategoryId, Language } from '../types/atlas';
import { CategoryIcon } from './CategoryIcon';

interface CategorySectionProps {
  language: Language;
  activeCategory: CategoryId | '';
  onSelectCategory: (cat: CategoryId | '') => void;
}

export function CategorySection({
  language,
  activeCategory,
  onSelectCategory,
}: CategorySectionProps) {
  const copy = UI_COPY[language];

  const handleToggle = (id: CategoryId) => {
    onSelectCategory(activeCategory === id ? '' : id);
  };

  return (
    <section
      id="categories"
      className="py-8 md:py-16 bg-light-surface border-b border-light-outline-variant"
    >
      <div className="max-w-[1280px] mx-auto md:px-6">
        <div className="flex items-end justify-between mb-4 md:mb-6 px-4 md:px-0">
          <h2 className="font-headline text-[20px] md:text-[28px] font-bold leading-tight tracking-[-0.015em] text-light-on-surface">
            {copy.catHeading}
          </h2>
          {activeCategory && (
            <button
              type="button"
              onClick={() => onSelectCategory('')}
              className="font-label text-[13px] font-semibold text-light-primary hover:text-deep-jungle-green transition-colors whitespace-nowrap"
            >
              Show all
            </button>
          )}
        </div>

        {/* Desktop 10-column Category Grid */}
        <div className="hidden md:grid grid-cols-5 lg:grid-cols-10 gap-3">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleToggle(cat.id)}
                className={`group flex flex-col items-center gap-2 p-3 rounded-[14px] transition-colors duration-150 cursor-pointer border ${
                  isActive
                    ? 'bg-light-primary-container border-light-primary text-light-on-primary-container'
                    : 'bg-light-surface-container border-transparent hover:bg-light-primary-container text-light-on-surface'
                }`}
              >
                <div
                  className={`w-11 h-11 rounded-full flex items-center justify-center border transition-colors ${
                    isActive
                      ? 'bg-light-primary border-light-primary text-pure-white'
                      : 'bg-pure-white border-light-outline-variant text-light-primary group-hover:border-light-primary'
                  }`}
                >
                  <CategoryIcon category={cat.id} className="w-5 h-5" />
                </div>
                <span className="font-label text-[12px] font-semibold text-center leading-tight whitespace-nowrap">
                  {cat.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Mobile Horizontally Scrollable Chips */}
        <div className="md:hidden flex gap-2 overflow-x-auto no-scrollbar px-4">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleToggle(cat.id)}
                className={`shrink-0 inline-flex items-center gap-1.5 px-4 py-2 min-h-[38px] rounded-full font-label text-[12px] font-semibold transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-light-primary text-light-on-primary border border-light-primary'
                    : 'bg-light-surface-container border border-light-outline-variant text-light-on-surface'
                }`}
              >
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
