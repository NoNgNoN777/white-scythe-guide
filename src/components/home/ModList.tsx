import { useState } from 'react';
import { getItem } from '../../data/items';
import { ALL_MODS } from '../../data/mods';
import { PLACE_IMAGES } from '../../data/placeImages';
import type { ModGuide } from '../../types/guide';
import { ItemIcon } from '../icons/ItemIcon';
import { PixelIcon } from '../icons/PixelIcon';
import { ImageCredits } from '../ui/ImageCredits';

const FEATURED = ALL_MODS.find((m) => m.badges.includes('custom-mod') && m.coverImage);
// ม็อดที่ยังไม่อยู่ในแพ็กอยู่ท้ายเสมอ
const OTHERS = ALL_MODS.filter((m) => m !== FEATURED).sort(
  (a, b) => Number(a.status === 'planned') - Number(b.status === 'planned')
);
const COVERS = OTHERS.flatMap((mod) => {
  const image = mod.coverPlaceId ? PLACE_IMAGES[mod.coverPlaceId] : undefined;
  return image ? [{ labelTh: mod.name, image }] : [];
});

const contentsOf = (mod: ModGuide) =>
  (
    [
      [mod.progressionSteps?.length, 'เส้นทางเล่น', 'ขั้น'],
      [mod.itemGuides?.length, 'ไอเทม', 'ชิ้น'],
      [mod.places?.length, 'สถานที่', 'แห่ง'],
      [mod.spellCombos?.length, 'คาถา', 'บท'],
    ] as const
  ).flatMap(([count, labelTh, unitTh]) => (count ? [`${labelTh} ${count} ${unitTh}`] : []));

/** รายการม็อดแบบหน้าเลือกโลก: ม็อดของทีมเด่นอยู่บนสุด ที่เหลือเป็นแถว */
export function ModList() {
  return (
    <div className="space-y-8">
      {FEATURED && <FeaturedMod mod={FEATURED} />}
      <ul className="grid grid-cols-[minmax(0,1fr)] gap-x-4 gap-y-1 lg:grid-cols-2">
        {OTHERS.map((mod) => (
          <ModRow key={mod.slug} mod={mod} />
        ))}
      </ul>
      <ImageCredits images={COVERS} />
    </div>
  );
}

function FeaturedMod({ mod }: { mod: ModGuide }) {
  const cover = mod.coverImage!;
  return (
    <article className="grid border-2 border-black bg-obsidian-900 md:grid-cols-[1.35fr_1fr]">
      <a href={`#/mod/${mod.slug}`} tabIndex={-1} aria-hidden="true" className="block min-h-56 overflow-hidden">
        <img src={cover.src} alt="" width={1100} height={619} loading="lazy" className="h-full w-full object-cover" />
      </a>
      <div className="flex flex-col items-start justify-center gap-3 p-5 sm:p-7">
        <h3 className="head text-3xl leading-tight text-white sm:text-4xl">
          <a href={`#/mod/${mod.slug}`} className="hover:text-gold-200">
            {mod.name}
          </a>
        </h3>
        <p className="text-[17px] leading-relaxed text-parchment-50">
          ม็อดที่ทีมทำเองสำหรับแพ็กนี้ {mod.taglineTh}
        </p>
        <p className="text-sm text-parchment-300">{contentsOf(mod).join(', ')}</p>
        <a href={`#/mod/${mod.slug}`} className="mc-btn mt-1">
          เปิดหน้า {mod.name}
        </a>
      </div>
    </article>
  );
}

function ModRow({ mod }: { mod: ModGuide }) {
  const [broken, setBroken] = useState(false);
  const cover = mod.coverPlaceId && !broken ? PLACE_IMAGES[mod.coverPlaceId] : undefined;
  const planned = mod.status === 'planned';
  const contents = contentsOf(mod);

  return (
    <li>
      <a
        href={`#/mod/${mod.slug}`}
        className="group flex min-w-0 items-center gap-3.5 border-2 border-transparent p-2 hover:border-parchment-300 hover:bg-black focus-visible:border-white focus-visible:bg-black focus-visible:outline-none"
      >
        <span className="relative flex h-19 w-19 shrink-0 items-center justify-center overflow-hidden bg-obsidian-800">
          {cover ? (
            <img src={cover.src} alt="" loading="lazy" onError={() => setBroken(true)} className="h-full w-full object-cover" />
          ) : (
            <span aria-hidden="true">
              <ItemIcon item={getItem(mod.iconItemId)} size={48} />
            </span>
          )}
          <span className="absolute inset-0 hidden items-center justify-center bg-black/55 text-white group-hover:flex group-focus-visible:flex">
            <PixelIcon name="play" size={36} />
          </span>
        </span>
        <span className="min-w-0">
          <span className="head block text-xl leading-snug text-white">{mod.name}</span>
          <span className="block text-[15px] leading-snug text-parchment-200">{mod.taglineTh}</span>
          <span className="block text-sm leading-relaxed text-parchment-300">
            {planned && <span className="text-mc-gold">ยังไม่อยู่ในแพ็ก</span>}
            {planned && contents.length > 0 && ', '}
            {contents.join(', ')}
          </span>
        </span>
      </a>
    </li>
  );
}
