import { ArrowRight } from 'lucide-react';
import { CERTAINTY_META, UI_COPY } from '../data/i18n';
import { Language, Prophet } from '../types/atlas';

interface TimelineViewProps {
  prophets: Prophet[];
  language: Language;
  onSelectProphet: (id: string) => void;
}

const ERA_ORDER: Array<Prophet['eraGroup']> = [
  'early_humanity',
  'patriarchs',
  'moses_era',
  'kingdoms_levant',
  'final_message',
];

export function TimelineView({ prophets, language, onSelectProphet }: TimelineViewProps) {
  return (
    <div className="mx-auto max-w-[1160px] px-5 py-12 md:px-8 md:py-16">
      <div className="border-b border-[#2C2924] pb-8">
        <h1 className="font-display text-3xl font-medium tracking-wide text-[#F3ECE0] md:text-4xl">
          {UI_COPY.timeline.title[language]}
        </h1>
        <p className="mt-3 max-w-3xl text-[15px] leading-[1.7] text-[#B8AD9B]">
          {UI_COPY.timeline.subtitle[language]}
        </p>

        <div className="mt-6 border border-[#2C2924] bg-[#0D1A16] p-4 text-sm leading-relaxed text-[#C7C0B3]">
          {UI_COPY.timeline.cautionNote[language]}
        </div>
      </div>

      {/* Broad Era Timeline */}
      <div className="mt-12 space-y-14">
        {ERA_ORDER.map((eraKey) => {
          const eraMeta = UI_COPY.timeline.eras[eraKey];
          const eraProphets = prophets.filter((p) => p.eraGroup === eraKey);

          return (
            <section key={eraKey} className="relative">
              <div className="mb-6 border-b border-[#2C2924] pb-4">
                <h2 className="font-display text-xl font-medium tracking-wide text-[#D6AD60] md:text-2xl">
                  {eraMeta.title[language]}
                </h2>
                <p className="mt-1.5 text-sm text-[#9A9184]">{eraMeta.note[language]}</p>
              </div>

              <div className="space-y-3">
                {eraProphets.map((p) => {
                  const meta = CERTAINTY_META[p.certainty];
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => onSelectProphet(p.id)}
                      className="group grid w-full cursor-pointer grid-cols-1 gap-3 border border-[#26231F] bg-[#121216] p-5 text-left transition-colors hover:border-[#D6AD60]/60 hover:bg-[#0D1E18] md:grid-cols-12 md:items-center"
                    >
                      <div className="md:col-span-3">
                        <span className="font-mono-tabular text-xs text-[#8C8375]">
                          {String(p.order).padStart(2, '0')} ·{' '}
                        </span>
                        <span className="text-xs text-[#B8AD9B]">{p.periodLabel[language]}</span>
                      </div>

                      <div className="flex items-baseline gap-3 md:col-span-4">
                        <span className="font-display text-lg font-medium text-[#F3ECE0] transition-colors group-hover:text-[#D6AD60]">
                          {language === 'en' ? p.nameEn : p.nameBn}
                        </span>
                        <span className="font-arabic text-lg text-[#D6AD60]" dir="rtl">
                          {p.nameAr}
                        </span>
                      </div>

                      <div className="md:col-span-4">
                        <div className="text-xs text-[#C7C0B3]">
                          {p.location.regionLabel[language]}
                        </div>
                        <div className="mt-0.5 text-[11px]" style={{ color: meta.color }}>
                          {language === 'en' ? meta.en : meta.bn}
                        </div>
                      </div>

                      <div className="flex justify-end md:col-span-1">
                        <ArrowRight className="h-4 w-4 text-[#D6AD60] opacity-60 transition-transform group-hover:translate-x-1 group-hover:opacity-100" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
