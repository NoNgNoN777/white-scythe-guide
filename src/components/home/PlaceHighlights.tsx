import { useState } from 'react';
import { ALL_MODS } from '../../data/mods';
import { PLACE_IMAGES } from '../../data/placeImages';
import { CopyButton } from '../common/CopyButton';
import { ImageCredits } from '../ui/ImageCredits';

/** เลือกให้ครบหลายบรรยากาศ ทั้งหมดต้องมีภาพ */
const HIGHLIGHT_IDS = [
  'terralith:lavender_forest',
  'terralith:fortified_village',
  'biomeswevegone:pale_bog',
  'yungscavebiomes:lost_caves',
  'terralith:amethyst_canyon',
  'terralith:mirage_isles',
  'biomeswevegone:village/salem',
  'yungscavebiomes:frosted_caves',
];

const HIGHLIGHTS = HIGHLIGHT_IDS.flatMap((id) => {
  const mod = ALL_MODS.find((m) => m.places?.some((p) => p.id === id));
  const place = mod?.places?.find((p) => p.id === id);
  return mod && place && PLACE_IMAGES[id] ? [{ mod, place, image: PLACE_IMAGES[id] }] : [];
});

export function PlaceHighlights() {
  const [broken, setBroken] = useState<string[]>([]);

  return (
    <div className="space-y-4">
      <ul className="grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {HIGHLIGHTS.filter(({ place }) => !broken.includes(place.id)).map(({ mod, place, image }) => (
          <li key={place.id} className="flex min-w-0 flex-col overflow-hidden rounded-lg border border-obsidian-700 bg-obsidian-950">
            <a href={`#/mod/${mod.slug}/places`} className="group block">
              <img
                src={image.src}
                alt={`ภาพตัวอย่าง ${place.nameTh}`}
                width={640}
                height={360}
                loading="lazy"
                decoding="async"
                onError={() => setBroken((ids) => [...ids, place.id])}
                className="aspect-video w-full object-cover"
              />
              <span className="block px-3 pt-2">
                <span className="block text-base leading-snug font-bold text-parchment-50 group-hover:text-gold-200">{place.nameTh}</span>
                <span className="block text-sm text-parchment-300">{mod.name}</span>
              </span>
            </a>
            <div className="mt-auto space-y-1.5 px-3 pt-2 pb-2">
              <CopyButton text={`/locate ${place.kind} ${place.id}`} />
              <ImageCredits placeIds={[place.id]} />
            </div>
          </li>
        ))}
      </ul>

      <ul className="flex flex-wrap gap-2">
        {ALL_MODS.filter((m) => m.places?.length).map((mod) => (
          <li key={mod.slug}>
            <a
              href={`#/mod/${mod.slug}/places`}
              className="flex min-h-10 items-center rounded-lg border border-gold-400/60 px-3.5 text-sm font-semibold text-gold-200 transition-colors hover:bg-gold-500/15"
            >
              ดูทั้งหมด {mod.places!.length} แห่งใน {mod.name} →
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
