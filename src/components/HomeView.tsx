import { motion } from 'framer-motion';
import { ArrowRight, Globe2 } from 'lucide-react';
import { REGION_LABELS, UI_COPY } from '../data/i18n';
import { STATS } from '../data/prophets';
import { Language, PageRoute, RegionId } from '../types/atlas';
import { ErrorBoundary } from './ErrorBoundary';
import { GlobeScene } from './GlobeScene';
import { Prophet } from '../types/atlas';

interface HomeViewProps {
  prophets: Prophet[];
  language: Language;
  onNavigate: (route: PageRoute) => void;
  onOpenRegion: (regionId: RegionId) => void;
  onSelectProphet: (id: string) => void;
}

const FEATURED_REGIONS: Array<{
  id: RegionId;
  countNoteEn: string;
  countNoteBn: string;
  descEn: string;
  descBn: string;
}> = [
  {
    id: 'hijaz',
    countNoteEn: 'Makkah · Al-Madinah · Al-Hijr · Madyan',
    countNoteBn: 'মক্কা · মদিনা · আল-হিজর · মাদইয়ান',
    descEn: 'Sacred valley of the Kaaba, Al-Hijr of Thamud, Madyan of Shuayb, and the Hijrah.',
    descBn: 'কাবার উপত্যকা, সামুদ জাতির আল-হিজর, মাদইয়ান এবং হিজরতের পবিত্র ভূমি।',
  },
  {
    id: 'levant',
    countNoteEn: 'Jerusalem · Dead Sea · Canaan',
    countNoteBn: 'জেরুজালেম · মৃতসাগর · কানআন',
    descEn: 'Heartland of Dawud, Sulayman, Zakariya, Yahya, Isa, and the patriarchs Ishaq and Yaqub.',
    descBn: 'দাউদ, সুলাইমান, জাকারিয়া, ইয়াহইয়া, ঈসা, ইসহাক ও ইয়াকুব (আ.)-এর ঐতিহাসিক অঞ্চল।',
  },
  {
    id: 'egypt_sinai',
    countNoteEn: 'Nile Valley · Tuwa · Mount Sinai',
    countNoteBn: 'নীলনদ · তুওয়া · সিনাই পর্বত',
    descEn: 'Yusuf’s stewardship of Egypt and the liberation corridor of Musa and Harun.',
    descBn: 'ইউসুফ (আ.)-এর মিসর এবং মূসা ও হারুন (আ.)-এর মুক্তিযাত্রার পথ।',
  },
  {
    id: 'mesopotamia',
    countNoteEn: 'Nineveh · Upper Tigris / Al-Judi',
    countNoteBn: 'নিনেভা · উচ্চ টাইগ্রিস / জুদি',
    descEn: 'Confirmed mission of Yunus at Nineveh and the broader Al-Judi region of Nuh.',
    descBn: 'ইউনুস (আ.)-এর নিনেভা এবং নূহ (আ.)-এর জুদি পর্বত অঞ্চল।',
  },
];

