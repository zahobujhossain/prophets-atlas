import { ConnectionArc, Prophet } from '../types/atlas';
import { PROPHETS_PART_1 } from './prophetsPart1';
import { PROPHETS_PART_2 } from './prophetsPart2';

export const PROPHETS: Prophet[] = [...PROPHETS_PART_1, ...PROPHETS_PART_2].sort(
  (a, b) => a.order - b.order,
);

export const PROPHET_BY_ID: Record<string, Prophet> = Object.fromEntries(
  PROPHETS.map((p) => [p.id, p]),
);

/**
 * Subtle curved arcs connecting historically significant regions mentioned in the Quran
 * and reliable classical scholarship. Uncertain/legendary routes are deliberately excluded.
 */
export const HISTORICAL_ARCS: ConnectionArc[] = [
  {
    id: 'ibrahim-mesopotamia-levant',
    prophetIds: ['ibrahim', 'lut'],
    from: [30.96, 46.1], // Broad southern Mesopotamia (scholarly region)
    to: [31.53, 35.1], // Southern Levant / Canaan
    label: {
      en: 'Ibrahim’s Migration (Mesopotamia → Levant, Scholarly Region)',
      bn: 'ইব্রাহিম (আ.)-এর হিজরত (মেসোপটেমিয়া → শাম)',
    },
    basis: 'disputed',
  },
  {
    id: 'ibrahim-levant-makkah',
    prophetIds: ['ibrahim', 'ismail'],
    from: [31.53, 35.1], // Southern Levant
    to: [21.42, 39.83], // Makkah
    label: {
      en: 'Ibrahim’s Journey to Makkah',
      bn: 'মক্কার দিকে ইব্রাহিম (আ.)-এর যাত্রা',
    },
    basis: 'confirmed',
  },
  {
    id: 'yaqub-yusuf-egypt',
    prophetIds: ['yaqub', 'yusuf'],
    from: [31.42, 34.95], // Southern Canaan
    to: [30.04, 31.24], // Egypt (Misr)
    label: {
      en: 'Canaan → Egypt (Surah Yusuf)',
      bn: 'কানআন → মিসর (সূরা ইউসুফ)',
    },
    basis: 'confirmed',
  },
  {
    id: 'musa-egypt-sinai-madyan',
    prophetIds: ['musa', 'harun', 'shuayb'],
    from: [30.04, 31.24], // Egypt
    to: [28.54, 33.97], // Sinai
    label: {
      en: 'Exodus Corridor (Egypt → Sinai)',
      bn: 'মুক্তিযাত্রা পথ (মিসর → সিনাই)',
    },
    basis: 'confirmed',
  },
  {
    id: 'musa-sinai-madyan',
    prophetIds: ['musa', 'shuayb'],
    from: [28.54, 33.97], // Sinai
    to: [28.5, 35.02], // Madyan
    label: {
      en: 'Sinai ↔ Madyan Corridor',
      bn: 'সিনাই ↔ মাদইয়ান পথ',
    },
    basis: 'confirmed',
  },
  {
    id: 'sulayman-saba',
    prophetIds: ['sulayman'],
    from: [31.78, 35.23], // Jerusalem
    to: [15.42, 45.32], // Saba' (Yemen)
    label: {
      en: 'Jerusalem ↔ Saba’ (Sheba) Correspondence',
      bn: 'জেরুজালেম ↔ সাবা (ইয়েমেন) যোগাযোগ',
    },
    basis: 'confirmed',
  },
  {
    id: 'muhammad-hijrah',
    prophetIds: ['muhammad'],
    from: [21.42, 39.83], // Makkah
    to: [24.47, 39.61], // Madinah
    label: {
      en: 'The Hijrah (Makkah → Al-Madinah, 622 CE)',
      bn: 'হিজরত (মক্কা → মদিনা, ৬২২ খ্রিস্টাব্দ)',
    },
    basis: 'confirmed',
  },
];

export const STATS = {
  total: PROPHETS.length,
  confirmed: PROPHETS.filter((p) => p.certainty === 'confirmed').length,
  disputed: PROPHETS.filter((p) => p.certainty === 'disputed').length,
  uncertain: PROPHETS.filter((p) => p.certainty === 'uncertain').length,
};
