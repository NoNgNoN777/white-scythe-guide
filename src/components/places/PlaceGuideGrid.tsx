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

export function PlaceGuideGrid({ places }: { places: PlaceGuide[] }) {
  const [kind, setKind] = useState<KindFilter>('all');
  const [query, setQuery] = useState('');

  const showFilters = places.length > 6;
  const q = query.trim().toLowerCase();
  const visible = places.filter(
    (place) =>
      (kind === 'all' || place.kind === kind) &&
      (!q ||
        `${place.nameTh} ${place.nameEn} ${place.id}`.toLowerCase().includes(q))
  );
  // จัดกลุ่มตามลำดับที่พบในข้อมูล
  const groups = [...new Set(visible.map((place) => place.groupTh))];

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-amber-400/30 bg-amber-950/20 px-4 py-3 text-xs leading-relaxed text-amber-100">
        <p>คำสั่ง /locate ใช้ได้เมื่อเป็นแอดมินหรือเปิดสูตรโกง</p>
        <p>พื้นที่ที่สำรวจไปแล้วจะไม่เปลี่ยนตามม็อดที่เพิ่มทีหลัง</p>
        {places.some((place) => PLACE_IMAGES[place.id]) && (
          <p>ภาพตัวอย่างมาจากผู้สร้างม็อด อาจใช้เชดเดอร์หรือต่างรุ่นจากที่เห็นในแพ็ก</p>
        )}
      </div>

      {showFilters && (
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {KIND_LABELS.map((option) => {
              const count =
                option.id === 'all'
                  ? places.length
                  : places.filter((p) => p.kind === option.id).length;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setKind(option.id)}
                  className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    kind === option.id
                      ? 'border-gold-400/70 bg-gold-500/20 text-gold-200'
                      : 'border-obsidian-700 bg-obsidian-900/70 text-parchment-300 hover:border-gold-500/40'
                  }`}
                >
                  {option.labelTh} ({count})
                </button>
              );
            })}
          </div>
          <div className="relative md:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gold-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ค้นชื่อไทยหรืออังกฤษ..."
              aria-label="ค้นหาสถานที่"
              className="w-full rounded-xl border border-obsidian-700 bg-obsidian-950/85 py-2 pr-3 pl-9 text-sm text-parchment-100 placeholder:text-parchment-400 focus:border-gold-400/70 focus:outline-none"
            />
          </div>
        </div>
      )}

      {visible.length === 0 && (
        <p className="rpg-panel rounded-xl p-6 text-center text-sm text-parchment-300">
          ไม่พบสถานที่ที่ตรงกับคำค้น
        </p>
      )}

      {groups.map((group) => (
        <section key={group} className="space-y-3">
          <h3 className="text-base font-bold text-gold-200">{group}</h3>
          <div className="grid gap-3 md:grid-cols-2">
            {visible
              .filter((place) => place.groupTh === group)
              .map((place) => {
                const command = `/locate ${place.kind} ${place.id}`;
                const image = PLACE_IMAGES[place.id];
                return (
                  <article
                    key={command}
                    className="rpg-panel flex min-w-0 flex-col gap-2 rounded-xl p-4"
                  >
                    {image && (
                      <figure className="space-y-1">
                        <img
                          src={image.src}
                          alt={`ภาพตัวอย่าง ${place.nameTh}`}
                          width={640}
                          height={360}
                          loading="lazy"
                          onError={(e) => {
                            const figure = e.currentTarget.closest('figure');
                            if (figure) figure.hidden = true;
                          }}
                          decoding="async"
                          className="aspect-video w-full rounded-lg border border-obsidian-700 object-cover"
                        />
                        <figcaption className="truncate text-right text-[10px] text-parchment-400">
                          <a
                            href={image.creditUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="hover:text-gold-200 hover:underline"
                          >
                            ภาพ: {image.creditTh}
                          </a>
                        </figcaption>
                      </figure>
                    )}
                    <div>
                      <h4 className="text-sm font-bold text-parchment-50">
                        {place.nameTh}
                      </h4>
                      <p className="font-mono text-[11px] text-parchment-400">
                        {place.nameEn}
                      </p>
                    </div>
                    {place.whereTh && (
                      <p className="text-xs leading-relaxed text-emerald-200">
                        พบใน: {place.whereTh}
                      </p>
                    )}
                    {place.descriptionTh && (
                      <p className="text-xs leading-relaxed text-parchment-200">
                        {place.descriptionTh}
                      </p>
                    )}
                    <div className="mt-auto flex items-center justify-between gap-2 rounded-lg border border-obsidian-700 bg-obsidian-950/80 p-2.5">
                      <code className="min-w-0 break-all font-mono text-[11px] text-emerald-300">
                        {command}
                      </code>
                      <CopyButton text={command} />
                    </div>
                  </article>
                );
              })}
          </div>
        </section>
      ))}
    </div>
  );
}
