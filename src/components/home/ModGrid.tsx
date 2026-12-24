import { useState } from 'react';
import { CATEGORIES } from '../../data/categories';
import { getItem } from '../../data/items';
import { ALL_MODS } from '../../data/mods';
import { PLACE_IMAGES } from '../../data/placeImages';
import type { ModCategory, ModGuide } from '../../types/guide';
import { ItemIcon } from '../icons/ItemIcon';
import { ImageCredits } from '../ui/ImageCredits';

// ม็อดที่ยังไม่อยู่ในแพ็กอยู่ท้ายเสมอ
const ORDERED = [...ALL_MODS].sort((a, b) => Number(a.status === 'planned') - Number(b.status === 'planned'));
const USED_CATEGORIES = CATEGORIES.filter((c) => ALL_MODS.some((m) => m.category === c.id));

const countsOf = (mod: ModGuide) =>
  [
    [mod.progressionSteps?.length, 'ขั้น'],
    [mod.itemGuides?.length, 'ไอเทม'],
    [mod.places?.length, 'สถานที่'],
    [mod.spellCombos?.length, 'คาถา'],
  ]
    .flatMap(([count, unit]) => (count ? [`${count} ${unit}`] : []))
    .join(' · ');

export function ModGrid() {
  const [category, setCategory] = useState<ModCategory | 'all'>('all');
  const mods = ORDERED.filter((m) => category === 'all' || m.category === category);
  const filters = [
    { id: 'all' as const, labelTh: 'ทั้งหมด', count: ALL_MODS.length },
    ...USED_CATEGORIES.map((c) => ({ id: c.id, labelTh: c.labelTh, count: ALL_MODS.filter((m) => m.category === c.id).length })),
  ];

  return (
    <div className="space-y-4">
      {USED_CATEGORIES.length > 1 && (
        <div role="group" aria-label="กรองตามประเภท" className="flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button
              key={filter.id}
              type="button"
              aria-pressed={category === filter.id}
              onClick={() => setCategory(filter.id)}
              className={`min-h-10 cursor-pointer rounded-lg border px-3.5 text-sm font-semibold transition-colors ${
                category === filter.id
                  ? 'border-gold-400 bg-gold-500/15 text-gold-200'
                  : 'border-obsidian-700 bg-obsidian-950 text-parchment-200 hover:border-gold-500/60'
              }`}
            >
              {filter.labelTh} ({filter.count})
            </button>
          ))}
        </div>
      )}

      <ul className="grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {mods.map((mod) => (
          <ModCard key={mod.slug} mod={mod} />
        ))}
      </ul>
    </div>
  );
}

function ModCard({ mod }: { mod: ModGuide }) {
  const [broken, setBroken] = useState(false);
  const cover = mod.coverPlaceId && !broken ? PLACE_IMAGES[mod.coverPlaceId] : undefined;
  const counts = countsOf(mod);

  return (
    <li className="flex min-w-0 flex-col overflow-hidden rounded-lg border border-obsidian-700 bg-obsidian-950 transition-colors hover:border-gold-400">
      <a href={`#/mod/${mod.slug}`} className="flex flex-1 flex-col">
        <span className="flex h-24 items-center justify-center bg-obsidian-800">
          {cover ? (
            <img src={cover.src} alt="" loading="lazy" onError={() => setBroken(true)} className="h-full w-full object-cover" />
          ) : (
            <span aria-hidden="true" className="flex">
              <ItemIcon item={getItem(mod.iconItemId)} size={52} />
            </span>
          )}
        </span>
        <span className="flex flex-1 flex-col gap-1 p-3">
          <span className="font-display text-base leading-snug font-bold text-parchment-50">{mod.name}</span>
          <span className="text-sm leading-snug text-parchment-200">{mod.taglineTh}</span>
          {mod.status === 'planned' && <span className="text-sm font-semibold text-amber-300">ยังไม่อยู่ในแพ็ก</span>}
          {counts && <span className="text-sm text-parchment-300">{counts}</span>}
          <span className="mt-auto pt-2 text-sm font-semibold text-gold-300">เปิดคู่มือ →</span>
        </span>
      </a>
      {cover && mod.coverPlaceId && <ImageCredits placeIds={[mod.coverPlaceId]} className="px-3 pb-2" />}
    </li>
  );
}