export function HomeView({
  prophets,
  language,
  onNavigate,
  onOpenRegion,
  onSelectProphet,
}: HomeViewProps) {
  const mappedProphets = prophets.filter((p) => typeof p.location.lat === 'number');

  return (
    <div className="bg-[#0B0B0D] text-[#EAE4D9]">
      {/* Hero Section: Two-column museum exhibition split with live interactive 3D globe */}
      <section className="mx-auto max-w-[1440px] px-5 pt-8 pb-10 md:px-8 lg:pt-10 lg:pb-12">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-5"
          >
            <p className="text-xs font-medium tracking-[0.14em] text-[#D6AD60]">
              {UI_COPY.home.kicker[language]}
            </p>

            <h1
              className="font-display mt-4 font-medium leading-[1.12] tracking-[0.02em] text-[#F4EDE2]"
              style={{ fontSize: 'clamp(2.2rem, 3.6vw, 3.45rem)', textWrap: 'balance' }}
            >
              {UI_COPY.home.headline[language]}
            </h1>

            <p className="mt-5 max-w-[58ch] text-[15px] leading-[1.75] text-[#B8AD9B]">
              {UI_COPY.home.subtitle[language]}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('atlas')}
                className="inline-flex cursor-pointer items-center gap-2.5 whitespace-nowrap shrink-0 border border-[#D6AD60] bg-[#D6AD60] px-6 py-3 text-xs font-semibold tracking-[0.1em] text-[#0B0B0D] transition-colors hover:bg-[#E5C27D]"
              >
                <span>{UI_COPY.home.primaryCta[language]}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('directory')}
                className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 border border-[#2C2924] bg-transparent px-5 py-3 text-xs font-medium tracking-[0.08em] text-[#EAE4D9] transition-colors hover:border-[#D6AD60] hover:text-[#D6AD60]"
              >
                <span>{UI_COPY.home.secondaryCta[language]}</span>
              </button>
            </div>
          </motion.div>

          {/* Right Dominant 3D Globe Showcase */}
          <div className="relative h-[420px] w-full overflow-hidden border border-[#2C2924] bg-[#09090B] lg:col-span-7 lg:h-[520px]">
            <ErrorBoundary
              fallback={
                <div className="flex h-full flex-col items-center justify-center p-8 text-center">
                  <Globe2 className="h-12 w-12 text-[#D6AD60]/60" />
                  <p className="mt-4 text-sm text-[#B8AD9B]">
                    {UI_COPY.atlas.webglFallback[language]}
                  </p>
                </div>
              }
            >
              <GlobeScene
                prophets={mappedProphets}
                selectedProphetId={null}
                onSelectProphet={onSelectProphet}
                language={language}
                showArcs
                showLabels={false}
                autoRotate
                resetSignal={0}
                zoomSignal={{ delta: 0, seq: 0 }}
                focusTarget={null}
              />
            </ErrorBoundary>

            <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] text-[#9A9184]">
              <span>
                {language === 'en'
                  ? 'Drag to rotate · Click any golden marker'
                  : 'ঘোরাতে টানুন · যেকোনো সোনালি চিহ্নে ক্লিক করুন'}
              </span>
              <span className="font-mono-tabular text-[#D6AD60]">25 · 01–25</span>
            </div>
          </div>
        </div>

        {/* Full-width 4-Column Quantitative Strip below Hero Split */}
        <div className="mt-10 grid grid-cols-2 border-y border-[#2C2924] md:grid-cols-4">
          {[
            { value: STATS.total, label: UI_COPY.home.statProphets[language] },
            { value: STATS.confirmed, label: UI_COPY.home.statConfirmed[language] },
            { value: STATS.disputed, label: UI_COPY.home.statDisputed[language] },
            { value: STATS.uncertain, label: UI_COPY.home.statUncertain[language] },
          ].map((stat, idx) => (
            <div
              key={idx}
              className={`px-5 py-5 ${idx > 0 ? 'md:border-l md:border-[#2C2924]' : ''} ${
                idx % 2 === 1 ? 'border-l border-[#2C2924]' : ''
              } ${idx >= 2 ? 'border-t border-[#2C2924] md:border-t-0' : ''}`}
            >
              <p className="font-display tabular-nums text-3xl font-medium text-[#D6AD60]">
                {String(stat.value).padStart(2, '0')}
              </p>
              <p className="mt-1 text-xs tracking-wide text-[#9A9184]">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Four-Layer Evidence Methodology */}
      <section className="border-b border-[#2C2924] bg-[#0F0F12]">
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-8 md:py-20">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-medium tracking-wide text-[#F3ECE0] md:text-3xl">
              {UI_COPY.home.methodTitle[language]}
            </h2>
            <p className="mt-3 text-[15px] leading-[1.7] text-[#B8AD9B]">
              {UI_COPY.home.methodIntro[language]}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-px bg-[#2C2924] md:grid-cols-2 lg:grid-cols-4">
            {UI_COPY.home.pillars.map((pillar) => (
              <div key={pillar.code} className="bg-[#131317] p-6">
                <p className="font-mono-tabular text-xs font-medium text-[#D6AD60]">
                  {pillar.code}.
                </p>
                <h3 className="font-display mt-3 text-base font-medium tracking-wide text-[#EAE4D9]">
                  {pillar.title[language]}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A89E8E]">
                  {pillar.body[language]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Explore Key Historical Regions */}
      <section className="mx-auto max-w-[1440px] px-5 py-16 md:px-8 md:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#2C2924] pb-5">
          <h2 className="font-display text-2xl font-medium tracking-wide text-[#F3ECE0] md:text-3xl">
            {UI_COPY.home.featuredTitle[language]}
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('timeline')}
            className="cursor-pointer whitespace-nowrap text-xs font-medium tracking-wide text-[#D6AD60] hover:text-[#E5C27D]"
          >
            {UI_COPY.nav.timeline[language]} →
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {FEATURED_REGIONS.map((reg) => (
            <button
              key={reg.id}
              type="button"
              onClick={() => onOpenRegion(reg.id)}
              className="group flex cursor-pointer flex-col justify-between border border-[#2C2924] bg-[#121216] p-6 text-left transition-colors hover:border-[#D6AD60]/60 hover:bg-[#09251D]/55"
            >
              <div>
                <p className="text-xs text-[#9E8048]">
                  {language === 'en' ? reg.countNoteEn : reg.countNoteBn}
                </p>
                <h3 className="font-display mt-2 text-xl font-medium text-[#F3ECE0] transition-colors group-hover:text-[#D6AD60]">
                  {REGION_LABELS[reg.id][language]}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#B8AD9B]">
                  {language === 'en' ? reg.descEn : reg.descBn}
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-[#D6AD60]">
                {language === 'en' ? 'Open region on globe' : 'মানচিত্রে এই অঞ্চল দেখুন'}
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
