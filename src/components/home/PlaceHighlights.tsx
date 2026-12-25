import { useState } from 'react';
import { ALL_MODS } from '../../data/mods';
import { PLACE_IMAGES } from '../../data/placeImages';
import { CopyButton } from '../common/CopyButton';
import { ImageCredits } from '../ui/ImageCredits';

/** เลือกให้ครบหลายบรรยากาศ ทั้งหมดต้องมีภาพ ภาพแรกแสดงใหญ่สุด (หมู่บ้านมีกำแพงอยู่บนหัวเว็บแล้ว) */
const HIGHLIGHT_IDS = [
  'terralith:lavender_forest',
  'biomeswevegone:pale_bog',
  'yungscavebiomes:lost_caves',
  'biomeswevegone:village/salem',
  'yungscavebiomes:frosted_caves',
  'terralith:amethyst_canyon',
  'terralith:mirage_isles',
  'terralith:volcanic_crater',
];

const HIGHLIGHTS = HIGHLIGHT_IDS.flatMap((id) => {
  const mod = ALL_MODS.find((m) => m.places?.some((p) => p.id === id));
  const place = mod?.places?.find((p) => p.id === id);
  return mod && place && PLACE_IMAGES[id] ? [{ mod, place, image: PLACE_IMAGES[id] }] : [];
});

/** ภาพใหญ่ 1 ใบคู่กับเล็ก 4 ใบ แถวล่างเป็นขนาดกลาง 3 ใบ */
const sizeOf = (index: number) =>
  index === 0 ? 'sm:col-span-2 lg:col-span-6 lg:row-span-2' : index <= 4 ? 'lg:col-span-3' : 'lg:col-span-4';

export function PlaceHighlights() {
  const [broken, setBroken] = useState<string[]>([]);
  const shown = HIGHLIGHTS.filter(({ place }) => !broken.includes(place.id));

  return (
    <div className="space-y-4">
      <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-12">
        {shown.map(({ mod, place, image }, index) => (
          <li key={place.id} className={`relative min-w-0 overflow-hidden border-2 border-black bg-obsidian-800 ${sizeOf(index)}`}>
            <a href={`#/mod/${mod.slug}/places`} className="group block h-full">
              <img
                src={image.src}
                alt=""
                width={640}
                height={360}
                loading="lazy"
                decoding="async"
                onError={() => setBroken((ids) => [...ids, place.id])}
                className="aspect-video h-full w-full object-cover"
              />
              <span className="absolute bottom-2 left-2 max-w-[calc(100%-4.5rem)] leading-7">
                <span className="mc-nametag text-[15px] font-semibold group-hover:text-gold-200">{place.nameTh}</span>
              </span>
            </a>
            <CopyButton text={`/locate ${place.kind} ${place.id}`} iconOnly className="absolute right-2 bottom-2" />
          </li>
        ))}
      </ul>

      <p className="text-base leading-8 text-parchment-200">
        ดูทั้งหมดใน{' '}
        {ALL_MODS.filter((m) => m.places?.length).map((mod, index) => (
          <span key={mod.slug}>
            {index > 0 && ' · '}
            <a href={`#/mod/${mod.slug}/places`} className="mc-link font-semibold">
              {mod.name}
            </a>{' '}
            ({mod.places!.length})
          </span>
        ))}
      </p>
      <ImageCredits images={shown.map(({ place, image }) => ({ labelTh: place.nameTh, image }))} />
    </div>
  );
}
