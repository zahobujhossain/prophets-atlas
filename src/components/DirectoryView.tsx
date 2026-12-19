import { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { CERTAINTY_META, REGION_LABELS, UI_COPY } from '../data/i18n';
import { CertaintyTier, Language, Prophet, RegionId } from '../types/atlas';

interface DirectoryViewProps {
  prophets: Prophet[];
  language: Language;
  onSelectProphet: (id: string) => void;
}

export function DirectoryView({ prophets, language, onSelectProphet }: DirectoryViewProps) {
  const [query, setQuery] = useState('');
  const [regionFilter, setRegionFilter] = useState<RegionId | 'all'>('all');
  const [certaintyFilter, setCertaintyFilter] = useState<CertaintyTier | 'all'>('all');
  const [sortMode, setSortMode] = useState<'order' | 'alpha'>('order');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = prophets.filter((p) => {
      if (regionFilter !== 'all' && p.regionId !== regionFilter) return false;
      if (certaintyFilter !== 'all' && p.certainty !== certaintyFilter) return false;
      if (!q) return true;
      return (
        p.nameEn.toLowerCase().includes(q) ||
        p.nameAr.includes(q) ||
        p.nameBn.toLowerCase().includes(q) ||
        p.title.en.toLowerCase().includes(q) ||
        p.title.bn.toLowerCase().includes(q) ||
        p.location.regionLabel.en.toLowerCase().includes(q) ||
        p.location.regionLabel.bn.toLowerCase().includes(q)
      );
    });

    if (sortMode === 'alpha') {
      return [...list].sort((a, b) =>
        language === 'bn'
          ? a.nameBn.localeCompare(b.nameBn, 'bn')
          : a.nameEn.localeCompare(b.nameEn, 'en'),
      );
    }
    return list;
  }, [prophets, query, regionFilter, certaintyFilter, sortMode, language]);

  const resetFilters = () => {
    setQuery('');
    setRegionFilter('all');
    setCertaintyFilter('all');
    setSortMode('order');
  };

  return (
    <div className="mx-auto max-w-[1440px] px-5 py-12 md:px-8 md:py-16">
      <div className="max-w-3xl border-b border-[#2C2924] pb-8">
        <h1 className="font-display text-3xl font-medium tracking-wide text-[#F3ECE0] md:text-4xl">
          {UI_COPY.directory.title[language]}
        </h1>
        <p className="mt-3 text-[15px] leading-[1.7] text-[#B8AD9B]">
          {UI_COPY.directory.subtitle[language]}
        </p>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="mt-8 flex flex-col gap-4 border-b border-[#2C2924] pb-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#D6AD60]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={UI_COPY.atlas.searchPlaceholder[language]}
            aria-label="Search prophets directory"
            className="h-11 w-full border border-[#2C2924] bg-[#131317] pl-10 pr-4 text-sm text-[#EAE4D9] placeholder:text-[#787166] focus:border-[#D6AD60] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={regionFilter}
            onChange={(e) => setRegionFilter(e.target.value as RegionId | 'all')}
            aria-label="Filter by region"
            className="h-11 cursor-pointer border border-[#2C2924] bg-[#131317] px-3 text-xs text-[#EAE4D9] focus:border-[#D6AD60] focus:outline-none"
          >
            <option value="all">{UI_COPY.atlas.allRegions[language]}</option>
            {(Object.keys(REGION_LABELS) as RegionId[]).map((rid) => (
              <option key={rid} value={rid}>
                {REGION_LABELS[rid][language]}
              </option>
            ))}
          </select>

          <select
            value={certaintyFilter}
            onChange={(e) => setCertaintyFilter(e.target.value as CertaintyTier | 'all')}
            aria-label="Filter by geographical certainty"
            className="h-11 cursor-pointer border border-[#2C2924] bg-[#131317] px-3 text-xs text-[#EAE4D9] focus:border-[#D6AD60] focus:outline-none"
          >
            <option value="all">{UI_COPY.directory.allCertainty[language]}</option>
            {(['confirmed', 'disputed', 'uncertain'] as CertaintyTier[]).map((tier) => (
              <option key={tier} value={tier}>
                {CERTAINTY_META[tier][language]}
              </option>
            ))}
          </select>

          <div className="flex h-11 border border-[#2C2924] bg-[#131317]">
            <button
              type="button"
              onClick={() => setSortMode('order')}
              className={`cursor-pointer whitespace-nowrap px-3.5 text-xs font-medium transition-colors ${
                sortMode === 'order'
                  ? 'bg-[#09251D] text-[#D6AD60]'
                  : 'text-[#9A9184] hover:text-[#EAE4D9]'
              }`}
            >
              {UI_COPY.directory.sortOrder[language]}
            </button>
            <button
              type="button"
              onClick={() => setSortMode('alpha')}
              className={`cursor-pointer whitespace-nowrap border-l border-[#2C2924] px-3.5 text-xs font-medium transition-colors ${
                sortMode === 'alpha'
                  ? 'bg-[#09251D] text-[#D6AD60]'
                  : 'text-[#9A9184] hover:text-[#EAE4D9]'
              }`}
            >
              {UI_COPY.directory.sortAlpha[language]}
            </button>
          </div>
        </div>
      </div>

      {/* Results count */}
      <div className="mt-4 flex items-center justify-between text-xs text-[#8C8375]">
        <span className="tabular-nums">
          {filtered.length} / {prophets.length}{' '}
          {language === 'en' ? 'prophets shown' : 'জন নবী প্রদর্শিত'}
        </span>
        {(query || regionFilter !== 'all' || certaintyFilter !== 'all') && (
          <button
            type="button"
            onClick={resetFilters}
            className="cursor-pointer text-[#D6AD60] hover:text-[#E5C27D]"
          >
            {UI_COPY.directory.clearFilters[language]}
          </button>
        )}
      </div>

      {/* Directory Grid */}
      {filtered.length === 0 ? (
        <div className="mt-12 border border-[#2C2924] bg-[#121216] p-12 text-center">
          <p className="text-sm text-[#B8AD9B]">{UI_COPY.directory.noResults[language]}</p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 cursor-pointer border border-[#D6AD60]/50 px-4 py-2 text-xs text-[#D6AD60] hover:bg-[#09251D]"
          >
            {UI_COPY.directory.clearFilters[language]}
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-px bg-[#2C2924] md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => {
            const meta = CERTAINTY_META[p.certainty];
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => onSelectProphet(p.id)}
                className="group flex cursor-pointer flex-col justify-between bg-[#121216] p-6 text-left transition-colors hover:bg-[#0D1E18]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#8C8375]">
                    <span className="font-mono-tabular">
                      {String(p.order).padStart(2, '0')}
                    </span>
                    <span style={{ color: meta.color }}>
                      {language === 'en' ? meta.shortEn : meta.shortBn}
                    </span>
                  </div>

                  <div className="mt-3 flex items-baseline justify-between gap-3">
                    <h2 className="font-display text-xl font-medium text-[#F3ECE0] transition-colors group-hover:text-[#D6AD60]">
                      {language === 'en' ? p.nameEn : p.nameBn}
                    </h2>
                    <span className="font-arabic shrink-0 text-xl text-[#D6AD60]" dir="rtl">
                      {p.nameAr}
                    </span>
                  </div>

                  <p className="mt-1 text-xs text-[#9E8048]">
                    {language === 'en' ? p.nameBn : p.nameEn}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[#B8AD9B]">
                    {p.title[language]}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#22201C] pt-3 text-xs text-[#8C8375]">
                  <span className="truncate pr-2">{p.location.regionLabel[language]}</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#D6AD60] opacity-70 transition-transform group-hover:translate-x-1 group-hover:opacity-100" />
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
