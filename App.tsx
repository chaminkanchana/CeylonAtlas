import { useEffect, useMemo, useState } from 'react';
import { CategorySection } from './components/CategorySection';
import { CollectionsSection } from './components/CollectionsSection';
import { CommunitySection } from './components/CommunitySection';
import { DestinationsSection } from './components/DestinationsSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HiddenGemsSection } from './components/HiddenGemsSection';
import { InteractiveMapSection } from './components/InteractiveMapSection';
import { MobileBottomNav } from './components/MobileBottomNav';
import {
  DestinationModal,
  MobileFilterSheet,
  PlannerModal,
  SavedDrawer,
  SharePhotoModal,
  StoryModal,
} from './components/Modals';
import { NewsletterSection } from './components/NewsletterSection';
import { ProvincesSection } from './components/ProvincesSection';
import { StoriesSection } from './components/StoriesSection';
import { TripPlannerSection } from './components/TripPlannerSection';
import { DESTINATIONS, INITIAL_COMMUNITY_PHOTOS } from './data/atlasData';
import type {
  CategoryId,
  CommunityPhoto,
  Destination,
  Language,
  SavedTrip,
  TravelStory,
} from './types/atlas';

function readLocalStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [language, setLanguage] = useState<Language>(() =>
    readLocalStorage<Language>('ceylonatlas_lang', 'en')
  );
  const [savedIds, setSavedIds] = useState<string[]>(() =>
    readLocalStorage<string[]>('ceylonatlas_saved', ['sigiriya', 'galle-fort'])
  );
  const [savedTrips, setSavedTrips] = useState<SavedTrip[]>(() =>
    readLocalStorage<SavedTrip[]>('ceylonatlas_trips', [])
  );
  const [communityPhotos, setCommunityPhotos] = useState<CommunityPhoto[]>(() =>
    readLocalStorage<CommunityPhoto[]>('ceylonatlas_community', INITIAL_COMMUNITY_PHOTOS)
  );

  // Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<CategoryId | ''>('');
  const [activeDistrict, setActiveDistrict] = useState('');
  const [activeProvince, setActiveProvince] = useState('');
  const [activeCollection, setActiveCollection] = useState('');
  const [showAllDestinations, setShowAllDestinations] = useState(false);

  // Trip planner state
  const [startLocation, setStartLocation] = useState('Colombo');
  const [days, setDays] = useState(7);
  const [interest, setInterest] = useState('Tea Country & Coast');
  const [customStops, setCustomStops] = useState<string[]>([]);

  // Modal / Drawer state
  const [selectedDestination, setSelectedDestination] = useState<Destination | null>(null);
  const [selectedStory, setSelectedStory] = useState<TravelStory | null>(null);
  const [savedDrawerOpen, setSavedDrawerOpen] = useState(false);
  const [plannerModalOpen, setPlannerModalOpen] = useState(false);
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [mobileTab, setMobileTab] = useState<'home' | 'explore' | 'map' | 'saved' | 'planner'>('home');
  const [toast, setToast] = useState<string | null>(null);

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('ceylonatlas_lang', JSON.stringify(language));
    } catch { /* ignore */ }
  }, [language]);

  useEffect(() => {
    try {
      localStorage.setItem('ceylonatlas_saved', JSON.stringify(savedIds));
    } catch { /* ignore */ }
  }, [savedIds]);

  useEffect(() => {
    try {
      localStorage.setItem('ceylonatlas_trips', JSON.stringify(savedTrips));
    } catch { /* ignore */ }
  }, [savedTrips]);

  useEffect(() => {
    try {
      localStorage.setItem('ceylonatlas_community', JSON.stringify(communityPhotos));
    } catch { /* ignore */ }
  }, [communityPhotos]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3000);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const filteredDestinations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DESTINATIONS.filter((d) => {
      const matchesQuery =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.shortName.toLowerCase().includes(q) ||
        d.district.toLowerCase().includes(q) ||
        d.province.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q) ||
        d.description.toLowerCase().includes(q);
      const matchesCat =
        !activeCategory ||
        d.category === activeCategory ||
        d.secondaryCategories.includes(activeCategory);
      const matchesDist = !activeDistrict || d.district === activeDistrict;
      const matchesProv = !activeProvince || d.province === activeProvince;
      const matchesCol = !activeCollection || d.collections.includes(activeCollection);
      return matchesQuery && matchesCat && matchesDist && matchesProv && matchesCol;
    });
  }, [searchQuery, activeCategory, activeDistrict, activeProvince, activeCollection]);

  const handleToggleSave = (id: string) => {
    setSavedIds((prev) => {
      const exists = prev.includes(id);
      const dest = DESTINATIONS.find((d) => d.id === id);
      if (exists) {
        if (dest) showToast(`Removed ${dest.shortName} from saved places.`);
        return prev.filter((item) => item !== id);
      }
      if (dest) showToast(`Saved ${dest.shortName} to your list.`);
      return [...prev, id];
    });
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setActiveCategory('');
    setActiveDistrict('');
    setActiveProvince('');
    setActiveCollection('');
    setShowAllDestinations(false);
  };

  const handleQuickTerm = (term: string) => {
    handleClearFilters();
    setSearchQuery(term);
    scrollToSection('destinations');
  };

  const handleAddToTrip = (dest: Destination) => {
    setCustomStops((prev) => (prev.includes(dest.shortName) ? prev : [...prev, dest.shortName]));
    setSelectedDestination(null);
    setPlannerModalOpen(true);
    showToast(`Added ${dest.shortName} to your itinerary.`);
  };

  const handleSaveTrip = (trip: SavedTrip) => {
    setSavedTrips((prev) => [trip, ...prev]);
    showToast(`Saved "${trip.title}" (${trip.days} days).`);
  };

  const handleAddCommunityPhoto = (photo: CommunityPhoto) => {
    setCommunityPhotos((prev) => [photo, ...prev]);
    showToast('Your photo has been added to the traveller gallery.');
  };

  const handleMobileTab = (tab: 'home' | 'explore' | 'map' | 'saved' | 'planner') => {
    setMobileTab(tab);
    if (tab === 'home') scrollToSection('top');
    if (tab === 'explore') scrollToSection('destinations');
    if (tab === 'map') scrollToSection('explore-map');
    if (tab === 'saved') setSavedDrawerOpen(true);
    if (tab === 'planner') setPlannerModalOpen(true);
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Header
        language={language}
        onLanguageChange={setLanguage}
        savedCount={savedIds.length}
        onOpenSaved={() => setSavedDrawerOpen(true)}
        onOpenMobileFilters={() => setMobileFiltersOpen(true)}
      />

      <HeroSection
        language={language}
        searchQuery={searchQuery}
        selectedCategory={activeCategory}
        selectedDistrict={activeDistrict}
        onSearchQueryChange={setSearchQuery}
        onCategoryChange={setActiveCategory}
        onDistrictChange={setActiveDistrict}
        onSearchSubmit={() => scrollToSection('destinations')}
        onQuickTrendingClick={handleQuickTerm}
        onInspectHeroDestination={(destId) => {
          const found = DESTINATIONS.find((d) => d.id === destId);
          if (found) setSelectedDestination(found);
        }}
      />

      <main className="flex-1">
        <CategorySection
          language={language}
          activeCategory={activeCategory}
          onSelectCategory={(cat) => {
            setActiveCategory(cat);
            setActiveCollection('');
            if (cat) scrollToSection('destinations');
          }}
        />

        <DestinationsSection
          language={language}
          destinations={filteredDestinations}
          savedIds={savedIds}
          activeCategory={activeCategory}
          activeDistrict={activeDistrict}
          activeProvince={activeProvince}
          activeCollection={activeCollection}
          searchQuery={searchQuery}
          showAll={showAllDestinations}
          onToggleShowAll={() => setShowAllDestinations((prev) => !prev)}
          onClearFilters={handleClearFilters}
          onToggleSave={handleToggleSave}
          onOpenDestination={setSelectedDestination}
        />

        <InteractiveMapSection
          language={language}
          onExploreDistrict={(districtName) => {
            setActiveDistrict(districtName);
            setActiveProvince('');
            setActiveCollection('');
            scrollToSection('destinations');
          }}
          onOpenDestination={setSelectedDestination}
        />

        <HiddenGemsSection language={language} onOpenDestination={setSelectedDestination} />

        <ProvincesSection
          language={language}
          onSelectProvince={(provinceName) => {
            setActiveProvince(provinceName);
            setActiveDistrict('');
            setActiveCollection('');
            scrollToSection('destinations');
          }}
        />

        <TripPlannerSection
          language={language}
          startLocation={startLocation}
          days={days}
          interest={interest}
          onStartLocationChange={setStartLocation}
          onDaysChange={setDays}
          onInterestChange={setInterest}
          onOpenFullPlanner={() => setPlannerModalOpen(true)}
        />

        <CollectionsSection
          language={language}
          onSelectCollection={(col) => {
            handleClearFilters();
            setActiveCollection(col);
            scrollToSection('destinations');
          }}
        />

        <StoriesSection language={language} onOpenStory={setSelectedStory} />

        <CommunitySection
          language={language}
          photos={communityPhotos}
          onOpenShareModal={() => setShareModalOpen(true)}
        />

        <NewsletterSection language={language} />
      </main>

      <Footer
        language={language}
        onLanguageChange={setLanguage}
        onQuickDestination={handleQuickTerm}
        onShowToast={showToast}
      />

      <MobileBottomNav
        activeTab={mobileTab}
        savedCount={savedIds.length}
        onSelectTab={handleMobileTab}
      />

      {/* Interactive Modals & Drawers */}
      <DestinationModal
        destination={selectedDestination}
        isSaved={selectedDestination ? savedIds.includes(selectedDestination.id) : false}
        onClose={() => setSelectedDestination(null)}
        onToggleSave={handleToggleSave}
        onAddToTrip={handleAddToTrip}
      />

      <SavedDrawer
        open={savedDrawerOpen}
        savedIds={savedIds}
        savedTrips={savedTrips}
        onClose={() => setSavedDrawerOpen(false)}
        onRemoveSaved={handleToggleSave}
        onOpenDestination={setSelectedDestination}
        onDeleteTrip={(id) => {
          setSavedTrips((prev) => prev.filter((t) => t.id !== id));
          showToast('Saved itinerary removed.');
        }}
      />

      <StoryModal
        story={selectedStory}
        onClose={() => setSelectedStory(null)}
        onOpenDestination={setSelectedDestination}
      />

      <PlannerModal
        open={plannerModalOpen}
        startLocation={startLocation}
        days={days}
        interest={interest}
        customStops={customStops}
        onClose={() => setPlannerModalOpen(false)}
        onStartLocationChange={setStartLocation}
        onDaysChange={setDays}
        onInterestChange={setInterest}
        onRemoveCustomStop={(name) => setCustomStops((prev) => prev.filter((s) => s !== name))}
        onSaveTrip={handleSaveTrip}
      />

      <SharePhotoModal
        open={shareModalOpen}
        onClose={() => setShareModalOpen(false)}
        onAddPhoto={handleAddCommunityPhoto}
      />

      {mobileFiltersOpen && (
        <MobileFilterSheet
          open={mobileFiltersOpen}
          selectedProvince={activeProvince}
          selectedCategory={activeCategory}
          onClose={() => setMobileFiltersOpen(false)}
          onApply={(prov, cat) => {
            setActiveProvince(prov);
            setActiveCategory(cat);
            setActiveDistrict('');
            setActiveCollection('');
            scrollToSection('destinations');
          }}
        />
      )}

      {/* Quiet Toast Feedback */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-full bg-dark-charcoal text-pure-white font-label text-[13px] font-semibold shadow-lg whitespace-nowrap max-w-[92vw] truncate"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
