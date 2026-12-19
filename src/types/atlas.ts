export type Language = 'en' | 'bn';

export type PageRoute = 'home' | 'atlas' | 'directory' | 'timeline' | 'library' | 'about';

export type CertaintyTier = 'confirmed' | 'disputed' | 'uncertain';

export type RegionId =
  | 'hijaz'
  | 'levant'
  | 'egypt_sinai'
  | 'mesopotamia'
  | 'southern_arabia'
  | 'unspecified';

export type SourceCategory = 'quran' | 'hadith' | 'scholarly' | 'uncertainty';

export interface BilingualText {
  en: string;
  bn: string;
}

export interface QuranReference {
  surahNumber: number;
  surahNameEn: string;
  surahNameAr: string;
  surahNameBn: string;
  ayahRange: string;
  summary: BilingualText;
  topicTag: BilingualText;
  isDirectGeography?: boolean;
}

export interface HadithReference {
  collection: string;
  reference: string;
  summary: BilingualText;
  authenticity: string;
}

export interface LifeEvent {
  title: BilingualText;
  description: BilingualText;
  basis: SourceCategory;
}

export interface ProphetLocation {
  /** Only provided when a meaningful broad region or confirmed anchor exists; undefined when completely unknown. */
  lat?: number;
  lng?: number;
  /** Visual radius in degrees for broad/disputed regional rings. */
  regionRadiusDeg?: number;
  /** Secondary coordinate (e.g., Makkah -> Madinah Hijrah, or Ur -> Makkah). */
  secondaryLat?: number;
  secondaryLng?: number;
  secondaryLabel?: BilingualText;
  regionLabel: BilingualText;
  certaintyNote: BilingualText;
}

export interface Prophet {
  id: string;
  order: number;
  nameEn: string;
  nameAr: string;
  honorificAr: string;
  nameBn: string;
  title: BilingualText;
  regionId: RegionId;
  certainty: CertaintyTier;
  location: ProphetLocation;
  eraGroup: 'early_humanity' | 'patriarchs' | 'moses_era' | 'kingdoms_levant' | 'final_message';
  periodLabel: BilingualText;
  chronologyNote: BilingualText;
  biography: BilingualText;
  historicalBackground: BilingualText;
  keyEvents: LifeEvent[];
  quranReferences: QuranReference[];
  hadithReferences: HadithReference[];
  scholarlyContext: BilingualText;
  lessons: BilingualText[];
  relatedProphetIds: string[];
  mentionCountNote?: BilingualText;
}

export interface ConnectionArc {
  id: string;
  prophetIds: string[];
  from: [number, number]; // [lat, lng]
  to: [number, number]; // [lat, lng]
  label: BilingualText;
  basis: CertaintyTier;
}
