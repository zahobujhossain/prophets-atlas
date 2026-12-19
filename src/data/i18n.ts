import { CertaintyTier, RegionId } from '../types/atlas';

export const UI_COPY = {
  brand: {
    en: 'Prophets Atlas',
    bn: 'নবীদের মানচিত্র',
  },
  nav: {
    atlas: { en: '3D Atlas', bn: 'ত্রিমাত্রিক মানচিত্র' },
    directory: { en: 'Directory', bn: 'তালিকা' },
    timeline: { en: 'Timeline', bn: 'কালরেখা' },
    library: { en: 'Quran Library', bn: 'কুরআন গ্রন্থাগার' },
    about: { en: 'About', bn: 'পরিচিতি' },
  },
  home: {
    kicker: {
      en: 'An Interactive Historical & Geographical Museum',
      bn: 'একটি ইন্টারেক্টিভ ঐতিহাসিক ও ভৌগোলিক জাদুঘর',
    },
    headline: {
      en: 'Atlas of the 25 Prophets in the Holy Quran',
      bn: 'পবিত্র কুরআনে উল্লিখিত ২৫ জন নবীর ভৌগোলিক ও ঐতিহাসিক মানচিত্র',
    },
    subtitle: {
      en: 'Explore the known regions, disputed landscapes, Quranic citations, authentic Hadith, and classical scholarship surrounding every prophet named in the Quran—without inventing a single coordinate.',
      bn: 'কুরআনে নামোল্লিখিত প্রতিটি নবীর পরিচিত অঞ্চল, মতবিরোধপূর্ণ স্থান, কুরআনের আয়াত, সহিহ হাদিস ও প্রামাণ্য ঐতিহাসিক প্রেক্ষাপট অন্বেষণ করুন—কোনো কাল্পনিক স্থানাঙ্ক ছাড়াই।',
    },
    primaryCta: {
      en: 'Enter 3D Atlas',
      bn: 'ত্রিমাত্রিক মানচিত্রে প্রবেশ করুন',
    },
    secondaryCta: {
      en: 'Browse Directory',
      bn: 'তালিকা দেখুন',
    },
    statProphets: { en: 'Named Prophets', bn: 'নামোল্লিখিত নবী' },
    statConfirmed: { en: 'Confirmed Anchors', bn: 'নিশ্চিত অঞ্চল' },
    statDisputed: { en: 'Disputed / Broad Regions', bn: 'মতবিরোধপূর্ণ অঞ্চল' },
    statUncertain: { en: 'Unspecified Locations', bn: 'অনির্দিষ্ট স্থান' },
    methodTitle: {
      en: 'Committed to Scriptural & Historical Integrity',
      bn: 'কুরআন, সহিহ হাদিস ও ঐতিহাসিক সততার প্রতি অঙ্গীকারবদ্ধ',
    },
    methodIntro: {
      en: 'Traditional legends are never presented as established facts. Every entry separates four distinct layers of evidence so readers always know what is revealed, narrated, interpreted, or unknown.',
      bn: 'প্রচলিত জনশ্রুতিকে কখনোই প্রতিষ্ঠিত সত্য হিসেবে উপস্থাপন করা হয়নি। প্রতিটি বিবরণে চারটি পৃথক প্রমাণের স্তর আলাদাভাবে চিহ্নিত করা হয়েছে।',
    },
    pillars: [
      {
        code: 'A',
        title: { en: 'Quranic Evidence', bn: 'কুরআনের প্রত্যক্ষ প্রমাণ' },
        body: {
          en: 'Direct statements, named regions such as Makkah, Misr, Madyan, Al-Hijr, and Al-Judi, with Surah and Ayah references.',
          bn: 'কুরআনে সরাসরি উল্লিখিত ঘটনা ও স্থান—যেমন মক্কা, মিসর, মাদইয়ান, আল-হিজর ও জুদি পর্বত—সূরা ও আয়াত সূত্রসহ।',
        },
      },
      {
        code: 'B',
        title: { en: 'Authentic Hadith', bn: 'সহিহ হাদিস' },
        body: {
          en: 'Context verified from Sahih al-Bukhari and Sahih Muslim where reliably attested, never fabricated or loosely attributed.',
          bn: 'যেখানে নির্ভরযোগ্যভাবে বর্ণিত, কেবল সহিহ বুখারি ও সহিহ মুসলিমের প্রামাণ্য হাদিস উল্লেখ করা হয়েছে।',
        },
      },
      {
        code: 'C',
        title: { en: 'Scholarly Interpretation', bn: 'ঐতিহাসিক ও তাফসির বিশ্লেষণ' },
        body: {
          en: 'Historical observations from classical commentators and archaeologists, clearly marked as scholarly context.',
          bn: 'প্রাচীন মুফাসসির ও ঐতিহাসিকদের পর্যবেক্ষণ ও ব্যাখ্যা, স্পষ্টভাবে গবেষণামূলক মত হিসেবে চিহ্নিত।',
        },
      },
      {
        code: 'D',
        title: { en: 'Honest Uncertainty', bn: 'সৎ ভৌগোলিক অনিশ্চয়তা' },
        body: {
          en: 'Where exact locations are unknown—such as Adam, Idris, or Dhul-Kifl—no fake pinpoint is placed on the globe.',
          bn: 'যেসব নবীর সঠিক স্থান অজানা—যেমন আদম, ইদরিস বা যুল-কিফল—মানচিত্রে কোনো কাল্পনিক বিন্দু বসানো হয়নি।',
        },
      },
    ],
    featuredTitle: { en: 'Explore Key Regions', bn: 'প্রধান ঐতিহাসিক অঞ্চলসমূহ' },
  },
  atlas: {
    searchPlaceholder: {
      en: 'Search Arabic, Bengali, or English...',
      bn: 'আরবি, বাংলা বা ইংরেজিতে খুঁজুন...',
    },
    resetView: { en: 'Reset Camera', bn: 'ক্যামেরা রিসেট' },
    fullscreen: { en: 'Fullscreen', bn: 'পূর্ণপর্দা' },
    exitFullscreen: { en: 'Exit Fullscreen', bn: 'পূর্ণপর্দা বন্ধ' },
    showArcs: { en: 'Routes', bn: 'যাত্রাপথ' },
    showLabels: { en: 'Labels', bn: 'নাম' },
    autoRotate: { en: 'Rotate', bn: 'ঘূর্ণন' },
    hideControls: { en: 'Hide Controls', bn: 'নিয়ন্ত্রণ লুকান' },
    showControls: { en: 'Show Controls', bn: 'নিয়ন্ত্রণ দেখান' },
    legendTitle: { en: 'Map Legend', bn: 'মানচিত্র নির্দেশিকা' },
    unspecifiedTrayTitle: {
      en: 'Locations Not Pinpointed on Map',
      bn: 'মানচিত্রে চিহ্নিত নয় (অনির্দিষ্ট স্থান)',
    },
    dragHint: {
      en: 'Drag to orbit · Scroll to zoom · Click a golden marker or region ring',
      bn: 'ঘোরাতে টানুন · জুম করতে স্ক্রল করুন · চিহ্ন বা অঞ্চল বৃত্তে ক্লিক করুন',
    },
    webglFallback: {
      en: 'Interactive 3D view is unavailable in this browser context. Use the prophet list below to explore every entry.',
      bn: 'এই ব্রাউজারে ত্রিমাত্রিক দৃশ্য উপলব্ধ নয়। নিচের তালিকা থেকে প্রতিটি নবীর বিবরণ দেখুন।',
    },
    allRegions: { en: 'All Regions', bn: 'সকল অঞ্চল' },
    zoomIn: { en: 'Zoom In', bn: 'জুম ইন' },
    zoomOut: { en: 'Zoom Out', bn: 'জুম আউট' },
  },
  panel: {
    close: { en: 'Close', bn: 'বন্ধ করুন' },
    focusMap: { en: 'Focus on Globe', bn: 'মানচিত্রে দেখুন' },
    notPinpointed: {
      en: 'No precise coordinate is assigned to honor historical accuracy.',
      bn: 'ঐতিহাসিক সততা বজায় রাখতে কোনো নির্দিষ্ট স্থানাঙ্ক বসানো হয়নি।',
    },
    sections: {
      biography: { en: 'Biography & Background', bn: 'জীবনী ও ঐতিহাসিক পটভূমি' },
      events: { en: 'Key Life Events', bn: 'গুরুত্বপূর্ণ ঘটনাবলি' },
      geography: { en: 'Geographical Certainty', bn: 'ভৌগোলিক নিশ্চয়তা ও অঞ্চল' },
      quran: { en: 'Quranic References', bn: 'কুরআনের আয়াত সূত্র' },
      hadith: { en: 'Authentic Hadith', bn: 'সহিহ হাদিস সূত্র' },
      scholarly: { en: 'Scholarly Context', bn: 'ঐতিহাসিক ও গবেষণামূলক মত' },
      lessons: { en: 'Lessons & Significance', bn: 'শিক্ষা ও ঐতিহাসিক তাৎপর্য' },
      related: { en: 'Related Prophets', bn: 'সম্পর্কিত নবীগণ' },
    },
    noHadithNote: {
      en: 'No widely verified Sahih Hadith specifies additional geographical coordinates or detailed historical chronology for this prophet beyond the Quranic account.',
      bn: 'কুরআনের বিবরণের বাইরে এই নবীর নির্দিষ্ট ভৌগোলিক স্থান বা বিস্তারিত কালপঞ্জি সম্পর্কে কোনো সর্বজনস্বীকৃত সহিহ হাদিস পাওয়া যায় না।',
    },
    regionLabel: { en: 'Associated Region', bn: 'সংশ্লিষ্ট অঞ্চল' },
    periodLabel: { en: 'Approximate Period', bn: 'আনুমানিক সময়কাল' },
    basisLabel: {
      quran: { en: 'Quran', bn: 'কুরআন' },
      hadith: { en: 'Sahih Hadith', bn: 'সহিহ হাদিস' },
      scholarly: { en: 'Scholarly View', bn: 'গবেষণামূলক মত' },
      uncertainty: { en: 'Uncertain', bn: 'অনিশ্চিত' },
    },
  },
  directory: {
    title: { en: 'Directory of the 25 Prophets', bn: '২৫ জন নবীর পূর্ণাঙ্গ তালিকা' },
    subtitle: {
      en: 'Search by Arabic, Bengali, or English name, filter by historical region or geographical certainty, and sort alphabetically or chronologically.',
      bn: 'আরবি, বাংলা বা ইংরেজি নামে খুঁজুন, অঞ্চল বা ভৌগোলিক নিশ্চয়তা অনুযায়ী বাছাই করুন।',
    },
    sortAlpha: { en: 'Alphabetical', bn: 'বর্ণানুক্রমিক' },
    sortOrder: { en: 'Quranic Sequence', bn: 'ঐতিহাসিক ক্রম' },
    allCertainty: { en: 'All Levels', bn: 'সকল স্তর' },
    noResults: {
      en: 'No prophets match the current search or filter.',
      bn: 'বর্তমান অনুসন্ধান বা ফিল্টারে কোনো নবী পাওয়া যায়নি।',
    },
    clearFilters: { en: 'Reset Filters', bn: 'ফিল্টার রিসেট' },
  },
  timeline: {
    title: { en: 'Historical Sequence & Eras', bn: 'ঐতিহাসিক ক্রম ও যুগবিভাগ' },
    subtitle: {
      en: 'A historically responsible overview of the 25 prophets arranged across broad eras. Exact calendar dates are intentionally avoided where scriptural or archaeological evidence does not firmly establish them.',
      bn: 'বৃহত্তর যুগবিভাগ অনুযায়ী ২৫ জন নবীর ঐতিহাসিক ক্রম। যেখানে প্রামাণ্য দলিল নেই, সেখানে কোনো কাল্পনিক সাল-তারিখ উল্লেখ করা হয়নি।',
    },
    cautionNote: {
      en: 'Methodological Note: Classical Islamic historians recognize the general sequence of major eras (for example, Adam → Nuh → Ibrahim → Musa → Dawud → Isa → Muhammad ﷺ), while the precise chronological intervals between many prophets—such as Idris, Hud, Salih, Ayyub, Dhul-Kifl, and Yunus—remain approximate or debated.',
      bn: 'পদ্ধতিগত নোট: প্রধান যুগগুলোর সাধারণ ক্রম (যেমন আদম → নূহ → ইব্রাহিম → মূসা → দাউদ → ঈসা → মুহাম্মদ ﷺ) সর্বজনস্বীকৃত; তবে বহু নবীর মধ্যবর্তী সঠিক সময়কাল ও ব্যবধান আনুমানিক বা মতবিরোধপূর্ণ।',
    },
    eras: {
      early_humanity: {
        title: { en: '01. Early Humanity & First Messengers', bn: '০১. মানবজাতির সূচনা ও প্রাথমিক নবীগণ' },
        note: {
          en: 'No fixed calendar dates; spans earliest human history before recorded antiquity.',
          bn: 'নির্দিষ্ট কোনো খ্রিস্টপূর্ব তারিখ নেই; লিখিত ইতিহাসের পূর্ববর্তী সূচনালগ্ন।',
        },
      },
      patriarchs: {
        title: { en: '02. The Abrahamic Lineage & Arabian Messengers', bn: '০২. ইব্রাহিমি ধারা ও প্রাচীন আরবের নবীগণ' },
        note: {
          en: 'Broadly placed by historians within the ancient Near Eastern Bronze Age; exact dates remain approximate.',
          bn: 'ঐতিহাসিকদের মতে প্রাচীন নিকটপ্রাচ্যের ব্রোঞ্জ যুগ; সঠিক সাল-তারিখ আনুমানিক।',
        },
      },
      moses_era: {
        title: { en: '03. Egypt, Sinai & The Exodus', bn: '০৩. মিসর, সিনাই ও মুক্তিযাত্রা' },
        note: {
          en: 'Centered on the Egypt–Sinai corridor; exact pharaonic dynasty identification is debated among historians.',
          bn: 'মিসর ও সিনাই অঞ্চলকে কেন্দ্র করে; নির্দিষ্ট ফিরআউনের রাজবংশ নিয়ে গবেষকদের মধ্যে মতভেদ রয়েছে।',
        },
      },
      kingdoms_levant: {
        title: { en: '04. The Levant Kingdoms, Nineveh & Late Antiquity', bn: '০৪. শাম অঞ্চল, নিনেভা ও পরবর্তী নবীগণ' },
        note: {
          en: 'Roughly spanning the ancient Levantine monarchies through the early 1st century CE (Isa عليه السلام).',
          bn: 'প্রাচীন শাম অঞ্চলের শাসনকাল থেকে খ্রিস্টীয় প্রথম শতাব্দীর সূচনা পর্যন্ত (ঈসা আলাইহিস সালাম)।',
        },
      },
      final_message: {
        title: { en: '05. The Final Revelation', bn: '০৫. সর্বশেষ ও পূর্ণাঙ্গ রিসালাত' },
        note: {
          en: 'Firmly documented historical period: 570–632 CE in Makkah and Madinah, Hijaz.',
          bn: 'সুপ্রতিষ্ঠিত ঐতিহাসিক সময়কাল: ৫৭০–৬৩২ খ্রিস্টাব্দ, মক্কা ও মদিনা (হিজাজ)।',
        },
      },
    },
  },
  library: {
    title: { en: 'Quran Reference Library', bn: 'কুরআন সূত্র গ্রন্থাগার' },
    subtitle: {
      en: 'Curated Surah and Ayah references across all 25 prophets, highlighting passages that explicitly mention geographical locations alongside key narrative chapters.',
      bn: '২৫ জন নবীর সাথে সম্পর্কিত কুরআনের নির্বাচিত সূরা ও আয়াতসমূহ—যেখানে ভৌগোলিক স্থান সরাসরি উল্লিখিত সেগুলো বিশেষভাবে চিহ্নিত।',
    },
    allRefs: { en: 'All References', bn: 'সকল সূত্র' },
    geoOnly: { en: 'Geographical Mentions Only', bn: 'কেবল ভৌগোলিক উল্লেখ' },
    searchPlaceholder: {
      en: 'Search Surah name, prophet, or theme...',
      bn: 'সূরা, নবী বা বিষয় দিয়ে খুঁজুন...',
    },
    openProphet: { en: 'Open Prophet Profile', bn: 'প্রোফাইল খুলুন' },
  },
  about: {
    title: { en: 'About Prophets Atlas', bn: 'প্রজেক্ট পরিচিতি' },
    lead: {
      en: 'A digital historical exhibition designed to present the geography and scriptural heritage of the 25 prophets mentioned by name in the Holy Quran with scholarly restraint and clarity.',
      bn: 'পবিত্র কুরআনে নামোল্লিখিত ২৫ জন নবীর ভৌগোলিক ও ঐতিহাসিক ঐতিহ্যকে গবেষণামূলক সংযম ও স্বচ্ছতার সাথে উপস্থাপনের উদ্দেশ্যে নির্মিত একটি ডিজিটাল জাদুঘর।',
    },
    sections: [
      {
        title: { en: 'Why Geographical Honesty Matters', bn: 'কেন ভৌগোলিক সততা জরুরি' },
        body: {
          en: 'Popular online maps frequently place precise pins on legendary birthplaces, disputed graves, or unverified cities for prophets whose exact locations are never named in the Quran or authentic Hadith. Prophets Atlas deliberately refuses to do so. Only places attested directly in the Quran or firmly grounded historical consensus receive anchored markers; debated areas appear as broad translucent rings, and unknown locations are clearly listed without map pins.',
          bn: 'অনেক অনলাইন মানচিত্রেই প্রচলিত জনশ্রুতি বা অনিশ্চিত কবরের ওপর ভিত্তি করে নির্দিষ্ট বিন্দু বসানো হয়। প্রফেটস অ্যাটলাস সচেতনভাবে এই প্রথা থেকে বিরত থাকে। কেবল কুরআনে সরাসরি উল্লিখিত বা সুপ্রতিষ্ঠিত ঐতিহাসিক অঞ্চলেই নির্দিষ্ট চিহ্ন বসানো হয়েছে; মতবিরোধপূর্ণ স্থানগুলো প্রশস্ত বৃত্ত হিসেবে দেখানো হয়েছে এবং অজানা স্থানগুলোকে মানচিত্রে বিন্দুহীন রাখা হয়েছে।',
        },
      },
      {
        title: { en: 'Source Hierarchy', bn: 'তথ্যসূত্রের স্তরবিন্যাস' },
        body: {
          en: '1. The Holy Quran (standard Hafs numbering) is the primary and authoritative reference. 2. Authentic Hadith from Sahih al-Bukhari and Sahih Muslim are cited where relevant without fabricating uncertain narration numbers. 3. Classical Islamic scholarship (such as Tafsir Ibn Kathir and historical geography) and modern archaeology are explicitly labeled as interpretation. 4. Unresolved questions remain openly marked as uncertain.',
          bn: '১. পবিত্র কুরআন (হাফস আয়াত গণনা) প্রধান ও চূড়ান্ত উৎস। ২. প্রাসঙ্গিক ক্ষেত্রে কেবল সহিহ বুখারি ও সহিহ মুসলিমের প্রামাণ্য হাদিস উল্লেখ করা হয়েছে। ৩. তাফসিরে ইবনে কাসির ও প্রাচীন ঐতিহাসিকদের ব্যাখ্যা স্পষ্টভাবে গবেষণামূলক মত হিসেবে চিহ্নিত। ৪. অমীমাংসিত বিষয়গুলোকে অকপটে অনিশ্চিত হিসেবে দেখানো হয়েছে।',
        },
      },
      {
        title: { en: 'Cartographic Data & 3D Rendering', bn: 'মানচিত্রের উপাত্ত ও ত্রিমাত্রিক উপস্থাপনা' },
        body: {
          en: 'The interactive 3D stone-relief globe is rendered in real time with Three.js and React Three Fiber using accurate vector coastline data compiled into high-resolution procedural sandstone relief, bathymetry, and roughness maps. All rendering executes locally in the browser with optimized geometry and graceful fallback support.',
          bn: 'ত্রিমাত্রিক পাথর-খোদাইকৃত গ্লোবটি Three.js ও React Three Fiber ব্যবহার করে সরাসরি ব্রাউজারে রেন্ডার করা হয়েছে। এতে প্রকৃত ভৌগোলিক উপকূলরেখা ও পদ্ধতিগতভাবে তৈরি বেলেপাথর রিলিফ টেক্সচার ব্যবহৃত হয়েছে।',
        },
      },
    ],
  },
} as const;

