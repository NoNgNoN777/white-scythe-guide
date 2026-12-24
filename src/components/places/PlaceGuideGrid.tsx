import { useState } from 'react';
import { Search } from 'lucide-react';
import type { PlaceGuide } from '../../types/guide';
import { PLACE_IMAGES } from '../../data/placeImages';
import { CopyButton } from '../common/CopyButton';

type KindFilter = 'all' | PlaceGuide['kind'];

const KIND_LABELS: { id: KindFilter; labelTh: string }[] = [
  { id: 'all', labelTh: 'ทั้งหมด' },
  { id: 'biome', labelTh: 'ไบโอม' },
  { id: 'structure', labelTh: 'สิ่งก่อสร้าง' },
];

/** จำนวนที่โชว์ก่อนกดดูทั้งหมด */
const FIRST_PLACES = 8;

export function PlaceGuideGrid({ places }: { places: PlaceGuide[] }) {
  const [kind, setKind] = useState<KindFilter>('all');
  const [query, setQuery] = useState('');
  const [showAll, setShowAll] = useState(false);

  const showFilters = places.length > 6;
  const q = query.trim().toLowerCase();
  const matches = places.filter(
    (place) =>
      (kind === 'all' || place.kind === kind) &&
      (!q || `${place.nameTh} ${place.nameEn} ${place.id}`.toLowerCase().includes(q))
  );

  // ย่อเฉพาะตอนที่ยังไม่ได้ค้นหรือกรอง โดยเอาที่มีภาพขึ้นก่อน
  const collapsed = !showAll && !q && kind === 'all' && places.length > FIRST_PLACES;
  const visible = collapsed
    ? [...matches].sort((a, b) => Number(!PLACE_IMAGES[a.id]) - Number(!PLACE_IMAGES[b.id])).slice(0, FIRST_PLACES)
    : matches;
  // จัดกลุ่มตามลำดับที่พบในข้อมูล
  const groups = [...new Set(visible.map((place) => place.groupTh))];

  return (
    <div className="space-y-5">
      <details className="rounded-lg border-l-4 border-amber-400/70 bg-amber-950/20 px-3 text-sm leading-relaxed text-amber-100">
        <summary className="flex min-h-10 cursor-pointer items-center font-semibold">ก่อนใช้คำสั่งหาพิกัด</summary>
        <ul className="list-disc space-y-1 pb-3 pl-5">
          <li>คำสั่ง /locate ใช้ได้เมื่อเป็นแอดมินหรือเปิดสูตรโกง</li>
          <li>พื้นที่ที่สำรวจไปแล้วจะไม่เปลี่ยนตามม็อดที่เพิ่มทีหลัง</li>
          {places.some((place) => PLACE_IMAGES[place.id]) && (
            <li>ภาพตัวอย่างมาจากผู้สร้างม็อด อาจใช้เชดเดอร์หรือต่างรุ่นจากที่เห็นในแพ็ก</li>
          )}
        </ul>
      </details>

      {showFilters && (
        <div className="flex flex-col gap-3 md:flex-row md:flex-wrap md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {KIND_LABELS.map((option) => {
              const count = option.id === 'all' ? places.length : places.filter((p) => p.kind === option.id).length;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={kind === option.id}
                  onClick={() => setKind(option.id)}
                  className={`min-h-10 cursor-pointer rounded-lg border px-3.5 text-sm font-semibold transition-colors ${
                    kind === option.id
                      ? 'border-gold-400 bg-gold-500/15 text-gold-200'
                      : 'border-obsidian-700 bg-obsidian-950 text-parchment-200 hover:border-gold-500/60'
                  }`}
                >
                  {option.labelTh} ({count})
                </button>
              );
            })}
          </div>
          <div className="relative md:w-64">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gold-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ค้นชื่อไทยหรืออังกฤษ..."
              aria-label="ค้นหาสถานที่"
              className="min-h-10 w-full rounded-lg border border-obsidian-700 bg-obsidian-950 pr-3 pl-9 text-base text-parchment-100 placeholder:text-parchment-400 focus:border-gold-400"
            />
          </div>
        </div>
      )}

      {visible.length === 0 && (
        <p className="rounded-lg border border-obsidian-700 p-6 text-center text-sm text-parchment-300">
          ไม่พบสถานที่ที่ตรงกับคำค้น
        </p>
      )}

      {groups.map((group) => (
        <div key={group} className="space-y-3">
          <h3 className="text-base font-bold text-gold-200">{group}</h3>
          <div className="grid grid-cols-[minmax(0,1fr)] gap-3 md:grid-cols-2">
            {visible
              .filter((place) => place.groupTh === group)
              .map((place) => (
                <PlaceCard key={`${place.kind} ${place.id}`} place={place} />
              ))}
          </div>
        </div>
      ))}

      {collapsed && (
        <button
          type="button"
          onClick={() => setShowAll(true)}
          className="min-h-11 w-full cursor-pointer rounded-lg border border-gold-400/60 text-base font-semibold text-gold-200 transition-colors hover:bg-gold-500/15"
        >
          ดูทั้งหมด {places.length} แห่ง
        </button>
      )}
    </div>
  );
}

function PlaceCard({ place }: { place: PlaceGuide }) {
  const command = `/locate ${place.kind} ${place.id}`;
  const image = PLACE_IMAGES[place.id];

  return (
    <article className="flex min-w-0 flex-col gap-2 rounded-lg border border-obsidian-700 bg-obsidian-950 p-3">
      {image && (
        <figure className="space-y-1">
          <img
            src={image.src}
            alt={`ภาพตัวอย่าง ${place.nameTh}`}
            width={640}
            height={360}
            loading="lazy"
            decoding="async"
            onError={(e) => {
              const figure = e.currentTarget.closest('figure');
              if (figure) figure.hidden = true;
            }}
            className="aspect-video w-full rounded-md object-cover"
          />
          <figcaption className="truncate text-right text-xs text-parchment-300">
            <a href={image.creditUrl} target="_blank" rel="noreferrer" className="hover:text-gold-200 hover:underline">
              ภาพ: {image.creditTh}
            </a>
          </figcaption>
        </figure>
      )}
      <div>
        <h4 className="text-base font-bold text-parchment-50">{place.nameTh}</h4>
        <p className="text-sm text-parchment-300">{place.nameEn}</p>
      </div>
      {place.whereTh && <p className="text-sm leading-relaxed text-emerald-200">พบใน: {place.whereTh}</p>}
      {place.descriptionTh && <p className="text-sm leading-relaxed text-parchment-100">{place.descriptionTh}</p>}
      <div className="mt-auto flex items-center justify-between gap-2 rounded-md bg-obsidian-900 p-2">
        <code className="min-w-0 font-mono text-xs break-all text-emerald-300">{command}</code>
        <CopyButton text={command} />
      </div>
    </article>
  );
}
