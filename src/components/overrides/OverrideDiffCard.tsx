import type { PackOverrideDiff } from '../../types/guide';

/** ผลที่ผู้เล่นเจอเป็นข้อความหลัก ค่าและชื่อไฟล์ซ่อนไว้ให้กดดู */
export function OverrideDiffCard({ override }: { override: PackOverrideDiff }) {
  const isRecipe = override.type === 'kubejs';

  return (
    <article className="min-w-0 rounded-lg border border-obsidian-700 bg-obsidian-950 p-4">
      <p
        className={`inline-block rounded-md border px-2 py-0.5 text-xs font-semibold ${
          isRecipe ? 'border-amber-400/50 text-amber-200' : 'border-arcane-400/50 text-arcane-200'
        }`}
      >
        {isRecipe ? 'ปรับสูตร' : 'ปรับค่า'}
      </p>
      <h3 className="mt-2 text-base font-bold text-parchment-50">{override.titleTh}</h3>
      <p className="mt-1 text-base leading-relaxed text-parchment-100">{override.effectTh}</p>
      {override.reasonTh && (
        <p className="mt-1 text-sm leading-relaxed text-parchment-200">
          <span className="font-semibold text-gold-300">เหตุผลที่ปรับ: </span>
          {override.reasonTh}
        </p>
      )}
      <details className="mt-1 text-sm text-parchment-200">
        <summary className="flex min-h-10 cursor-pointer items-center font-semibold text-gold-300">ดูค่าที่ปรับ</summary>
        <dl className="space-y-2 leading-relaxed">
          <div>
            <dt className="font-semibold text-rose-300">ต้นฉบับ</dt>
            <dd>{override.beforeTh}</dd>
          </div>
          <div>
            <dt className="font-semibold text-emerald-300">ใน White Scythe Magic</dt>
            <dd>{override.afterTh}</dd>
          </div>
          <div>
            <dt className="font-semibold text-parchment-300">ไฟล์</dt>
            <dd className="font-mono text-xs break-all">{override.filePath}</dd>
          </div>
        </dl>
      </details>
    </article>
  );
}
