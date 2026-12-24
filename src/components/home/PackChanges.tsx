import { ALL_MODS } from '../../data/mods';

/** ทุกจุดที่แพ็กปรับ บอกเฉพาะผลที่ผู้เล่นเจอ รายละเอียดอยู่ในหน้าม็อด */
export function PackChanges() {
  return (
    <ul className="grid grid-cols-[minmax(0,1fr)] gap-3 md:grid-cols-2">
      {ALL_MODS.flatMap((mod) =>
        mod.overrides.map((override) => (
          <li key={`${mod.slug} ${override.titleTh}`} className="rounded-lg border border-obsidian-700 bg-obsidian-950 p-4">
            <h3 className="text-base font-bold text-parchment-50">{override.titleTh}</h3>
            <p className="mt-1 text-base leading-relaxed text-parchment-100">{override.effectTh}</p>
            <a
              href={`#/mod/${mod.slug}/pack-changes`}
              className="inline-flex min-h-10 items-center text-sm font-semibold text-gold-300 hover:underline"
            >
              {mod.name} →
            </a>
          </li>
        ))
      )}
    </ul>
  );
}
