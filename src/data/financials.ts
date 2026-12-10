import type { FinancialRecord } from '@/types';

// Fallback for Sanity's "Money spent" entries. The total raised and spent is
// worked out by adding these up (getTotalSpent in src/lib/content.ts).
export const financialRecords: FinancialRecord[] = [
  {
    id: '2010-orota',
    period: '2010',
    yearStart: 2010,
    amountSpent: 2338.25,
    amountRaised: 5836.69,
    notes: 'Account up to March 2011.',
    notesTi: 'ክሳብ መጋቢት 2011 ሕሳብ።',
    projectId: 'orota-playroom-2010',
  },
  {
    id: '2013-2024-era',
    period: '2013 - 2024',
    yearStart: 2013,
    yearEnd: 2024,
    amountSpent: 15148.36,
    notes: 'Spent in partnership with Era.',
    notesTi: 'ምስ Era ብምትሕብባር ዝተወጽአ።',
    projectId: 'abraha-bahter-2017',
  },
  {
    id: '2021-wheelchair',
    period: '2021',
    yearStart: 2021,
    amountSpent: 1000,
    notes: 'Wheelchair for autism kids during COVID (tin collection).',
    notesTi: 'ኣብ እዋን ኮቪድ ንኣውቲዝም ቆልዑ ዊልቸር (ምእካብ ቆርቆሮ)።',
    projectId: 'wheelchair-autism-2021',
  },
  {
    id: '2025-laptops',
    period: '2025',
    yearStart: 2025,
    amountSpent: 6208,
    notes: 'Spent on 16 laptops.',
    notesTi: 'ኣብ 16 ላፕቶፕ ዝተወጽአ።',
    projectId: 'laptops-2025',
  },
  {
    id: '2026-laptops',
    period: '2026',
    yearStart: 2026,
    amountSpent: 2000,
    notes: 'Spent on 10 laptops.',
    notesTi: 'ኣብ 10 ላፕቶፕ ዝተወጽአ።',
    projectId: 'laptops-2026',
  },
];
