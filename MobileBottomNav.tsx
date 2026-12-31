import { Compass, Heart, Home, Map as MapIcon, User } from 'lucide-react';

interface MobileBottomNavProps {
  activeTab: 'home' | 'explore' | 'map' | 'saved' | 'planner';
  savedCount: number;
  onSelectTab: (tab: 'home' | 'explore' | 'map' | 'saved' | 'planner') => void;
}

export function MobileBottomNav({ activeTab, savedCount, onSelectTab }: MobileBottomNavProps) {
  return (
    <nav
      aria-label="Mobile navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-pure-white border-t border-light-outline-variant h-16 px-2 grid grid-cols-5 items-center"
    >
      <button
        type="button"
        onClick={() => onSelectTab('home')}
        className={`flex flex-col items-center justify-center gap-0.5 min-h-[44px] transition-colors ${
          activeTab === 'home' ? 'text-light-primary' : 'text-light-on-surface-variant'
        }`}
      >
        <Home className="w-5 h-5" fill={activeTab === 'home' ? 'currentColor' : 'none'} aria-hidden="true" />
        <span className="font-label text-[11px] font-semibold">Home</span>
      </button>

      <button
        type="button"
        onClick={() => onSelectTab('explore')}
        className={`flex flex-col items-center justify-center gap-0.5 min-h-[44px] transition-colors ${
          activeTab === 'explore' ? 'text-light-primary' : 'text-light-on-surface-variant'
        }`}
      >
        <Compass className="w-5 h-5" aria-hidden="true" />
        <span className="font-label text-[11px] font-semibold">Explore</span>
      </button>

      <button
        type="button"
        onClick={() => onSelectTab('map')}
        className={`flex flex-col items-center justify-center gap-0.5 min-h-[44px] transition-colors ${
          activeTab === 'map' ? 'text-light-primary' : 'text-light-on-surface-variant'
        }`}
      >
        <MapIcon className="w-5 h-5" aria-hidden="true" />
        <span className="font-label text-[11px] font-semibold">Map</span>
      </button>

      <button
        type="button"
        onClick={() => onSelectTab('saved')}
        className={`relative flex flex-col items-center justify-center gap-0.5 min-h-[44px] transition-colors ${
          activeTab === 'saved' ? 'text-light-primary' : 'text-light-on-surface-variant'
        }`}
      >
        <div className="relative">
          <Heart className="w-5 h-5" fill={activeTab === 'saved' ? '#FF7849' : 'none'} stroke={activeTab === 'saved' ? '#FF7849' : 'currentColor'} aria-hidden="true" />
          {savedCount > 0 && (
            <span className="absolute -top-1 -right-2 inline-flex items-center justify-center min-w-4 h-4 px-1 rounded-full bg-sunset-orange text-dark-charcoal text-[10px] font-bold tabular-nums leading-none">
              {savedCount}
            </span>
          )}
        </div>
        <span className="font-label text-[11px] font-semibold">Saved</span>
      </button>

      <button
        type="button"
        onClick={() => onSelectTab('planner')}
        className={`flex flex-col items-center justify-center gap-0.5 min-h-[44px] transition-colors ${
          activeTab === 'planner' ? 'text-light-primary' : 'text-light-on-surface-variant'
        }`}
      >
        <User className="w-5 h-5" aria-hidden="true" />
        <span className="font-label text-[11px] font-semibold">Trips</span>
      </button>
    </nav>
  );
}
