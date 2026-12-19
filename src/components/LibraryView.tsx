import { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { UI_COPY } from '../data/i18n';
import { Language, Prophet } from '../types/atlas';

interface LibraryViewProps {
  prophets: Prophet[];
  language: Language;
  onSelectProphet: (id: string) => void;
}

export function LibraryView({ prophets, language, onSelectProphet }: LibraryViewProps) {
  const [query, setQuery] = useState('');
  const [geoOnly, setGeoOnly] = useState(false);

  const entries = useMemo(() => {
    const q = query.trim().toLowerCase();
    return prophets.flatMap((prophet) =>
      prophet.quranReferences
        .filter((ref) => {
          if (geoOnly && !ref.isDirectGeography) return false;
          if (!q) return true;
          return (
            prophet.nameEn.toLowerCase().includes(q) ||
            prophet.nameBn.toLowerCase().includes(q) ||
            prophet.nameAr.includes(q) ||
            ref.surahNameEn.toLowerCase().includes(q) ||
            ref.surahNameBn.toLowerCase().includes(q) ||
            ref.surahNameAr.includes(q) ||
            ref.summary.en.toLowerCase().includes(q) ||
            ref.summary.bn.toLowerCase().includes(q) ||
            ref.topicTag.en.toLowerCase().includes(q) ||
            ref.topicTag.bn.toLowerCase().includes(q)
          );
        })
        .map((ref, idx) => ({
          key: `${prophet.id}-${ref.surahNumber}-${idx}`,
          prophet,
          ref,
        })),
    );
  }, [prophets, query, geoOnly]);

  return (
    <div className="mx-auto max-w-[1440px] px-5 py-12 md:px-8 md:py-16">
      <div className="max-w-3xl border-b border-[#2C2924] pb-8">
        <h1 className="font-display text-3xl font-medium tracking-wide text-[#F3ECE0] md:text-4xl">
          {UI_COPY.library.title[language]}
        </h1>
        <p className="mt-3 text-[15px] leading-[1.7] text-[#B8AD9B]">
          {UI_COPY.library.subtitle[language]}
        </p>
      </div>

      {/* Search & Filter */}
      <div className="mt-8 flex flex-col gap-4 border-b border-[#2C2924] pb-6 md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#D6AD60]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={UI_COPY.library.searchPlaceholder[language]}
            aria-label="Search Quran references"
            className="h-11 w-full border border-[#2C2924] bg-[#131317] pl-10 pr-4 text-sm text-[#EAE4D9] placeholder:text-[#787166] focus:border-[#D6AD60] focus:outline-none"
          />
        </div>

        <div className="flex h-11 border border-[#2C2924] bg-[#131317]">
          <button
            type="button"
            onClick={() => setGeoOnly(false)}
            className={`cursor-pointer whitespace-nowrap px-4 text-xs font-medium transition-colors ${
              !geoOnly ? 'bg-[#09251D] text-[#D6AD60]' : 'text-[#9A9184] hover:text-[#EAE4D9]'
            }`}
          >
            {UI_COPY.library.allRefs[language]}
          </button>
          <button
            type="button"
            onClick={() => setGeoOnly(true)}
            className={`cursor-pointer whitespace-nowrap border-l border-[#2C2924] px-4 text-xs font-medium transition-colors ${
              geoOnly ? 'bg-[#09251D] text-[#D6AD60]' : 'text-[#9A9184] hover:text-[#EAE4D9]'
            }`}
          >
            {UI_COPY.library.geoOnly[language]}
          </button>
        </div>
      </div>

      <p className="mt-4 text-xs tabular-nums text-[#8C8375]">
        {entries.length} {language === 'en' ? 'references indexed' : 'টি আয়াত সূত্র'}
      </p>

      {/* Reference Table / Grid */}
      {entries.length === 0 ? (
        <div className="mt-8 border border-[#2C2924] bg-[#121216] p-10 text-center">
          <p className="text-sm text-[#B8AD9B]">
            {language === 'en'
              ? 'No Quran references match the current search or filter.'
              : 'বর্তমান অনুসন্ধান বা ফিল্টারে কোনো আয়াত সূত্র পাওয়া যায়নি।'}
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setGeoOnly(false);
            }}
            className="mt-4 cursor-pointer border border-[#D6AD60]/50 px-4 py-2 text-xs text-[#D6AD60] hover:bg-[#09251D]"
          >
            {UI_COPY.directory.clearFilters[language]}
          </button>
        </div>
      ) : (
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        {entries.map(({ key, prophet, ref }) => (
          <div
            key={key}
            className="flex flex-col justify-between border border-[#26231F] bg-[#121216] p-5"
          >
            <div>
              <div className="flex items-baseline justify-between gap-2 border-b border-[#22201C] pb-3">
                <div>
                  <span className="font-display text-base font-medium text-[#F3ECE0]">
                    {language === 'en' ? ref.surahNameEn : ref.surahNameBn}
                  </span>
                  <span className="font-mono-tabular ml-2 text-xs text-[#D6AD60]">
                    {ref.surahNumber}:{ref.ayahRange}
                  </span>
                </div>
                <span className="font-arabic text-lg text-[#9E8048]" dir="rtl">
                  سورة {ref.surahNameAr}
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#C7C0B3]">
                {ref.summary[language]}
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] text-[#8C8375]">
                <span>{ref.topicTag[language]}</span>
                {ref.isDirectGeography && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#D6AD60]">
                      {language === 'en' ? 'Direct Geographical Mention' : 'প্রত্যক্ষ ভৌগোলিক উল্লেখ'}
                    </span>
                  </>
                )}
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-[#22201C] pt-3">
              <span className="text-xs text-[#EAE4D9]">
                {language === 'en' ? prophet.nameEn : prophet.nameBn}{' '}
                <span className="font-arabic ml-1 text-[#9E8048]">{prophet.nameAr}</span>
              </span>
              <button
                type="button"
                onClick={() => onSelectProphet(prophet.id)}
                className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#D6AD60] hover:text-[#E5C27D]"
              >
                <span>{UI_COPY.library.openProphet[language]}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
      )}
    </div>
  );
}