export const REGION_LABELS: Record<RegionId, { en: string; bn: string }> = {
  hijaz: { en: 'Hijaz (Arabian Peninsula)', bn: 'হিজাজ (আরব উপদ্বীপ)' },
  levant: { en: 'Levant (Historical Palestine & Syria)', bn: 'শাম (ঐতিহাসিক ফিলিস্তিন ও সিরিয়া)' },
  egypt_sinai: { en: 'Egypt & Sinai Corridor', bn: 'মিসর ও সিনাই অঞ্চল' },
  mesopotamia: { en: 'Mesopotamia & Upper Tigris', bn: 'মেসোপটেমিয়া ও উচ্চ টাইগ্রিস' },
  southern_arabia: { en: 'Southern Arabia', bn: 'দক্ষিণ আরব' },
  unspecified: { en: 'Unspecified / Broadly Unknown', bn: 'অনির্দিষ্ট / অজানা স্থান' },
};

export const CERTAINTY_META: Record<
  CertaintyTier,
  {
    en: string;
    bn: string;
    shortEn: string;
    shortBn: string;
    color: string;
    descEn: string;
    descBn: string;
  }
> = {
  confirmed: {
    en: 'Confirmed Historical Region',
    bn: 'নিশ্চিত ঐতিহাসিক অঞ্চল',
    shortEn: 'Confirmed',
    shortBn: 'নিশ্চিত',
    color: '#D6AD60',
    descEn: 'Named explicitly in the Quran or firmly established by authentic Hadith and broad historical consensus.',
    descBn: 'কুরআনে সরাসরি উল্লিখিত অথবা সহিহ হাদিস ও সর্বজনস্বীকৃত ঐতিহাসিক প্রমাণে সুপ্রতিষ্ঠিত।',
  },
  disputed: {
    en: 'Broad / Disputed Region',
    bn: 'বৃহত্তর বা মতবিরোধপূর্ণ অঞ্চল',
    shortEn: 'Disputed',
    shortBn: 'মতবিরোধপূর্ণ',
    color: '#9C8255',
    descEn: 'Associated with a broad region; exact city or ancient site identification remains debated among scholars.',
    descBn: 'বৃহত্তর একটি অঞ্চলের সাথে সম্পর্কিত; তবে সঠিক নগরী বা প্রাচীন স্থানের পরিচয় নিয়ে মতভেদ রয়েছে।',
  },
  uncertain: {
    en: 'Uncertain / Unknown Location',
    bn: 'অনিশ্চিত বা অজানা স্থান',
    shortEn: 'Uncertain',
    shortBn: 'অনিশ্চিত',
    color: '#6E7A74',
    descEn: 'No specific geographical coordinate is stated in the Quran or authentic Hadith. No marker pin is placed.',
    descBn: 'কুরআন বা সহিহ হাদিসে নির্দিষ্ট কোনো স্থানের উল্লেখ নেই; মানচিত্রে কোনো পিন বসানো হয়নি।',
  },
};
