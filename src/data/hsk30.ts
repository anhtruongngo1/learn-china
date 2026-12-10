import type { BookNumber, HskLevel, HskTier } from '../types';

export interface Hsk30GroupMeta {
  key: '1' | '2' | '3' | '4' | '5' | '6' | '7-9';
  label: string;
  zhLabel: string;
  tier: HskTier;
  tierLabel: string;
  levels: HskLevel[];
  officialTargetWords: number;
  subtitle: string;
  priority?: boolean;
}

/**
 * Khung chuẩn HSK 3.0 mới (国际中文教育中文水平等级标准 — 3 Bậc, 9 Cấp: HSK 1 → HSK 9)
 */
export const HSK30_GROUPS: Hsk30GroupMeta[] = [
  {
    key: '1',
    label: 'HSK 1',
    zhLabel: '一级',
    tier: 'elementary',
    tierLabel: 'Sơ cấp (1–3)',
    levels: [1],
    officialTargetWords: 500,
    subtitle: 'Nền tảng phát âm Pinyin, giao tiếp sinh hoạt & mẫu câu cơ bản (500 từ chuẩn 3.0)',
    priority: true,
  },
  {
    key: '2',
    label: 'HSK 2',
    zhLabel: '二级',
    tier: 'elementary',
    tierLabel: 'Sơ cấp (1–3)',
    levels: [2],
    officialTargetWords: 772,
    subtitle: 'Trợ từ 了/着/过, so sánh 比, bổ ngữ trình độ 得 & giao tiếp hàng ngày (772 từ chuẩn 3.0)',
    priority: true,
  },
  {
    key: '3',
    label: 'HSK 3',
    zhLabel: '三级',
    tier: 'elementary',
    tierLabel: 'Sơ cấp (1–3)',
    levels: [3],
    officialTargetWords: 973,
    subtitle: 'Câu chữ 把/被, bổ ngữ khả năng/xu hướng, câu phức sơ cấp & đời sống (973 từ chuẩn 3.0)',
    priority: true,
  },
  {
    key: '4',
    label: 'HSK 4',
    zhLabel: '四级',
    tier: 'intermediate',
    tierLabel: 'Trung cấp (4–6)',
    levels: [4],
    officialTargetWords: 1000,
    subtitle: 'Bước nhảy lên Trung cấp: công sở, xã hội, liên từ nâng cao & thành ngữ thực dụng (1.000 từ chuẩn 3.0)',
    priority: true,
  },
  {
    key: '5',
    label: 'HSK 5',
    zhLabel: '五级',
    tier: 'intermediate',
    tierLabel: 'Trung cấp (4–6)',
    levels: [5],
    officialTargetWords: 1071,
    subtitle: 'Báo chí, nghị luận, kinh tế - công nghệ & hư từ văn viết (đang mở rộng dần)',
  },
  {
    key: '6',
    label: 'HSK 6',
    zhLabel: '六级',
    tier: 'intermediate',
    tierLabel: 'Trung cấp (4–6)',
    levels: [6],
    officialTargetWords: 1140,
    subtitle: 'Phân tích chuyên sâu, sắc thái từ gần nghĩa & thành ngữ trung cao cấp (đang mở rộng dần)',
  },
  {
    key: '7-9',
    label: 'HSK 7–9',
    zhLabel: '七至九级',
    tier: 'advanced',
    tierLabel: 'Cao cấp (7–9)',
    levels: [7, 8, 9],
    officialTargetWords: 5636,
    subtitle: 'Học thuật, văn ngôn hiện đại, câu bệnh cao cấp & tinh hoa văn hóa (khung chuẩn sẵn sàng bổ sung)',
  },
];

export const ALL_HSK_LEVELS: HskLevel[] = [1, 2, 3, 4, 5, 6, 7, 8, 9];

export function formatHskLabel(hsk: HskLevel): string {
  return hsk >= 7 ? `HSK ${hsk} (7–9)` : `HSK ${hsk}`;
}

export function getHskGroupKey(hsk: HskLevel): Hsk30GroupMeta['key'] {
  if (hsk >= 7) return '7-9';
  return String(hsk) as Hsk30GroupMeta['key'];
}

export function getHskTierLabel(hsk: HskLevel): string {
  if (hsk <= 3) return 'Sơ cấp (HSK 1–3)';
  if (hsk <= 6) return 'Trung cấp (HSK 4–6)';
  return 'Cao cấp (HSK 7–9)';
}

export const BOOK_META: Record<
  BookNumber,
  { name: string; hskLabel: string; subtitle: string; color: string }
> = {
  1: { name: 'Hán ngữ 1', hskLabel: 'HSK 1 (3.0)', subtitle: 'Nền tảng phát âm, giao tiếp cơ bản & mẫu câu cốt lõi', color: 'emerald' },
  2: { name: 'Hán ngữ 2', hskLabel: 'HSK 2 (3.0)', subtitle: 'Trợ từ 了/着/过, so sánh 比, bổ ngữ trình độ & kết quả', color: 'sky' },
  3: { name: 'Hán ngữ 3', hskLabel: 'HSK 3 (3.0)', subtitle: 'Câu chữ 把/被, bổ ngữ khả năng/xu hướng & câu phức Sơ cấp', color: 'indigo' },
  4: { name: 'Hán ngữ 4', hskLabel: 'HSK 4 (3.0)', subtitle: 'Trung cấp: công sở, văn hóa, thành ngữ & cấu trúc lập luận', color: 'violet' },
  5: { name: 'Hán ngữ 5', hskLabel: 'HSK 5–6 (3.0)', subtitle: 'Nghị luận xã hội, công nghệ, môi trường & hư từ văn viết', color: 'amber' },
  6: { name: 'Hán ngữ 6', hskLabel: 'HSK 7–9 (3.0)', subtitle: 'Cao cấp: tư duy phản biện, học thuật, văn ngôn & thành ngữ tinh hoa', color: 'rose' },
};
