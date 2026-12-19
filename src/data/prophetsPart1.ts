import { Prophet } from '../types/atlas';

export const PROPHETS_PART_1: Prophet[] = [
  {
    id: 'adam',
    order: 1,
    nameEn: 'Adam',
    nameAr: 'آدم',
    honorificAr: 'عليه السلام',
    nameBn: 'আদম (আ.)',
    title: {
      en: 'First Human & First Prophet',
      bn: 'প্রথম মানব ও প্রথম নবী',
    },
    regionId: 'unspecified',
    certainty: 'uncertain',
    location: {
      regionLabel: {
        en: 'Earth (Exact Location Unknown)',
        bn: 'পৃথিবী (সঠিক স্থান অজানা)',
      },
      certaintyNote: {
        en: 'Neither the Quran nor authentic Sahih Hadith identifies where Adam (AS) descended upon Earth. Traditions naming Sri Lanka (Sarandib), India, or specific Arabian sites belong to later folklore and classical speculation, not established scripture.',
        bn: 'কুরআন বা সহিহ হাদিসে কোথাও উল্লেখ নেই যে হযরত আদম (আ.) পৃথিবীর ঠিক কোন স্থানে অবতরণ করেছিলেন। শ্রীলঙ্কা (সরন্দীপ) বা নির্দিষ্ট কোনো স্থানের কথা প্রচলিত জনশ্রুতি মাত্র।',
      },
    },
    eraGroup: 'early_humanity',
    periodLabel: {
      en: 'Earliest Human Antiquity',
      bn: 'মানব ইতিহাসের সূচনালগ্ন',
    },
    chronologyNote: {
      en: 'No exact calendar date is given in Islamic scripture.',
      bn: 'ইসলামী দলিলে নির্দিষ্ট কোনো সাল-তারিখ উল্লেখ নেই।',
    },
    biography: {
      en: 'Allah created Adam (AS) directly from clay, breathed life into him, taught him the names of all things, and appointed him as a vicegerent (khalifah) upon the earth. Placed initially in Paradise with his spouse Hawwa, they were tested by the forbidden tree, deceived by Iblis, and turned sincerely back to Allah in repentance. Their repentance was accepted, and they were sent down to earth to begin human civilization with guidance.',
      bn: 'আল্লাহ তাআলা হযরত আদম (আ.)-কে মাটি থেকে সৃষ্টি করেন, তাঁর মধ্যে রূহ ফুঁকে দেন এবং তাঁকে সকল কিছুর নাম শিক্ষা দেন। পৃথিবীতে খলিফা বা প্রতিনিধি হিসেবে মনোনীত এই প্রথম মানব ও তাঁর স্ত্রী হাওয়া (আ.)-কে জান্নাতে রাখা হয়। নিষিদ্ধ বৃক্ষের পরীক্ষায় ইবলিসের প্ররোচনার পর তাঁরা অনুতপ্ত হয়ে তওবা করলে আল্লাহ তা কবুল করেন এবং মানবজাতির সূচনার জন্য তাঁদের পৃথিবীতে প্রেরণ করেন।',
    },
    historicalBackground: {
      en: 'In Islamic theology and historical perspective, Adam represents the shared origin of all humankind regardless of ethnicity or language, establishing monotheism (tawhid) as the original human state.',
      bn: 'ইসলামী দৃষ্টিভঙ্গিতে আদম (আ.) সকল মানুষের অভিন্ন আদি পিতা, এবং তাঁর মাধ্যমেই একত্ববাদ (তাওহিদ) মানবজাতির মূল ও প্রাথমিক আদর্শ হিসেবে প্রতিষ্ঠিত হয়।',
    },
    keyEvents: [
      {
        title: { en: 'Creation and Knowledge of Names', bn: 'সৃষ্টি ও নামসমূহের জ্ঞানদান' },
        description: {
          en: 'Allah honored Adam above the angels by teaching him knowledge of creation and commanding them to bow in respect.',
          bn: 'আল্লাহ আদম (আ.)-কে সৃষ্টিজগতের নামসমূহের জ্ঞান দান করে ফেরেশতাদের ওপর মর্যাদাশীল করেন।',
        },
        basis: 'quran',
      },
      {
        title: { en: 'Test in Paradise and Repentance', bn: 'জান্নাতের পরীক্ষা ও তওবা কবুল' },
        description: {
          en: 'After slipping through the whisper of Iblis, Adam received words of repentance from his Lord and was forgiven.',
          bn: 'ইবলিসের প্ররোচনার পর আদম (আ.) আল্লাহর শেখানো বাক্যের মাধ্যমে তওবা করেন এবং ক্ষমা লাভ করেন।',
        },
        basis: 'quran',
      },
      {
        title: { en: 'Descent to Earth', bn: 'পৃথিবীতে অবতরণ' },
        description: {
          en: 'Sent to earth with divine promise of guidance so humanity would never be left without prophets.',
          bn: 'হিদায়াতের প্রতিশ্রুতিসহ পৃথিবীতে প্রেরিত হন, যাতে মানবজাতি কখনো পথপ্রদর্শক ছাড়া না থাকে।',
        },
        basis: 'quran',
      },
    ],
    quranReferences: [
      {
        surahNumber: 2,
        surahNameEn: 'Al-Baqarah',
        surahNameAr: 'البقرة',
        surahNameBn: 'আল-বাকারা',
        ayahRange: '30–37',
        summary: {
          en: 'Appointment of Adam as vicegerent, teaching of names, test, and accepted repentance.',
          bn: 'পৃথিবীতে খলিফা হিসেবে নিয়োগ, নাম শিক্ষা, পরীক্ষা এবং তওবা কবুলের বিবরণ।',
        },
        topicTag: { en: 'Creation & Repentance', bn: 'সৃষ্টি ও তওবা' },
      },
      {
        surahNumber: 7,
        surahNameEn: 'Al-Araf',
        surahNameAr: 'الأعراف',
        surahNameBn: 'আল-আরাফ',
        ayahRange: '11–25',
        summary: {
          en: 'Refusal of Iblis, warning to Adam and Hawwa, and descent to earth.',
          bn: 'ইবলিসের অবাধ্যতা, আদম ও হাওয়াকে সতর্কবার্তা এবং পৃথিবীতে অবতরণ।',
        },
        topicTag: { en: 'Trial of Iblis', bn: 'ইবলিসের পরীক্ষা' },
      },
      {
        surahNumber: 20,
        surahNameEn: 'Ta-Ha',
        surahNameAr: 'طه',
        surahNameBn: 'ত্বা-হা',
        ayahRange: '115–123',
        summary: {
          en: 'Divine covenant, forgetfulness, choosing Adam, and promise of guidance.',
          bn: 'আল্লাহর অঙ্গীকার, বিস্মৃতি, আদমকে মনোনীত করা ও হিদায়াতের প্রতিশ্রুতি।',
        },
        topicTag: { en: 'Guidance', bn: 'হিদায়াত' },
      },
    ],
    hadithReferences: [
      {
        collection: 'Sahih al-Bukhari',
        reference: 'Book of Prophets (Kitab Ahadith al-Anbiya)',
        summary: {
          en: 'Authentic narrations recount Allah’s creation of Adam and his encounter with the prophets during the Isra and Mi‘raj and the Hadith of Intercession.',
          bn: 'হযরত আদম (আ.)-এর সৃষ্টি, মেরাজের রজনীতে সাক্ষাৎ এবং শাফায়াতের হাদিসে তাঁর উল্লেখ সহিহ বুখারিতে বর্ণিত রয়েছে।',
        },
        authenticity: 'Sahih',
      },
    ],
    scholarlyContext: {
      en: 'Classical exegetes such as Ibn Kathir note the diversity of historical reports about Adam’s earthly abode without authenticating any single site as definitively binding. Therefore, no map pin is displayed.',
      bn: 'ইমাম ইবনে কাসিরসহ প্রখ্যাত মুফাসসিরগণ আদম (আ.)-এর অবস্থান সম্পর্কে বিভিন্ন বর্ণনা উল্লেখ করলেও কোনো একটি স্থানকে নিশ্চিত হিসেবে সাব্যস্ত করেননি।',
    },
    lessons: [
      {
        en: 'Sincere repentance restores human dignity after error.',
        bn: 'ভুলের পর আন্তরিক তওবা মানুষের মর্যাদা পুনরুদ্ধার করে।',
      },
      {
        en: 'Knowledge and humility are foundational trusts of humanity.',
        bn: 'জ্ঞান ও বিনয় মানবজাতির মৌলিক আমানত।',
      },
    ],
    relatedProphetIds: ['idris', 'nuh', 'ibrahim'],
    mentionCountNote: { en: 'Mentioned 25 times by name in the Quran', bn: 'কুরআনে ২৫ বার নাম উল্লেখিত' },
  },
  {
    id: 'idris',
    order: 2,
    nameEn: 'Idris',
    nameAr: 'إدريس',
    honorificAr: 'عليه السلام',
    nameBn: 'ইদরিস (আ.)',
    title: {
      en: 'Man of Truth & Raised Station',
      bn: 'সত্যবাদী ও উচ্চ মর্যাদাপূর্ণ নবী',
    },
    regionId: 'unspecified',
    certainty: 'uncertain',
    location: {
      regionLabel: {
        en: 'Ancient Near East (Unspecified)',
        bn: 'প্রাচীন নিকটপ্রাচ্য (অনির্দিষ্ট)',
      },
      certaintyNote: {
        en: 'The Quran praises Idris (AS) without naming his city, homeland, or century. Later historians speculated variously about Babylon or Egypt, while authentic sources do not confirm any site.',
        bn: 'কুরআনে হযরত ইদরিস (আ.)-এর কোনো দেশ, নগরী বা শতাব্দীর নাম উল্লেখ নেই। ব্যাবিলন বা মিসর সম্পর্কে পরবর্তী ঐতিহাসিকদের মতামত নিশ্চিত নয়।',
      },
    },
    eraGroup: 'early_humanity',
    periodLabel: {
      en: 'Early Human Antiquity (Uncertain)',
      bn: 'প্রাচীন যুগ (অনিশ্চিত)',
    },
    chronologyNote: {
      en: 'Scholars generally place him among the earliest prophets; whether before or after Nuh is discussed in some reports, though the majority place him before Nuh.',
      bn: 'অধিকাংশ ঐতিহাসিক তাঁকে নূহ (আ.)-এর পূর্ববর্তী প্রাথমিক নবীদের অন্তর্ভুক্ত মনে করেন।',
    },
    biography: {
      en: 'Idris (AS) is honored in the Quran as a truthful man (siddiq) and a prophet whom Allah raised to a high station. He is also remembered alongside Ismail and Dhul-Kifl among those known for steadfast patience and righteous mercy.',
      bn: 'কুরআনে হযরত ইদরিস (আ.)-কে একজন অত্যন্ত সত্যবাদী (সিদ্দিক) ও নবী হিসেবে প্রশংসা করা হয়েছে, যাঁকে আল্লাহ উচ্চ মর্যাদায় উন্নীত করেছেন। ধৈর্যশীল ও নেককার নবীদের তালিকায় তাঁকে স্মরণ করা হয়েছে।',
    },
    historicalBackground: {
      en: 'Because Quranic verses concerning Idris are concise, historical scholarship emphasizes restraint rather than adopting unverified legends.',
      bn: 'ইদরিস (আ.) সম্পর্কে কুরআনের বিবরণ সংক্ষিপ্ত হওয়ায় গবেষকরা অপ্রমাণিত জনশ্রুতির পরিবর্তে ঐতিহাসিক সংযম অবলম্বনের পরামর্শ দেন।',
    },
    keyEvents: [
      {
        title: { en: 'Raised to a High Station', bn: 'উচ্চ মর্যাদায় উন্নীতকরণ' },
        description: {
          en: 'Surah Maryam explicitly states that Allah raised Idris to a lofty station (makan aliyyan).',
          bn: 'সূরা মারইয়ামে স্পষ্টভাবে উল্লেখ আছে যে আল্লাহ তাঁকে উচ্চ স্থানে উন্নীত করেছেন।',
        },
        basis: 'quran',
      },
      {
        title: { en: 'Encounter in the Fourth Heaven', bn: 'চতুর্থ আসমানে সাক্ষাৎ' },
        description: {
          en: 'During the night journey (Mi‘raj), Prophet Muhammad ﷺ greeted Idris in the fourth heaven.',
          bn: 'মেরাজের রজনীতে রাসুলুল্লাহ ﷺ চতুর্থ আসমানে হযরত ইদরিস (আ.)-এর সাথে সাক্ষাৎ করেন।',
        },
        basis: 'hadith',
      },
    ],
    quranReferences: [
      {
        surahNumber: 19,
        surahNameEn: 'Maryam',
        surahNameAr: 'مريم',
        surahNameBn: 'মারইয়াম',
        ayahRange: '56–57',
        summary: {
          en: 'Praises Idris as truthful, a prophet, and raised to a high station.',
          bn: 'ইদরিসকে সত্যবাদী, নবী ও উচ্চ মর্যাদার অধিকারী হিসেবে উল্লেখ।',
        },
        topicTag: { en: 'Character & Status', bn: 'মর্যাদা ও চরিত্র' },
      },
      {
        surahNumber: 21,
        surahNameEn: 'Al-Anbiya',
        surahNameAr: 'الأنبياء',
        surahNameBn: 'আল-আম্বিয়া',
        ayahRange: '85–86',
        summary: {
          en: 'Groups Idris among the patient and righteous admitted into Allah’s mercy.',
          bn: 'ধৈর্যশীল ও সৎকর্মশীল নবীদের অন্তর্ভুক্ত হিসেবে তাঁর প্রশংসা।',
        },
        topicTag: { en: 'Patience', bn: 'ধৈর্য' },
      },
    ],
    hadithReferences: [
      {
        collection: 'Sahih al-Bukhari & Sahih Muslim',
        reference: 'Book of the Night Journey (Al-Isra wal-Mi‘raj)',
        summary: {
          en: 'Prophet Muhammad ﷺ met Idris (AS) in the fourth heaven, who welcomed him as a righteous brother and prophet.',
          bn: 'মেরাজের বর্ণনায় চতুর্থ আসমানে ইদরিস (আ.)-এর সাথে সাক্ষাৎ ও সালাম বিনিময়ের ঘটনা সহিহ বুখারি ও মুসলিমে বর্ণিত।',
        },
        authenticity: 'Sahih',
      },
    ],
    scholarlyContext: {
      en: 'Classical commentators discuss reports linking Idris with early literacy, astronomy, or sewing, but note that such details derive from historical traditions rather than direct Quranic text.',
      bn: 'লিখনবিদ্যা বা জ্যোতির্বিদ্যার সূচনার সাথে ইদরিস (আ.)-এর সম্পৃক্ততার বর্ণনাগুলো ঐতিহাসিক ঐতিহ্যের অন্তর্গত, প্রত্যক্ষ কুরআনের বাণী নয়।',
    },
    lessons: [
      {
        en: 'Truthfulness and quiet perseverance elevate a believer before Allah.',
        bn: 'সত্যবাদিতা ও নীরব ধৈর্য মানুষকে আল্লাহর কাছে মর্যাদাবান করে।',
      },
    ],
    relatedProphetIds: ['adam', 'nuh', 'dhulkifl'],
    mentionCountNote: { en: 'Mentioned 2 times by name in the Quran', bn: 'কুরআনে ২ বার নাম উল্লেখিত' },
  },
  {
    id: 'nuh',
    order: 3,
    nameEn: 'Nuh',
    nameAr: 'نوح',
    honorificAr: 'عليه السلام',
    nameBn: 'নূহ (আ.)',
    title: {
      en: 'First Great Messenger & Builder of the Ark',
      bn: 'দীর্ঘ দাওয়াতের নবী ও নৌকার নির্মাতা',
    },
    regionId: 'mesopotamia',
    certainty: 'disputed',
    location: {
      lat: 37.38,
      lng: 42.49,
      regionRadiusDeg: 6.5,
      regionLabel: {
        en: 'Upper Mesopotamia / Mount Judi Region',
        bn: 'উচ্চ মেসোপটেমিয়া / জুদি পর্বত অঞ্চল',
      },
      certaintyNote: {
        en: 'Surah Hud (11:44) explicitly states the Ark came to rest on al-Judi. Many classical historians identify it with Mount Cudi in southeastern Anatolia (northern Mesopotamia borderlands), though exact sites of Nuh’s earlier preaching remain debated across Mesopotamia.',
        bn: 'সূরা হুদের ৪৪ নম্বর আয়াতে স্পষ্টভাবে উল্লেখ আছে যে নৌকা জুদি পর্বতে স্থির হয়েছিল। বহু ঐতিহাসিক একে দক্ষিণ-পূর্ব তুরস্কের জুদি পর্বত (উচ্চ মেসোপটেমিয়া সীমান্ত) হিসেবে চিহ্নিত করলেও তাঁর পূর্ববর্তী দাওয়াতি অঞ্চল নিয়ে মতভেদ রয়েছে।',
      },
    },
    eraGroup: 'early_humanity',
    periodLabel: {
      en: 'Pre-Literate Ancient Mesopotamia',
      bn: 'প্রাচীন মেসোপটেমিয়া (অনিশ্চিত তারিখ)',
    },
    chronologyNote: {
      en: 'The Quran specifies 950 years of preaching among his people (29:14), without assigning a Gregorian or BCE date.',
      bn: 'কুরআনে ৯৫০ বছর দাওয়াত প্রদানের কথা বলা হয়েছে (২৯:১৪), তবে কোনো খ্রিস্টপূর্ব সাল দেওয়া হয়নি।',
    },
    biography: {
      en: 'Nuh (AS) called his people day and night, publicly and privately, for 950 years to worship Allah alone and abandon idols. Despite relentless mockery and rejection by the elite—including disbelief within his own household—he remained steadfast. Commanded by Allah, he constructed the Ark, gathered the believers and pairs of living creatures, and survived the great flood until the vessel settled upon Mount Judi.',
      bn: 'নূহ (আ.) তাঁর জাতিকে ৯৫০ বছর ধরে দিনরাত, প্রকাশ্যে ও গোপনে এক আল্লাহর ইবাদতের দিকে আহ্বান করেন। প্রভাবশালী শ্রেণির উপহাস ও প্রত্যাখ্যান সত্ত্বেও তিনি অবিচল ছিলেন। আল্লাহর নির্দেশে তিনি নৌকা নির্মাণ করেন এবং বিশ্বাসী ও প্রাণিকুলের জোড়া নিয়ে মহাপ্লাবন থেকে রক্ষা পান; অতঃপর নৌকা জুদি পর্বতে স্থির হয়।',
    },
    historicalBackground: {
      en: 'Islamic scholarship recognizes Nuh as one of the five messengers of firm resolve (Ulul Azm) and the first messenger sent to address widespread polytheism after humanity diverged from Adam’s pure monotheism.',
      bn: 'নূহ (আ.) উলুল আজম (দৃঢ়প্রতিজ্ঞ) পাঁচজন রাসুলের অন্যতম এবং আদম (আ.)-এর একত্ববাদ থেকে বিচ্যুত মানবজাতির প্রতি প্রেরিত প্রথম রাসুল হিসেবে স্বীকৃত।',
    },
    keyEvents: [
      {
        title: { en: '950 Years of Steadfast Preaching', bn: '৯৫০ বছরের নিরলস দাওয়াত' },
        description: {
          en: 'Called his community using every gentle and direct argument without losing patience.',
          bn: 'ধৈর্য না হারিয়ে প্রকাশ্যে ও গোপনে বিভিন্ন উপায়ে জাতিকে তাওহিদের পথে ডাকেন।',
        },
        basis: 'quran',
      },
      {
        title: { en: 'Building the Ark & The Flood', bn: 'নৌকা নির্মাণ ও মহাপ্লাবন' },
        description: {
          en: 'Constructed the vessel under divine instruction while mocked by disbelievers before the waters rose.',
          bn: 'অবিশ্বাসীদের উপহাসের মাঝে আল্লাহর নির্দেশে নৌকা তৈরি করেন এবং মহাপ্লাবনে বিশ্বাসীরা মুক্তি পান।',
        },
        basis: 'quran',
      },
      {
        title: { en: 'Resting on Al-Judi', bn: 'জুদি পর্বতে নৌকার অবস্থান' },
        description: {
          en: 'Quran 11:44 explicitly records that the waters receded and the Ark rested on Mount Judi.',
          bn: 'সূরা হুদ (১১:৪৪)-এ স্পষ্টভাবে উল্লেখ রয়েছে যে পানি শুকিয়ে যাওয়ার পর নৌকা জুদি পর্বতে স্থির হয়।',
        },
        basis: 'quran',
      },
    ],
    quranReferences: [
      {
        surahNumber: 11,
        surahNameEn: 'Hud',
        surahNameAr: 'هود',
        surahNameBn: 'হুদ',
        ayahRange: '25–49',
        summary: {
          en: 'Full account of Nuh’s debate, the Ark, the flood, and explicitly landing on al-Judi (11:44).',
          bn: 'নূহ (আ.)-এর দাওয়াত, নৌকা নির্মাণ, মহাপ্লাবন ও জুদি পর্বতে অবতরণের পূর্ণ বিবরণ।',
        },
        topicTag: { en: 'Mount Judi Named', bn: 'জুদি পর্বতের উল্লেখ' },
        isDirectGeography: true,
      },
      {
        surahNumber: 29,
        surahNameEn: 'Al-Ankabut',
        surahNameAr: 'العنكبوت',
        surahNameBn: 'আল-আনকাবুত',
        ayahRange: '14–15',
        summary: {
          en: 'Mentions Nuh living among his people for 950 years before the flood.',
          bn: 'প্লাবনের পূর্বে ৯৫০ বছর তাঁর জাতির মাঝে অবস্থানের উল্লেখ।',
        },
        topicTag: { en: 'Duration', bn: 'সময়কাল' },
      },
      {
        surahNumber: 71,
        surahNameEn: 'Nuh',
        surahNameAr: 'نوح',
        surahNameBn: 'নূহ',
        ayahRange: '1–28',
        summary: {
          en: 'Dedicated chapter recounting Nuh’s supplications and persistent methods of calling his people.',
          bn: 'নূহ (আ.)-এর দাওয়াতি কৌশল ও প্রার্থনায় উৎসর্গীকৃত সম্পূর্ণ সূরা।',
        },
        topicTag: { en: 'Full Chapter', bn: 'পূর্ণ সূরা' },
      },
    ],
    hadithReferences: [
      {
        collection: 'Sahih al-Bukhari',
        reference: 'Book of Tafsir / Hadith of Intercession',
        summary: {
          en: 'Identifies Nuh (AS) as the first messenger sent by Allah to the inhabitants of the earth.',
          bn: 'শাফায়াতের সহিহ হাদিসে নূহ (আ.)-কে পৃথিবীবাসীর প্রতি প্রেরিত প্রথম রাসুল হিসেবে উল্লেখ করা হয়েছে।',
        },
        authenticity: 'Sahih',
      },
    ],
    scholarlyContext: {
      en: 'Notice the Quran says "al-Judi" (11:44), not Mount Ararat. Classical Arab geographers locate al-Judi in the Jazira region near the upper Tigris. Whether the flood was global or regional is also discussed among Muslim scholars.',
      bn: 'উল্লেখযোগ্য যে কুরআনে আরারাত নয়, বরং "আল-জুদি" নামটি ব্যবহৃত হয়েছে। প্রাচীন ভূগোলবিদগণ এটিকে উচ্চ টাইগ্রিসের তীরবর্তী জাজিরা অঞ্চলের সাথে যুক্ত করেছেন।',
    },
    lessons: [
      {
        en: 'Success in prophethood is measured by faithfulness, not by the number of followers.',
        bn: 'সত্য প্রচারের সাফল্য অনুসারীর সংখ্যায় নয়, বরং অবিচল নিষ্ঠায় নিহিত।',
      },
      {
        en: 'Righteousness transcends lineage, as illustrated by Nuh’s son.',
        bn: 'সৎকর্ম বংশপরিচয়ের ঊর্ধ্বে—নূহ (আ.)-এর পুত্রের ঘটনা তার প্রমাণ।',
      },
    ],
    relatedProphetIds: ['adam', 'idris', 'hud', 'ibrahim'],
    mentionCountNote: { en: 'Mentioned 43 times by name in the Quran', bn: 'কুরআনে ৪৩ বার নাম উল্লেখিত' },
  },
  {
    id: 'hud',
    order: 4,
    nameEn: 'Hud',
    nameAr: 'هود',
    honorificAr: 'عليه السلام',
    nameBn: 'হুদ (আ.)',
    title: {
      en: 'Messenger to the People of ‘Ad',
      bn: 'আদ জাতির প্রতি প্রেরিত নবী',
    },
    regionId: 'southern_arabia',
    certainty: 'disputed',
    location: {
      lat: 16.5,
      lng: 49.0,
      regionRadiusDeg: 6.0,
      regionLabel: {
        en: 'Al-Ahqaf / Southern Arabian Peninsula',
        bn: 'আল-আহকাফ / দক্ষিণ আরব উপদ্বীপ',
      },
      certaintyNote: {
        en: 'Surah al-Ahqaf (46:21) places Hud among his people in the winding sandhills (al-Ahqaf). Most classical scholars locate al-Ahqaf across southern Arabia (Hadramawt / Yemen–Oman borderlands), though exact site ruins remain debated.',
        bn: 'সূরা আল-আহকাফের ২১ নম্বর আয়াতে ‘আল-আহকাফ’ (বালুর টিলা) অঞ্চলের উল্লেখ রয়েছে। অধিকাংশ গবেষক এটিকে দক্ষিণ আরবের হাদরামাউত ও ইয়েমেন-ওমান সীমান্ত অঞ্চলে চিহ্নিত করেন, তবে নির্দিষ্ট ধ্বংসাবশেষ নিয়ে মতভেদ রয়েছে।',
      },
    },
    eraGroup: 'patriarchs',
    periodLabel: {
      en: 'Ancient Southern Arabia',
      bn: 'প্রাচীন দক্ষিণ আরব (আনুমানিক)',
    },
    chronologyNote: {
      en: 'Quran 7:69 notes the people of ‘Ad came as successors after the people of Nuh.',
      bn: 'কুরআন (৭:৬৯) অনুযায়ী নূহ (আ.)-এর জাতির পর আদ জাতিকে উত্তরাধিকারী করা হয়েছিল।',
    },
    biography: {
      en: 'Hud (AS) was sent as a brother and warner to the mighty civilization of ‘Ad, celebrated for monumental architecture and immense physical strength. Pride in their prosperity made them reject Hud’s message of monotheism and humility. After repeated warnings, Allah saved Hud and the believers and destroyed the arrogant majority with a relentless, barren wind lasting seven nights and eight days.',
      bn: 'হুদ (আ.)-কে বিশাল স্থাপত্য ও শারীরিক শক্তির অধিকারী আদ জাতির প্রতি প্রেরণ করা হয়েছিল। অহংকার ও সম্পদের মোহে তারা তাওহিদের আহ্বান প্রত্যাখ্যান করে। সতর্কবার্তা উপেক্ষা করায় সাত রাত ও আট দিনব্যাপী প্রচণ্ড ঘূর্ণিঝড়ে অহংকারী জাতিটি ধ্বংস হয় এবং হুদ (আ.) ও বিশ্বাসীরা রক্ষা পান।',
    },
    historicalBackground: {
      en: 'The Quran mentions "Iram of the pillars" (89:7) in connection with ‘Ad, reflecting a renowned ancient southern Arabian cultural memory of high-columned desert settlements.',
      bn: 'কুরআনে আদ জাতির প্রসঙ্গে স্তম্ভসমৃদ্ধ ইরাম নগরীর (৮৯:৭) উল্লেখ রয়েছে, যা প্রাচীন দক্ষিণ আরবের স্থাপত্য ঐতিহ্যের পরিচয় বহন করে।',
    },
    keyEvents: [
      {
        title: { en: 'Warning Against Arrogance & Monuments of Vanity', bn: 'অহংকার ও অপচয়ের বিরুদ্ধে সতর্কবার্তা' },
        description: {
          en: 'Hud questioned their prideful towers built for show and invited them back to gratitude and worship.',
          bn: 'হুদ (আ.) তাদের দাম্ভিক অট্টালিকা ও অহংকারের সমালোচনা করে কৃতজ্ঞতা ও একত্ববাদের আহ্বান জানান।',
        },
        basis: 'quran',
      },
      {
        title: { en: 'The Seven Nights and Eight Days Wind', bn: 'সাত রাত ও আট দিনের প্রচণ্ড ঝড়' },
        description: {
          en: 'A howling wind swept away the disobedient civilization while Hud and his followers remained protected.',
          bn: 'অবাধ্য জাতিকে প্রচণ্ড বায়ুপ্রবাহ ধ্বংস করে দেয়, অথচ হুদ (আ.) ও ঈমানদাররা নিরাপদ থাকেন।',
        },
        basis: 'quran',
      },
    ],
    quranReferences: [
      {
        surahNumber: 46,
        surahNameEn: 'Al-Ahqaf',
        surahNameAr: 'الأحقاف',
        surahNameBn: 'আল-আহকাফ',
        ayahRange: '21–26',
        summary: {
          en: 'Explicitly locates the brother of ‘Ad in al-Ahqaf (the curved sand-dunes).',
          bn: 'আদ জাতির ভাই হুদকে সরাসরি আল-আহকাফ অঞ্চলের সাথে যুক্ত করে বর্ণনা।',
        },
        topicTag: { en: 'Al-Ahqaf Named', bn: 'আল-আহকাফের উল্লেখ' },
        isDirectGeography: true,
      },
      {
        surahNumber: 11,
        surahNameEn: 'Hud',
        surahNameAr: 'هود',
        surahNameBn: 'হুদ',
        ayahRange: '50–60',
        summary: {
          en: 'Hud’s fearless call to ‘Ad and his total trust in Allah against their threats.',
          bn: 'আদ জাতির হুমকির বিপরীতে হুদ (আ.)-এর নির্ভীক আহ্বান ও আল্লাহর ওপর ভরসা।',
        },
        topicTag: { en: 'Core Narrative', bn: 'মূল ঘটনা' },
      },
      {
        surahNumber: 69,
        surahNameEn: 'Al-Haqqah',
        surahNameAr: 'الحاقة',
        surahNameBn: 'আল-হাক্কাহ',
        ayahRange: '6–8',
        summary: {
          en: 'Describes the furious gale that lasted seven nights and eight consecutive days.',
          bn: 'টানা সাত রাত ও আট দিন স্থায়ী ধ্বংসাত্মক ঝড়ের বিবরণ।',
        },
        topicTag: { en: 'Historical Sign', bn: 'নিদর্শন' },
      },
    ],
    hadithReferences: [],
    scholarlyContext: {
      en: 'While southern Arabia (eastern Yemen / Dhofar region) is widely associated with al-Ahqaf, scholars advise caution against asserting that any single tomb or excavated oasis (such as Ubar/Shisr) is definitively proven to be Hud’s exact residence.',
      bn: 'দক্ষিণ আরবকে আল-আহকাফ হিসেবে বিবেচনা করা হলেও কোনো নির্দিষ্ট কবর বা খননকৃত স্থানকে হুদ (আ.)-এর চূড়ান্ত বাসস্থান বলার ব্যাপারে গবেষকরা সতর্কতা অবলম্বন করেন।',
    },
    lessons: [
      {
        en: 'Material strength and architectural greatness never shield a society from moral decline.',
        bn: 'ভৌত শক্তি ও স্থাপত্যের বিশালতা নৈতিক পতন থেকে কোনো জাতিকে রক্ষা করতে পারে না।',
      },
    ],
    relatedProphetIds: ['nuh', 'salih', 'ibrahim'],
    mentionCountNote: { en: 'Mentioned 7 times by name in the Quran', bn: 'কুরআনে ৭ বার নাম উল্লেখিত' },
  },
  {
    id: 'salih',
    order: 5,
    nameEn: 'Salih',
    nameAr: 'صالح',
    honorificAr: 'عليه السلام',
    nameBn: 'সালিহ (আ.)',
    title: {
      en: 'Messenger to the People of Thamud',
      bn: 'সামুদ জাতির প্রতি প্রেরিত নবী',
    },
    regionId: 'hijaz',
    certainty: 'confirmed',
    location: {
      lat: 26.8,
      lng: 37.95,
      regionLabel: {
        en: 'Al-Hijr (Mada’in Salih), Northwestern Arabia',
        bn: 'আল-হিজর (মাদায়েনে সালিহ), উত্তর-পশ্চিম আরব',
      },
      certaintyNote: {
        en: 'Surah al-Hijr (15:80) explicitly names the rocky homeland of Thamud, and authentic Hadith confirms Prophet Muhammad ﷺ passed through Al-Hijr on his expedition to Tabuk.',
        bn: 'সূরা আল-হিজরের ৮০ নম্বর আয়াতে সামুদ জাতির পাথুরে আবাসস্থল ‘আল-হিজর’-এর নাম সরাসরি উল্লেখ আছে এবং তাবুক অভিযানের সময় রাসুলুল্লাহ ﷺ এই অঞ্চল অতিক্রম করেছিলেন।',
      },
    },
    eraGroup: 'patriarchs',
    periodLabel: {
      en: 'Ancient Northern Hijaz',
      bn: 'প্রাচীন উত্তর হিজাজ (আনুমানিক)',
    },
    chronologyNote: {
      en: 'Quran 7:74 identifies Thamud as successors after the era of ‘Ad.',
      bn: 'কুরআন (৭:৭৪) অনুযায়ী আদ জাতির পরবর্তী সময়ে সামুদ জাতি প্রতিষ্ঠিত হয়েছিল।',
    },
    biography: {
      en: 'Salih (AS) was sent to Thamud, who inhabited rocky valleys in northwestern Arabia and carved magnificent dwellings directly out of mountains. When they demanded a clear sign, Allah provided a miraculous she-camel with strict instructions to share water equitably and leave her unharmed. Defiant leaders hamstrung the camel, triggering divine punishment through a devastating blast (sayhah) and tremor while Salih and the believers were delivered.',
      bn: 'সালিহ (আ.)-কে সামুদ জাতির প্রতি পাঠানো হয়েছিল, যারা উত্তর-পশ্চিম আরবের পাহাড় খোদাই করে দৃষ্টিনন্দন বাসস্থান নির্মাণ করত। তারা মুজিজা দাবি করলে আল্লাহ এক অলৌকিক উটনী প্রেরণ করেন এবং পানির পালা নির্ধারণ করেন। অবাধ্য নেতারা উটনীটিকে হত্যা করলে প্রচণ্ড গর্জন ও ভূমিকম্পে তারা ধ্বংস হয় এবং সালিহ (আ.) ও বিশ্বাসীরা রক্ষা পান।',
    },
    historicalBackground: {
      en: 'The valley of Al-Hijr (today known as Hegra / Mada’in Salih) preserves dramatic rock-cut sandstone facades from later Nabataean antiquity in the very region Quranic and Prophetic tradition associate with the ancient Thamud.',
      bn: 'বর্তমান আল-হিজর (হেগ্রা / মাদায়েনে সালিহ) অঞ্চলে পাহাড় খোদাই করা প্রাচীন স্থাপত্য নিদর্শন আজও সংরক্ষিত আছে; যদিও দৃশ্যমান বহু সম্মুখভাগ পরবর্তী নাবাতীয় যুগের, অঞ্চলটি কুরআনে উল্লিখিত আল-হিজর হিসেবেই স্বীকৃত।',
    },
    keyEvents: [
      {
        title: { en: 'Sign of the She-Camel', bn: 'অলৌকিক উটনীর নিদর্শন' },
        description: {
          en: 'Presented as a living test of justice, water sharing, and obedience to divine bounds.',
          bn: 'ন্যায়বিচার, পানির সুষম বণ্টন ও আল্লাহর বিধান মানার জীবন্ত পরীক্ষা হিসেবে প্রেরিত।',
        },
        basis: 'quran',
      },
      {
        title: { en: 'Destruction by Sayhah & Earthquake', bn: 'ভয়াবহ গর্জন ও ভূমিকম্প' },
        description: {
          en: 'After three days of final warning following the camel’s killing, Thamud were overtaken in their homes.',
          bn: 'উটনী হত্যার পর তিন দিনের সতর্কতা শেষে প্রচণ্ড শব্দ ও কম্পনে অবাধ্যরা ধ্বংস হয়।',
        },
        basis: 'quran',
      },
    ],
    quranReferences: [
      {
        surahNumber: 15,
        surahNameEn: 'Al-Hijr',
        surahNameAr: 'الحجر',
        surahNameBn: 'আল-হিজর',
        ayahRange: '80–84',
        summary: {
          en: 'Explicitly names the dwellers of al-Hijr carving homes in the mountains.',
          bn: 'পাহাড় কেটে ঘর নির্মাণকারী ‘আসহাবুল হিজর’-এর প্রত্যক্ষ উল্লেখ।',
        },
        topicTag: { en: 'Al-Hijr Named', bn: 'আল-হিজরের উল্লেখ' },
        isDirectGeography: true,
      },
      {
        surahNumber: 7,
        surahNameEn: 'Al-Araf',
        surahNameAr: 'الأعراف',
        surahNameBn: 'আল-আরাফ',
        ayahRange: '73–79',
        summary: {
          en: 'Salih’s appeal, the test of the she-camel, and the earthquake that struck Thamud.',
          bn: 'সালিহ (আ.)-এর আহ্বান, উটনীর পরীক্ষা ও ভূমিকম্পের বর্ণনা।',
        },
        topicTag: { en: 'Full Episode', bn: 'মূল ঘটনা' },
      },
      {
        surahNumber: 26,
        surahNameEn: 'Ash-Shu‘ara',
        surahNameAr: 'الشعراء',
        surahNameBn: 'আশ-শুআরা',
        ayahRange: '141–159',
        summary: {
          en: 'Warns against spreading corruption and violating the shared water right.',
          bn: 'পৃথিবীতে বিপর্যয় সৃষ্টি ও পানির অধিকার লঙ্ঘনের বিরুদ্ধে সতর্কবার্তা।',
        },
        topicTag: { en: 'Water Justice', bn: 'পানির অধিকার' },
      },
    ],
    hadithReferences: [
      {
        collection: 'Sahih al-Bukhari & Sahih Muslim',
        reference: 'Expedition of Tabuk / Al-Hijr Narration',
        summary: {
          en: 'While passing Al-Hijr on the way to Tabuk, Prophet Muhammad ﷺ instructed companions not to enter the dwellings of the punished except with reflection and humility.',
          bn: 'তাবুক অভিযানের পথে আল-হিজর অতিক্রমকালে রাসুলুল্লাহ ﷺ সাহাবাদের সতর্ক ও বিনম্র থাকার নির্দেশ দেন।',
        },
        authenticity: 'Sahih',
      },
    ],
    scholarlyContext: {
      en: 'Modern archaeologists distinguish the later Nabataean rock-cut tombs of Hegra (1st century BCE–1st century CE) from earlier Bronze Age Thamudic layers, while confirming the continuous historical identity of the Al-Hijr valley.',
      bn: 'আধুনিক প্রত্নতত্ত্ববিদরা হেগ্রার দৃশ্যমান নাবাতীয় স্থাপত্যকে (খ্রিস্টপূর্ব প্রথম শতক) প্রাচীনতর সামুদ স্তর থেকে আলাদাভাবে চিহ্নিত করলেও আল-হিজর উপত্যকার ঐতিহাসিক অবস্থান সুনিশ্চিত।',
    },
    lessons: [
      {
        en: 'Respecting shared natural resources and divine trust defines a just society.',
        bn: 'সাধারণ প্রাকৃতিক সম্পদ ও আল্লাহর আমানত রক্ষা করা একটি ন্যায়ভিত্তিক সমাজের ভিত্তি।',
      },
    ],
    relatedProphetIds: ['hud', 'ibrahim', 'shuayb', 'muhammad'],
    mentionCountNote: { en: 'Mentioned 9 times by name in the Quran', bn: 'কুরআনে ৯ বার নাম উল্লেখিত' },
  },
  {
    id: 'ibrahim',
    order: 6,
    nameEn: 'Ibrahim',
    nameAr: 'إبراهيم',
    honorificAr: 'عليه السلام',
    nameBn: 'ইব্রাহিম (আ.)',
    title: {
      en: 'Friend of Allah (Khalilullah) & Patriarch of Prophets',
      bn: 'খলিলুল্লাহ ও নবীদের পিতা',
    },
    regionId: 'hijaz',
    certainty: 'confirmed',
    location: {
      lat: 21.42,
      lng: 39.83,
      secondaryLat: 31.53,
      secondaryLng: 35.1,
      secondaryLabel: {
        en: 'Levant & Mesopotamia Journey Corridor',
        bn: 'শাম ও মেসোপটেমিয়া যাত্রাপথ',
      },
      regionLabel: {
        en: 'Makkah, Levant & Mesopotamia',
        bn: 'মক্কা, শাম ও মেসোপটেমিয়া',
      },
      certaintyNote: {
        en: 'Makkah (Bakkah) is explicitly anchored in Quran 3:96 and 14:37 as the valley where Ibrahim settled Hajar and Ismail and raised the foundations of the Kaaba. Classical history records his earlier migrations across Mesopotamia (Ur/Babylon area), the Levant (Canaan/Hebron), and Egypt.',
        bn: 'কুরআনের ৩:৯৬ ও ১৪:৩৭ আয়াতে মক্কা (বাক্কা) স্পষ্টভাবে উল্লিখিত যেখানে ইব্রাহিম (আ.) হাজেরা ও ইসমাইল (আ.)-কে রাখেন এবং কাবার ভিত্তি নির্মাণ করেন। তাঁর পূর্ববর্তী যাত্রা মেসোপটেমিয়া, শাম ও মিসর জুড়ে বিস্তৃত ছিল।',
      },
    },
    eraGroup: 'patriarchs',
    periodLabel: {
      en: 'Ancient Near East (Bronze Age, Approx.)',
      bn: 'প্রাচীন নিকটপ্রাচ্য (আনুমানিক ব্রোঞ্জ যুগ)',
    },
    chronologyNote: {
      en: 'Exact BCE century is debated among historians; universally honored as ancestor of both Ismail and Ishaq lineages.',
      bn: 'সঠিক খ্রিস্টপূর্ব শতাব্দী নিয়ে মতভেদ থাকলেও ইসমাইল ও ইসহাক উভয় ধারার পূর্বপুরুষ হিসেবে সর্বজনস্বীকৃত।',
    },
    biography: {
      en: 'Ibrahim (AS) rejected idol worship from his youth in Mesopotamia, reasoning calmly through the stars, moon, and sun to proclaim the Creator beyond all transient objects. Surviving the fire thrown by his tyrannical king, he migrated through the Levant and Egypt, and later settled his wife Hajar and son Ismail in the barren valley of Makkah. Together with Ismail, he raised the foundations of the Kaaba as a sanctuary of pure monotheism for all humanity.',
      bn: 'ইব্রাহিম (আ.) মেসোপটেমিয়ায় যৌবন থেকেই মূর্তিপূজা প্রত্যাখ্যান করেন এবং যুক্তিপূর্ণভাবে এক আল্লাহর প্রতি আহ্বান জানান। আগুনের পরীক্ষা থেকে অলৌকিকভাবে বেঁচে গিয়ে তিনি শাম ও মিসরে হিজরত করেন এবং পরে স্ত্রী হাজেরা ও পুত্র ইসমাইলকে মক্কার ঊষর উপত্যকায় রেখে আসেন। ইসমাইল (আ.)-এর সাথে মিলে তিনি কাবাঘরের ভিত্তি পুনর্নির্মাণ করেন।',
    },
    historicalBackground: {
      en: 'Known as the Friend of Allah (Khalilullah) and one of the Ulul Azm messengers, Ibrahim forms the pivotal historical bridge uniting the prophetic legacies of the Levant and the Arabian Peninsula.',
      bn: 'খলিলুল্লাহ ও উলুল আজম রাসুল হিসেবে ইব্রাহিম (আ.) শাম অঞ্চল ও আরব উপদ্বীপের নবুয়তি ঐতিহ্যের প্রধান সেতুবন্ধন।',
    },
    keyEvents: [
      {
        title: { en: 'Challenge to Idolatry & The Fire', bn: 'মূর্তিপূজার বিরোধিতা ও অগ্নিকুণ্ড' },
        description: {
          en: 'Confronted his father and king with unwavering reason; Allah made the fire cool and peaceful for him.',
          bn: 'পিতা ও শাসকের বিরুদ্ধে অবিচল যুক্তি উপস্থাপন করেন; আল্লাহ আগুনকে তাঁর জন্য শীতল ও নিরাপদ করেন।',
        },
        basis: 'quran',
      },
      {
        title: { en: 'Migration Across Mesopotamia & Levant', bn: 'মেসোপটেমিয়া ও শামে হিজরত' },
        description: {
          en: 'Left his homeland purely for faith, journeying toward the blessed land alongside Lut and Sarah.',
          bn: 'ঈমানের জন্য জন্মভূমি ত্যাগ করে লুত (আ.) ও সারাহ (আ.)-এর সাথে বরকতময় ভূমিতে হিজরত করেন।',
        },
        basis: 'quran',
      },
      {
        title: { en: 'Raising the Foundations of the Kaaba', bn: 'কাবাঘরের ভিত্তি নির্মাণ' },
        description: {
          en: 'With Ismail in Makkah, Ibrahim built the Sacred House and prayed for a peaceful sanctuary and a final messenger.',
          bn: 'মক্কায় ইসমাইল (আ.)-কে নিয়ে কাবা নির্মাণ করেন এবং শান্তির নগরী ও শেষ নবীর জন্য দোয়া করেন।',
        },
        basis: 'quran',
      },
    ],
    quranReferences: [
      {
        surahNumber: 2,
        surahNameEn: 'Al-Baqarah',
        surahNameAr: 'البقرة',
        surahNameBn: 'আল-বাকারা',
        ayahRange: '124–129',
        summary: {
          en: 'Ibrahim raised the foundations of the House with Ismail and prayed for Makkah and future generations.',
          bn: 'ইসমাইল (আ.)-এর সাথে কাবা নির্মাণ ও মক্কার জন্য দোয়ার বিবরণ।',
        },
        topicTag: { en: 'Kaaba & Makkah', bn: 'কাবা ও মক্কা' },
        isDirectGeography: true,
      },
      {
        surahNumber: 14,
        surahNameEn: 'Ibrahim',
        surahNameAr: 'إبراهيم',
        surahNameBn: 'ইব্রাহিম',
        ayahRange: '35–41',
        summary: {
          en: 'Prayer after settling offspring in an uncultivated valley by the Sacred House.',
          bn: 'পবিত্র ঘরের নিকটবর্তী অনাবাদি উপত্যকায় পরিবার রেখে ইব্রাহিম (আ.)-এর ঐতিহাসিক দোয়া।',
        },
        topicTag: { en: 'Valley of Makkah', bn: 'মক্কার উপত্যকা' },
        isDirectGeography: true,
      },
      {
        surahNumber: 21,
        surahNameEn: 'Al-Anbiya',
        surahNameAr: 'الأنبياء',
        surahNameBn: 'আল-আম্বিয়া',
        ayahRange: '51–73',
        summary: {
          en: 'Breaking the idols, deliverance from the fire, and migration toward the blessed land.',
          bn: 'মূর্তি ভাঙা, আগুন থেকে মুক্তি এবং বরকতময় ভূমির দিকে হিজরত।',
        },
        topicTag: { en: 'Fire & Migration', bn: 'আগুন ও হিজরত' },
      },
      {
        surahNumber: 37,
        surahNameEn: 'As-Saffat',
        surahNameAr: 'الصافات',
        surahNameBn: 'আস-সাফফাত',
        ayahRange: '83–113',
        summary: {
          en: 'Test of sacrifice, ransom with a great offering, and glad tidings of Ishaq.',
          bn: 'কুরবানির মহাপরীক্ষা ও ইসহাক (আ.)-এর সুসংবাদ।',
        },
        topicTag: { en: 'Sacrifice', bn: 'কুরবানি' },
      },
    ],
    hadithReferences: [
      {
        collection: 'Sahih al-Bukhari',
        reference: 'Book of Prophets (Darussalam 3364)',
        summary: {
          en: 'Detailed authentic narration of Ibrahim settling Hajar and Ismail near the Kaaba, the spring of Zamzam, and returning to rebuild the House.',
          bn: 'হাজেরা ও ইসমাইল (আ.)-কে মক্কায় রাখা, জমজমের উদ্ভব এবং কাবা পুনর্নির্মাণের বিস্তারিত বিবরণ সহিহ বুখারিতে বর্ণিত।',
        },
        authenticity: 'Sahih',
      },
    ],
    scholarlyContext: {
      en: 'While Makkah is explicitly anchored by Quran and Sahih Hadith, scholars note the exact ancient town of Ibrahim’s birth in Mesopotamia (Ur of southern Iraq vs. Sanliurfa/Harran in southern Turkey) remains a matter of historical discussion.',
      bn: 'মক্কা কুরআন ও সহিহ হাদিসে সুনিশ্চিত হলেও ইব্রাহিম (আ.)-এর জন্মস্থান উর (দক্ষিণ ইরাক) নাকি হাররান/উরফা (দক্ষিণ তুরস্ক) তা নিয়ে ঐতিহাসিকদের মধ্যে আলোচনা রয়েছে।',
    },
    lessons: [
      {
        en: 'Pure submission to truth requires courage even when standing alone against society.',
        bn: 'সত্যের প্রতি নিঃশর্ত আত্মসমর্পণের জন্য কখনো একা দাঁড়ানোর সাহস প্রয়োজন হয়।',
      },
    ],
    relatedProphetIds: ['lut', 'ismail', 'ishaq', 'yaqub', 'muhammad'],
    mentionCountNote: { en: 'Mentioned 69 times by name in the Quran', bn: 'কুরআনে ৬৯ বার নাম উল্লেখিত' },
  },
  {
    id: 'lut',
    order: 7,
    nameEn: 'Lut',
    nameAr: 'لوط',
    honorificAr: 'عليه السلام',
    nameBn: 'লুত (আ.)',
    title: {
      en: 'Contemporary of Ibrahim & Warner in the Dead Sea Basin',
      bn: 'ইব্রাহিম (আ.)-এর সমসাময়িক ও সতর্ককারী নবী',
    },
    regionId: 'levant',
    certainty: 'disputed',
    location: {
      lat: 31.18,
      lng: 35.48,
      regionRadiusDeg: 2.8,
      regionLabel: {
        en: 'Dead Sea / Jordan Valley Region',
        bn: 'মৃতসাগর / জর্দান উপত্যকা অঞ্চল',
      },
      certaintyNote: {
        en: 'Quran 37:137–138 remarks that travelers pass by the remains of the people of Lut morning and night. Classical scholars place these cities in the Dead Sea basin, though the exact archaeological site remains debated (southern vs. northern Dead Sea plain).',
        bn: 'কুরআন (৩৭:১৩৭-১৩৮) অনুযায়ী পথচারীরা সকাল-সন্ধ্যায় তাঁদের ধ্বংসাবশেষের পাশ দিয়ে যেত। প্রাচীন ঐতিহাসিকরা অঞ্চলটিকে মৃতসাগর অববাহিকায় চিহ্নিত করেন, তবে নির্দিষ্ট প্রত্নস্থল নিয়ে মতভেদ রয়েছে।',
      },
    },
    eraGroup: 'patriarchs',
    periodLabel: {
      en: 'Contemporary of Ibrahim (Approx.)',
      bn: 'ইব্রাহিম (আ.)-এর সমসাময়িক (আনুমানিক)',
    },
    chronologyNote: {
      en: 'Directly linked in time with Ibrahim (AS), whose angelic guests visited Lut immediately afterward (Surah Hud 11:69–82).',
      bn: 'ইব্রাহিম (আ.)-এর সমসাময়িক; ফেরেশতাগণ ইব্রাহিম (আ.)-এর কাছ থেকে সরাসরি লুত (আ.)-এর নিকট গিয়েছিলেন (সূরা হুদ)।',
    },
    biography: {
      en: 'Lut (AS), a nephew of Ibrahim who believed in his message from the outset, was sent as a prophet to towns infamous for moral corruption, highway robbery, and brazen indecency. Patiently inviting them toward purity and ethical accountability, he was threatened with expulsion. Ultimately, angels rescued Lut and his believing family before dawn while the towns were overturned and rained upon with marked stones.',
      bn: 'লুত (আ.) ছিলেন ইব্রাহিম (আ.)-এর ভ্রাতুষ্পুত্র এবং প্রথম যুগের বিশ্বাসী। তাঁকে এমন জনপদে নবী হিসেবে পাঠানো হয়েছিল যারা নৈতিক অবক্ষয়, অশ্লীলতা ও ডাকাতিতে লিপ্ত ছিল। সতর্কবার্তা উপেক্ষা করায় ফেরেশতারা ভোরের পূর্বেই লুত (আ.) ও তাঁর বিশ্বাসী পরিবারকে নিরাপদে বের করে আনেন এবং অবাধ্য জনপদ উল্টে দিয়ে ধ্বংস করা হয়।',
    },
    historicalBackground: {
      en: 'Quranic narratives pair Lut’s mission with Ibrahim’s hospitality toward the angelic messengers, anchoring the event securely inside the ancient trade corridors of the southern Levant.',
      bn: 'কুরআনের বিবরণে ইব্রাহিম (আ.)-এর আতিথেয়তা ও লুত (আ.)-এর ঘটনা একসাথে বর্ণিত হওয়ায় এটি প্রাচীন দক্ষিণ শামের বাণিজ্যপথের সাথে যুক্ত।',
    },
    keyEvents: [
      {
        title: { en: 'Warning Against Moral & Civic Corruption', bn: 'নৈতিক ও সামাজিক অবক্ষয়ের বিরুদ্ধে সতর্কতা' },
        description: {
          en: 'Called out highway predation, public indecency, and hostile treatment of guests.',
          bn: 'রাহাজানি, প্রকাশ্য অশ্লীলতা ও অতিথির প্রতি অন্যায়ের বিরুদ্ধে কঠোর সতর্কবার্তা দেন।',
        },
        basis: 'quran',
      },
      {
        title: { en: 'Rescue Before Dawn & Overturning of the Cities', bn: 'ভোরের আগে মুক্তি ও জনপদ ধ্বংস' },
        description: {
          en: 'Lut’s family departed safely before sunrise, excluding his disbelieving wife, as divine decree struck the towns.',
          bn: 'সূর্যোদয়ের পূর্বে অবিশ্বাসী স্ত্রী ব্যতীত তাঁর পরিবার নিরাপদে বেরিয়ে যায় এবং জনপদ ধ্বংস হয়।',
        },
        basis: 'quran',
      },
    ],
    quranReferences: [
      {
        surahNumber: 11,
        surahNameEn: 'Hud',
        surahNameAr: 'هود',
        surahNameBn: 'হুদ',
        ayahRange: '77–83',
        summary: {
          en: 'Angelic visitors, Lut’s distress, night evacuation, and overturning of the town.',
          bn: 'ফেরেশতাদের আগমন, লুত (আ.)-এর উদ্বেগ ও জনপদ উল্টে দেওয়ার ঘটনা।',
        },
        topicTag: { en: 'Deliverance', bn: 'মুক্তি' },
      },
      {
        surahNumber: 37,
        surahNameEn: 'As-Saffat',
        surahNameAr: 'الصافات',
        surahNameBn: 'আস-সাফফাত',
        ayahRange: '133–138',
        summary: {
          en: 'Notes passersby travel directly near the ruins of Lut’s people morning and night.',
          bn: 'সকাল-সন্ধ্যায় পথচারীরা তাঁদের ধ্বংসাবশেষ অতিক্রম করার ভৌগোলিক ইঙ্গিত।',
        },
        topicTag: { en: 'Regional Clue', bn: 'ভৌগোলিক ইঙ্গিত' },
        isDirectGeography: true,
      },
      {
        surahNumber: 15,
        surahNameEn: 'Al-Hijr',
        surahNameAr: 'الحجر',
        surahNameBn: 'আল-হিজর',
        ayahRange: '57–77',
        summary: {
          en: 'Describes the fate of the towns along a still-discernible highway.',
          bn: 'একটি পরিচিত রাজপথের পাশে অবস্থিত জনপদের পরিণতির উল্লেখ।',
        },
        topicTag: { en: 'Known Road', bn: 'পরিচিত পথ' },
        isDirectGeography: true,
      },
    ],
    hadithReferences: [],
    scholarlyContext: {
      en: 'Contemporary archaeological claims proposing specific mounds (such as Tall el-Hammam or Bab edh-Dhra) remain heavily debated among specialists. Accordingly, Prophets Atlas draws only a broad regional circle over the Dead Sea basin rather than claiming a definitive ruin.',
      bn: 'মৃতসাগরের উত্তর বা দক্ষিণের কোনো নির্দিষ্ট ঢিবিকে নিশ্চিতভাবে লুত (আ.)-এর শহর বলা নিয়ে প্রত্নতাত্ত্বিকদের মধ্যে ব্যাপক মতভেদ থাকায় এখানে কেবল বৃহত্তর অঞ্চল চিহ্নিত করা হয়েছে।',
    },
    lessons: [
      {
        en: 'Moral integrity and protection of the vulnerable are pillars of enduring civilization.',
        bn: 'নৈতিক শুদ্ধতা ও দুর্বলের নিরাপত্তা একটি টিকে থাকা সভ্যতার মূল স্তম্ভ।',
      },
    ],
    relatedProphetIds: ['ibrahim', 'ismail', 'ishaq'],
    mentionCountNote: { en: 'Mentioned 27 times by name in the Quran', bn: 'কুরআনে ২৭ বার নাম উল্লেখিত' },
  },
  {
    id: 'ismail',
    order: 8,
    nameEn: 'Ismail',
    nameAr: 'إسماعيل',
    honorificAr: 'عليه السلام',
    nameBn: 'ইসমাইল (আ.)',
    title: {
      en: 'Elder Son of Ibrahim & Co-Builder of the Kaaba',
      bn: 'ইব্রাহিম (আ.)-এর জ্যেষ্ঠ পুত্র ও কাবার নির্মাতা',
    },
    regionId: 'hijaz',
    certainty: 'confirmed',
    location: {
      lat: 21.42,
      lng: 39.83,
      regionLabel: {
        en: 'Makkah (Hijaz Valley)',
        bn: 'মক্কা (হিজাজ উপত্যকা)',
      },
      certaintyNote: {
        en: 'Both the Quran (2:125–127, 14:37) and Sahih al-Bukhari firmly establish Ismail’s upbringing and ministry in the valley of Makkah near the Sacred House and Zamzam.',
        bn: 'কুরআন (২:১২৫-১২৭, ১৪:৩৭) এবং সহিহ বুখারির বর্ণনায় মক্কার উপত্যকা, কাবা ও জমজমের সাথে ইসমাইল (আ.)-এর জীবন সুনিশ্চিতভাবে যুক্ত।',
      },
    },
    eraGroup: 'patriarchs',
    periodLabel: {
      en: 'Ancient Hijaz (Contemporary of Ibrahim)',
      bn: 'প্রাচীন হিজাজ (ইব্রাহিম আ.-এর সমসাময়িক)',
    },
    chronologyNote: {
      en: 'Elder son of Ibrahim (AS); settled in Makkah before growing into youth and assisting in raising the Kaaba.',
      bn: 'ইব্রাহিম (আ.)-এর জ্যেষ্ঠ পুত্র; শৈশবে মক্কায় স্থায়ী হয়ে যৌবনে পিতার সাথে কাবা নির্মাণ করেন।',
    },
    biography: {
      en: 'As an infant, Ismail (AS) was left with his mother Hajar in the barren valley of Makkah. Through Hajar’s trust in Allah, the spring of Zamzam emerged, drawing the Arab tribe of Jurhum to settle peacefully. Growing into a prophet true to his promise (sadiq al-wa‘d), Ismail willingly submitted to the supreme test of sacrifice alongside his father and collaborated in raising the foundations of the Kaaba.',
      bn: 'শিশু অবস্থায় ইসমাইল (আ.)-কে তাঁর মাতা হাজেরা (আ.)-এর সাথে মক্কার ঊষর উপত্যকায় রাখা হয়। আল্লাহর অনুগ্রহে জমজমের ঝরনা প্রবাহিত হলে জুরহুম গোত্র সেখানে বসতি স্থাপন করে। বড় হয়ে তিনি ‘প্রতিশ্রুতিতে সত্যনিষ্ঠ’ নবী হিসেবে পরিচিত হন, কুরবানির পরীক্ষায় পরম আনুগত্য দেখান এবং পিতার সাথে কাবাঘরের ভিত্তি নির্মাণ করেন।',
    },
    historicalBackground: {
      en: 'Through Ismail and his marriage into the Jurhum community, the Arab lineage linked to the sanctuary of Makkah culminated generations later in Prophet Muhammad ﷺ.',
      bn: 'জুরহুম গোত্রে ইসমাইল (আ.)-এর বংশধারা প্রজন্ম পরম্পরায় মক্কার পবিত্র ঘরের তত্ত্বাবধানের মাধ্যমে শেষ নবী মুহাম্মদ ﷺ পর্যন্ত পৌঁছায়।',
    },
    keyEvents: [
      {
        title: { en: 'Emergence of Zamzam', bn: 'জমজম কূপের আবির্ভাব' },
        description: {
          en: 'Authentic Hadith recounts the miraculous spring emerging under divine mercy in answer to Hajar’s search for water.',
          bn: 'হাজেরা (আ.)-এর পানি অনুসন্ধানের পর আল্লাহর রহমতে জমজমের ঝরনা প্রবাহিত হয়।',
        },
        basis: 'hadith',
      },
      {
        title: { en: 'Steadfastness in the Test of Sacrifice', bn: 'কুরবানির পরীক্ষায় আত্মসমর্পণ' },
        description: {
          en: 'Responded calmly: "O my father, do as you are commanded; you will find me patient."',
          bn: 'পিতাকে প্রশান্তভাবে বলেন: "হে পিতা, আপনাকে যা আদেশ করা হয়েছে তা করুন; আমাকে ধৈর্যশীল পাবেন।"',
        },
        basis: 'quran',
      },
      {
        title: { en: 'Building the Sacred House', bn: 'কাবাঘর পুনর্নির্মাণ' },
        description: {
          en: 'Lifted stones alongside Ibrahim while praying that their service be accepted.',
          bn: 'ইব্রাহিম (আ.)-এর সাথে পাথর বহন করে কাবা নির্মাণ করেন এবং কবুলিয়াতের দোয়া করেন।',
        },
        basis: 'quran',
      },
    ],
    quranReferences: [
      {
        surahNumber: 2,
        surahNameEn: 'Al-Baqarah',
        surahNameAr: 'البقرة',
        surahNameBn: 'আল-বাকারা',
        ayahRange: '125–129',
        summary: {
          en: 'Command to purify the House and cooperation of Ibrahim and Ismail in raising its walls.',
          bn: 'পবিত্র ঘর পরিষ্কার রাখার নির্দেশ ও পিতা-পুত্রের সম্মিলিত নির্মাণ।',
        },
        topicTag: { en: 'Kaaba', bn: 'কাবা' },
        isDirectGeography: true,
      },
      {
        surahNumber: 19,
        surahNameEn: 'Maryam',
        surahNameAr: 'مريم',
        surahNameBn: 'মারইয়াম',
        ayahRange: '54–55',
        summary: {
          en: 'Praises Ismail as true to his promise and diligent in guiding his family to prayer and charity.',
          bn: 'প্রতিশ্রুতিতে সত্যনিষ্ঠ ও পরিবারকে সালাত ও জাকাতের আদেশদানকারী হিসেবে প্রশংসা।',
        },
        topicTag: { en: 'Character', bn: 'চরিত্র' },
      },
    ],
    hadithReferences: [
      {
        collection: 'Sahih al-Bukhari',
        reference: 'Book of Prophets (Darussalam 3364)',
        summary: {
          en: 'Recounts Hajar running between Safa and Marwa, the spring of Zamzam, the settlement of Jurhum, and Ismail learning Arabic and aiding Ibrahim.',
          bn: 'সাফা-মারওয়ায় সাঈ, জমজমের উদ্ভব, জুরহুমের বসতি ও ইসমাইল (আ.)-এর আরবি শিক্ষার ঘটনা সহিহ বুখারিতে বর্ণিত।',
        },
        authenticity: 'Sahih',
      },
    ],
    scholarlyContext: {
      en: 'While the Makkah valley anchor is solidly confirmed, exact dates of Ismail’s lifespan are not fixed in scripture.',
      bn: 'মক্কা উপত্যকার অবস্থান সুনিশ্চিত হলেও ইসমাইল (আ.)-এর জীবনকালের সঠিক খ্রিস্টপূর্ব তারিখ নির্ধারিত নয়।',
    },
    lessons: [
      {
        en: 'Keeping one’s word and caring for one’s family’s spiritual life are prophetic hallmarks.',
        bn: 'প্রতিশ্রুতি রক্ষা করা ও পরিবারের নৈতিক-আধ্যাত্মিক যত্ন নেওয়া নবীদের বৈশিষ্ট্য।',
      },
    ],
    relatedProphetIds: ['ibrahim', 'ishaq', 'muhammad'],
    mentionCountNote: { en: 'Mentioned 12 times by name in the Quran', bn: 'কুরআনে ১২ বার নাম উল্লেখিত' },
  },
  {
    id: 'ishaq',
    order: 9,
    nameEn: 'Ishaq',
    nameAr: 'إسحاق',
    honorificAr: 'عليه السلام',
    nameBn: 'ইসহাক (আ.)',
    title: {
      en: 'Blessed Son of Ibrahim & Father of Yaqub',
      bn: 'ইব্রাহিম (আ.)-এর বরকতময় পুত্র ও ইয়াকুব (আ.)-এর পিতা',
    },
    regionId: 'levant',
    certainty: 'disputed',
    location: {
      lat: 31.53,
      lng: 35.1,
      regionRadiusDeg: 2.2,
      regionLabel: {
        en: 'Southern Levant (Canaan / Historical Palestine)',
        bn: 'দক্ষিণ শাম (কানআন / ঐতিহাসিক ফিলিস্তিন)',
      },
      certaintyNote: {
        en: 'The Quran does not name a specific town for Ishaq (AS). Classical Islamic historians place his life in southern Canaan (often associated with Hebron/Al-Khalil), hence a regional marker is shown rather than an exact birthplace pin.',
        bn: 'কুরআনে ইসহাক (আ.)-এর নির্দিষ্ট কোনো শহরের নাম নেই। প্রাচীন ঐতিহাসিকরা তাঁকে দক্ষিণ কানআনের (খলিল/হেব্রন অঞ্চল) সাথে যুক্ত করায় এখানে বৃহত্তর অঞ্চল দেখানো হয়েছে।',
      },
    },
    eraGroup: 'patriarchs',
    periodLabel: {
      en: 'Ancient Southern Levant',
      bn: 'প্রাচীন দক্ষিণ শাম (আনুমানিক)',
    },
    chronologyNote: {
      en: 'Younger brother of Ismail; born as glad tidings to Ibrahim and Sarah in their old age.',
      bn: 'ইসমাইল (আ.)-এর কনিষ্ঠ ভ্রাতা; ইব্রাহিম ও সারাহ (আ.)-এর বার্ধক্যে সুসংবাদ হিসেবে জন্ম।',
    },
    biography: {
      en: 'Ishaq (AS) was promised to Ibrahim and Sarah by visiting angels as a sign of divine mercy after years of childlessness. Raised in the household of faith in the Levant, he became a righteous prophet and imam guiding people toward good deeds, prayer, and charity. Through his son Yaqub (Israel), a long succession of prophets emerged among the Children of Israel.',
      bn: 'ফেরেশতাগণ বার্ধক্যে উপনীত ইব্রাহিম ও সারাহ (আ.)-কে ইসহাক (আ.)-এর সুসংবাদ দেন। শাম অঞ্চলে ঈমানি পরিবেশে বেড়ে উঠে তিনি একজন ন্যায়পরায়ণ নবী ও ইমাম হিসেবে মানুষকে সৎকর্ম, সালাত ও জাকাতের পথে পরিচালিত করেন। তাঁর পুত্র ইয়াকুব (আ.)-এর মাধ্যমে বনি ইসরাইলে বহু নবীর আগমন ঘটে।',
    },
    historicalBackground: {
      en: 'Ishaq represents the Levantine branch of Ibrahim’s blessed lineage, deeply linking the prophetic traditions of Canaan, Egypt, and Jerusalem.',
      bn: 'ইসহাক (আ.) ইব্রাহিম (আ.)-এর বংশধারার শাম শাখার প্রতীক, যার মাধ্যমে কানআন, মিসর ও জেরুজালেমের নবুয়তি ধারা প্রবাহিত হয়।',
    },
    keyEvents: [
      {
        title: { en: 'Glad Tidings Through Visiting Angels', bn: 'ফেরেশতাদের মাধ্যমে জন্মের সুসংবাদ' },
        description: {
          en: 'Announced to Ibrahim and Sarah along with the glad tidings of a grandson, Yaqub.',
          bn: 'ইব্রাহিম ও সারাহ (আ.)-কে ইসহাক এবং তাঁর পুত্র ইয়াকুবের আগমনের সুসংবাদ দেওয়া হয়।',
        },
        basis: 'quran',
      },
      {
        title: { en: 'Appointed as a Guiding Leader', bn: 'হিদায়াতের ইমাম হিসেবে মনোনয়ন' },
        description: {
          en: 'Made a righteous leader calling people to prayer, charity, and pure worship.',
          bn: 'আল্লাহ তাঁকে সৎকর্ম, সালাত ও জাকাতের নির্দেশদানকারী নেতা হিসেবে মনোনীত করেন।',
        },
        basis: 'quran',
      },
    ],
    quranReferences: [
      {
        surahNumber: 11,
        surahNameEn: 'Hud',
        surahNameAr: 'هود',
        surahNameBn: 'হুদ',
        ayahRange: '69–73',
        summary: {
          en: 'Angels bring Ibrahim’s wife glad tidings of Ishaq and, after him, Yaqub.',
          bn: 'ফেরেশতাদের কাছ থেকে ইসহাক ও ইয়াকুবের সুসংবাদ লাভ।',
        },
        topicTag: { en: 'Glad Tidings', bn: 'সুসংবাদ' },
      },
      {
        surahNumber: 21,
        surahNameEn: 'Al-Anbiya',
        surahNameAr: 'الأنبياء',
        surahNameBn: 'আল-আম্বিয়া',
        ayahRange: '72–73',
        summary: {
          en: 'Bestowal of Ishaq and Yaqub as righteous guides inspired to do good.',
          bn: 'সৎপথপ্রদর্শক নেতা হিসেবে ইসহাক ও ইয়াকুবকে দান করার উল্লেখ।',
        },
        topicTag: { en: 'Prophetic Lineage', bn: 'নবুয়তি ধারা' },
      },
    ],
    hadithReferences: [
      {
        collection: 'Sahih al-Bukhari',
        reference: 'Book of Prophets',
        summary: {
          en: 'Prophet Muhammad ﷺ praised Yusuf as "the noble son of the noble, son of the noble, son of the noble: Yusuf, son of Yaqub, son of Ishaq, son of Ibrahim."',
          bn: 'রাসুলুল্লাহ ﷺ ইউসুফ (আ.)-কে ইয়াকুব, ইসহাক ও ইব্রাহিম (আ.)-এর বরকতময় পরম্পরার সম্মানিত সন্তান হিসেবে অভিহিত করেছেন।',
        },
        authenticity: 'Sahih',
      },
    ],
    scholarlyContext: {
      en: 'Classical historical tradition connects Ishaq’s later life with the Hebron/Al-Khalil area of historical Palestine, though the Quran itself remains silent on a named village.',
      bn: 'ঐতিহাসিক ঐতিহ্যে খলিল/হেব্রন অঞ্চলের কথা উল্লেখ থাকলেও কুরআনে নির্দিষ্ট কোনো গ্রামের নাম উল্লেখ নেই।',
    },
    lessons: [
      {
        en: 'Divine generosity can grant hope and legacy far beyond human expectations.',
        bn: 'আল্লাহর অনুগ্রহ মানুষের প্রত্যাশার সীমা ছাড়িয়ে আশা ও কল্যাণ দান করে।',
      },
    ],
    relatedProphetIds: ['ibrahim', 'ismail', 'yaqub', 'yusuf'],
    mentionCountNote: { en: 'Mentioned 17 times by name in the Quran', bn: 'কুরআনে ১৭ বার নাম উল্লেখিত' },
  },
  {
    id: 'yaqub',
    order: 10,
    nameEn: 'Yaqub',
    nameAr: 'يعقوب',
    honorificAr: 'عليه السلام',
    nameBn: 'ইয়াকুব (আ.)',
    title: {
      en: 'Prophet Israel & Father of Yusuf',
      bn: 'ইসরাইল ও ইউসুফ (আ.)-এর পিতা',
    },
    regionId: 'levant',
    certainty: 'disputed',
    location: {
      lat: 31.42,
      lng: 34.95,
      secondaryLat: 30.04,
      secondaryLng: 31.24,
      secondaryLabel: {
        en: 'Reunion in Egypt (Surah Yusuf)',
        bn: 'মিসরে পুনর্মিলন (সূরা ইউসুফ)',
      },
      regionRadiusDeg: 2.3,
      regionLabel: {
        en: 'Southern Canaan → Egypt',
        bn: 'দক্ষিণ কানআন → মিসর',
      },
      certaintyNote: {
        en: 'His migration to Egypt (Misr) to reunite with Yusuf is explicitly recorded in Surah Yusuf (12:99–100). His earlier rural dwelling in Canaan is not named in the Quran, so the Levant region is marked broadly.',
        bn: 'ইউসুফ (আ.)-এর সাথে মিলিত হতে মিসরে যাওয়ার ঘটনা সূরা ইউসুফে (১২:৯৯-১০০) সরাসরি উল্লিখিত। তাঁর পূর্ববর্তী কানআনের নির্দিষ্ট গ্রামটি কুরআনে অনির্দিষ্ট।',
      },
    },
    eraGroup: 'patriarchs',
    periodLabel: {
      en: 'Ancient Canaan & Egypt',
      bn: 'প্রাচীন কানআন ও মিসর (আনুমানিক)',
    },
    chronologyNote: {
      en: 'Grandson of Ibrahim and father of twelve sons, including Yusuf.',
      bn: 'ইব্রাহিম (আ.)-এর পৌত্র এবং ইউসুফ (আ.)-সহ বারো পুত্রের পিতা।',
    },
    biography: {
      en: 'Yaqub (AS), also known in the Quran as Israel, led a life marked by deep devotion and extraordinary patience (sabr jamil). Separated for decades from his beloved son Yusuf through the jealousy of Yusuf’s elder brothers, Yaqub grieved deeply yet never lost hope in Allah’s mercy. In his old age, his sight returned with news of Yusuf, and he traveled to Egypt where the family was joyfully reunited.',
      bn: 'কুরআনে ‘ইসরাইল’ নামে পরিচিত হযরত ইয়াকুব (আ.) ছিলেন গভীর ভক্তি ও ‘সবরে জামিল’ বা সুন্দর ধৈর্যের প্রতীক। ভাইদের ষড়যন্ত্রে প্রিয় পুত্র ইউসুফ (আ.) থেকে দীর্ঘদিন বিচ্ছিন্ন থাকলেও তিনি কখনো আল্লাহর রহমত থেকে নিরাশ হননি। বৃদ্ধ বয়সে ইউসুফের জীবিত থাকার সংবাদে তাঁর দৃষ্টি ফিরে আসে এবং তিনি সপরিবারে মিসরে গিয়ে মিলিত হন।',
    },
    historicalBackground: {
      en: 'Yaqub’s migration into Egypt explains how the Children of Israel originally settled in the Nile land generations prior to the oppression faced under Pharaoh in Musa’s era.',
      bn: 'ইয়াকুব (আ.)-এর মিসর আগমনই ব্যাখ্যা করে কীভাবে মূসা (আ.)-এর যুগের বহু প্রজন্ম আগে বনি ইসরাইল মিসরে বসতি স্থাপন করেছিল।',
    },
    keyEvents: [
      {
        title: { en: 'Patience During Separation from Yusuf', bn: 'ইউসুফ বিচ্ছেদে সুন্দর ধৈর্য' },
        description: {
          en: 'Turned his grief exclusively toward Allah: "I only complain of my suffering and my grief to Allah."',
          bn: 'তাঁর সকল বেদনা কেবল আল্লাহর কাছে নিবেদন করে বলেন: "আমি আমার দুঃখ-বেদনার অভিযোগ কেবল আল্লাহর কাছেই করি।"',
        },
        basis: 'quran',
      },
      {
        title: { en: 'Final Testament of Monotheism', bn: 'মৃত্যুশয্যায় তাওহিদের অসিয়ত' },
        description: {
          en: 'Asked his sons what they would worship after him, securing their pledge to worship the God of Ibrahim, Ismail, and Ishaq.',
          bn: 'পুত্রদের কাছ থেকে ইব্রাহিম, ইসমাইল ও ইসহাকের এক আল্লাহর ইবাদতের অঙ্গীকার নেন।',
        },
        basis: 'quran',
      },
    ],
    quranReferences: [
      {
        surahNumber: 12,
        surahNameEn: 'Yusuf',
        surahNameAr: 'يوسف',
        surahNameBn: 'ইউসুফ',
        ayahRange: '84–100',
        summary: {
          en: 'Yaqub’s grief, hope in Allah’s mercy, restored sight, and journey into Egypt.',
          bn: 'ধৈর্য, আল্লাহর রহমতের আশা, দৃষ্টি ফিরে পাওয়া ও মিসরে প্রবেশ।',
        },
        topicTag: { en: 'Journey to Egypt', bn: 'মিসর যাত্রা' },
        isDirectGeography: true,
      },
      {
        surahNumber: 2,
        surahNameEn: 'Al-Baqarah',
        surahNameAr: 'البقرة',
        surahNameBn: 'আল-বাকারা',
        ayahRange: '132–133',
        summary: {
          en: 'Yaqub’s final counsel of pure submission to his sons.',
          bn: 'পুত্রদের প্রতি ইয়াকুব (আ.)-এর চূড়ান্ত অসিয়ত।',
        },
        topicTag: { en: 'Final Counsel', bn: 'অসিয়ত' },
      },
    ],
    hadithReferences: [
      {
        collection: 'Sahih al-Bukhari',
        reference: 'Book of Prophets',
        summary: {
          en: 'Affirms Yaqub’s honored status within the four-generation prophetic household of Ibrahim, Ishaq, Yaqub, and Yusuf.',
          bn: 'ইব্রাহিম, ইসহাক, ইয়াকুব ও ইউসুফ (আ.)-এর সম্মানিত নবুয়তি পরিবারের উল্লেখ সহিহ বুখারিতে রয়েছে।',
        },
        authenticity: 'Sahih',
      },
    ],
    scholarlyContext: {
      en: 'While Egypt is clearly stated as his destination, scholars note the exact pastoral district in Canaan prior to his departure is not pinpointed in scripture.',
      bn: 'মিসর তাঁর গন্তব্য হিসেবে স্পষ্ট হলেও কানআনে তাঁর পূর্ববর্তী বাসস্থানের নির্দিষ্ট সীমারেখা কুরআনে উল্লেখ নেই।',
    },
    lessons: [
      {
        en: 'True patience expresses grief honestly to God while refusing despair.',
        bn: 'প্রকৃত ধৈর্য হলো নিরাশ না হয়ে নিজের বেদনা আল্লাহর দরবারে সমর্পণ করা।',
      },
    ],
    relatedProphetIds: ['ishaq', 'yusuf', 'ibrahim', 'musa'],
    mentionCountNote: { en: 'Mentioned 16 times by name in the Quran', bn: 'কুরআনে ১৬ বার নাম উল্লেখিত' },
  },
  {
    id: 'yusuf',
    order: 11,
    nameEn: 'Yusuf',
    nameAr: 'يوسف',
    honorificAr: 'عليه السلام',
    nameBn: 'ইউসুফ (আ.)',
    title: {
      en: 'The Noble Prophet & Custodian of Egypt’s Storehouses',
      bn: 'মিসরের কোষাধ্যক্ষ ও সম্মানিত নবী',
    },
    regionId: 'egypt_sinai',
    certainty: 'confirmed',
    location: {
      lat: 30.04,
      lng: 31.24,
      regionRadiusDeg: 2.0,
      regionLabel: {
        en: 'Egypt (Misr / Nile Region)',
        bn: 'মিসর (নীলনদ অঞ্চল)',
      },
      certaintyNote: {
        en: 'Egypt (Misr) is explicitly named multiple times in Surah Yusuf (e.g., 12:21, 12:99). Because the exact ancient royal capital (such as Memphis or Avaris) is not specified in scripture, the broader Nile delta/apex region is marked.',
        bn: 'সূরা ইউসুফে মিসরের নাম বারবার সরাসরি উল্লিখিত (যেমন ১২:২১, ১২:৯৯)। নির্দিষ্ট প্রাচীন রাজকীয় রাজধানীর নাম উল্লেখ না থাকায় নীলনদ ব-দ্বীপ সংলগ্ন অঞ্চলটি চিহ্নিত করা হয়েছে।',
      },
    },
    eraGroup: 'patriarchs',
    periodLabel: {
      en: 'Ancient Egypt (Exact Dynasty Debated)',
      bn: 'প্রাচীন মিসর (রাজবংশ মতবিরোধপূর্ণ)',
    },
    chronologyNote: {
      en: 'Notably, the Quran uses the title "Malik" (King) during Yusuf’s era rather than "Fir‘awn" (Pharaoh), which appears in Musa’s era.',
      bn: 'লক্ষণীয় যে কুরআন ইউসুফ (আ.)-এর যুগের শাসককে ‘মালিক’ (রাজা) এবং মূসা (আ.)-এর যুগের শাসককে ‘ফিরআউন’ বলে অভিহিত করেছে।',
    },
    biography: {
      en: 'Told in a single continuous chapter described as "the best of stories," Yusuf’s life progressed from a prophetic dream in childhood, betrayal by his brothers, a deep well, slavery in Egypt, unjust imprisonment for defending his chastity, to becoming chief steward of Egypt’s treasuries. During seven years of severe famine, his wise administration saved vast populations and led to a moving reconciliation and total forgiveness toward his brothers.',
      bn: 'কুরআনে ‘আহসানুল কাসাস’ বা শ্রেষ্ঠ কাহিনি হিসেবে বর্ণিত ইউসুফ (আ.)-এর জীবন শৈশবের স্বপ্ন, ভাইদের ষড়যন্ত্র, কূপে নিক্ষেপ, দাসত্ব, সতীত্ব রক্ষার কারণে কারাবরণ এবং অবশেষে মিসরের কোষাগারের প্রধান হওয়ার অসাধারণ ইতিহাস। সাত বছরের দুর্ভিক্ষে তাঁর প্রজ্ঞা বহু মানুষকে রক্ষা করে এবং শেষে তিনি ভাইদের নিঃশর্ত ক্ষমা করে দেন।',
    },
    historicalBackground: {
      en: 'Yusuf’s story illustrates principled public governance, economic foresight during crisis, and moral resilience in a foreign society.',
      bn: 'ইউসুফ (আ.)-এর কাহিনি সংকটকালে অর্থনৈতিক দূরদর্শিতা, সৎ শাসনব্যবস্থা এবং প্রতিকূল পরিবেশে নৈতিক দৃঢ়তার অনন্য উদাহরণ।',
    },
    keyEvents: [
      {
        title: { en: 'Betrayal & Arrival in Egypt', bn: 'ষড়যন্ত্র ও মিসরে আগমন' },
        description: {
          en: 'Sold cheaply by a passing caravan and brought into an Egyptian household.',
          bn: 'কাফেলার মাধ্যমে মিসরে নিয়ে আসা হয় এবং এক সম্ভ্রান্ত পরিবারে আশ্রয় পান।',
        },
        basis: 'quran',
      },
      {
        title: { en: 'Stewardship of the Storehouses', bn: 'মিসরের কোষাগারের দায়িত্ব গ্রহণ' },
        description: {
          en: 'Interpreted the king’s dream of seven abundant and seven lean years, saving Egypt from famine.',
          bn: 'সাত বছর প্রাচুর্য ও সাত বছর দুর্ভিক্ষের স্বপ্নের ব্যাখ্যা দিয়ে খাদ্য ব্যবস্থাপনার দায়িত্ব নেন।',
        },
        basis: 'quran',
      },
      {
        title: { en: 'Forgiveness & Family Reunion', bn: 'ক্ষমা ও সপরিবারে পুনর্মিলন' },
        description: {
          en: 'Welcomed his brothers without blame ("No blame will there be upon you today") and reunited with his parents in Egypt.',
          bn: 'কোনো ভর্ৎসনা ছাড়াই ভাইদের ক্ষমা করেন এবং পিতা-মাতাকে মিসরে সাদরে বরণ করেন।',
        },
        basis: 'quran',
      },
    ],
    quranReferences: [
      {
        surahNumber: 12,
        surahNameEn: 'Yusuf',
        surahNameAr: 'يوسف',
        surahNameBn: 'ইউসুফ',
        ayahRange: '1–111',
        summary: {
          en: 'Entire chapter detailing Yusuf’s life and naming Egypt (12:21, 12:99).',
          bn: 'ইউসুফ (আ.)-এর পূর্ণাঙ্গ জীবনী এবং মিসরের প্রত্যক্ষ উল্লেখ (১২:২১, ১২:৯৯)।',
        },
        topicTag: { en: 'Misr (Egypt) Named', bn: 'মিসরের উল্লেখ' },
        isDirectGeography: true,
      },
    ],
    hadithReferences: [
      {
        collection: 'Sahih al-Bukhari',
        reference: 'Book of Prophets',
        summary: {
          en: 'Praises Yusuf as the noble son of three consecutive generations of prophets.',
          bn: 'টানা তিন প্রজন্মের নবীদের সম্মানিত পুত্র হিসেবে ইউসুফ (আ.)-এর প্রশংসা সহিহ বুখারিতে বর্ণিত।',
        },
        authenticity: 'Sahih',
      },
    ],
    scholarlyContext: {
      en: 'Historians examine the Middle Kingdom and Second Intermediate Period (Hyksos era) when discussing the possible backdrop of Yusuf’s Egypt, while emphasizing that no definitive archaeological inscription identifies him.',
      bn: 'ঐতিহাসিকরা ইউসুফ (আ.)-এর মিসর প্রসঙ্গে মধ্য রাজ্য বা হিকসস যুগের সম্ভাব্য পটভূমি আলোচনা করেন, তবে কোনো চূড়ান্ত প্রত্নতাত্ত্বিক শিলালিপি পাওয়া যায়নি।',
    },
    lessons: [
      {
        en: 'Character tested in hardship prepares a person for trustworthy leadership.',
        bn: 'কঠিন সময়ে নৈতিক দৃঢ়তা মানুষকে বিশ্বস্ত নেতৃত্বের জন্য প্রস্তুত করে।',
      },
      {
        en: 'Graceful forgiveness from a position of power heals generations.',
        bn: 'ক্ষমতার আসনে থেকে ক্ষমা প্রদর্শন প্রজন্মের ক্ষত সারিয়ে তোলে।',
      },
    ],
    relatedProphetIds: ['yaqub', 'ishaq', 'ibrahim', 'musa'],
    mentionCountNote: { en: 'Mentioned 27 times by name in the Quran', bn: 'কুরআনে ২৭ বার নাম উল্লেখিত' },
  },
  {
    id: 'ayyub',
    order: 12,
    nameEn: 'Ayyub',
    nameAr: 'أيوب',
    honorificAr: 'عليه السلام',
    nameBn: 'আইয়ুব (আ.)',
    title: {
      en: 'Exemplar of Patience in Affliction',
      bn: 'কঠিন পরীক্ষায় ধৈর্যের প্রতীক',
    },
    regionId: 'unspecified',
    certainty: 'uncertain',
    location: {
      regionLabel: {
        en: 'Levant Region (Exact Location Disputed)',
        bn: 'শাম অঞ্চল (সঠিক স্থান অনিশ্চিত)',
      },
      certaintyNote: {
        en: 'The Quran specifies no city, country, or region for Ayyub (AS). Classical historians offer varying suggestions (such as Hawran in southern Syria or lands east of the Jordan), none definitively confirmed by scripture.',
        bn: 'কুরআনে হযরত আইয়ুব (আ.)-এর কোনো দেশ বা নগরীর নাম নেই। দক্ষিণ সিরিয়ার হাওরানসহ বিভিন্ন স্থানের কথা ঐতিহাসিকদের অনুমান মাত্র, যা কুরআন বা সহিহ হাদিসে নিশ্চিত নয়।',
      },
    },
    eraGroup: 'patriarchs',
    periodLabel: {
      en: 'Ancient Near East (Uncertain)',
      bn: 'প্রাচীন নিকটপ্রাচ্য (অনিশ্চিত)',
    },
    chronologyNote: {
      en: 'Exact chronological placement is not fixed in the Quran; often discussed between the patriarchs and late Levantine prophets.',
      bn: 'কুরআনে নির্দিষ্ট কালপঞ্জি না থাকায় তাঁর সঠিক সময়কাল অনিশ্চিত।',
    },
    biography: {
      en: 'Ayyub (AS) is universally honored as the supreme exemplar of dignified patience. Tested with severe illness and the loss of his livelihood and family over an extended period, he never abandoned gratitude or uttered resentment against Allah. When he finally prayed humbly—"Harm has touched me, and You are the Most Merciful of the merciful"—Allah provided a cool healing spring and restored his health and blessings twofold.',
      bn: 'হযরত আইয়ুব (আ.) কঠিন অসুস্থতা, সম্পদ ও পরিবারের বিয়োগ সত্ত্বেও পরম ধৈর্য ও কৃতজ্ঞতা বজায় রেখেছিলেন। দীর্ঘ পরীক্ষার পর তিনি বিনীতভাবে প্রার্থনা করলে আল্লাহ তাঁকে শীতল আরোগ্যদায়ী ঝরনা দান করেন এবং তাঁর স্বাস্থ্য ও পরিবার দ্বিগুণ ফিরিয়ে দেন।',
    },
    historicalBackground: {
      en: 'Islamic scholarship carefully filters out exaggerated tales surrounding Ayyub’s illness, focusing on the Quran’s dignified portrayal of his physical hardship, gratitude, and eventual healing.',
      bn: 'ইসলামী গবেষকরা আইয়ুব (আ.)-এর অসুস্থতা নিয়ে অতিরঞ্জিত গল্প পরিহার করে কুরআনে বর্ণিত মর্যাদাপূর্ণ ধৈর্য ও আরোগ্যের শিক্ষাকেই প্রাধান্য দেন।',
    },
    keyEvents: [
      {
        title: { en: 'Humble Prayer of Trust', bn: 'বিনীত প্রার্থনা ও ভরসা' },
        description: {
          en: 'Addressed Allah with utmost courtesy without complaint, trusting entirely in Divine Mercy.',
          bn: 'অভিযোগ ছাড়াই পরম আদবের সাথে আল্লাহর রহমত প্রার্থনা করেন।',
        },
        basis: 'quran',
      },
      {
        title: { en: 'The Healing Cool Spring', bn: 'আরোগ্যদায়ী শীতল ঝরনা' },
        description: {
          en: 'Commanded to strike the ground, bringing forth cool water to bathe in and drink.',
          bn: 'মাটিতে পা আঘাতের নির্দেশে শীতল পানি প্রবাহিত হয়, যাতে গোসল ও পানের মাধ্যমে সুস্থ হন।',
        },
        basis: 'quran',
      },
    ],
    quranReferences: [
      {
        surahNumber: 21,
        surahNameEn: 'Al-Anbiya',
        surahNameAr: 'الأنبياء',
        surahNameBn: 'আল-আম্বিয়া',
        ayahRange: '83–84',
        summary: {
          en: 'Ayyub’s concise supplication, healing, and restoration of his family.',
          bn: 'আইয়ুব (আ.)-এর বিনীত দোয়া, আরোগ্য ও পরিবার ফিরে পাওয়ার বিবরণ।',
        },
        topicTag: { en: 'Patience & Mercy', bn: 'ধৈর্য ও রহমত' },
      },
      {
        surahNumber: 38,
        surahNameEn: 'Sad',
        surahNameAr: 'ص',
        surahNameBn: 'সোয়াদ',
        ayahRange: '41–44',
        summary: {
          en: 'Praises him as an excellent servant who turned continually back to Allah.',
          bn: 'তাঁকে উত্তম বান্দা ও আল্লাহমুখী হিসেবে প্রশংসা।',
        },
        topicTag: { en: 'Healing Spring', bn: 'আরোগ্য ঝরনা' },
      },
    ],
    hadithReferences: [
      {
        collection: 'Sahih al-Bukhari',
        reference: 'Book of Bathing (Ghusl)',
        summary: {
          en: 'Recounts the incident of golden locusts showering upon Ayyub after his recovery, affirming his grateful humility before divine bounty.',
          bn: 'সুস্থতার পর স্বর্ণের পঙ্গপাল বর্ষিত হওয়ার ঘটনা ও আল্লাহর অনুগ্রহের প্রতি আইয়ুব (আ.)-এর কৃতজ্ঞতা সহিহ বুখারিতে বর্ণিত।',
        },
        authenticity: 'Sahih',
      },
    ],
    scholarlyContext: {
      en: 'Multiple sites across Syria, Oman, and Turkey claim to hold the tomb of Ayyub; none can be historically confirmed. Therefore, no pin is placed on the 3D globe.',
      bn: 'সিরিয়া, ওমান ও তুরস্কসহ বিভিন্ন স্থানে আইয়ুব (আ.)-এর মাজার হিসেবে দাবি থাকলেও কোনোটিই প্রামাণ্য নয়; তাই মানচিত্রে কোনো পিন বসানো হয়নি।',
    },
    lessons: [
      {
        en: 'Illness and hardship are neither signs of abandonment nor barriers to divine honor.',
        bn: 'অসুস্থতা বা বিপদ আল্লাহর পরিত্যাগের চিহ্ন নয়; বরং ধৈর্য মর্যাদা বৃদ্ধি করে।',
      },
    ],
    relatedProphetIds: ['yaqub', 'dhulkifl', 'yunus'],
    mentionCountNote: { en: 'Mentioned 4 times by name in the Quran', bn: 'কুরআনে ৪ বার নাম উল্লেখিত' },
  },
  {
    id: 'shuayb',
    order: 13,
    nameEn: 'Shuayb',
    nameAr: 'شعيب',
    honorificAr: 'عليه السلام',
    nameBn: 'শুয়াইব (আ.)',
    title: {
      en: 'Messenger to Madyan & Champion of Fair Trade',
      bn: 'মাদইয়ানের নবী ও ন্যায়সংগত বাণিজ্যের আহ্বানকারী',
    },
    regionId: 'hijaz',
    certainty: 'confirmed',
    location: {
      lat: 28.5,
      lng: 35.02,
      regionRadiusDeg: 1.8,
      regionLabel: {
        en: 'Madyan (Northwestern Arabia / Gulf of Aqaba)',
        bn: 'মাদইয়ান (উত্তর-পশ্চিম আরব / আকাবা উপসাগর)',
      },
      certaintyNote: {
        en: 'Madyan is explicitly named throughout the Quran (e.g., 7:85, 11:84, 28:22–23) and linked directly to the trade corridor between Hijaz, Sinai, and the southern Levant along the eastern Gulf of Aqaba.',
        bn: 'কুরআনে মাদইয়ানের নাম সরাসরি উল্লিখিত (৭:৮৫, ১১:৮৪, ২৮:২২-২৩), যা হিজাজ, সিনাই ও শামের বাণিজ্যপথে আকাবা উপসাগরের পূর্ব তীরে অবস্থিত।',
      },
    },
    eraGroup: 'patriarchs',
    periodLabel: {
      en: 'Ancient Trade Corridor (Northwest Arabia)',
      bn: 'প্রাচীন বাণিজ্যপথ (উত্তর-পশ্চিম আরব)',
    },
    chronologyNote: {
      en: 'Quran 11:89 mentions the fates of Nuh, Hud, Salih, and not long prior, Lut, as historical examples known to Madyan.',
      bn: 'কুরআন (১১:৮৯) অনুযায়ী নূহ, হুদ, সালিহ ও লুত (আ.)-এর জাতির ঘটনা মাদইয়ানবাসীর নিকট পরিচিত ছিল।',
    },
    biography: {
      en: 'Shuayb (AS) was sent to the prosperous trading community of Madyan and the Companions of the Thicket (Ashab al-Aykah). Alongside calling them to worship Allah alone, he courageously condemned economic exploitation—cheating in weights and measures, devaluing people’s goods, and intimidating travelers on trade roads. Mocking his insistence that worship must transform marketplace ethics, the disobedient perished in a severe tremor and the Day of Shadow.',
      bn: 'শুয়াইব (আ.)-কে সমৃদ্ধ বাণিজ্যকেন্দ্র মাদইয়ান ও আসহাবুল আইকার প্রতি পাঠানো হয়েছিল। একত্ববাদের পাশাপাশি তিনি ওজনে কম দেওয়া, মানুষের প্রাপ্য নষ্ট করা ও পথে ভীতিপ্রদর্শনের বিরুদ্ধে জোরালো আহ্বান জানান। ইবাদত ও বাজারের নৈতিকতার সম্পর্ক নিয়ে উপহাস করায় অবাধ্যরা প্রচণ্ড ভূমিকম্প ও মেঘের ছায়ার শাস্তিতে ধ্বংস হয়।',
    },
    historicalBackground: {
      en: 'Classical scholars noted Shuayb’s eloquent moral argumentation, addressing the connection between spiritual devotion and economic justice.',
      bn: 'তাফসিরবিদগণ আধ্যাত্মিক ইবাদত ও অর্থনৈতিক ন্যায়বিচারের সম্পর্ক তুলে ধরায় শুয়াইব (আ.)-এর বাগ্মিতার বিশেষ প্রশংসা করেছেন।',
    },
    keyEvents: [
      {
        title: { en: 'Campaign Against Commercial Fraud', bn: 'ওজনে প্রতারণা ও শোষণের বিরুদ্ধে প্রতিবাদ' },
        description: {
          en: 'Urged Madyan to give full measure and weight, refusing to accept religion divorced from fair dealing.',
          bn: 'মাদইয়ানবাসীকে সঠিক মাপ ও ওজন দেওয়ার এবং ন্যায়সংগত ব্যবসা করার নির্দেশ দেন।',
        },
        basis: 'quran',
      },
      {
        title: { en: 'The Tremor & Day of Shadow', bn: 'ভূমিকম্প ও ছায়ার দিনের শাস্তি' },
        description: {
          en: 'After refusing reform, the arrogant were overwhelmed while Shuayb and believers survived.',
          bn: 'সংশোধনের আহ্বান প্রত্যাখ্যান করায় অবাধ্যরা ধ্বংস হয় এবং বিশ্বাসীরা নিরাপদ থাকেন।',
        },
        basis: 'quran',
      },
    ],
    quranReferences: [
      {
        surahNumber: 11,
        surahNameEn: 'Hud',
        surahNameAr: 'هود',
        surahNameBn: 'হুদ',
        ayahRange: '84–95',
        summary: {
          en: 'Names Madyan directly; links prayer (salah) with honest economics.',
          bn: 'মাদইয়ানের নাম উল্লেখ করে সালাত ও সৎ অর্থনীতির সম্পর্কের বর্ণনা।',
        },
        topicTag: { en: 'Madyan Named', bn: 'মাদইয়ানের উল্লেখ' },
        isDirectGeography: true,
      },
      {
        surahNumber: 26,
        surahNameEn: 'Ash-Shu‘ara',
        surahNameAr: 'الشعراء',
        surahNameBn: 'আশ-শুআরা',
        ayahRange: '176–191',
        summary: {
          en: 'Addresses the Companions of the Thicket on honest scales and justice.',
          bn: 'আসহাবুল আইকার প্রতি সঠিক দাঁড়িপাল্লা ও ন্যায়বিচারের নির্দেশ।',
        },
        topicTag: { en: 'Honest Trade', bn: 'সৎ বাণিজ্য' },
      },
    ],
    hadithReferences: [],
    scholarlyContext: {
      en: 'Classical scholars debate whether the elder of Madyan whom Prophet Musa later served (28:22–28) was Prophet Shuayb himself or a righteous man from his people; the Quran intentionally leaves his name unspecified in Surah al-Qasas.',
      bn: 'মূসা (আ.) মাদইয়ানে যে বৃদ্ধের সেবা করেছিলেন (২৮:২২-২৮) তিনি শুয়াইব (আ.) নাকি তাঁর জাতির অন্য একজন নেককার ব্যক্তি—এ নিয়ে মুফাসসিরদের মধ্যে মতভেদ রয়েছে।',
    },
    lessons: [
      {
        en: 'Authentic faith demands integrity in business, contracts, and public life.',
        bn: 'প্রকৃত ঈমান ব্যবসা-বাণিজ্য, চুক্তি ও জনজীবনে পূর্ণ সততা দাবি করে।',
      },
    ],
    relatedProphetIds: ['salih', 'lut', 'musa'],
    mentionCountNote: { en: 'Mentioned 11 times by name in the Quran', bn: 'কুরআনে ১১ বার নাম উল্লেখিত' },
  },
];
