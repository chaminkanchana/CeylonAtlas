import { ArrowUp, Camera, Globe, PlayCircle } from 'lucide-react';
import type { Language } from '../types/atlas';
import { Logo } from './Logo';

interface FooterProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onQuickDestination: (term: string) => void;
  onShowToast: (msg: string) => void;
}

export function Footer({
  language,
  onLanguageChange,
  onQuickDestination,
  onShowToast,
}: FooterProps) {
  return (
    <footer className="bg-deep-jungle-green text-pure-white pt-14 pb-24 md:pb-8">
      <div className="max-w-[1280px] mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-8 pb-12 border-b border-pure-white/15">
          <div className="col-span-2 md:col-span-4 flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <Logo strokeColor="currentColor" sizeClass="w-7 h-7" />
              <span className="font-headline text-[20px] font-bold">CeylonAtlas</span>
            </div>
            <p className="font-body text-[13px] leading-[20px] text-pure-white/80 max-w-xs">
              Every corner of Sri Lanka, in one place. Curated destinations, district maps, and local travel guides.
            </p>
            <div className="flex items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() => onShowToast('Follow @ceylonatlas on Instagram for daily island photography.')}
                aria-label="Instagram"
                className="text-pure-white/80 hover:text-pure-white transition-colors"
              >
                <Camera className="w-[18px] h-[18px]" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onShowToast('Scenic Sri Lankan rail & coast films coming soon.')}
                aria-label="YouTube"
                className="text-pure-white/80 hover:text-pure-white transition-colors"
              >
                <PlayCircle className="w-[18px] h-[18px]" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => {
                  if (navigator.clipboard) {
                    navigator.clipboard.writeText(window.location.href).catch(() => {});
                  }
                  onShowToast('CeylonAtlas link copied to clipboard.');
                }}
                aria-label="Share CeylonAtlas"
                className="text-pure-white/80 hover:text-pure-white transition-colors"
              >
                <Globe className="w-[18px] h-[18px]" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="md:col-span-2 flex flex-col gap-2">
            <h3 className="font-label text-[13px] font-semibold text-leaf-sage mb-1">Explore</h3>
            <a href="#destinations" className="font-body text-[13px] text-pure-white/80 hover:text-pure-white">Destinations</a>
            <a href="#explore-map" className="font-body text-[13px] text-pure-white/80 hover:text-pure-white">Interactive Map</a>
            <a href="#trip-planner" className="font-body text-[13px] text-pure-white/80 hover:text-pure-white">Trip Planner</a>
            <a href="#travel-guides" className="font-body text-[13px] text-pure-white/80 hover:text-pure-white">Travel Guides</a>
          </div>

          <div className="md:col-span-2 flex flex-col gap-2">
            <h3 className="font-label text-[13px] font-semibold text-leaf-sage mb-1">Popular</h3>
            <button type="button" onClick={() => onQuickDestination('Sigiriya')} className="text-left font-body text-[13px] text-pure-white/80 hover:text-pure-white">Sigiriya</button>
            <button type="button" onClick={() => onQuickDestination('Ella')} className="text-left font-body text-[13px] text-pure-white/80 hover:text-pure-white">Ella &amp; Nine Arches</button>
            <button type="button" onClick={() => onQuickDestination('Galle')} className="text-left font-body text-[13px] text-pure-white/80 hover:text-pure-white">Galle Dutch Fort</button>
            <button type="button" onClick={() => onQuickDestination('Yala')} className="text-left font-body text-[13px] text-pure-white/80 hover:text-pure-white">Yala National Park</button>
          </div>

          <div className="md:col-span-2 flex flex-col gap-2">
            <h3 className="font-label text-[13px] font-semibold text-leaf-sage mb-1">Company</h3>
            <button type="button" onClick={() => onShowToast('CeylonAtlas is a curated island travel atlas celebrating all 25 districts.')} className="text-left font-body text-[13px] text-pure-white/80 hover:text-pure-white">About Us</button>
            <button type="button" onClick={() => onShowToast('Reach our editors at hello@ceylonatlas.lk')} className="text-left font-body text-[13px] text-pure-white/80 hover:text-pure-white">Contact Us</button>
            <button type="button" onClick={() => onShowToast('Saved places and itineraries are stored privately on your device.')} className="text-left font-body text-[13px] text-pure-white/80 hover:text-pure-white">Privacy Policy</button>
            <button type="button" onClick={() => onShowToast('Standard travel guide terms apply. Verify seasonal park access locally.')} className="text-left font-body text-[13px] text-pure-white/80 hover:text-pure-white">Terms and Conditions</button>
          </div>

          <div className="col-span-2 md:col-span-2 flex flex-row md:flex-col gap-4 items-center md:items-end justify-between md:justify-start">
            <select
              aria-label="Footer language selector"
              value={language}
              onChange={(e) => onLanguageChange(e.target.value as Language)}
              className="rounded-full bg-pure-white/10 border border-pure-white/25 text-pure-white font-label text-[12px] font-semibold px-3.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-leaf-sage cursor-pointer"
            >
              <option value="en" className="text-dark-charcoal bg-pure-white">English</option>
              <option value="si" className="text-dark-charcoal bg-pure-white">සිංහල</option>
              <option value="ta" className="text-dark-charcoal bg-pure-white">தமிழ்</option>
            </select>
            <a
              href="#top"
              className="inline-flex items-center gap-1 font-label text-[12px] font-semibold text-leaf-sage hover:text-pure-white whitespace-nowrap"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-pure-white/75 font-body text-[13px]">
          <span>Made with love in Sri Lanka.</span>
          <span>© 2027 CeylonAtlas. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
