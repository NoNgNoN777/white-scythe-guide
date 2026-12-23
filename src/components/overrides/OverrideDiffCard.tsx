import { ArrowRight, FileCode2, Settings, Wrench } from 'lucide-react';
import type { PackOverrideDiff } from '../../types/guide';

interface OverrideDiffCardProps {
  override: PackOverrideDiff;
}

export function OverrideDiffCard({ override }: OverrideDiffCardProps) {
  const isKubeJs = override.type === 'kubejs';

  return (
    <div className="rpg-panel rounded-xl p-5 transition-colors hover:border-gold-400/45">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                isKubeJs
                  ? 'border-amber-400/50 bg-amber-500/15 text-amber-200'
                  : 'border-arcane-400/50 bg-arcane-500/15 text-arcane-200'
              }`}
            >
              {isKubeJs ? (
                <Wrench className="h-3 w-3" />
              ) : (
                <Settings className="h-3 w-3" />
              )}
              {isKubeJs ? 'KubeJS Recipe Override' : 'Config Override'}
            </span>
            <span className="inline-flex items-center gap-1 rounded bg-obsidian-950/80 px-2 py-0.5 font-mono text-[11px] text-parchment-300 border border-obsidian-700">
              <FileCode2 className="h-3 w-3 text-gold-400" />
              {override.filePath}
            </span>
          </div>
          <h4 className="text-base font-semibold text-parchment-50">
            {override.titleTh}
          </h4>
        </div>
      </div>

      {/* Before -> After comparison */}
      <div className="mt-4 grid gap-3 md:grid-cols-[1fr_auto_1fr] md:items-stretch">
        <div className="rounded-lg border border-rose-500/25 bg-rose-950/20 p-3.5">
          <div className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-rose-300/90">
            ต้นฉบับ (Original)
          </div>
          <p className="text-sm leading-relaxed text-parchment-200">
            {override.beforeTh}
          </p>
        </div>

        <div className="hidden md:flex items-center justify-center text-gold-400">
          <ArrowRight className="h-5 w-5" />
        </div>

        <div className="rounded-lg border border-emerald-500/30 bg-emerald-950/20 p-3.5">
          <div className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
            ใน White Scythe Magic
          </div>
          <p className="text-sm leading-relaxed text-parchment-50">
            {override.afterTh}
          </p>
        </div>
      </div>

      <p className="mt-3 rounded-lg border border-gold-500/20 bg-obsidian-950/60 px-3.5 py-2.5 text-sm text-parchment-200">
        <span className="font-semibold text-gold-300">ผลที่ได้: </span>
        {override.effectTh}
        {override.reasonTh && (
          <span className="mt-1 block">
            <span className="font-semibold text-gold-300">เหตุผลที่ปรับ: </span>
            {override.reasonTh}
          </span>
        )}
      </p>
    </div>
  );
}
