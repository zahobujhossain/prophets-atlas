import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, ChevronUp, Compass, X } from 'lucide-react';
import { CERTAINTY_META, REGION_LABELS, UI_COPY } from '../data/i18n';
import { PROPHET_BY_ID } from '../data/prophets';
import { Language, Prophet } from '../types/atlas';

interface ProphetPanelProps {
  prophet: Prophet | null;
  language: Language;
  onClose: () => void;
  onSelectProphet: (id: string) => void;
  onFocusOnMap: (prophet: Prophet) => void;
}

interface AccordionSectionProps {
  title: string;
  subtitle?: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}

function AccordionSection({ title, subtitle, defaultOpen = false, children }: AccordionSectionProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <section className="border-t border-[#2C2924]">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left transition-colors hover:text-[#D6AD60] focus-visible:outline-none focus-visible:text-[#D6AD60]"
      >
        <div>
          <h3 className="font-display text-sm font-medium tracking-[0.08em] text-[#EAE4D9]">
            {title}
          </h3>
          {subtitle && (
            <p className="mt-0.5 text-xs text-[#8C8375]">{subtitle}</p>
          )}
        </div>
        {open ? (
          <ChevronUp className="h-4 w-4 shrink-0 text-[#D6AD60]" />
        ) : (
          <ChevronDown className="h-4 w-4 shrink-0 text-[#8C8375]" />
        )}
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="pb-5">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export function ProphetPanel({
  prophet,
  language,
  onClose,
  onSelectProphet,
  onFocusOnMap,
}: ProphetPanelProps) {
  const hasCoordinates =
    prophet !== null &&
    typeof prophet.location.lat === 'number' &&
    typeof prophet.location.lng === 'number';

  useEffect(() => {
    if (!prophet) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [prophet, onClose]);

  return (
    <AnimatePresence>
      {prophet && (
        <>
          {/* Click-outside scrim */}
          <motion.div
            key="scrim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-black/55"
          />

          {/* Slide-over museum dossier */}
          <motion.aside
            key={prophet.id}
            role="dialog"
            aria-modal="true"
            aria-label={`${prophet.nameEn} historical profile`}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed right-0 top-0 z-[70] flex h-full w-full max-w-[540px] flex-col border-l border-[#2C2924] bg-[#111114] text-[#EAE4D9] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#2C2924] bg-[#141418] px-6 py-5">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#8C8375]">
                  <span className="font-mono-tabular">
                    {String(prophet.order).padStart(2, '0')} / 25
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{REGION_LABELS[prophet.regionId][language]}</span>
                  <span aria-hidden="true">·</span>
                  <span style={{ color: CERTAINTY_META[prophet.certainty].color }}>
                    {language === 'en'
                      ? CERTAINTY_META[prophet.certainty].shortEn
                      : CERTAINTY_META[prophet.certainty].shortBn}
                  </span>
                </div>

                <div className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <h2 className="font-display text-2xl font-semibold tracking-wide text-[#F3ECE0] md:text-3xl">
                    {language === 'en' ? prophet.nameEn : prophet.nameBn}
                  </h2>
                  <span className="font-arabic text-2xl text-[#D6AD60]" dir="rtl">
                    {prophet.nameAr} {prophet.honorificAr}
                  </span>
                </div>

                <p className="mt-1 text-sm text-[#B8AD9B]">
                  {language === 'en' ? prophet.nameBn : prophet.nameEn}
                  <span className="mx-2 text-[#5B5347]" aria-hidden="true">·</span>
                  <span>{prophet.title[language]}</span>
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={UI_COPY.panel.close[language]}
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center border border-[#2C2924] text-[#B8AD9B] transition-colors hover:border-[#D6AD60] hover:text-[#EAE4D9]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable editorial body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {/* Primary action strip */}
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#2C2924] pb-4">
                <div className="text-xs text-[#8C8375]">
                  <div>
                    <span className="text-[#B8AD9B]">{UI_COPY.panel.periodLabel[language]}:</span>{' '}
                    {prophet.periodLabel[language]}
                  </div>
                  {prophet.mentionCountNote && (
                    <div className="mt-0.5 text-[#9E8048]">
                      {prophet.mentionCountNote[language]}
                    </div>
                  )}
                </div>

                {hasCoordinates && (
                  <button
                    type="button"
                    onClick={() => onFocusOnMap(prophet)}
                    className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 border border-[#D6AD60]/50 bg-[#09251D] px-3.5 py-2 text-xs font-medium tracking-wide text-[#F3ECE0] transition-colors hover:border-[#D6AD60] hover:bg-[#103A2E]"
                  >
                    <Compass className="h-3.5 w-3.5 text-[#D6AD60]" />
                    <span>{UI_COPY.panel.focusMap[language]}</span>
                  </button>
                )}
              </div>

              {/* Section 1: Biography & Historical Background (open by default) */}
              <AccordionSection title={UI_COPY.panel.sections.biography[language]} defaultOpen>
                <p className="text-[15px] leading-[1.75] text-[#DFD8CB]">
                  {prophet.biography[language]}
                </p>
                <div className="mt-4 bg-[#17171B] p-4 border border-[#26231F]">
                  <p className="text-xs font-medium tracking-wide text-[#D6AD60]">
                    {language === 'en' ? 'Historical Context' : 'ঐতিহাসিক পটভূমি'}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#B8AD9B]">
                    {prophet.historicalBackground[language]}
                  </p>
                  <p className="mt-2 text-xs text-[#8C8375]">
                    {prophet.chronologyNote[language]}
                  </p>
                </div>
              </AccordionSection>

              {/* Section 2: Geographical Certainty (open by default) */}
              <AccordionSection
                title={UI_COPY.panel.sections.geography[language]}
                subtitle={CERTAINTY_META[prophet.certainty][language]}
                defaultOpen
              >
                <div className="border border-[#26231F] bg-[#0D1A16] p-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span
                      className="inline-block h-2 w-2 shrink-0 rotate-45"
                      style={{ backgroundColor: CERTAINTY_META[prophet.certainty].color }}
                    />
                    <span className="font-medium text-[#EAE4D9]">
                      {prophet.location.regionLabel[language]}
                    </span>
                  </div>

                  <p className="mt-2 text-sm leading-relaxed text-[#C7C0B3]">
                    {prophet.location.certaintyNote[language]}
                  </p>

                  {hasCoordinates ? (
                    <p className="font-mono-tabular mt-3 text-[11px] text-[#9E8048]">
                      {language === 'en' ? 'Regional Anchor:' : 'আঞ্চলিক অবস্থান:'}{' '}
                      {Math.abs(prophet.location.lat!).toFixed(2)}°
                      {prophet.location.lat! >= 0 ? 'N' : 'S'},{' '}
                      {Math.abs(prophet.location.lng!).toFixed(2)}°
                      {prophet.location.lng! >= 0 ? 'E' : 'W'}
                      {prophet.location.secondaryLabel && (
                        <>
                          {' '}
                          · {prophet.location.secondaryLabel[language]}
                        </>
                      )}
                    </p>
                  ) : (
                    <p className="mt-3 text-xs italic text-[#9A9184]">
                      {UI_COPY.panel.notPinpointed[language]}
                    </p>
                  )}
                </div>
              </AccordionSection>

              {/* Section 3: Key Life Events */}
              <AccordionSection title={UI_COPY.panel.sections.events[language]}>
                <div className="space-y-4">
                  {prophet.keyEvents.map((ev, idx) => (
                    <div key={idx} className="border-b border-[#22201C] pb-3 last:border-b-0 last:pb-0">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="text-sm font-medium text-[#EAE4D9]">
                          {String(idx + 1).padStart(2, '0')}. {ev.title[language]}
                        </h4>
                        <span className="text-[11px] tracking-wide text-[#9E8048]">
                          {UI_COPY.panel.basisLabel[ev.basis][language]}
                        </span>
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-[#B8AD9B]">
                        {ev.description[language]}
                      </p>
                    </div>
                  ))}
                </div>
              </AccordionSection>

              {/* Section 4: Quranic References */}
              <AccordionSection
                title={UI_COPY.panel.sections.quran[language]}
                subtitle={`${prophet.quranReferences.length} ${language === 'en' ? 'passages cited' : 'টি উল্লেখ'}`}
                defaultOpen
              >
                <div className="space-y-3">
                  {prophet.quranReferences.map((ref, idx) => (
                    <div key={idx} className="border border-[#26231F] bg-[#16161A] p-3.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div className="text-sm font-medium text-[#EAE4D9]">
                          <span>
                            {language === 'en' ? ref.surahNameEn : ref.surahNameBn}
                          </span>
                          <span className="font-mono-tabular ml-2 text-xs text-[#D6AD60]">
                            ({ref.surahNumber}:{ref.ayahRange})
                          </span>
                        </div>
                        <span className="font-arabic text-base text-[#9E8048]" dir="rtl">
                          سورة {ref.surahNameAr}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#C2B9A8]">
                        {ref.summary[language]}
                      </p>
                      <div className="mt-2 flex items-center gap-2 text-[11px] text-[#8C8375]">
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
                  ))}
                </div>
              </AccordionSection>

              {/* Section 5: Authentic Hadith */}
              <AccordionSection title={UI_COPY.panel.sections.hadith[language]}>
                {prophet.hadithReferences.length > 0 ? (
                  <div className="space-y-3">
                    {prophet.hadithReferences.map((h, idx) => (
                      <div key={idx} className="border border-[#26231F] bg-[#16161A] p-3.5">
                        <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                          <span className="font-medium text-[#D6AD60]">{h.collection}</span>
                          <span className="text-[#8C8375]">{h.authenticity} · {h.reference}</span>
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#C2B9A8]">
                          {h.summary[language]}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm leading-relaxed text-[#9A9184]">
                    {UI_COPY.panel.noHadithNote[language]}
                  </p>
                )}
              </AccordionSection>

              {/* Section 6: Scholarly Context */}
              <AccordionSection title={UI_COPY.panel.sections.scholarly[language]}>
                <p className="text-sm leading-relaxed text-[#C2B9A8]">
                  {prophet.scholarlyContext[language]}
                </p>
              </AccordionSection>

              {/* Section 7: Lessons & Significance */}
              <AccordionSection title={UI_COPY.panel.sections.lessons[language]}>
                <ul className="space-y-2.5 text-sm leading-relaxed text-[#D8CFC0]">
                  {prophet.lessons.map((lesson, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="mt-2 h-1 w-1 shrink-0 bg-[#D6AD60]" />
                      <span>{lesson[language]}</span>
                    </li>
                  ))}
                </ul>
              </AccordionSection>

              {/* Section 8: Related Prophets */}
              <AccordionSection title={UI_COPY.panel.sections.related[language]} defaultOpen>
                <div className="flex flex-wrap gap-2">
                  {prophet.relatedProphetIds.map((relId) => {
                    const rel = PROPHET_BY_ID[relId];
                    if (!rel) return null;
                    return (
                      <button
                        key={relId}
                        type="button"
                        onClick={() => onSelectProphet(relId)}
                        className="cursor-pointer border border-[#2C2924] bg-[#16161A] px-3 py-1.5 text-xs text-[#EAE4D9] transition-colors hover:border-[#D6AD60] hover:bg-[#09251D] hover:text-[#F5E9CE]"
                      >
                        {language === 'en' ? rel.nameEn : rel.nameBn}{' '}
                        <span className="font-arabic ml-1 text-[#9E8048]">{rel.nameAr}</span>
                      </button>
                    );
                  })}
                </div>
              </AccordionSection>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
