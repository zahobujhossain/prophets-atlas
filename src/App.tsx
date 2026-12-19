import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AboutView } from './components/AboutView';
import { AtlasView } from './components/AtlasView';
import { DirectoryView } from './components/DirectoryView';
import { HomeView } from './components/HomeView';
import { LibraryView } from './components/LibraryView';
import { Navbar } from './components/Navbar';
import { ProphetPanel } from './components/ProphetPanel';
import { TimelineView } from './components/TimelineView';
import { UI_COPY } from './data/i18n';
import { PROPHETS, PROPHET_BY_ID } from './data/prophets';
import { Language, PageRoute, Prophet, RegionId } from './types/atlas';

const LANG_STORAGE_KEY = 'prophets-atlas-lang';

export default function App() {
  const [route, setRoute] = useState<PageRoute>('home');
  const [language, setLanguage] = useState<Language>(() => {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      return saved === 'bn' ? 'bn' : 'en';
    } catch {
      return 'en';
    }
  });
  const [selectedProphetId, setSelectedProphetId] = useState<string | null>(null);
  const [atlasRegionFilter, setAtlasRegionFilter] = useState<RegionId | 'all'>('all');
  const [focusTarget, setFocusTarget] = useState<{ lat: number; lng: number; seq: number } | null>(
    null,
  );
  const [isBooting, setIsBooting] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsBooting(false), 650);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, language);
    } catch {
      // Ignore storage errors inside restricted browsing modes
    }
    document.documentElement.lang = language === 'bn' ? 'bn' : 'en';
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'bn' : 'en'));
  };

  const handleNavigate = (nextRoute: PageRoute) => {
    setRoute(nextRoute);
    if (nextRoute !== 'atlas') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenRegion = (regionId: RegionId) => {
    setAtlasRegionFilter(regionId);
    setRoute('atlas');
    const regionCoords: Record<RegionId, [number, number]> = {
      hijaz: [24.0, 39.0],
      levant: [31.8, 35.4],
      egypt_sinai: [29.2, 32.8],
      mesopotamia: [36.5, 42.8],
      southern_arabia: [16.5, 48.0],
      unspecified: [26.0, 36.0],
    };
    const [lat, lng] = regionCoords[regionId];
    setFocusTarget((prev) => ({ lat, lng, seq: (prev?.seq ?? 0) + 1 }));
  };

  const handleFocusOnMap = (prophet: Prophet) => {
    if (typeof prophet.location.lat !== 'number' || typeof prophet.location.lng !== 'number') {
      return;
    }
    setAtlasRegionFilter('all');
    setRoute('atlas');
    setFocusTarget((prev) => ({
      lat: prophet.location.lat!,
      lng: prophet.location.lng!,
      seq: (prev?.seq ?? 0) + 1,
    }));
  };

  const selectedProphet = selectedProphetId ? PROPHET_BY_ID[selectedProphetId] ?? null : null;

  return (
    <div
      className={`min-h-screen bg-[#0B0B0D] text-[#EAE4D9] flex flex-col ${
        language === 'bn' ? 'font-bengali' : ''
      }`}
    >
      {/* Subtle museum entrance curtain */}
      <AnimatePresence>
        {isBooting && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#09090B]"
          >
            <div className="h-9 w-9 rotate-45 border border-[#D6AD60]/70" />
            <p className="font-display mt-6 text-sm tracking-[0.28em] text-[#D6AD60]">
              PROPHETS ATLAS
            </p>
            <p className="font-arabic mt-2 text-lg text-[#9E8048]">
              أطلس الأنبياء
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <Navbar
        activeRoute={route}
        onNavigate={handleNavigate}
        language={language}
        onToggleLanguage={toggleLanguage}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={route}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            {route === 'home' && (
              <HomeView
                prophets={PROPHETS}
                language={language}
                onNavigate={handleNavigate}
                onOpenRegion={handleOpenRegion}
                onSelectProphet={setSelectedProphetId}
              />
            )}
            {route === 'atlas' && (
              <AtlasView
                prophets={PROPHETS}
                selectedProphetId={selectedProphetId}
                onSelectProphet={setSelectedProphetId}
                language={language}
                focusTarget={focusTarget}
                initialRegionFilter={atlasRegionFilter}
              />
            )}
            {route === 'directory' && (
              <DirectoryView
                prophets={PROPHETS}
                language={language}
                onSelectProphet={setSelectedProphetId}
              />
            )}
            {route === 'timeline' && (
              <TimelineView
                prophets={PROPHETS}
                language={language}
                onSelectProphet={setSelectedProphetId}
              />
            )}
            {route === 'library' && (
              <LibraryView
                prophets={PROPHETS}
                language={language}
                onSelectProphet={setSelectedProphetId}
              />
            )}
            {route === 'about' && (
              <AboutView language={language} onNavigate={handleNavigate} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Quiet museum footer (hidden in full-height atlas workspace) */}
      {route !== 'atlas' && (
        <footer className="border-t border-[#2C2924] bg-[#0B0B0D]">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-5 py-8 text-xs text-[#8C8375] md:flex-row md:items-center md:justify-between md:px-8">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="font-display tracking-[0.14em] text-[#D6AD60]">
                {UI_COPY.brand[language]}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {language === 'en'
                  ? '25 Prophets Mentioned by Name in the Holy Quran'
                  : 'পবিত্র কুরআনে নামোল্লিখিত ২৫ জন নবী'}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {(['atlas', 'directory', 'timeline', 'library', 'about'] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => handleNavigate(r)}
                  className="cursor-pointer transition-colors hover:text-[#EAE4D9]"
                >
                  {UI_COPY.nav[r][language]}
                </button>
              ))}
            </div>
          </div>
        </footer>
      )}

      {/* Global Slide-Over Prophet Profile Panel */}
      <ProphetPanel
        prophet={selectedProphet}
        language={language}
        onClose={() => setSelectedProphetId(null)}
        onSelectProphet={setSelectedProphetId}
        onFocusOnMap={handleFocusOnMap}
      />
    </div>
  );
}
