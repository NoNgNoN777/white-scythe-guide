import { ALL_MODS } from '../../data/mods';
import { PLACE_IMAGES } from '../../data/placeImages';
import type { ModGuide } from '../../types/guide';
import { ImageCredits } from '../ui/ImageCredits';
import { ItemSlot } from '../ui/ItemSlot';

const placeName = (id: string) => ALL_MODS.flatMap((m) => m.places ?? []).find((p) => p.id === id)?.nameTh ?? id;

/** หัวหน้าม็อด: ชื่อ คำอธิบายบรรทัดเดียว สถานะ และภาพถ้ามี */
export function ModHeader({ mod }: { mod: ModGuide }) {
  const place = mod.coverPlaceId ? PLACE_IMAGES[mod.coverPlaceId] : undefined;
  const cover = mod.coverImage?.src ?? place?.src;

  return (
    <header className={cover ? 'grid items-center gap-x-8 gap-y-5 md:grid-cols-[1fr_minmax(0,30rem)]' : ''}>
      <div className="min-w-0">
        <ItemSlot itemId={mod.iconItemId} size={60} />
        <h1 className="head mt-3 text-4xl leading-tight text-white sm:text-[3.25rem] sm:leading-[1.05]">{mod.name}</h1>
        <p className="mt-2 text-lg leading-relaxed text-parchment-50">{mod.taglineTh}</p>
        {mod.status === 'installed' && (
          <p className="mt-1 text-base text-parchment-300">
            <span className="text-mc-green">อยู่ในแพ็กแล้ว</span>
            {mod.version && ` รุ่น ${mod.version}`}
            {mod.badges.includes('custom-mod') && ' · ม็อดที่ทีมทำเอง'}
          </p>
        )}
      </div>

      {cover && (
        <figure className="min-w-0">
          <img
            src={cover}
            alt=""
            onError={(e) => e.currentTarget.closest('figure')?.setAttribute('hidden', '')}
            className="aspect-video w-full border-2 border-black object-cover"
          />
          <figcaption className="mt-1.5 text-xs leading-relaxed text-parchment-300">
            {mod.coverImage?.captionTh}
            {!mod.coverImage && place && (
              <ImageCredits images={[{ labelTh: placeName(mod.coverPlaceId!), image: place }]} />
            )}
          </figcaption>
        </figure>
      )}
    </header>
  );
}
