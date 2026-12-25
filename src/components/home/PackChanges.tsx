import { ALL_MODS } from '../../data/mods';

/** ทุกจุดที่แพ็กปรับ เรียงตามม็อดแบบบันทึกแพตช์ บอกเฉพาะผลที่ผู้เล่นเจอ รายละเอียดอยู่ในหน้าม็อด */
export function PackChanges() {
  return (
    <div>
      {ALL_MODS.filter((mod) => mod.overrides.length > 0).map((mod) => (
        <div key={mod.slug} className="grid gap-x-8 gap-y-2 border-t-2 border-obsidian-700 py-5 md:grid-cols-[15rem_minmax(0,1fr)]">
          <h3 className="text-lg leading-snug font-bold">
            <a href={`#/mod/${mod.slug}/pack-changes`} className="mc-link inline-flex min-h-8 items-center">
              {mod.name}
            </a>
          </h3>
          <ul className="space-y-2.5">
            {mod.overrides.map((override) => (
              <li key={override.titleTh} className="text-base leading-relaxed text-parchment-100">
                <strong className="font-bold text-white">{override.titleTh}</strong> {override.effectTh}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
