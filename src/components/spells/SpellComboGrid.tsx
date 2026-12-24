import { useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import type { SpellCombo } from '../../types/guide';

const ROLE_STYLES = {
  Form: 'border-indigo-400/50 bg-indigo-500/20 text-indigo-200',
  Effect: 'border-rose-400/50 bg-rose-500/20 text-rose-200',
  Augment: 'border-fuchsia-400/50 bg-fuchsia-500/20 text-fuchsia-200',
};

const CATEGORIES: { id: SpellCombo['category'] | 'all'; labelTh: string }[] = [
  { id: 'all', labelTh: 'ทั้งหมด' },
  { id: 'mining', labelTh: '⛏️ ขุดแร่' },
  { id: 'explore', labelTh: '🧭 สำรวจ' },
  { id: 'combat', labelTh: '⚔️ ต่อสู้' },
  { id: 'coop', labelTh: '💚 Co-op' },
];

interface SpellComboGridProps {
  combos: SpellCombo[];
}

export function SpellComboGrid({ combos }: SpellComboGridProps) {
  const [filter, setFilter] = useState<SpellCombo['category'] | 'all'>('all');

  const visible =
    filter === 'all' ? combos : combos.filter((c) => c.category === filter);

  return (
    <div className="space-y-5">
      {/* Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {CATEGORIES.map((cat) => {
          const isActive = filter === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setFilter(cat.id)}
              className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                isActive
                  ? 'border-gold-400/70 bg-gold-500/20 text-gold-200'
                  : 'border-obsidian-700 bg-obsidian-900/70 text-parchment-300 hover:border-gold-500/40'
              }`}
            >
              {cat.labelTh}
            </button>
          );
        })}
      </div>

      {/* Combo Cards */}
      <div className="grid gap-5 md:grid-cols-2">
        {visible.map((combo) => (
          <div
            key={combo.id}
            className="flex flex-col gap-4 rounded-lg border border-obsidian-700 bg-obsidian-950 p-4 sm:p-5"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <h3 className="text-base font-bold text-parchment-50">
                {combo.nameTh}
              </h3>
              <span className="rounded-full border border-gold-400/45 bg-gold-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-gold-200">
                {combo.tierLabel}
              </span>
            </div>

            {/* Stone-brick Glyph Formula Strip using real spell_glyph_slot.png + Glyph icons */}
            <div className="stone-brick-frame rounded-md p-3.5">
              <div className="flex flex-wrap items-center justify-center gap-2">
                {combo.glyphs.map((glyph, idx) => (
                  <div key={`${glyph.name}-${idx}`} className="flex items-center gap-2">
                    <div className="flex flex-col items-center gap-1 rounded-sm border border-[#161410] bg-[#1e1b16]/90 px-2.5 py-2">
                      <div className="relative flex h-11 w-11 items-center justify-center">
                        <img
                          src="./assets/gui/ars_nouveau/spell_glyph_slot.png"
                          alt=""
                          className="pixelated absolute inset-0 h-full w-full object-fill"
                          draggable={false}
                        />
                        <img
                          src={glyph.iconPath}
                          alt={glyph.name}
                          className="pixelated relative z-10 h-7 w-7 object-contain"
                          draggable={false}
                        />
                      </div>
                      <span className="font-mono text-[11px] font-bold text-parchment-100">
                        {glyph.name}
                      </span>
                      <span
                        className={`rounded-full border px-1.5 py-0.2 text-[9px] font-semibold ${ROLE_STYLES[glyph.role]}`}
                      >
                        {glyph.role}
                      </span>
                    </div>

                    {idx < combo.glyphs.length - 1 && (
                      <ArrowRight className="h-4 w-4 shrink-0 text-gold-300" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            <p className="text-sm leading-relaxed text-parchment-200">
              {combo.descriptionTh}
            </p>

            {combo.upgradeTipTh && (
              <div className="mt-auto flex items-start gap-2 rounded-lg border border-arcane-500/25 bg-arcane-950/25 px-3 py-2 text-xs text-arcane-200">
                <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-arcane-300" />
                <span>
                  <strong className="font-semibold">อัปเกรดกลางเกม: </strong>
                  {combo.upgradeTipTh}
                </span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
