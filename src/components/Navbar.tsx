import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { UI_COPY } from '../data/i18n';
import { Language, PageRoute } from '../types/atlas';

interface NavbarProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  language: Language;
  onToggleLanguage: () => void;
}

const NAV_ITEMS: Array<{ id: PageRoute; key: keyof typeof UI_COPY.nav }> = [
  { id: 'atlas', key: 'atlas' },
  { id: 'directory', key: 'directory' },
  { id: 'timeline', key: 'timeline' },
  { id: 'library', key: 'library' },
  { id: 'about', key: 'about' },
];

export function Navbar({ activeRoute, onNavigate, language, onToggleLanguage }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (route: PageRoute) => {
    onNavigate(route);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-[#2C2924] bg-[#0B0B0D]/95">
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-8 px-5 md:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="font-display cursor-pointer whitespace-nowrap shrink-0 text-base md:text-lg font-semibold tracking-[0.14em] text-[#EAE4D9] transition-colors hover:text-[#D6AD60] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D6AD60]"
        >
          {language === 'bn' ? UI_COPY.brand.bn : 'PROPHETS ATLAS'}
        </button>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-[13px] font-medium tracking-wide"
        >
          {NAV_ITEMS.map((item) => {
            const active = activeRoute === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`cursor-pointer whitespace-nowrap shrink-0 border-b pb-1 pt-1 transition-colors focus-visible:outline-none focus-visible:text-[#D6AD60] ${
                  active
                    ? 'border-[#D6AD60] text-[#D6AD60]'
                    : 'border-transparent text-[#B8AD9B] hover:border-[#D6AD60]/40 hover:text-[#EAE4D9]'
                }`}
              >
                {UI_COPY.nav[item.key][language]}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action (Language Switch) + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleLanguage}
            aria-label="Switch language between English and Bengali"
            className="cursor-pointer whitespace-nowrap shrink-0 border border-[#D6AD60]/45 bg-[#09251D] px-3.5 py-1.5 text-xs font-medium tracking-wide text-[#EAE4D9] transition-colors hover:border-[#D6AD60] hover:bg-[#103A2E] hover:text-[#F5E9CE] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D6AD60]"
          >
            {language === 'en' ? 'বাংলা' : 'English'}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-10 w-10 cursor-pointer items-center justify-center border border-[#2C2924] text-[#EAE4D9] transition-colors hover:border-[#D6AD60] hover:text-[#D6AD60] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-b border-[#2C2924] bg-[#0F0F12] px-5 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            <button
              type="button"
              onClick={() => handleNav('home')}
              className={`min-h-[44px] w-full cursor-pointer px-3 text-left text-sm font-medium transition-colors ${
                activeRoute === 'home'
                  ? 'bg-[#09251D] text-[#D6AD60]'
                  : 'text-[#B8AD9B] hover:bg-[#18181C] hover:text-[#EAE4D9]'
              }`}
            >
              {language === 'en' ? 'Home' : 'হোম'}
            </button>
            {NAV_ITEMS.map((item) => {
              const active = activeRoute === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`min-h-[44px] w-full cursor-pointer px-3 text-left text-sm font-medium transition-colors ${
                    active
                      ? 'bg-[#09251D] text-[#D6AD60]'
                      : 'text-[#B8AD9B] hover:bg-[#18181C] hover:text-[#EAE4D9]'
                  }`}
                >
                  {UI_COPY.nav[item.key][language]}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
