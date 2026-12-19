import { Prophet } from '../types/atlas';

export const PROPHETS_PART_2: Prophet[] = [
  {
    id: 'musa',
    order: 14,
    nameEn: 'Musa',
    nameAr: 'موسى',
    honorificAr: 'عليه السلام',
    nameBn: 'মূসা (আ.)',
    title: {
      en: 'Kalimullah — The One Who Spoke With Allah',
      bn: 'কালিমুল্লাহ — আল্লাহর সাথে সরাসরি কথোপকথনকারী',
    },
    regionId: 'egypt_sinai',
    certainty: 'confirmed',
    location: {
      lat: 28.54,
      lng: 33.97,
      secondaryLat: 30.04,
      secondaryLng: 31.24,
      secondaryLabel: {
        en: 'Egypt & The Exodus Corridor',
        bn: 'মিসর ও মুক্তিযাত্রার পথ',
      },
      regionRadiusDeg: 3.0,
      regionLabel: {
        en: 'Egypt, Madyan & Sinai Peninsula',
        bn: 'মিসর, মাদইয়ান ও সিনাই উপদ্বীপ',
      },
      certaintyNote: {
        en: 'The Quran explicitly anchors Musa’s narrative in Egypt (Misr), Madyan, the sacred valley of Tuwa, and Mount Tur / Sinai (19:52, 20:12, 95:2). Exact identification of the specific Sinai peak and sea-crossing point remains debated among historians.',
        bn: 'কুরআনে মিসর, মাদইয়ান, পবিত্র তুওয়া উপত্যকা ও তুর/সিনাই পর্বতের নাম স্পষ্টভাবে উল্লিখিত (১৯:৫২, ২০:১২, ৯৫:২)। তবে নির্দিষ্ট পর্বতশৃঙ্গ ও সাগর পার হওয়ার সঠিক বিন্দুটি নিয়ে ঐতিহাসিকদের মধ্যে মতভেদ রয়েছে।',
      },
    },
    eraGroup: 'moses_era',
    periodLabel: {
      en: 'Ancient Egypt & Sinai (Exact Dynasty Debated)',
      bn: 'প্রাচীন মিসর ও সিনাই (রাজবংশ মতবিরোধপূর্ণ)',
    },
    chronologyNote: {
      en: 'The Quran does not name Pharaoh personally, so scholars discuss multiple possible New Kingdom eras without claiming certainty.',
      bn: 'কুরআনে ফিরআউনের ব্যক্তিগত নাম উল্লেখ না থাকায় নির্দিষ্ট রাজবংশ নিয়ে গবেষকদের মধ্যে আলোচনা রয়েছে।',
    },
    biography: {
      en: 'Born under Pharaoh’s decree to kill Israelite sons, Musa (AS) was placed in the river by his mother and remarkably raised inside Pharaoh’s own palace. After fleeing to Madyan for roughly a decade, he received prophethood and direct speech from Allah in the sacred valley of Tuwa. Returning to Egypt with his brother Harun, he confronted Pharaoh with nine clear signs, led the Children of Israel across the parted sea, and received the Torah (Tawrat) at Mount Sinai.',
      bn: 'ফিরআউনের নিষ্ঠুর আদেশের মাঝে জন্ম নেওয়া মূসা (আ.) আল্লাহর পরিকল্পনায় ফিরআউনের প্রাসাদেই বেড়ে ওঠেন। প্রায় দশ বছর মাদইয়ানে অবস্থানের পর পবিত্র তুওয়া উপত্যকায় তিনি নবুয়ত ও আল্লাহর সাথে সরাসরি কথোপকথনের সম্মান লাভ করেন। ভাই হারুন (আ.)-কে নিয়ে তিনি ফিরআউনকে নয়টি সুস্পষ্ট নিদর্শন দেখান, সাগর পার করে বনি ইসরাইলকে মুক্ত করেন এবং তুর পর্বতে তাওরাত লাভ করেন।',
    },
    historicalBackground: {
      en: 'Musa is the most frequently mentioned prophet by name in the Holy Quran, representing steadfast liberation from tyranny and the establishment of revealed law.',
      bn: 'পবিত্র কুরআনে সবচেয়ে বেশিবার নামোল্লিখিত নবী হলেন মূসা (আ.), যিনি জুলুমের বিরুদ্ধে মুক্তি এবং ঐশী বিধান প্রতিষ্ঠার প্রতীক।',
    },
    keyEvents: [
      {
        title: { en: 'Protected in Pharaoh’s Palace', bn: 'ফিরআউনের প্রাসাদে লালন-পালন' },
        description: {
          en: 'Returned to his own mother for nursing as Allah comforted her anxious heart.',
          bn: 'মায়ের হৃদয় প্রশান্ত করতে আল্লাহ তাঁকে নিজ মায়ের কোলেই ফিরিয়ে দেন।',
        },
        basis: 'quran',
      },
      {
        title: { en: 'Sojourn in Madyan & Call at Tuwa', bn: 'মাদইয়ানে অবস্থান ও তুওয়ায় ওহি লাভ' },
        description: {
          en: 'Spent eight to ten years in Madyan before witnessing the radiant fire at Mount Sinai.',
          bn: 'মাদইয়ানে আট থেকে দশ বছর কাটানোর পর সিনাই পর্বতে ওহি লাভ করেন।',
        },
        basis: 'quran',
      },
      {
        title: { en: 'Parting of the Sea & Receiving the Torah', bn: 'সাগর বিভক্তি ও তাওরাত লাভ' },
        description: {
          en: 'Delivered the Children of Israel while Pharaoh’s army perished, then received the Tablets on Sinai.',
          bn: 'বনি ইসরাইলকে মুক্ত করে সিনাই পর্বতে তাওরাতের ফলক লাভ করেন।',
        },
        basis: 'quran',
      },
    ],
    quranReferences: [
      {
        surahNumber: 20,
        surahNameEn: 'Ta-Ha',
        surahNameAr: 'طه',
        surahNameBn: 'ত্বা-হা',
        ayahRange: '9–98',
        summary: {
          en: 'Direct speech at the sacred valley of Tuwa, confrontation with Pharaoh, and events at Sinai.',
          bn: 'পবিত্র তুওয়া উপত্যকায় কথোপকথন, ফিরআউনের সাথে মোকাবেলা ও সিনাইয়ের ঘটনা।',
        },
        topicTag: { en: 'Valley of Tuwa', bn: 'তুওয়া উপত্যকা' },
        isDirectGeography: true,
      },
      {
        surahNumber: 28,
        surahNameEn: 'Al-Qasas',
        surahNameAr: 'القصص',
        surahNameBn: 'আল-কাসাস',
        ayahRange: '1–46',
        summary: {
          en: 'Musa’s infancy, departure to Madyan, marriage, and return toward Egypt.',
          bn: 'শৈশব, মাদইয়ানে গমন, বিবাহ এবং মিসরে প্রত্যাবর্তন।',
        },
        topicTag: { en: 'Madyan & Egypt', bn: 'মাদইয়ান ও মিসর' },
        isDirectGeography: true,
      },
      {
        surahNumber: 95,
        surahNameEn: 'At-Tin',
        surahNameAr: 'التين',
        surahNameBn: 'আত-তীন',
        ayahRange: '1–3',
        summary: {
          en: 'Oath by Mount Sinai (Tur Sinin) alongside the secure city of Makkah.',
          bn: 'নিরাপদ নগরী মক্কার পাশাপাশি তুর সিনিন পর্বতের শপথ।',
        },
        topicTag: { en: 'Mount Sinai', bn: 'সিনাই পর্বত' },
        isDirectGeography: true,
      },
    ],
    hadithReferences: [
      {
        collection: 'Sahih al-Bukhari & Sahih Muslim',
        reference: 'Book of Prophets / Mi‘raj Narration',
        summary: {
          en: 'Authentic narrations recount Musa’s conversation with Allah, his concern for the Ummah during the prescription of daily prayers on Mi‘raj, and his meeting with al-Khidr.',
          bn: 'মেরাজের রাতে সালাত সংক্রান্ত পরামর্শ ও খিজির (আ.)-এর সাথে সাক্ষাতের ঘটনা সহিহ বুখারি ও মুসলিমে বর্ণিত।',
        },
        authenticity: 'Sahih',
      },
    ],
    scholarlyContext: {
      en: 'Classical scholars note that Mount Sinai’s exact historical summit and the exact crossing point of the sea cannot be conclusively proven by modern archaeology, though the broader Egypt–Sinai–Madyan triangle is firmly established in the Quran.',
      bn: 'নির্দিষ্ট পর্বতচূড়া ও সাগর পারাপারের বিন্দু নিয়ে মতভেদ থাকলেও মিসর–সিনাই–মাদইয়ান ত্রিভুজ অঞ্চলটি কুরআনে সুনিশ্চিতভাবে প্রতিষ্ঠিত।',
    },
    lessons: [
      {
        en: 'Truth spoken with calm clarity outlasts the mightiest tyrannical empires.',
        bn: 'শান্ত ও স্পষ্ট ভাষায় উচ্চারিত সত্য সবচেয়ে বড় স্বৈরশক্তির চেয়েও দীর্ঘস্থায়ী।',
      },
    ],
    relatedProphetIds: ['harun', 'shuayb', 'yusuf', 'dawud', 'isa', 'muhammad'],
    mentionCountNote: { en: 'Mentioned 136 times by name in the Quran', bn: 'কুরআনে ১৩৬ বার নাম উল্লেখিত' },
  },
  {
    id: 'harun',
    order: 15,
    nameEn: 'Harun',
    nameAr: 'هارون',
    honorificAr: 'عليه السلام',
    nameBn: 'হারুন (আ.)',
    title: {
      en: 'Brother & Supportive Prophet Alongside Musa',
      bn: 'মূসা (আ.)-এর ভ্রাতা ও সহায়ক নবী',
    },
    regionId: 'egypt_sinai',
    certainty: 'confirmed',
    location: {
      lat: 29.3,
      lng: 34.4,
      regionRadiusDeg: 2.2,
      regionLabel: {
        en: 'Egypt & Sinai Wilderness',
        bn: 'মিসর ও সিনাই প্রান্তর',
      },
      certaintyNote: {
        en: 'Harun shared Musa’s mission in Egypt and the Sinai desert throughout the confrontation with Pharaoh and the Exodus.',
        bn: 'ফিরআউনের বিরুদ্ধে দাওয়াত ও মুক্তিযাত্রায় হারুন (আ.) মিসর ও সিনাই প্রান্তরে মূসা (আ.)-এর সহযাত্রী ছিলেন।',
      },
    },
    eraGroup: 'moses_era',
    periodLabel: {
      en: 'Contemporary of Musa (AS)',
      bn: 'মূসা (আ.)-এর সমসাময়িক',
    },
    chronologyNote: {
      en: 'Elder brother of Musa; appointed prophet at Musa’s loving request (19:53, 20:29–36).',
      bn: 'মূসা (আ.)-এর জ্যেষ্ঠ ভ্রাতা এবং তাঁর দোয়ার ফলস্বরূপ নবুয়তপ্রাপ্ত।',
    },
    biography: {
      en: 'Harun (AS) was blessed with calm eloquence and appointed as a prophet and minister (wazir) to support his brother Musa before Pharaoh. When Musa ascended Mount Sinai for forty nights, Harun bravely guarded community unity in the face of the golden calf temptation, striving to prevent bloodshed and division until Musa returned.',
      bn: 'বাগ্মিতা ও কোমলতার অধিকারী হারুন (আ.)-কে ফিরআউনের সামনে মূসা (আ.)-এর সহায়ক নবী হিসেবে মনোনীত করা হয়েছিল। মূসা (আ.) তুর পর্বতে চল্লিশ রাত অবস্থানকালে সামিরির বাছুর-ফিতনার সময় হারুন (আ.) রক্তপাত ও বিভক্তি রোধে অবিচলভাবে জাতিকে সতর্ক করেছিলেন।',
    },
    historicalBackground: {
      en: 'Harun exemplifies dignified teamwork in sacred leadership—supporting a mission humbly without seeking personal rivalry.',
      bn: 'হারুন (আ.) নেতৃত্বে পারস্পরিক সহযোগিতা ও বিনয়ের অনন্য দৃষ্টান্ত স্থাপন করেছেন।',
    },
    keyEvents: [
      {
        title: { en: 'Appointed Partner to Musa', bn: 'মূসা (আ.)-এর সহায়ক হিসেবে নিয়োগ' },
        description: {
          en: 'Quran records Musa’s prayer for his eloquent brother Harun to strengthen his mission.',
          bn: 'মূসা (আ.)-এর দোয়ার মাধ্যমে আল্লাহ তাঁকে সহায়ক নবী হিসেবে মনোনীত করেন।',
        },
        basis: 'quran',
      },
      {
        title: { en: 'Preserving Unity During the Golden Calf Crisis', bn: 'বিভক্তি রোধে প্রজ্ঞাপূর্ণ ভূমিকা' },
        description: {
          en: 'Warned the people firmly against idolatry while avoiding fatal civil strife before Musa’s return.',
          bn: 'মূর্তি পূজার বিরোধিতা করেও গৃহযুদ্ধ এড়াতে সতর্ক ভূমিকা পালন করেন।',
        },
        basis: 'quran',
      },
    ],
    quranReferences: [
      {
        surahNumber: 20,
        surahNameEn: 'Ta-Ha',
        surahNameAr: 'طه',
        surahNameBn: 'ত্বা-হা',
        ayahRange: '29–36, 90–94',
        summary: {
          en: 'Appointment as helper and gentle explanation of his effort to preserve unity.',
          bn: 'সহায়ক হিসেবে নিয়োগ ও ঐক্য রক্ষায় তাঁর ব্যাখ্যা।',
        },
        topicTag: { en: 'Brotherhood & Leadership', bn: 'ভ্রাতৃত্ব ও নেতৃত্ব' },
      },
      {
        surahNumber: 19,
        surahNameEn: 'Maryam',
        surahNameAr: 'مريم',
        surahNameBn: 'মারইয়াম',
        ayahRange: '53',
        summary: {
          en: 'Describes Harun explicitly as a gift of mercy and a prophet.',
          bn: 'আল্লাহর রহমতস্বরূপ হারুন (আ.)-কে নবী হিসেবে দান করার উল্লেখ।',
        },
        topicTag: { en: 'Prophethood', bn: 'নবুয়ত' },
      },
    ],
    hadithReferences: [
      {
        collection: 'Sahih al-Bukhari & Sahih Muslim',
        reference: 'Book of the Night Journey (Mi‘raj)',
        summary: {
          en: 'Prophet Muhammad ﷺ encountered Harun (AS) in the fifth heaven during the Mi‘raj.',
          bn: 'মেরাজের রজনীতে পঞ্চম আসমানে হারুন (আ.)-এর সাথে সাক্ষাতের ঘটনা সহিহ বুখারি ও মুসলিমে বর্ণিত।',
        },
        authenticity: 'Sahih',
      },
    ],
    scholarlyContext: {
      en: 'While Harun’s shared mission across Egypt and Sinai is certain, the exact location of his burial (traditionally venerated near Petra in southern Jordan) belongs to later historical tradition rather than Quranic text.',
      bn: 'মিসর ও সিনাই অঞ্চলে তাঁর অবস্থান নিশ্চিত; তবে তাঁর কবর জর্দানের পেত্রার নিকট বলে প্রচলিত মতটি ঐতিহাসিক ঐতিহ্য, কুরআনের প্রত্যক্ষ তথ্য নয়।',
    },
    lessons: [
      {
        en: 'Strong missions rely on humble collaboration and clear communication.',
        bn: 'মহৎ লক্ষ্য অর্জনে বিনয়ী সহযোগিতা ও সুস্পষ্ট যোগাযোগ অপরিহার্য।',
      },
    ],
    relatedProphetIds: ['musa', 'yusuf', 'dawud'],
    mentionCountNote: { en: 'Mentioned 20 times by name in the Quran', bn: 'কুরআনে ২০ বার নাম উল্লেখিত' },
  },
  {
    id: 'dhulkifl',
    order: 16,
    nameEn: 'Dhul-Kifl',
    nameAr: 'ذو الكفل',
    honorificAr: 'عليه السلام',
    nameBn: 'যুল-কিফল (আ.)',
    title: {
      en: 'Steadfast & Patient Among the Chosen',
      bn: 'ধৈর্যশীল ও মনোনীত নবী',
    },
    regionId: 'unspecified',
    certainty: 'uncertain',
    location: {
      regionLabel: {
        en: 'Location Unknown (Levant / Mesopotamia Proposed)',
        bn: 'স্থান অজানা (শাম বা মেসোপটেমিয়া অনুমিত)',
      },
      certaintyNote: {
        en: 'The Quran mentions Dhul-Kifl (AS) only twice in praise of his patience and righteousness without naming his homeland, era, or people. Accordingly, no coordinate pin is placed on the globe.',
        bn: 'কুরআনে যুল-কিফল (আ.)-এর নাম কেবল দুবার প্রশংসার সাথে এসেছে—কোনো দেশ, জাতি বা যুগের উল্লেখ নেই। তাই মানচিত্রে কোনো বিন্দু বসানো হয়নি।',
      },
    },
    eraGroup: 'kingdoms_levant',
    periodLabel: {
      en: 'Period Uncertain',
      bn: 'সময়কাল অনিশ্চিত',
    },
    chronologyNote: {
      en: 'Scholars discuss various identifications (including Ezekiel or a righteous Israelite prophet/ruler), none confirmed conclusively.',
      bn: 'তাঁর পরিচয় ও সঠিক কাল নিয়ে গবেষকদের মধ্যে বিভিন্ন মতামত রয়েছে; কোনোটিই চূড়ান্ত নয়।',
    },
    biography: {
      en: 'Dhul-Kifl (AS) is celebrated in the Quran alongside Ismail, Idris, and Al-Yasa as one of the patient, chosen, and best of servants admitted into Allah’s mercy. Because scripture focuses solely on his enduring patience and moral excellence rather than detailed biography, authentic Islamic scholarship avoids unverified storytelling.',
      bn: 'কুরআনে যুল-কিফল (আ.)-কে ইসমাইল, ইদরিস ও আল-ইয়াসা (আ.)-এর সাথে ধৈর্যশীল, মনোনীত ও উত্তম বান্দাদের অন্তর্ভুক্ত হিসেবে প্রশংসা করা হয়েছে। বিস্তারিত জীবনী কুরআন বা সহিহ হাদিসে না থাকায় গবেষকরা অপ্রমাণিত গল্প বর্জন করেন।',
    },
    historicalBackground: {
      en: 'The title "Dhul-Kifl" means "possessor of a portion/guarantee," linked by some classical commentators to fulfilling solemn responsibility without anger or failure.',
      bn: '‘যুল-কিফল’ অর্থ দায়িত্ব বা অংশের অধিকারী; কেউ কেউ এটিকে ক্রোধ সংবরণ ও অঙ্গীকার পালনের গুণের সাথে যুক্ত করেন।',
    },
    keyEvents: [
      {
        title: { en: 'Honored Among the Patient & Righteous', bn: 'ধৈর্যশীল ও নেককারদের তালিকায় সম্মাননা' },
        description: {
          en: 'Quran 21:85–86 affirms he was admitted into Allah’s mercy among the righteous.',
          bn: 'সূরা আম্বিয়ায় তাঁকে আল্লাহর রহমতপ্রাপ্ত ধৈর্যশীল বান্দা হিসেবে উল্লেখ করা হয়েছে।',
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
        ayahRange: '85–86',
        summary: {
          en: 'Praised alongside Ismail and Idris for patience and righteousness.',
          bn: 'ইসমাইল ও ইদরিসের সাথে ধৈর্য ও সৎকর্মের জন্য প্রশংসিত।',
        },
        topicTag: { en: 'Patience', bn: 'ধৈর্য' },
      },
      {
        surahNumber: 38,
        surahNameEn: 'Sad',
        surahNameAr: 'ص',
        surahNameBn: 'সোয়াদ',
        ayahRange: '48',
        summary: {
          en: 'Remembered alongside Ismail and Al-Yasa as among the chosen best.',
          bn: 'ইসমাইল ও আল-ইয়াসার সাথে মনোনীত উত্তম বান্দা হিসেবে স্মরণ।',
        },
        topicTag: { en: 'Chosen Servant', bn: 'মনোনীত' },
      },
    ],
    hadithReferences: [],
    scholarlyContext: {
      en: 'Classical scholars such as Ibn Kathir conclude that the Quran’s pairing of Dhul-Kifl with known prophets strongly supports his status as a prophet, while leaving his exact city and era open.',
      bn: 'ইবনে কাসিরসহ বহু আলেম কুরআনের ধারাবাহিকতার ভিত্তিতে তাঁকে নবী হিসেবে গণ্য করেন, তবে তাঁর নির্দিষ্ট শহর ও যুগ অনির্দিষ্ট রাখেন।',
    },
    lessons: [
      {
        en: 'Keeping composure and honoring responsibilities matters more than worldly fame.',
        bn: 'খ্যাতির চেয়ে দায়িত্ব পালন ও আত্মসংযম আল্লাহর কাছে অধিক মূল্যবান।',
      },
    ],
    relatedProphetIds: ['idris', 'alyasa', 'ayyub'],
    mentionCountNote: { en: 'Mentioned 2 times by name in the Quran', bn: 'কুরআনে ২ বার নাম উল্লেখিত' },
  },
  {
    id: 'dawud',
    order: 17,
    nameEn: 'Dawud',
    nameAr: 'داود',
    honorificAr: 'عليه السلام',
    nameBn: 'দাউদ (আ.)',
    title: {
      en: 'Prophet-King & Recipient of the Zabur',
      bn: 'নবী-সম্রাট ও জাবুর প্রাপ্ত',
    },
    regionId: 'levant',
    certainty: 'confirmed',
    location: {
      lat: 31.78,
      lng: 35.23,
      regionRadiusDeg: 1.6,
      regionLabel: {
        en: 'Jerusalem (Al-Quds) & Southern Levant',
        bn: 'জেরুজালেম (আল-কুদস) ও দক্ষিণ শাম',
      },
      certaintyNote: {
        en: 'Historical and Islamic scholarship firmly anchors Dawud’s kingdom and prophetic ministry in the southern Levant highlands centered on Jerusalem (Bayt al-Maqdis).',
        bn: 'ঐতিহাসিক ও ইসলামী সূত্রমতে দাউদ (আ.)-এর শাসনকাল ও নবুয়তি কেন্দ্র ছিল জেরুজালেম (বাইতুল মাকদিস) ও দক্ষিণ শাম অঞ্চল।',
      },
    },
    eraGroup: 'kingdoms_levant',
    periodLabel: {
      en: 'Approx. 10th Century BCE (Broadly)',
      bn: 'আনুমানিক খ্রিস্টপূর্ব দশম শতক',
    },
    chronologyNote: {
      en: 'Historically placed after Musa and Talut (Saul) and directly preceding his son Sulayman.',
      bn: 'তালুতের পরবর্তী এবং তাঁর পুত্র সুলাইমান (আ.)-এর অব্যবহিত পূর্ববর্তী যুগ।',
    },
    biography: {
      en: 'As a young believer serving under Talut, Dawud (AS) defeated the tyrant Jalut (Goliath) and was later granted both kingship and prophethood by Allah. Revealed the Psalms (Zabur), Dawud had a melodious voice with which mountains and birds echoed divine glorification. Allah softened iron for him to craft protective armor, and instructed him to judge strictly between people with justice and humility.',
      bn: 'তালুতের বাহিনীতে তরুণ বিশ্বাসী হিসেবে জালুতকে পরাজিত করার পর আল্লাহ দাউদ (আ.)-কে রাজত্ব ও নবুয়ত উভয়ই দান করেন। তাঁকে জাবুর কিতাব প্রদান করা হয়েছিল; তাঁর সুমধুর তিলাওয়াতে পাহাড় ও পাখিরা তাসবিহ পাঠ করত। আল্লাহ তাঁর জন্য লোহা নরম করে দেন এবং ন্যায়বিচারের সাথে শাসন পরিচালনার নির্দেশ দেন।',
    },
    historicalBackground: {
      en: 'Dawud represents the harmonious union of spiritual humility, craftsmanship, artistic praise, and accountable political authority.',
      bn: 'দাউদ (আ.) আধ্যাত্মিক বিনয়, পরিশ্রম, ইবাদত ও ন্যায়নিষ্ঠ রাষ্ট্রশাসনের অনন্য সমন্বয়।',
    },
    keyEvents: [
      {
        title: { en: 'Victory Over Jalut', bn: 'জালুতের বিরুদ্ধে বিজয়' },
        description: {
          en: 'A small faithful force defeated a larger army with divine assistance (Quran 2:249–251).',
          bn: 'আল্লাহর সাহায্যে স্বল্পসংখ্যক ঈমানদারের দল বিশাল বাহিনীর ওপর বিজয় লাভ করে।',
        },
        basis: 'quran',
      },
      {
        title: { en: 'Revelation of the Zabur & Craft of Iron', bn: 'জাবুর লাভ ও লৌহবর্ম নির্মাণ' },
        description: {
          en: 'Taught to craft coat-of-mail armor and instructed to eat from the work of his own hands.',
          bn: 'নিজ হাতে উপার্জন ও বর্ম নির্মাণের দক্ষতা লাভ করেন।',
        },
        basis: 'quran',
      },
      {
        title: { en: 'Test of Impartial Judgment', bn: 'নিরপেক্ষ ন্যায়বিচারের পরীক্ষা' },
        description: {
          en: 'Two disputants in his sanctuary taught him to listen carefully to both sides and seek forgiveness swiftly.',
          bn: 'দুই বিবাদীর ঘটনায় উভয় পক্ষের বক্তব্য শোনার ও দ্রুত তওবার শিক্ষা পান।',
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
        ayahRange: '251',
        summary: {
          en: 'Dawud defeated Jalut and received authority, wisdom, and knowledge.',
          bn: 'জালুতকে পরাজিত করা এবং রাজত্ব ও প্রজ্ঞা লাভ।',
        },
        topicTag: { en: 'Kingdom & Wisdom', bn: 'রাজত্ব ও প্রজ্ঞা' },
      },
      {
        surahNumber: 38,
        surahNameEn: 'Sad',
        surahNameAr: 'ص',
        surahNameBn: 'সোয়াদ',
        ayahRange: '17–26',
        summary: {
          en: 'Praises Dawud’s devotion, the echoing mountains, and the mandate to judge justly.',
          bn: 'ইবাদত, পাহাড়ের তাসবিহ ও ন্যায়বিচারের নির্দেশ।',
        },
        topicTag: { en: 'Justice', bn: 'ন্যায়বিচার' },
      },
      {
        surahNumber: 34,
        surahNameEn: 'Saba',
        surahNameAr: 'سبأ',
        surahNameBn: 'সাবা',
        ayahRange: '10–11',
        summary: {
          en: 'Softening of iron and crafting protective mail.',
          bn: 'লোহা নরম করা ও বর্ম নির্মাণের উল্লেখ।',
        },
        topicTag: { en: 'Craftsmanship', bn: 'কারিগরি দক্ষতা' },
      },
    ],
    hadithReferences: [
      {
        collection: 'Sahih al-Bukhari',
        reference: 'Book of Prophets & Fasting',
        summary: {
          en: 'Praises the fasting and night prayer of Dawud—fasting every alternate day—and notes he earned his livelihood by his own hand.',
          bn: 'দাউদ (আ.)-এর সর্বোত্তম সিয়াম (একদিন পর একদিন) ও নিজ হাতে উপার্জনের প্রশংসা সহিহ বুখারিতে বর্ণিত।',
        },
        authenticity: 'Sahih',
      },
    ],
    scholarlyContext: {
      en: 'While Jerusalem and the southern Levantine highlands are firmly established, scholars distinguish Quranic narratives from later unverified legends.',
      bn: 'জেরুজালেম ও দক্ষিণ শাম অঞ্চলটি সুপ্রতিষ্ঠিত; তবে গবেষকরা কুরআনের বিবরণকে পরবর্তী অপ্রমাণিত জনশ্রুতি থেকে আলাদা রাখেন।',
    },
    lessons: [
      {
        en: 'Authority is a moral test demanding constant self-accountability and impartial justice.',
        bn: 'ক্ষমতা একটি নৈতিক পরীক্ষা, যার জন্য নিরপেক্ষ ন্যায়বিচার ও আত্মসমালোচনা অপরিহার্য।',
      },
    ],
    relatedProphetIds: ['sulayman', 'musa', 'zakariya', 'isa'],
    mentionCountNote: { en: 'Mentioned 16 times by name in the Quran', bn: 'কুরআনে ১৬ বার নাম উল্লেখিত' },
  },
  {
    id: 'sulayman',
    order: 18,
    nameEn: 'Sulayman',
    nameAr: 'سليمان',
    honorificAr: 'عليه السلام',
    nameBn: 'সুলাইমান (আ.)',
    title: {
      en: 'Prophet-King of Unmatched Kingdom & Gratitude',
      bn: 'অতুলনীয় রাজত্ব ও কৃতজ্ঞতার নবী',
    },
    regionId: 'levant',
    certainty: 'confirmed',
    location: {
      lat: 31.78,
      lng: 35.23,
      secondaryLat: 15.42,
      secondaryLng: 45.32,
      secondaryLabel: {
        en: 'Saba’ (Sheba), Yemen — Diplomatic Contact',
        bn: 'সাবা (ইয়েমেন) — কূটনৈতিক যোগাযোগ',
      },
      regionRadiusDeg: 2.0,
      regionLabel: {
        en: 'Jerusalem (Al-Quds) & Saba’ (Southern Arabia)',
        bn: 'জেরুজালেম (আল-কুদস) ও সাবা (দক্ষিণ আরব)',
      },
      certaintyNote: {
        en: 'Anchored in Jerusalem / historical Palestine with Quranic mention of correspondence with the Queen of Saba’ (Sheba, in southern Arabia/Yemen — 27:22).',
        bn: 'জেরুজালেমকে কেন্দ্র করে শাসন পরিচালনার পাশাপাশি সূরা নামলে (২৭:২২) ইয়েমেনের সাবা রাজ্যের সাথে কূটনৈতিক যোগাযোগের প্রত্যক্ষ উল্লেখ রয়েছে।',
      },
    },
    eraGroup: 'kingdoms_levant',
    periodLabel: {
      en: 'Approx. 10th Century BCE (Broadly)',
      bn: 'আনুমানিক খ্রিস্টপূর্ব দশম শতক',
    },
    chronologyNote: {
      en: 'Son and successor of Prophet Dawud (AS).',
      bn: 'দাউদ (আ.)-এর পুত্র ও উত্তরাধিকারী।',
    },
    biography: {
      en: 'Sulayman (AS) inherited wisdom and prophethood from Dawud and prayed for a unique kingdom that no one after him would match. Allah subjected the wind, jinn, and speech of birds to his command. Even amidst extraordinary splendor—including his diplomatic exchange with the Queen of Saba’—Sulayman remained deeply humble, greeting even an ant’s caution with a smile of gratitude.',
      bn: 'সুলাইমান (আ.) দাউদ (আ.)-এর কাছ থেকে প্রজ্ঞা ও নবুয়তের উত্তরাধিকার লাভ করেন এবং এমন এক অনন্য রাজত্ব পান যা অন্য কারও হয়নি। আল্লাহ তাঁর জন্য বায়ু, জিন ও পাখিদের ভাষা অনুগত করে দেন। সাবার রানীর সাথে কূটনৈতিক যোগাযোগের পাশাপাশি এক ক্ষুদ্র পিঁপড়ার কথায়ও তিনি কৃতজ্ঞতার সাথে হেসে আল্লাহর শুকরিয়া আদায় করেছিলেন।',
    },
    historicalBackground: {
      en: 'Islamic tradition honors Sulayman strictly as a faithful prophet who never committed idolatry, explicitly correcting contrary rumors (Quran 2:102).',
      bn: 'ইসলামী বিশ্বাস অনুযায়ী সুলাইমান (আ.) ছিলেন একনিষ্ঠ মুমিন নবী; কুরআন (২:১০২) তাঁর বিরুদ্ধে প্রচারিত সব মিথ্যা অপবাদ খণ্ডন করেছে।',
    },
    keyEvents: [
      {
        title: { en: 'Understanding the Valley of the Ants', bn: 'পিঁপড়া উপত্যকায় কৃতজ্ঞতা' },
        description: {
          en: 'Smiling at an ant’s warning to its colony, he thanked Allah for keeping him mindful of the small.',
          bn: 'পিঁপড়ার সতর্কবাণী শুনে মুচকি হাসেন এবং আল্লাহর অনুগ্রহের শুকরিয়া আদায় করেন।',
        },
        basis: 'quran',
      },
      {
        title: { en: 'Correspondence With the Queen of Saba’', bn: 'সাবার রানীর সাথে পত্রবিনিময়' },
        description: {
          en: 'Invited the wealthy kingdom of Sheba peacefully toward pure monotheism rather than needless conquest.',
          bn: 'অহেতুক যুদ্ধের বদলে শান্তিপূর্ণ চিঠির মাধ্যমে সাবার রানীকে তাওহিদের পথে আহ্বান করেন।',
        },
        basis: 'quran',
      },
    ],
    quranReferences: [
      {
        surahNumber: 27,
        surahNameEn: 'An-Naml',
        surahNameAr: 'النمل',
        surahNameBn: 'আন-নামল',
        ayahRange: '15–44',
        summary: {
          en: 'Speech of birds, Valley of the Ants, the hoopoe’s report from Saba’, and the Queen’s submission.',
          bn: 'পাখির ভাষা, পিঁপড়া উপত্যকা, সাবা রাজ্যের সংবাদ এবং রানীর ঈমান আনয়ন।',
        },
        topicTag: { en: 'Saba’ (Sheba) Named', bn: 'সাবা রাজ্যের উল্লেখ' },
        isDirectGeography: true,
      },
      {
        surahNumber: 34,
        surahNameEn: 'Saba',
        surahNameAr: 'سبأ',
        surahNameBn: 'সাবা',
        ayahRange: '12–14',
        summary: {
          en: 'Subjection of the wind, molten brass, jinn, and the wisdom surrounding his passing.',
          bn: 'বায়ু, তামার ঝরনা ও জিনের আনুগত্য এবং তাঁর ইন্তেকালের বিবরণ।',
        },
        topicTag: { en: 'Miracles', bn: 'মুজিজা' },
      },
      {
        surahNumber: 2,
        surahNameEn: 'Al-Baqarah',
        surahNameAr: 'البقرة',
        surahNameBn: 'আল-বাকারা',
        ayahRange: '102',
        summary: {
          en: 'Explicitly clears Sulayman of disbelief and sorcery.',
          bn: 'কুফর ও জাদুর মিথ্যা অভিযোগ থেকে সুলাইমান (আ.)-কে পবিত্র ঘোষণা।',
        },
        topicTag: { en: 'Vindication', bn: 'মর্যাদা রক্ষা' },
      },
    ],
    hadithReferences: [
      {
        collection: 'Sahih al-Bukhari & Sahih Muslim',
        reference: 'Book of Judgments / Prophets',
        summary: {
          en: 'Narrates the wise ruling of Sulayman in a dispute between two mothers over a child and in resolving damages to a farmer’s field.',
          bn: 'এক শিশুকে নিয়ে দুই নারীর বিবাদ ও ক্ষেতের ক্ষয়ক্ষতির বিচারে সুলাইমান (আ.)-এর প্রজ্ঞাপূর্ণ ফয়সালা সহিহ হাদিসে বর্ণিত।',
        },
        authenticity: 'Sahih',
      },
    ],
    scholarlyContext: {
      en: 'While Jerusalem and the Sabaean kingdom in Yemen are historically attested regions, the Quran intentionally keeps the Queen’s personal name unstated.',
      bn: 'জেরুজালেম ও ইয়েমেনের সাবা রাজ্য ঐতিহাসিকভাবে পরিচিত হলেও কুরআনে সাবার রানীর ব্যক্তিগত নাম উল্লেখ করা হয়নি।',
    },
    lessons: [
      {
        en: 'Abundance is a test of gratitude: “This is from the favor of my Lord to test whether I am grateful.”',
        bn: 'প্রাচুর্য হলো কৃতজ্ঞতার পরীক্ষা—ক্ষমতা ও সম্পদ অহংকারের নয়, বিনয়ের কারণ হওয়া উচিত।',
      },
    ],
    relatedProphetIds: ['dawud', 'ilyas', 'zakariya'],
    mentionCountNote: { en: 'Mentioned 17 times by name in the Quran', bn: 'কুরআনে ১৭ বার নাম উল্লেখিত' },
  },
  {
    id: 'ilyas',
    order: 19,
    nameEn: 'Ilyas',
    nameAr: 'إلياس',
    honorificAr: 'عليه السلام',
    nameBn: 'ইলিয়াস (আ.)',
    title: {
      en: 'Warner Against the Worship of Ba‘l',
      bn: 'বা‘ল মূর্তিপূজার বিরুদ্ধে সতর্ককারী নবী',
    },
    regionId: 'levant',
    certainty: 'disputed',
    location: {
      lat: 34.0,
      lng: 36.2,
      regionRadiusDeg: 3.0,
      regionLabel: {
        en: 'Northern Levant (Baalbek / Israelite Highlands)',
        bn: 'উত্তর শাম (বা‘লাবেক / লেবানন-ফিলিস্তিন অঞ্চল)',
      },
      certaintyNote: {
        en: 'Surah as-Saffat (37:125) records Ilyas confronting worshippers of Ba‘l. Classical commentators frequently connect this to Baalbek in Lebanon, while others situate him more broadly across the northern Levant.',
        bn: 'সূরা সাফফাতের ১২৫ নম্বর আয়াতে ‘বা‘ল’ পূজার উল্লেখ রয়েছে। বহু প্রাচীন তাফসিরবিদ একে লেবাননের বা‘লাবেকের সাথে যুক্ত করলেও কেউ কেউ বৃহত্তর উত্তর শাম অঞ্চলকে চিহ্নিত করেছেন।',
      },
    },
    eraGroup: 'kingdoms_levant',
    periodLabel: {
      en: 'Ancient Northern Levant (Approx. 9th Century BCE)',
      bn: 'প্রাচীন উত্তর শাম (আনুমানিক খ্রিস্টপূর্ব ৯ম শতক)',
    },
    chronologyNote: {
      en: 'Broadly placed among the Levantine prophets following Dawud and Sulayman.',
      bn: 'দাউদ ও সুলাইমান (আ.)-এর পরবর্তী শাম অঞ্চলের নবী।',
    },
    biography: {
      en: 'Ilyas (AS) was sent as a messenger to people who abandoned pure devotion to the Creator to worship the idol Ba‘l. Calling them back with piercing clarity—"Do you invoke Ba‘l and leave the Best of creators?"—he endured fierce rejection yet remained among Allah’s sincere, honored servants remembered with peace across generations.',
      bn: 'ইলিয়াস (আ.)-কে এমন এক জাতির প্রতি পাঠানো হয়েছিল যারা স্রষ্টাকে ছেড়ে ‘বা‘ল’ মূর্তির পূজা করত। তিনি দৃঢ়ভাবে প্রশ্ন করেন—"তোমরা কি বা‘লকে ডাকবে এবং শ্রেষ্ঠ স্রষ্টাকে ত্যাগ করবে?" প্রত্যাখ্যান সত্ত্বেও তিনি অবিচল ছিলেন এবং প্রজন্ম থেকে প্রজন্মে শান্তির সাথে স্মরণীয় হয়ে আছেন।',
    },
    historicalBackground: {
      en: 'Ba‘l worship was a historically attested ancient Levantine storm-deity cult, resonating clearly with the Quranic warning.',
      bn: 'প্রাচীন শাম অঞ্চলে ‘বা‘ল’ উপাসনা ঐতিহাসিকভাবেই একটি পরিচিত প্রথা ছিল, যা কুরআনের বর্ণনার সাথে সামঞ্জস্যপূর্ণ।',
    },
    keyEvents: [
      {
        title: { en: 'Challenge to Ba‘l Worship', bn: 'বা‘ল পূজার বিরুদ্ধে আহ্বান' },
        description: {
          en: 'Urged his people to return exclusively to Allah, Lord of them and their forefathers.',
          bn: 'তাঁর জাতিকে পূর্বপুরুষদের প্রতিপালক এক আল্লাহর ইবাদতে ফিরে আসার আহ্বান জানান।',
        },
        basis: 'quran',
      },
    ],
    quranReferences: [
      {
        surahNumber: 37,
        surahNameEn: 'As-Saffat',
        surahNameAr: 'الصافات',
        surahNameBn: 'আস-সাফফাত',
        ayahRange: '123–132',
        summary: {
          en: 'Ilyas confronting the worshippers of Ba‘l and greeted with peace across generations.',
          bn: 'বা‘ল পূজারিদের বিরুদ্ধে আহ্বান ও তাঁর ওপর শান্তির বাণী।',
        },
        topicTag: { en: 'Ba‘l Cult Context', bn: 'বা‘ল পূজার প্রেক্ষাপট' },
        isDirectGeography: true,
      },
      {
        surahNumber: 6,
        surahNameEn: 'Al-An‘am',
        surahNameAr: 'الأنعام',
        surahNameBn: 'আল-আনআম',
        ayahRange: '85',
        summary: {
          en: 'Lists Ilyas among the righteous prophets alongside Zakariya, Yahya, and Isa.',
          bn: 'জাকারিয়া, ইয়াহইয়া ও ঈসার সাথে নেককার নবীদের তালিকায় উল্লেখ।',
        },
        topicTag: { en: 'Lineage', bn: 'নবুয়তি তালিকা' },
      },
    ],
    hadithReferences: [],
    scholarlyContext: {
      en: 'Classical scholars note that the exact town of Ilyas’s mission (Baalbek vs. northern Palestine) cannot be confirmed beyond doubt; a broad regional ring represents this honestly.',
      bn: 'বা‘লাবেক নাকি উত্তর ফিলিস্তিন—এ বিষয়ে চূড়ান্ত সিদ্ধান্ত না থাকায় মানচিত্রে বৃহত্তর অঞ্চল বৃত্ত দেখানো হয়েছে।',
    },
    lessons: [
      {
        en: 'Never trade enduring truth for fashionable idols of one’s era.',
        bn: 'সমকালীন প্রবণতা বা মিথ্যা উপাস্যের জন্য চিরন্তন সত্য ত্যাগ করা উচিত নয়।',
      },
    ],
    relatedProphetIds: ['alyasa', 'dawud', 'sulayman', 'zakariya'],
    mentionCountNote: { en: 'Mentioned 2 times by name in the Quran (Ilyas / Ilyasin)', bn: 'কুরআনে ২ বার উল্লেখিত (ইলিয়াস / ইলিয়াসিন)' },
  },
  {
    id: 'alyasa',
    order: 20,
    nameEn: 'Al-Yasa',
    nameAr: 'اليسع',
    honorificAr: 'عليه السلام',
    nameBn: 'আল-ইয়াসা (আ.)',
    title: {
      en: 'Righteous Prophet Preferred Over the Worlds',
      bn: 'সৎকর্মশীল ও মনোনীত নবী',
    },
    regionId: 'unspecified',
    certainty: 'uncertain',
    location: {
      regionLabel: {
        en: 'Levant Region (Exact Location Unspecified)',
        bn: 'শাম অঞ্চল (সঠিক স্থান অনির্দিষ্ট)',
      },
      certaintyNote: {
        en: 'The Quran mentions Al-Yasa (AS) twice without specifying a town or exact region. Classical historians generally place him in the Levant continuing Ilyas’s mission, though no exact marker is anchored.',
        bn: 'কুরআনে আল-ইয়াসা (আ.)-এর নাম দুবার এসেছে, কিন্তু কোনো নগরী বা নির্দিষ্ট স্থানের উল্লেখ নেই। ঐতিহাসিকরা তাঁকে সাধারণভাবে ইলিয়াস (আ.)-এর পরবর্তী শাম অঞ্চলের নবী হিসেবে উল্লেখ করেন।',
      },
    },
    eraGroup: 'kingdoms_levant',
    periodLabel: {
      en: 'Ancient Levant (Exact Date Uncertain)',
      bn: 'প্রাচীন শাম (সঠিক তারিখ অনিশ্চিত)',
    },
    chronologyNote: {
      en: 'Classically regarded as continuing the prophetic ministry in the Levant after Ilyas (AS).',
      bn: 'সাধারণভাবে ইলিয়াস (আ.)-এর পর শাম অঞ্চলে নবুয়তি দায়িত্ব পালনকারী হিসেবে পরিচিত।',
    },
    biography: {
      en: 'Al-Yasa (AS) is honored in Surah al-An‘am among prophets preferred over the worlds and in Surah Sad among the chosen best alongside Ismail and Dhul-Kifl. The Quran omits biographical episodes, preserving his legacy in quiet, dignified praise.',
      bn: 'সূরা আনআমে আল-ইয়াসা (আ.)-কে বিশ্বজগতের ওপর শ্রেষ্ঠত্বপ্রাপ্ত এবং সূরা সোয়াদে ইসমাইল ও যুল-কিফলের সাথে মনোনীত উত্তম বান্দা হিসেবে উল্লেখ করা হয়েছে।',
    },
    historicalBackground: {
      en: 'Classical Islamic historiography refrains from adopting unverified miracle narratives and relies on the Quran’s clear affirmation of his prophethood and virtue.',
      bn: 'প্রামাণ্য ইসলামী ঐতিহাসিকরা অপ্রমাণিত জনশ্রুতি এড়িয়ে কুরআনের সুস্পষ্ট প্রশংসাকেই ভিত্তি হিসেবে গ্রহণ করেন।',
    },
    keyEvents: [
      {
        title: { en: 'Honored Among the Chosen Best', bn: 'মনোনীত উত্তম নবীদের অন্তর্ভুক্ত' },
        description: {
          en: 'Explicitly listed alongside Ismail, Yunus, and Lut as favored by Allah.',
          bn: 'ইসমাইল, ইউনুস ও লুত (আ.)-এর সাথে বিশেষ মর্যাদাপ্রাপ্ত হিসেবে উল্লেখিত।',
        },
        basis: 'quran',
      },
    ],
    quranReferences: [
      {
        surahNumber: 6,
        surahNameEn: 'Al-An‘am',
        surahNameAr: 'الأنعام',
        surahNameBn: 'আল-আনআম',
        ayahRange: '86',
        summary: {
          en: 'Mentions Al-Yasa among prophets guided and preferred above the worlds.',
          bn: 'হিদায়াতপ্রাপ্ত ও সম্মানিত নবীদের তালিকায় আল-ইয়াসা (আ.)-এর উল্লেখ।',
        },
        topicTag: { en: 'Prophetic Rank', bn: 'মর্যাদা' },
      },
      {
        surahNumber: 38,
        surahNameEn: 'Sad',
        surahNameAr: 'ص',
        surahNameBn: 'সোয়াদ',
        ayahRange: '48',
        summary: {
          en: 'Affirms he is among the best (al-akhyar).',
          bn: 'তিনি উত্তম বান্দাদের (আল-আখইয়ার) অন্তর্ভুক্ত।',
        },
        topicTag: { en: 'Chosen Best', bn: 'উত্তম বান্দা' },
      },
    ],
    hadithReferences: [],
    scholarlyContext: {
      en: 'Because no specific Quranic place-name or Sahih Hadith locates Al-Yasa, no pinpoint marker appears on the atlas globe.',
      bn: 'কুরআন বা সহিহ হাদিসে কোনো নির্দিষ্ট স্থানের নাম না থাকায় মানচিত্রে কোনো পিন বসানো হয়নি।',
    },
    lessons: [
      {
        en: 'Enduring faithfulness matters even when details of one’s deeds remain hidden from public history.',
        bn: 'ইতিহাসের পাতায় বিস্তারিত না থাকলেও আল্লাহর নিকট নিষ্ঠাপূর্ণ আনুগত্য চিরস্থায়ী মর্যাদা আনে।',
      },
    ],
    relatedProphetIds: ['ilyas', 'dhulkifl', 'yunus'],
    mentionCountNote: { en: 'Mentioned 2 times by name in the Quran', bn: 'কুরআনে ২ বার নাম উল্লেখিত' },
  },
  {
    id: 'yunus',
    order: 21,
    nameEn: 'Yunus',
    nameAr: 'يونس',
    honorificAr: 'عليه السلام',
    nameBn: 'ইউনুস (আ.)',
    title: {
      en: 'Messenger to Nineveh & Companion of the Whale',
      bn: 'নিনেভার নবী ও যুন-নুন',
    },
    regionId: 'mesopotamia',
    certainty: 'confirmed',
    location: {
      lat: 36.36,
      lng: 43.15,
      regionRadiusDeg: 2.0,
      regionLabel: {
        en: 'Nineveh (Modern Mosul, Northern Iraq)',
        bn: 'নিনেভা (আধুনিক মসুল, উত্তর ইরাক)',
      },
      certaintyNote: {
        en: 'Sahih al-Bukhari identifies Yunus ibn Matta as from Nineveh (Naynawwa), firmly situated across the Tigris from modern Mosul, northern Iraq. Quran 37:147 confirms he was sent to a city of a hundred thousand or more.',
        bn: 'সহিহ বুখারির বর্ণনায় ইউনুস ইবনে মাত্তাকে নিনেভার অধিবাসী হিসেবে উল্লেখ করা হয়েছে, যা আধুনিক উত্তর ইরাকের মসুলের বিপরীতে টাইগ্রিস তীরে অবস্থিত। কুরআন (৩৭:১৪৭) অনুযায়ী তাঁকে এক লক্ষ বা ততোধিক মানুষের শহরে পাঠানো হয়েছিল।',
      },
    },
    eraGroup: 'kingdoms_levant',
    periodLabel: {
      en: 'Ancient Assyria / Nineveh',
      bn: 'প্রাচীন আসিরিয়া / নিনেভা (আনুমানিক)',
    },
    chronologyNote: {
      en: 'Associated historically with the flourishing urban era of Nineveh in northern Mesopotamia.',
      bn: 'উত্তর মেসোপটেমিয়ার নিনেভা নগরীর সমৃদ্ধ যুগের সাথে সম্পর্কিত।',
    },
    biography: {
      en: 'Yunus (AS) called the vast city of Nineveh to turn away from disbelief. Frustrated by their stubborn resistance, he departed before receiving explicit divine leave, boarded a ship, and after casting lots was cast into the sea and swallowed by a great fish. In layers of darkness he called out the timeless plea of repentance—"There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers." Allah rescued him, and remarkably, the entire city of Nineveh repented sincerely and was spared.',
      bn: 'ইউনুস (আ.) বিশাল নিনেভা নগরীকে ঈমানের পথে আহ্বান করেন। তাদের অবাধ্যতায় ব্যথিত হয়ে আল্লাহর অনুমতির আগেই তিনি শহর ত্যাগ করেন। সমুদ্রযাত্রায় লটারির মাধ্যমে তাঁকে সাগরে নিক্ষেপ করা হলে এক বিশাল মাছ তাঁকে গিলে ফেলে। অন্ধকারের স্তর থেকে তিনি তওবার অনন্য দোয়া করেন—"লা ইলাহা ইল্লা আনতা সুবহানাকা ইন্নি কুনতু মিনাজ জালিমিন।" আল্লাহ তাঁকে মুক্তি দেন এবং আশ্চর্যজনকভাবে নিনেভার পুরো জাতি আন্তরিক তওবা করে শাস্তি থেকে বেঁচে যায়।',
    },
    historicalBackground: {
      en: 'Quran 10:98 honors the people of Yunus as the unique community whose collective repentance after perceiving impending punishment saved them entirely.',
      bn: 'কুরআন (১০:৯৮) ইউনুস (আ.)-এর জাতিকে অনন্য হিসেবে উল্লেখ করেছে যারা শাস্তির আলামত দেখে সম্মিলিতভাবে তওবা করে মুক্তি লাভ করেছিল।',
    },
    keyEvents: [
      {
        title: { en: 'Supplication in the Belly of the Whale', bn: 'মাছের উদরে তওবার দোয়া' },
        description: {
          en: 'Praised Allah without despairing even in total darkness at sea.',
          bn: 'গভীর অন্ধকারেও নিরাশ না হয়ে আল্লাহর পবিত্রতা ও ক্ষমা ঘোষণা করেন।',
        },
        basis: 'quran',
      },
      {
        title: { en: 'Repentance of Nineveh', bn: 'নিনেভাবাসীর সম্মিলিত তওবা' },
        description: {
          en: 'Over one hundred thousand inhabitants believed and were granted prolonged relief.',
          bn: 'এক লক্ষেরও বেশি মানুষ ঈমান এনে শাস্তি থেকে মুক্তি পায়।',
        },
        basis: 'quran',
      },
    ],
    quranReferences: [
      {
        surahNumber: 10,
        surahNameEn: 'Yunus',
        surahNameAr: 'يونس',
        surahNameBn: 'ইউনুস',
        ayahRange: '98',
        summary: {
          en: 'Highlights the unique repentance and salvation of the people of Yunus.',
          bn: 'ইউনুস (আ.)-এর জাতির ব্যতিক্রমী তওবা ও মুক্তির বিবরণ।',
        },
        topicTag: { en: 'Unique Salvation', bn: 'অনন্য মুক্তি' },
      },
      {
        surahNumber: 21,
        surahNameEn: 'Al-Anbiya',
        surahNameAr: 'الأنبياء',
        surahNameBn: 'আল-আম্বিয়া',
        ayahRange: '87–88',
        summary: {
          en: 'The famous prayer of Dhun-Nun and deliverance from distress.',
          bn: 'যুন-নুনের প্রসিদ্ধ দোয়া ও সংকট থেকে মুক্তি।',
        },
        topicTag: { en: 'Prayer of Repentance', bn: 'দোয়ায়ে ইউনুস' },
      },
      {
        surahNumber: 37,
        surahNameEn: 'As-Saffat',
        surahNameAr: 'الصافات',
        surahNameBn: 'আস-সাফফাত',
        ayahRange: '139–148',
        summary: {
          en: 'Ship, casting lots, great fish, gourd plant, and return to 100,000+ people.',
          bn: 'নৌকা, মাছ, লাউগাছ এবং এক লক্ষের অধিক মানুষের নিকট প্রত্যাবর্তন।',
        },
        topicTag: { en: 'Nineveh Population', bn: 'নিনেভার বিবরণ' },
        isDirectGeography: true,
      },
    ],
    hadithReferences: [
      {
        collection: 'Sahih al-Bukhari',
        reference: 'Book of Prophets',
        summary: {
          en: 'Explicitly records Prophet Muhammad ﷺ forbidding ranking himself above Yunus ibn Matta, and identifying him as from Nineveh.',
          bn: 'রাসুলুল্লাহ ﷺ ইউনুস ইবনে মাত্তার মর্যাদা সমুন্নত রাখার নির্দেশ দেন এবং তাঁর নিনেভা শহরের উল্লেখ সহিহ বুখারিতে রয়েছে।',
        },
        authenticity: 'Sahih',
      },
    ],
    scholarlyContext: {
      en: 'Nineveh is one of the best-documented ancient cities of northern Mesopotamia. Its ruins remain visible opposite modern Mosul, though the exact sea port where Yunus boarded his ship is not specified.',
      bn: 'উত্তর মেসোপটেমিয়ার নিনেভা প্রাচীন ইতিহাসের অন্যতম সুপ্রতিষ্ঠিত নগরী; তবে তিনি কোন বন্দর থেকে নৌকায় উঠেছিলেন তা নির্দিষ্ট নয়।',
    },
    lessons: [
      {
        en: 'Never assume hearts are beyond guidance, and never abandon hope in sincere repentance.',
        bn: 'কারও হিদায়াত সম্পর্কে নিরাশ হওয়া উচিত নয় এবং আন্তরিক তওবা কখনো বৃথা যায় না।',
      },
    ],
    relatedProphetIds: ['nuh', 'ayyub', 'alyasa', 'muhammad'],
    mentionCountNote: { en: 'Mentioned 4 times as Yunus (plus Dhun-Nun & Sahib al-Hut)', bn: 'ইউনুস নামে ৪ বার (এছাড়া যুন-নুন ও সাহিবুল হুত)' },
  },
  {
    id: 'zakariya',
    order: 22,
    nameEn: 'Zakariya',
    nameAr: 'زكريا',
    honorificAr: 'عليه السلام',
    nameBn: 'জাকারিয়া (আ.)',
    title: {
      en: 'Guardian of Maryam & Father of Yahya',
      bn: 'মারইয়াম (আ.)-এর তত্ত্বাবধায়ক ও ইয়াহইয়া (আ.)-এর পিতা',
    },
    regionId: 'levant',
    certainty: 'confirmed',
    location: {
      lat: 31.78,
      lng: 35.23,
      regionRadiusDeg: 1.5,
      regionLabel: {
        en: 'Jerusalem Sanctuary (Bayt al-Maqdis)',
        bn: 'জেরুজালেম (বাইতুল মাকদিস)',
      },
      certaintyNote: {
        en: 'Quran 3:37–39 situates Zakariya’s stewardship of Maryam and prayer for a righteous heir inside the sacred sanctuary (mihrab) in Jerusalem.',
        bn: 'কুরআন (৩:৩৭-৩৯) অনুযায়ী মারইয়াম (আ.)-এর তত্ত্বাবধান ও মিহরাবে সন্তানের জন্য দোয়ার ঘটনা জেরুজালেমের পবিত্র বাইতুল মাকদিস কেন্দ্রিক।',
      },
    },
    eraGroup: 'kingdoms_levant',
    periodLabel: {
      en: 'Late 1st Century BCE / Early 1st Century CE',
      bn: 'খ্রিস্টপূর্ব প্রথম শতকের শেষভাগ',
    },
    chronologyNote: {
      en: 'Direct contemporary of Maryam and elder relative preceding Prophet Isa (AS).',
      bn: 'মারইয়াম (আ.)-এর সমসাময়িক ও ঈসা (আ.)-এর পূর্ববর্তী নবী।',
    },
    biography: {
      en: 'An elderly prophet and devoted carpenter serving inside the sanctuary of Jerusalem, Zakariya (AS) became guardian of the young Maryam. Seeing her miraculously provided with out-of-season sustenance stirred his own hope in Allah’s boundless generosity. Quietly whispering a heartfelt prayer despite old age and his wife’s barrenness, he received glad tidings of a pure son named Yahya.',
      bn: 'জেরুজালেমের বাইতুল মাকদিসে সেবায় নিযুক্ত প্রবীণ নবী ও কাঠমিস্ত্রি জাকারিয়া (আ.) মারইয়াম (আ.)-এর তত্ত্বাবধায়ক ছিলেন। মৌসুম ছাড়াও মারইয়ামের নিকট আল্লাহর রিজিক দেখে তাঁর মনেও আশা জাগে। বার্ধক্য ও স্ত্রীর বন্ধ্যত্ব সত্ত্বেও তিনি গোপনে নিভৃত দোয়া করলে আল্লাহ তাঁকে ‘ইয়াহইয়া’ নামের এক পবিত্র পুত্রের সুসংবাদ দেন।',
    },
    historicalBackground: {
      en: 'Zakariya represents quiet, persistent devotion during a period of moral laxity among the religious establishment of his time.',
      bn: 'ধর্মীয় অবক্ষয়ের যুগে নীরব, নিষ্ঠাবান ইবাদত ও আশাবাদের প্রতীক ছিলেন জাকারিয়া (আ.)।',
    },
    keyEvents: [
      {
        title: { en: 'Care of Maryam in the Sanctuary', bn: 'মারইয়াম (আ.)-এর তত্ত্বাবধান' },
        description: {
          en: 'Witnessed divine sustenance provided to Maryam inside her prayer chamber.',
          bn: 'মিহরাবে মারইয়াম (আ.)-এর নিকট আল্লাহর অলৌকিক রিজিক প্রত্যক্ষ করেন।',
        },
        basis: 'quran',
      },
      {
        title: { en: 'Secret Prayer & Glad Tidings of Yahya', bn: 'নিভৃত দোয়া ও ইয়াহইয়ার সুসংবাদ' },
        description: {
          en: 'Granted a son named Yahya as a direct answer to gentle, trusting supplication.',
          bn: 'আন্তরিক ও বিনীত দোয়ার ফলে বৃদ্ধ বয়সে ইয়াহইয়া (আ.)-এর সুসংবাদ লাভ করেন।',
        },
        basis: 'quran',
      },
    ],
    quranReferences: [
      {
        surahNumber: 19,
        surahNameEn: 'Maryam',
        surahNameAr: 'مريم',
        surahNameBn: 'মারইয়াম',
        ayahRange: '2–11',
        summary: {
          en: 'Zakariya’s intimate prayer and the miraculous announcement of Yahya.',
          bn: 'জাকারিয়া (আ.)-এর গোপন দোয়া ও ইয়াহইয়ার জন্মের সুসংবাদ।',
        },
        topicTag: { en: 'Prayer & Hope', bn: 'দোয়া ও আশা' },
      },
      {
        surahNumber: 3,
        surahNameEn: 'Ali ‘Imran',
        surahNameAr: 'آل عمران',
        surahNameBn: 'আলে ইমরান',
        ayahRange: '37–41',
        summary: {
          en: 'Guardian of Maryam inside the sanctuary (mihrab).',
          bn: 'মিহরাবে মারইয়াম (আ.)-এর লালন-পালন ও সুসংবাদ।',
        },
        topicTag: { en: 'Sanctuary', bn: 'বাইতুল মাকদিস' },
        isDirectGeography: true,
      },
    ],
    hadithReferences: [
      {
        collection: 'Sahih Muslim',
        reference: 'Book of Virtues (Kitab al-Fada’il)',
        summary: {
          en: 'Prophet Muhammad ﷺ remarked that Zakariya (AS) earned his livelihood humbly as a carpenter.',
          bn: 'সহিহ মুসলিমে বর্ণিত হয়েছে যে হযরত জাকারিয়া (আ.) একজন কাঠমিস্ত্রি ছিলেন।',
        },
        authenticity: 'Sahih',
      },
    ],
    scholarlyContext: {
      en: 'While Jerusalem is firmly supported by the Quran, stories regarding the exact manner of Zakariya’s death vary across later historical literature and are not confirmed in Sahih Hadith.',
      bn: 'জেরুজালেমের অবস্থান সুনিশ্চিত হলেও তাঁর শাহাদাত বা ইন্তেকালের পদ্ধতি সম্পর্কে বিভিন্ন বর্ণনা সহিহ হাদিসে প্রমাণিত নয়।',
    },
    lessons: [
      {
        en: 'Never assume a righteous prayer is too late or impossible for Allah.',
        bn: 'সৎ ও আন্তরিক দোয়া কবুলের জন্য কোনো বয়স বা পরিস্থিতিকেই অসম্ভব মনে করা উচিত নয়।',
      },
    ],
    relatedProphetIds: ['yahya', 'isa', 'dawud'],
    mentionCountNote: { en: 'Mentioned 7 times by name in the Quran', bn: 'কুরআনে ৭ বার নাম উল্লেখিত' },
  },
  {
    id: 'yahya',
    order: 23,
    nameEn: 'Yahya',
    nameAr: 'يحيى',
    honorificAr: 'عليه السلام',
    nameBn: 'ইয়াহইয়া (আ.)',
    title: {
      en: 'Prophet of Wisdom, Purity & Compassion',
      bn: 'প্রজ্ঞা, পবিত্রতা ও কোমলতার নবী',
    },
    regionId: 'levant',
    certainty: 'confirmed',
    location: {
      lat: 31.95,
      lng: 35.5,
      regionRadiusDeg: 1.8,
      regionLabel: {
        en: 'Historical Palestine & Jordan Valley',
        bn: 'ঐতিহাসিক ফিলিস্তিন ও জর্দান উপত্যকা',
      },
      certaintyNote: {
        en: 'Closely connected with the Jerusalem sanctuary context of his father Zakariya and the Jordan Valley ministry recorded in early historical sources.',
        bn: 'পিতা জাকারিয়া (আ.)-এর জেরুজালেম ও বাইতুল মাকদিস পরিমণ্ডল এবং জর্দান উপত্যকার সাথে তাঁর জীবন সুনিশ্চিতভাবে যুক্ত।',
      },
    },
    eraGroup: 'kingdoms_levant',
    periodLabel: {
      en: 'Early 1st Century CE',
      bn: 'খ্রিস্টীয় প্রথম শতকের সূচনা',
    },
    chronologyNote: {
      en: 'Contemporary and close relative of Prophet Isa (AS), affirming his message.',
      bn: 'ঈসা (আ.)-এর সমসাময়িক ও নিকটাত্মীয়, যিনি ঈসা (আ.)-এর বাণীর সত্যায়ন করেছিলেন।',
    },
    biography: {
      en: 'Born miraculously to elderly Zakariya and his previously barren wife, Yahya (AS) was granted wisdom even in childhood. The Quran characterizes him with rare tenderness: affectionate and compassionate (hanan), pure, dutiful toward his parents, and neither arrogant nor disobedient. He upheld scripture steadfastly and confirmed the coming Word from Allah, Isa ibn Maryam.',
      bn: 'বার্ধক্যে উপনীত জাকারিয়া (আ.)-এর গৃহে অলৌকিকভাবে জন্ম নেওয়া ইয়াহইয়া (আ.)-কে শৈশবেই প্রজ্ঞা দান করা হয়েছিল। কুরআনে তাঁকে পরম দয়ালু, পবিত্র, পিতা-মাতার অনুগত এবং নিরহংকার ও নম্র হিসেবে বর্ণনা করা হয়েছে। তিনি কিতাবকে দৃঢ়ভাবে আঁকড়ে ধরেছিলেন এবং ঈসা ইবনে মারইয়াম (আ.)-এর সত্যায়ন করেছিলেন।',
    },
    historicalBackground: {
      en: 'Known in broader history as John the Baptist, Yahya represents fearless moral conscience during a turbulent period of Levantine history.',
      bn: 'ইতিহাসে যিনি জন দ্য ব্যাপটিস্ট নামে পরিচিত, তিনি তৎকালীন শামের অস্থির সময়ে নৈতিক সততার দৃঢ় কণ্ঠস্বর ছিলেন।',
    },
    keyEvents: [
      {
        title: { en: 'Given Wisdom in Childhood', bn: 'শৈশবেই প্রজ্ঞা লাভ' },
        description: {
          en: 'Commanded to hold fast to revelation with resolve and granted early discernment.',
          bn: 'শৈশব থেকেই কিতাব দৃঢ়ভাবে ধারণ ও প্রজ্ঞার অধিকারী হন।',
        },
        basis: 'quran',
      },
      {
        title: { en: 'Confirming the Word of Allah', bn: 'আল্লাহর বাণীর সত্যায়ন' },
        description: {
          en: 'Testified truthfully in support of Prophet Isa (AS) as a noble, chaste leader.',
          bn: 'পবিত্র ও সংযমী নেতা হিসেবে ঈসা (আ.)-এর আগমনের সত্যায়ন করেন।',
        },
        basis: 'quran',
      },
    ],
    quranReferences: [
      {
        surahNumber: 19,
        surahNameEn: 'Maryam',
        surahNameAr: 'مريم',
        surahNameBn: 'মারইয়াম',
        ayahRange: '12–15',
        summary: {
          en: 'Wisdom in youth, compassion, purity, filial devotion, and greeting of peace.',
          bn: 'শৈশবে প্রজ্ঞা, মমতা, পবিত্রতা, পিতা-মাতার প্রতি সদাচরণ ও শান্তির বাণী।',
        },
        topicTag: { en: 'Character & Peace', bn: 'চরিত্র ও শান্তি' },
      },
      {
        surahNumber: 3,
        surahNameEn: 'Ali ‘Imran',
        surahNameAr: 'آل عمران',
        surahNameBn: 'আলে ইমরান',
        ayahRange: '39',
        summary: {
          en: 'Confirms Yahya will verify a Word from Allah and be noble and chaste.',
          bn: 'আল্লাহর কালামের সত্যায়নকারী ও সম্মানিত নবী হিসেবে ঘোষণা।',
        },
        topicTag: { en: 'Mission', bn: 'মিশন' },
      },
    ],
    hadithReferences: [
      {
        collection: 'Sahih al-Bukhari & Sahih Muslim',
        reference: 'Book of the Night Journey (Mi‘raj)',
        summary: {
          en: 'Prophet Muhammad ﷺ encountered Yahya (AS) alongside Isa (AS) in the second heaven during the Mi‘raj.',
          bn: 'মেরাজের রজনীতে দ্বিতীয় আসমানে ঈসা (আ.)-এর সাথে ইয়াহইয়া (আ.)-এর উপস্থিতির বিবরণ সহিহ হাদিসে বর্ণিত।',
        },
        authenticity: 'Sahih',
      },
    ],
    scholarlyContext: {
      en: 'Historical tradition notes multiple venerated shrines across Damascus and Samaria; scholars treat specific tomb attributions cautiously while firmly affirming his Levantine ministry.',
      bn: 'দামেস্ক ও ফিলিস্তিনের বিভিন্ন স্থানে তাঁর মাজারের দাবি থাকলেও গবেষকরা সেগুলোকে সতর্কতার সাথে দেখেন; তবে শাম অঞ্চলে তাঁর নবুয়তি অবস্থান সুনিশ্চিত।',
    },
    lessons: [
      {
        en: 'True strength combines unwavering moral principle with deep compassion and gentleness.',
        bn: 'প্রকৃত শক্তি হলো নৈতিক দৃঢ়তার সাথে গভীর দয়া ও নম্রতার সমন্বয়।',
      },
    ],
    relatedProphetIds: ['zakariya', 'isa', 'muhammad'],
    mentionCountNote: { en: 'Mentioned 5 times by name in the Quran', bn: 'কুরআনে ৫ বার নাম উল্লেখিত' },
  },
  {
    id: 'isa',
    order: 24,
    nameEn: 'Isa',
    nameAr: 'عيسى',
    honorificAr: 'عليه السلام',
    nameBn: 'ঈসা (আ.)',
    title: {
      en: 'The Messiah (Al-Masih), Word of Allah & Recipient of the Injil',
      bn: 'আল-মাসিহ ও ইনজিল প্রাপ্ত নবী',
    },
    regionId: 'levant',
    certainty: 'confirmed',
    location: {
      lat: 31.7,
      lng: 35.2,
      regionRadiusDeg: 1.9,
      regionLabel: {
        en: 'Historical Palestine (Jerusalem, Bethlehem & Galilee)',
        bn: 'ঐতিহাসিক ফিলিস্তিন (জেরুজালেম, বেথলেহেম ও গ্যালিলি)',
      },
      certaintyNote: {
        en: 'Broadly anchored in historical Palestine where Isa (AS) preached to the Children of Israel. Quran 19:22 mentions Maryam withdrawing to a remote place without naming Bethlehem; historical tradition links his birth to Bethlehem and ministry to Jerusalem and Galilee.',
        bn: 'বনি ইসরাইলের মাঝে তাঁর দাওয়াতি কেন্দ্র হিসেবে ঐতিহাসিক ফিলিস্তিন সুনিশ্চিত। কুরআন (১৯:২২) বেথলেহেমের নাম উল্লেখ না করে দূরবর্তী স্থানের কথা বলেছে; ঐতিহাসিক সূত্র তাঁর জন্মস্থান বেথলেহেম ও দাওয়াত জেরুজালেম-গ্যালিলিতে চিহ্নিত করে।',
      },
    },
    eraGroup: 'kingdoms_levant',
    periodLabel: {
      en: 'Early 1st Century CE',
      bn: 'খ্রিস্টীয় প্রথম শতকের সূচনা',
    },
    chronologyNote: {
      en: 'Final prophet sent specifically to the Children of Israel, foretelling the coming of Ahmad (Muhammad ﷺ).',
      bn: 'বনি ইসরাইলের প্রতি প্রেরিত সর্বশেষ নবী এবং আহমদ (মুহাম্মদ ﷺ)-এর আগমনের সুসংবাদদাতা।',
    },
    biography: {
      en: 'Born miraculously to the virgin Maryam without a father, Isa (AS) spoke gently from the cradle declaring himself a servant of Allah granted scripture and prophethood. Sent to the Children of Israel with the Gospel (Injil), he confirmed the Torah, performed clear miracles by Allah’s permission—healing the blind and leper, reviving the dead—and called hearts back to sincere monotheism. When opponents plotted against him, the Quran explicitly affirms he was neither killed nor crucified, but raised safely by Allah.',
      bn: 'কুমারী মাতা মারইয়াম (আ.)-এর গর্ভে অলৌকিকভাবে জন্ম নেওয়া ঈসা (আ.) দোলনা থেকেই নিজেকে আল্লাহর বান্দা ও নবী হিসেবে ঘোষণা করেন। ইনজিল কিতাবসহ বনি ইসরাইলের প্রতি প্রেরিত হয়ে তিনি আল্লাহর অনুমতিক্রমে অন্ধ ও কুষ্ঠরোগীদের সুস্থ করেন এবং মৃতকে জীবিত করার মুজিজা দেখান। বিরোধীরা ষড়যন্ত্র করলে কুরআন স্পষ্ট ঘোষণা করে যে তাঁকে হত্যা বা ক্রুশবিদ্ধ করা হয়নি; বরং আল্লাহ তাঁকে নিরাপদে নিজের নিকট তুলে নিয়েছেন।',
    },
    historicalBackground: {
      en: 'One of the five Ulul Azm messengers, Isa is deeply revered in Islam as a great prophet, the Messiah, and a bearer of mercy and humility.',
      bn: 'উলুল আজম পাঁচজন রাসুলের অন্যতম হিসেবে ঈসা (আ.) ইসলামে অত্যন্ত সম্মানিত নবী, আল-মাসিহ ও রহমতের বার্তাবাহক।',
    },
    keyEvents: [
      {
        title: { en: 'Miraculous Birth & Speaking in the Cradle', bn: 'অলৌকিক জন্ম ও দোলনায় কথা বলা' },
        description: {
          en: 'Cleared his mother’s honor immediately by proclaiming his servitude to Allah.',
          bn: 'দোলনায় থেকেই মায়ের পবিত্রতা ঘোষণা করে নিজেকে আল্লাহর বান্দা পরিচয় দেন।',
        },
        basis: 'quran',
      },
      {
        title: { en: 'Miracles by Allah’s Permission & the Injil', bn: 'আল্লাহর অনুমতিক্রমে মুজিজা ও ইনজিল লাভ' },
        description: {
          en: 'Healed the sick, taught mercy, and brought light and guidance confirming earlier scripture.',
          bn: 'পূর্ববর্তী কিতাবের সত্যায়নসহ অসুস্থদের আরোগ্য ও একত্ববাদের শিক্ষা দেন।',
        },
        basis: 'quran',
      },
      {
        title: { en: 'Divine Raising & Foretelling of Ahmad', bn: 'আসমানে উত্তোলন ও আহমদের সুসংবাদ' },
        description: {
          en: 'Saved from crucifixion (Quran 4:157–158) and announced a final messenger named Ahmad (61:6).',
          bn: 'ক্রুশবিদ্ধ হওয়া থেকে রক্ষা পান (৪:১৫৭-১৫৮) এবং আহমদ (ﷺ)-এর সুসংবাদ দেন (৬১:৬)।',
        },
        basis: 'quran',
      },
    ],
    quranReferences: [
      {
        surahNumber: 19,
        surahNameEn: 'Maryam',
        surahNameAr: 'مريم',
        surahNameBn: 'মারইয়াম',
        ayahRange: '16–36',
        summary: {
          en: 'Birth of Isa, Maryam’s retreat to a remote place, and Isa’s declaration in the cradle.',
          bn: 'জন্মের ঘটনা, দূরবর্তী স্থানে আশ্রয় ও দোলনায় প্রথম বক্তব্য।',
        },
        topicTag: { en: 'Birth & Cradle', bn: 'জন্ম ও মুজিজা' },
      },
      {
        surahNumber: 4,
        surahNameEn: 'An-Nisa',
        surahNameAr: 'النساء',
        surahNameBn: 'আন-নিসা',
        ayahRange: '157–159',
        summary: {
          en: 'Clarifies Isa was neither killed nor crucified, but raised up to Allah.',
          bn: 'হত্যা বা ক্রুশবিদ্ধ না করে আল্লাহ কর্তৃক নিরাপদে তুলে নেওয়ার ঘোষণা।',
        },
        topicTag: { en: 'Raising', bn: 'উত্তোলন' },
      },
      {
        surahNumber: 61,
        surahNameEn: 'As-Saff',
        surahNameAr: 'الصف',
        surahNameBn: 'আস-সাফ',
        ayahRange: '6',
        summary: {
          en: 'Isa announces the glad tidings of a messenger coming after him named Ahmad.',
          bn: 'পরবর্তী রাসুল ‘আহমদ’ (ﷺ)-এর আগমনের সুসংবাদ।',
        },
        topicTag: { en: 'Prophecy', bn: 'সুসংবাদ' },
      },
    ],
    hadithReferences: [
      {
        collection: 'Sahih al-Bukhari & Sahih Muslim',
        reference: 'Book of Prophets',
        summary: {
          en: 'Prophet Muhammad ﷺ affirmed: "I am the closest of all people to Isa ibn Maryam; there was no prophet between me and him."',
          bn: 'রাসুলুল্লাহ ﷺ বলেন: "মানুষের মধ্যে আমিই ঈসা ইবনে মারইয়ামের সবচেয়ে নিকটবর্তী; আমার ও তাঁর মাঝে কোনো নবী ছিলেন না।"',
        },
        authenticity: 'Sahih',
      },
    ],
    scholarlyContext: {
      en: 'While the Quran uses the broad phrase "remote place" (19:22) and "a high ground with security and running water" (23:50), Muslim historians accept the broader Palestine/Jerusalem geography without insisting on disputed modern shrine buildings.',
      bn: 'কুরআনে ‘দূরবর্তী স্থান’ (১৯:২২) ও ‘উচ্চ নিরাপদ ভূমি’ (২৩:৫০) বলা হয়েছে; গবেষকরা ফিলিস্তিন ও জেরুজালেমের বৃহত্তর অঞ্চলকে গ্রহণ করেন।',
    },
    lessons: [
      {
        en: 'Pure devotion honors prophets without exaggerating them beyond humble servitude to God.',
        bn: 'নবীদের প্রতি প্রকৃত সম্মান হলো তাঁদের সীমার মধ্যে থেকে আল্লাহর বান্দা ও রাসুল হিসেবে মানা।',
      },
    ],
    relatedProphetIds: ['yahya', 'zakariya', 'musa', 'muhammad'],
    mentionCountNote: { en: 'Mentioned 25 times by name as Isa in the Quran', bn: 'কুরআনে ঈসা নামে ২৫ বার উল্লেখিত' },
  },
  {
    id: 'muhammad',
    order: 25,
    nameEn: 'Muhammad',
    nameAr: 'محمد',
    honorificAr: 'ﷺ',
    nameBn: 'মুহাম্মদ (ﷺ)',
    title: {
      en: 'Seal of the Prophets & Mercy to the Worlds',
      bn: 'খাতামুন নাবিয়্যিন ও রাহমাতুল্লিল আলামিন',
    },
    regionId: 'hijaz',
    certainty: 'confirmed',
    location: {
      lat: 21.42,
      lng: 39.83,
      secondaryLat: 24.47,
      secondaryLng: 39.61,
      secondaryLabel: {
        en: 'Al-Madinah al-Munawwarah (Hijrah, 622 CE)',
        bn: 'মদিনা মুনাওয়ারা (হিজরত, ৬২২ খ্রিস্টাব্দ)',
      },
      regionRadiusDeg: 1.5,
      regionLabel: {
        en: 'Makkah & Al-Madinah, Hijaz',
        bn: 'মক্কা ও মদিনা, হিজাজ',
      },
      certaintyNote: {
        en: 'Makkah (48:24, also Bakkah in 3:96) and Al-Madinah / Yathrib (33:13, 33:60) are directly named in the Quran and thoroughly documented in continuous historical record (570–632 CE).',
        bn: 'মক্কা (৪৮:২৪, বাক্কা ৩:৯৬) এবং মদিনা/ইয়াসরিব (৩৩:১৩, ৩৩:৬০) কুরআনে সরাসরি উল্লিখিত এবং ৫৭০–৬৩২ খ্রিস্টাব্দের নিরবচ্ছিন্ন ইতিহাসে সুপ্রতিষ্ঠিত।',
      },
    },
    eraGroup: 'final_message',
    periodLabel: {
      en: '570 – 632 CE (Historically Documented)',
      bn: '৫৭০ – ৬৩২ খ্রিস্টাব্দ (সুপ্রতিষ্ঠিত ইতিহাস)',
    },
    chronologyNote: {
      en: 'First revelation in 610 CE in Makkah; Hijrah to Madinah in 622 CE (Year 1 AH); passed away in 632 CE in Madinah.',
      bn: '৬১০ খ্রিস্টাব্দে মক্কায় প্রথম ওহি; ৬২২ খ্রিস্টাব্দে মদিনায় হিজরত (১ হিজরি); ৬৩২ খ্রিস্টাব্দে মদিনায় ইন্তেকাল।',
    },
    biography: {
      en: 'Born in Makkah in the Year of the Elephant (c. 570 CE) from the noble lineage of Ibrahim and Ismail, Muhammad ﷺ earned universal respect for truthfulness and trustworthiness (as-Sadiq al-Amin). At age forty, he received the first revelation of the Holy Quran in the Cave of Hira. After thirteen years of steadfast preaching under severe persecution in Makkah, he migrated (Hijrah) to Madinah in 622 CE, establishing a compassionate, pluralistic civic community framed by the Charter of Madinah. By his passing in 632 CE, the final message of pure monotheism, dignity, and mercy had united Arabia and illuminated humanity.',
      bn: 'ইব্রাহিম ও ইসমাইল (আ.)-এর বংশধারায় আনুমানিক ৫৭০ খ্রিস্টাব্দে মক্কায় জন্ম নেওয়া মুহাম্মদ ﷺ সততা ও আমানতদারির জন্য ‘আস-সাদিক আল-আমিন’ নামে পরিচিত ছিলেন। চল্লিশ বছর বয়সে হেরা গুহায় পবিত্র কুরআনের প্রথম ওহি লাভ করেন। মক্কায় তেরো বছরের কঠিন নির্যাতন ও দাওয়াতের পর ৬২২ খ্রিস্টাব্দে মদিনায় হিজরত করেন এবং মদিনা সনদের মাধ্যমে ন্যায় ও সহাবস্থানের সমাজ গঠন করেন। ৬৩২ খ্রিস্টাব্দে ইন্তেকালের পূর্বেই তাঁর মাধ্যমে চূড়ান্ত ওহি মানবজাতির জন্য পূর্ণতা লাভ করে।',
    },
    historicalBackground: {
      en: 'Unlike distant antiquity, the Prophet’s life (Sirah) and the transmission of the Quran occurred in full historical daylight across well-documented cities, treaties, routes, and eyewitness chains.',
      bn: 'দূরবর্তী প্রাচীন যুগের বিপরীতে রাসুলুল্লাহ ﷺ-এর সীরাত ও কুরআনের সংরক্ষণ সুস্পষ্ট ঐতিহাসিক আলোয়, দলিল ও নিরবচ্ছিন্ন বর্ণনাসূত্রে সংরক্ষিত।',
    },
    keyEvents: [
      {
        title: { en: 'First Revelation in Hira (610 CE)', bn: 'হেরা গুহায় প্রথম ওহি (৬১০ খ্রি.)' },
        description: {
          en: 'Surah al-‘Alaq (96:1–5) initiated twenty-three years of Quranic revelation.',
          bn: 'সূরা আলাকের প্রথম পাঁচ আয়াতের মাধ্যমে ২৩ বছরব্যাপী কুরআন নাজিলের সূচনা হয়।',
        },
        basis: 'hadith',
      },
      {
        title: { en: 'The Hijrah to Madinah (622 CE)', bn: 'মদিনায় হিজরত (৬২২ খ্রি.)' },
        description: {
          en: 'Marked the founding of the Islamic calendar and a principled, unified civic community.',
          bn: 'ইসলামী হিজরি সন এবং ন্যায়ভিত্তিক মদিনা সমাজের ভিত্তি স্থাপিত হয়।',
        },
        basis: 'quran',
      },
      {
        title: { en: 'Peaceful Return to Makkah & Farewell Pilgrimage', bn: 'মক্কা বিজয় ও বিদায় হজ' },
        description: {
          en: 'Forgave former persecutors in Makkah and delivered a timeless sermon on human equality and dignity.',
          bn: 'মক্কাবাসীকে সাধারণ ক্ষমা ঘোষণা করেন এবং বিদায় হজে মানবসাম্যের চিরন্তন ভাষণ দেন।',
        },
        basis: 'hadith',
      },
    ],
    quranReferences: [
      {
        surahNumber: 48,
        surahNameEn: 'Al-Fath',
        surahNameAr: 'الفتح',
        surahNameBn: 'আল-ফাতহ',
        ayahRange: '24, 29',
        summary: {
          en: 'Explicitly names Makkah and affirms Muhammad ﷺ as the Messenger of Allah.',
          bn: 'মক্কার প্রত্যক্ষ নাম উল্লেখ ও মুহাম্মদ ﷺ-কে আল্লাহর রাসুল হিসেবে ঘোষণা।',
        },
        topicTag: { en: 'Makkah Named', bn: 'মক্কার উল্লেখ' },
        isDirectGeography: true,
      },
      {
        surahNumber: 33,
        surahNameEn: 'Al-Ahzab',
        surahNameAr: 'الأحزاب',
        surahNameBn: 'আল-আহযাব',
        ayahRange: '13, 40, 60',
        summary: {
          en: 'Names Yathrib / Al-Madinah and confirms Muhammad ﷺ as the Seal of the Prophets.',
          bn: 'ইয়াসরিব/মদিনার উল্লেখ ও খাতামুন নাবিয়্যিন হিসেবে ঘোষণা।',
        },
        topicTag: { en: 'Madinah & Finality', bn: 'মদিনা ও শেষ নবী' },
        isDirectGeography: true,
      },
      {
        surahNumber: 21,
        surahNameEn: 'Al-Anbiya',
        surahNameAr: 'الأنبياء',
        surahNameBn: 'আল-আম্বিয়া',
        ayahRange: '107',
        summary: {
          en: 'Declares his universal mission as a mercy to all worlds.',
          bn: 'সমগ্র বিশ্বজগতের প্রতি রহমত হিসেবে প্রেরিত হওয়ার ঘোষণা।',
        },
        topicTag: { en: 'Universal Mercy', bn: 'রাহমাতুল্লিল আলামিন' },
      },
      {
        surahNumber: 9,
        surahNameEn: 'At-Tawbah',
        surahNameAr: 'التوبة',
        surahNameBn: 'আত-তাওবাহ',
        ayahRange: '40',
        summary: {
          en: 'Records the shelter in the cave during the Hijrah migration to Madinah.',
          bn: 'হিজরতের সময় গুহায় আশ্রয় ও আল্লাহর সাহায্যের বিবরণ।',
        },
        topicTag: { en: 'Hijrah Cave', bn: 'হিজরতের গুহা' },
        isDirectGeography: true,
      },
    ],
    hadithReferences: [
      {
        collection: 'Sahih al-Bukhari & Sahih Muslim',
        reference: 'Book of Revelation & Book of Hijrah',
        summary: {
          en: 'Continuously attested narrations document the beginning of revelation, the Hijrah route from Makkah to Madinah, and the Farewell Sermon affirming equal human worth.',
          bn: 'ওহির সূচনা, মক্কা থেকে মদিনায় হিজরত এবং বিদায় হজে মানবসাম্যের ঘোষণার ঘটনা সহিহ বুখারি ও মুসলিমে সংরক্ষিত।',
        },
        authenticity: 'Sahih',
      },
    ],
    scholarlyContext: {
      en: 'Both Makkah and Madinah represent the highest level of historical, scriptural, and geographical certainty in the entire atlas.',
      bn: 'মক্কা ও মদিনা সমগ্র অ্যাটলাসের মধ্যে সর্বোচ্চ স্তরের কুরআনিক, ঐতিহাসিক ও ভৌগোলিক নিশ্চয়তার অধিকারী।',
    },
    lessons: [
      {
        en: 'Mercy, truthfulness, and moral excellence form the highest expression of leadership.',
        bn: 'দয়া, সততা ও উত্তম চরিত্রই প্রকৃত নেতৃত্বের সর্বোচ্চ প্রকাশ।',
      },
      {
        en: 'Human dignity rests on character and God-consciousness, never race or wealth.',
        bn: 'মানুষের মর্যাদা বর্ণ বা সম্পদে নয়, বরং চরিত্র ও তাকওয়ায় নিহিত।',
      },
    ],
    relatedProphetIds: ['ibrahim', 'ismail', 'musa', 'isa'],
    mentionCountNote: { en: 'Mentioned 4 times as Muhammad and once as Ahmad in the Quran', bn: 'কুরআনে মুহাম্মদ নামে ৪ বার ও আহমদ নামে ১ বার উল্লেখিত' },
  },
];
