import { useState } from 'react';
import type { PlaceGuide } from '../../types/guide';
import { PLACE_IMAGES } from '../../data/placeImages';
import { CommandLine } from '../common/CommandLine';
import { PixelIcon } from '../icons/PixelIcon';
import { ImageSource } from '../ui/ImageCredits';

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
    <div className="space-y-7">
      <details className="text-base leading-relaxed text-parchment-200">
        <summary className="mc-link inline-flex min-h-10 cursor-pointer items-center">อ่านก่อนใช้คำสั่งหาพิกัด</summary>
        <ul className="list-[square] space-y-1 pt-1 pb-2 pl-5 marker:text-parchment-400">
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
                  className="mc-btn min-h-10 px-3.5 text-[15px]"
                >
                  {option.labelTh} ({count})
                </button>
              );
            })}
          </div>
          <div className="relative md:w-72">
            <PixelIcon name="search" className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-parchment-300" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ค้นชื่อไทยหรืออังกฤษ..."
              aria-label="ค้นหาสถานที่"
              className="mc-input pr-3 pl-10 text-base"
            />
          </div>
        </div>
      )}

      {visible.length === 0 && (
        <p className="py-8 text-center text-base text-parchment-200">
          ไม่พบสถานที่ที่ตรงกับคำค้น
        </p>
      )}

      {groups.map((group) => (
        <div key={group} className="space-y-3">
          <h3 className="head text-xl text-parchment-50">{group}</h3>
          <div className="grid grid-cols-[minmax(0,1fr)] gap-x-6 gap-y-8 md:grid-cols-2">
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
          className="mc-btn w-full text-base"
        >
          ดูทั้งหมด {places.length} แห่ง
        </button>
      )}
    </div>
  );
}

function PlaceCard({ place }: { place: PlaceGuide }) {
  const image = PLACE_IMAGES[place.id];

  return (
    <article className="flex min-w-0 flex-col gap-2">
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
            className="aspect-video w-full border-2 border-black object-cover"
          />
          <figcaption className="text-xs text-parchment-300">
            ภาพ:{' '}
            <a href={image.creditUrl} target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-gold-200">
              {image.author}
            </a>{' '}
            <ImageSource image={image} />
          </figcaption>
        </figure>
      )}
      <div>
        <h4 className="text-lg leading-snug font-bold text-white">{place.nameTh}</h4>
        <p className="text-sm text-parchment-300">{place.nameEn}</p>
      </div>
      {place.descriptionTh && <p className="text-base leading-relaxed text-parchment-100">{place.descriptionTh}</p>}
      {place.whereTh && <p className="text-sm leading-relaxed text-parchment-200">พบใน {place.whereTh}</p>}
      <div className="mt-auto pt-1">
        <CommandLine command={`/locate ${place.kind} ${place.id}`} />
      </div>
    </article>
  );
}
