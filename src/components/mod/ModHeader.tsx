import { PLACE_IMAGES } from '../../data/placeImages';
import type { ModGuide } from '../../types/guide';
import { OverrideBadge } from '../badges/OverrideBadge';
import { StatusBadge } from '../badges/StatusBadge';
import { ImageCredits } from '../ui/ImageCredits';
import { ItemSlot } from '../ui/ItemSlot';

/** หัวหน้าม็อด: ชื่อ คำอธิบายบรรทัดเดียว สถานะ และจำนวนเนื้อหา */
export function ModHeader({ mod, countsTh }: { mod: ModGuide; countsTh: string[] }) {
  const cover = mod.coverPlaceId ? PLACE_IMAGES[mod.coverPlaceId] : undefined;

  return (
    <header className="relative overflow-hidden rounded-[10px] border border-obsidian-700 bg-obsidian-900">
      {cover && (
        <>
          <img
            src={cover.src}
            alt=""
            onError={(e) => (e.currentTarget.hidden = true)}
            className="absolute inset-0 h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-obsidian-900 via-obsidian-900/85 to-obsidian-900/30" />
        </>
      )}

      <div className="relative space-y-3 p-4 sm:p-6">
        <div className="flex items-center gap-4">
          <ItemSlot itemId={mod.iconItemId} size={72} />
          <div className="min-w-0">
            <h1 className="font-display text-2xl leading-tight font-bold text-parchment-50 sm:text-4xl">{mod.name}</h1>
            <p className="mt-1 text-base text-gold-200">{mod.taglineTh}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-sm text-parchment-200">
          <StatusBadge status={mod.status} />
          {mod.badges.includes('custom-mod') && <OverrideBadge type="custom-mod" />}
          {mod.version && <span className="text-parchment-300">รุ่น {mod.version}</span>}
        </div>

        {countsTh.length > 0 && <p className="text-sm text-parchment-200">{countsTh.join(' · ')}</p>}

        {cover && mod.coverPlaceId && <ImageCredits placeIds={[mod.coverPlaceId]} className="text-right" />}
      </div>
    </header>
  );
}
