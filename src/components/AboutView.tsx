import { ArrowRight } from 'lucide-react';
import { UI_COPY } from '../data/i18n';
import { Language, PageRoute } from '../types/atlas';

interface AboutViewProps {
  language: Language;
  onNavigate: (route: PageRoute) => void;
}

export function AboutView({ language, onNavigate }: AboutViewProps) {
  return (
    <div className="mx-auto max-w-3xl px-5 py-12 md:px-8 md:py-16">
      <div className="border-b border-[#2C2924] pb-8">
        <p className="text-xs font-medium tracking-[0.14em] text-[#D6AD60]">
          {UI_COPY.brand[language]}
        </p>
        <h1 className="font-display mt-3 text-3xl font-medium tracking-wide text-[#F3ECE0] md:text-4xl">
          {UI_COPY.about.title[language]}
        </h1>
        <p className="mt-4 text-base leading-[1.8] text-[#C7C0B3]">
          {UI_COPY.about.lead[language]}
        </p>
      </div>

      <div className="mt-10 space-y-10">
        {UI_COPY.about.sections.map((section, idx) => (
          <section key={idx} className="border-b border-[#22201C] pb-8 last:border-b-0">
            <h2 className="font-display text-xl font-medium tracking-wide text-[#EAE4D9]">
              {String(idx + 1).padStart(2, '0')}. {section.title[language]}
            </h2>
            <p className="mt-3 text-[15px] leading-[1.8] text-[#B8AD9B]">
              {section.body[language]}
            </p>
          </section>
        ))}
      </div>

      <div className="mt-8 border border-[#2C2924] bg-[#0D1A16] p-6">
        <p className="text-sm leading-relaxed text-[#C7C0B3]">
          {language === 'en'
            ? 'All 25 prophet entries in this atlas honor the distinction between revelation (Quran), authentic narration (Sahih Hadith), scholarly interpretation, and open historical uncertainty.'
            : 'এই মানচিত্রের ২৫টি বিবরণের প্রতিটিতেই ওহি (কুরআন), সহিহ হাদিস, ঐতিহাসিক বিশ্লেষণ এবং ভৌগোলিক অনিশ্চয়তার মধ্যকার পার্থক্য সুস্পষ্টভাবে রক্ষা করা হয়েছে।'}
        </p>
        <button
          type="button"
          onClick={() => onNavigate('atlas')}
          className="mt-5 inline-flex cursor-pointer items-center gap-2 border border-[#D6AD60] bg-[#D6AD60] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#0B0B0D] transition-colors hover:bg-[#E5C27D]"
        >
          <span>{UI_COPY.home.primaryCta[language]}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
