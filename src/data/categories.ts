import type { ModCategory } from '../types/guide';

export interface CategoryMeta {
  id: ModCategory;
  labelTh: string;
  descriptionTh: string;
  accentClass: string;
  emoji: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'worldgen-temples',
    labelTh: 'Worldgen & วิหาร',
    descriptionTh: 'ดันเจี้ยนโครงสร้าง ต้นไม้โลก และเมืองที่ต้องออกสำรวจ',
    accentClass: 'text-emerald-300 border-emerald-500/35 bg-emerald-500/10',
    emoji: '🏛️',
  },
  {
    id: 'magic',
    labelTh: 'เวทมนตร์',
    descriptionTh: 'ระบบคาถา พิธีกรรม แหล่งพลังงานเวท และอุปกรณ์จอมเวท',
    accentClass: 'text-arcane-300 border-arcane-500/35 bg-arcane-500/10',
    emoji: '✨',
  },
  {
    id: 'bosses-weapons',
    labelTh: 'บอส & อาวุธ',
    descriptionTh: 'ศัตรูระดับบอส อาวุธเฉพาะทาง และProgression ต่อสู้',
    accentClass: 'text-rose-300 border-rose-500/35 bg-rose-500/10',
    emoji: '⚔️',
  },
  {
    id: 'taming-companions',
    labelTh: 'Tame คู่หู',
    descriptionTh: 'สัตว์เลี้ยง คู่หูต่อสู้ และระบบสายสัมพันธ์',
    accentClass: 'text-amber-300 border-amber-500/35 bg-amber-500/10',
    emoji: '🐾',
  },
  {
    id: 'qol',
    labelTh: 'QoL',
    descriptionTh: 'ตัวช่วยอำนวยความสะดวก ประสิทธิภาพ และการเล่น Co-op',
    accentClass: 'text-sky-300 border-sky-500/35 bg-sky-500/10',
    emoji: '🧭',
  },
];

export const CATEGORY_MAP: Record<ModCategory, CategoryMeta> = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c])
) as Record<ModCategory, CategoryMeta>;
