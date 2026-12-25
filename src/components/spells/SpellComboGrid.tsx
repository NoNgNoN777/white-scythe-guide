import { useState } from 'react';
import type { SpellCombo } from '../../types/guide';
import { PixelIcon } from '../icons/PixelIcon';

const ROLE_STYLES = {
  Form: 'text-sky-300',
  Effect: 'text-rose-300',
  Augment: 'text-fuchsia-300',
};

const CATEGORIES: { id: SpellCombo['category'] | 'all'; labelTh: string }[] = [
  { id: 'all', labelTh: 'ทั้งหมด' },
  { id: 'mining', labelTh: 'ขุดแร่' },
  { id: 'explore', labelTh: 'สำรวจ' },
  { id: 'combat', labelTh: 'ต่อสู้' },
  { id: 'coop', labelTh: 'เล่นด้วยกัน' },
];

interface SpellComboGridProps {
  combos: SpellCombo[];
}

export function SpellComboGrid({ combos }: SpellComboGridProps) {
  const [filter, setFilter] = useState<SpellCombo['category'] | 'all'>('all');

  const visible =
    filter === 'all' ? combos : combos.filter((c) => c.category === filter);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center gap-2">
        {CATEGORIES.map((cat) => {
          const isActive = filter === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => setFilter(cat.id)}
              className="mc-btn min-h-10 px-3.5 text-[15px]"
            >
              {cat.labelTh}
            </button>
          );
        })}
      </div>

      <div className="space-y-10">
        {visible.map((combo) => (
          <div key={combo.id} className="flex flex-col gap-3">
            <h3 className="text-lg leading-snug font-bold text-white">
              {combo.nameTh}
              <span className="ml-2 text-sm font-normal text-parchment-300">{combo.tierLabel}</span>
            </h3>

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
                      <span className="text-sm font-bold text-white">
                        {glyph.name}
                      </span>
                      <span className={`text-xs ${ROLE_STYLES[glyph.role]}`}>
                        {glyph.role}
                      </span>
                    </div>

                    {idx < combo.glyphs.length - 1 && (
                      <PixelIcon name="right" size={16} className="text-gold-300" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            <p className="text-base leading-relaxed text-parchment-100">
              {combo.descriptionTh}
            </p>

            {combo.upgradeTipTh && (
              <p className="text-base leading-relaxed text-parchment-200">
                <strong className="font-bold text-white">พอถึงกลางเกม</strong> {combo.upgradeTipTh}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
