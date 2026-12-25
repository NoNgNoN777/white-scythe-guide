import type { PackOverrideDiff } from '../../types/guide';

/** ผลที่ผู้เล่นเจอเป็นข้อความหลัก ค่าและชื่อไฟล์ซ่อนไว้ให้กดดู */
export function OverrideDiffCard({ override }: { override: PackOverrideDiff }) {
  const isRecipe = override.type === 'kubejs';

  return (
    <article className="min-w-0 border-t-2 border-obsidian-700 py-4 first:border-t-0 first:pt-0">
      <h3 className="text-lg leading-snug font-bold text-white">
        {override.titleTh}
        {isRecipe && <span className="ml-2 text-sm font-normal text-mc-gold">ปรับสูตร</span>}
      </h3>
      <p className="mt-1 text-base leading-relaxed text-parchment-100">{override.effectTh}</p>
      {override.reasonTh && (
        <p className="mt-1 text-base leading-relaxed text-parchment-200">ปรับเพราะ {override.reasonTh}</p>
      )}
      <details className="mt-1 text-base text-parchment-100">
        <summary className="mc-link inline-flex min-h-10 cursor-pointer items-center text-sm">ดูค่าที่ปรับ</summary>
        <dl className="grid gap-x-5 gap-y-2 pt-1 leading-relaxed sm:grid-cols-[auto_minmax(0,1fr)] [&>div]:contents">
          <div>
            <dt className="text-parchment-300">เดิม</dt>
            <dd>{override.beforeTh}</dd>
          </div>
          <div>
            <dt className="text-parchment-300">แพ็กนี้</dt>
            <dd className="font-bold text-white">{override.afterTh}</dd>
          </div>
          <div>
            <dt className="text-parchment-300">ไฟล์</dt>
            <dd className="font-mono text-sm break-all">{override.filePath}</dd>
          </div>
        </dl>
      </details>
    </article>
  );
}
