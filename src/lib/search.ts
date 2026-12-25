import { PACK_CHAPTERS } from '../data/chapters';
import { getItem } from '../data/items';
import { ALL_MODS } from '../data/mods';
import { itemHref } from './relations';

export type SearchType = 'mod' | 'item' | 'place' | 'step';

export interface SearchEntry {
  type: SearchType;
  titleTh: string;
  subtitle: string;
  href: string;
  iconItemId?: string;
  /** ชื่อไทย อังกฤษ และรหัส ใช้จัดอันดับก่อน */
  names: string[];
  /** ข้อความอื่น ใช้จัดอันดับหลังสุด */
  text: string;
}

export const SEARCH_GROUPS: { type: SearchType; labelTh: string }[] = [
  { type: 'mod', labelTh: 'ม็อด' },
  { type: 'item', labelTh: 'ไอเทม' },
  { type: 'place', labelTh: 'สถานที่' },
  { type: 'step', labelTh: 'ขั้นตอน' },
];

const MAX_PER_GROUP = 5;
const lower = (...parts: (string | undefined)[]) => parts.filter(Boolean).map((p) => p!.toLowerCase());

/** บทที่มีวิธีทำในตัว (การติดตั้ง) บทอื่นเป็นแค่ลิงก์ไปหน้าม็อดที่ค้นเจออยู่แล้ว */
const CHAPTER_ENTRIES = PACK_CHAPTERS.flatMap((chapter): SearchEntry[] =>
  chapter.howTo
    ? [
        {
          type: 'step',
          titleTh: chapter.titleTh,
          subtitle: 'หน้าแรก · เส้นทางเล่น',
          href: `#/chapter/${chapter.id}`,
          iconItemId: chapter.iconItemId,
          names: lower(chapter.titleTh, chapter.id),
          text: lower(chapter.introTh, ...chapter.howTo.flatMap((g) => [g.titleTh, ...g.stepsTh]), ...(chapter.notesTh ?? [])).join(' '),
        },
      ]
    : []
);

const MOD_ENTRIES = ALL_MODS.flatMap((mod): SearchEntry[] => [
  {
    type: 'mod',
    titleTh: mod.name,
    subtitle: mod.taglineTh,
    href: `#/mod/${mod.slug}`,
    iconItemId: mod.iconItemId,
    names: lower(mod.name, mod.slug),
    text: lower(mod.taglineTh, mod.thaiSubtitle, mod.summaryTh).join(' '),
  },
  ...(mod.itemGuides ?? []).map((guide): SearchEntry => {
    const item = getItem(guide.itemId);
    return {
      type: 'item',
      titleTh: item.nameTh,
      subtitle: `${item.nameEn} · ${mod.name}`,
      href: itemHref(guide.itemId)!,
      iconItemId: guide.itemId,
      names: lower(item.nameTh, item.nameEn, guide.itemId.split(':')[1]),
      text: lower(guide.whatTh, guide.groupTh).join(' '),
    };
  }),
  ...(mod.places ?? []).map(
    (place): SearchEntry => ({
      type: 'place',
      titleTh: place.nameTh,
      subtitle: `${place.nameEn} · ${mod.name}`,
      href: `#/mod/${mod.slug}/places`,
      names: lower(place.nameTh, place.nameEn, place.id.split(':')[1]),
      text: lower(place.groupTh, place.whereTh, place.descriptionTh).join(' '),
    })
  ),
  ...(mod.progressionSteps ?? []).map(
    (step): SearchEntry => ({
      type: 'step',
      titleTh: step.titleTh,
      subtitle: `${mod.name} · ขั้นที่ ${step.step}`,
      href: `#/mod/${mod.slug}/step/${step.step}`,
      iconItemId: step.iconItemId,
      names: lower(step.titleTh, step.shortTh),
      text: lower(step.summaryTh).join(' '),
    })
  ),
]);

const ENTRIES = [...CHAPTER_ENTRIES, ...MOD_ENTRIES];

/** 0 = ขึ้นต้นตรง, 1 = อยู่ในชื่อ, 2 = อยู่ในข้อความอื่น, undefined = ไม่ตรง */
function rank(entry: SearchEntry, query: string) {
  if (entry.names.some((n) => n.startsWith(query))) return 0;
  if (entry.names.some((n) => n.includes(query))) return 1;
  return entry.text.includes(query) ? 2 : undefined;
}

/** ผลค้นเรียงตามกลุ่ม กลุ่มละไม่เกิน 5 */
export function search(query: string): SearchEntry[] {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return [];
  const found = ENTRIES.flatMap((entry) => {
    const score = rank(entry, q);
    return score === undefined ? [] : [{ entry, score }];
  }).sort((a, b) => a.score - b.score);

  return SEARCH_GROUPS.flatMap(({ type }) =>
    found
      .filter((f) => f.entry.type === type)
      .slice(0, MAX_PER_GROUP)
      .map((f) => f.entry)
  );
}
