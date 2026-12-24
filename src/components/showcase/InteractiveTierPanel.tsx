import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { TriangleAlert } from 'lucide-react';
import type { InteractiveTierShowcase, TierAccent } from '../../types/guide';
import { getItem } from '../../data/items';
import { SuccessBurst } from '../common/SuccessBurst';
import { ItemIcon } from '../icons/ItemIcon';

const ACCENT_COLOR: Record<TierAccent, string> = {
  green: '#6ee7b7',
  blue: '#7dd3fc',
  purple: '#d8b4fe',
  orange: '#fdba74',
};
const GOLD = '#f6d97c';
const WARNING = '#fca5a5';

interface InteractiveTierPanelProps {
  showcase: InteractiveTierShowcase;
}

/**
 * Stone-brick + gold-trimmed interactive tier/progression showcase modeled after the reference video.
 * Left: framed main item + 2 sub-material slots with counts.
 * Right: 3 clickable stone/gold rows.
 * Bottom: Thai callout box in the tier colour, or red with a warning sign when the row sets `isWarning`.
 */
export function InteractiveTierPanel({ showcase }: InteractiveTierPanelProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  /** นับครั้งที่เปลี่ยนระดับ วงแสงจะได้ไม่เล่นตอนเปิดหน้าครั้งแรก */
  const [changeCount, setChangeCount] = useState(0);
  const activeRow = showcase.rows[activeIndex] ?? showcase.rows[0];

  const mainItem = getItem(activeRow?.previewItemId ?? showcase.previewItemId);
  const ingredients =
    activeRow?.previewIngredients ?? showcase.previewIngredients;
  const tierColor = activeRow?.accent ? ACCENT_COLOR[activeRow.accent] : GOLD;
  const calloutColor = activeRow?.isWarning ? WARNING : tierColor;

  const selectRow = (index: number) => {
    if (index === activeIndex) return;
    setActiveIndex(index);
    setChangeCount((n) => n + 1);
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div>
        <h3 className="mt-1 text-lg font-bold text-parchment-50">
          {showcase.titleTh}
        </h3>
        {showcase.subtitleTh && (
          <p className="mt-0.5 text-xs text-parchment-300">
            {showcase.subtitleTh}
          </p>
        )}
      </div>

      {/* Stone-Brick Frame */}
      <div className="stone-brick-frame rounded-md p-5 sm:p-6">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-[auto_minmax(0,1fr)] md:items-center">
          {/* Left Preview: Main Item + 2 Sub Material Slots */}
          <div className="mx-auto flex flex-col items-center gap-2 rounded-sm border-2 border-[#161410] bg-[#1e1b16]/85 p-3 shadow-[0_8px_20px_rgba(0,0,0,0.65)]">
            <div
              className="mc-slot-result relative flex h-24 w-24 items-center justify-center rounded-sm transition-shadow duration-300"
              style={{
                boxShadow: `inset 0 0 22px ${tierColor}66, 0 0 0 2px ${tierColor}, 0 0 18px ${tierColor}55`,
              }}
            >
              {changeCount > 0 && (
                <SuccessBurst
                  key={changeCount}
                  color={tierColor}
                  style={{ left: '50%', top: '50%', width: '165%' }}
                  className="z-10"
                />
              )}
              <AnimatePresence mode="wait">
                <motion.div
                  key={mainItem.id}
                  initial={{ scale: 0.78, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.78, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  <ItemIcon item={mainItem} size={62} />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              {ingredients.slice(0, 2).map((ing, idx) => {
                const ingItem = getItem(ing.itemId);
                return (
                  <div
                    key={`${ing.itemId}-${idx}`}
                    className="mc-slot-stone relative flex h-12 w-12 items-center justify-center"
                    title={`${ingItem.nameTh} ×${ing.count ?? 1}`}
                  >
                    <ItemIcon item={ingItem} size={32} />
                    {(ing.count ?? 1) > 1 && (
                      <span className="absolute right-1 bottom-0.5 font-mono text-xs font-bold text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]">
                        {ing.count}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            <span className="max-w-[112px] text-center text-xs leading-snug font-semibold text-gold-200">
              {mainItem.nameTh}
            </span>
          </div>

          {/* Right Stacked Tier Rows */}
          <div className="space-y-2.5 rounded-sm border-2 border-[#161410] bg-[#1b1813]/85 p-2.5">
            {showcase.rows.map((row, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={row.id}
                  type="button"
                  onClick={() => selectRow(idx)}
                  className={`flex w-full cursor-pointer items-center gap-3.5 rounded-sm border-2 px-4 py-3 text-left transition-all ${
                    isActive
                      ? 'border-[#f5d56e] bg-[#d9a23b] text-[#1c160c] shadow-[0_0_20px_rgba(217,162,59,0.38)]'
                      : 'border-[#252019] bg-[#453e33]/92 text-[#c8bfa8] hover:border-[#8e7442] hover:bg-[#52493b]'
                  }`}
                >
                  {/* Pixel Badge */}
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border-2 font-mono text-sm font-bold ${
                      isActive
                        ? 'border-[#1c160c] bg-[#1c160c]/15 text-[#1c160c]'
                        : 'border-[#252019] bg-[#2a251e]'
                    }`}
                    style={isActive ? undefined : { color: row.accent ? ACCENT_COLOR[row.accent] : GOLD }}
                  >
                    {row.badgeLabel}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div
                      className={`text-sm font-bold sm:truncate sm:text-base ${
                        isActive ? 'text-[#1c160c]' : 'text-parchment-100'
                      }`}
                    >
                      {row.titleTh}
                    </div>
                    <div
                      className={`text-xs sm:truncate sm:text-[13px] ${
                        isActive ? 'text-[#2e2412] font-medium' : 'text-parchment-300'
                      }`}
                    >
                      {row.subtitleTh}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Signature Glowing Callout Box */}
      <div className="flex justify-center">
        <div
          className="callout-pill w-full max-w-2xl rounded-xl px-6 py-3.5 text-center transition-[border-color,box-shadow] duration-300"
          style={{
            borderColor: calloutColor,
            boxShadow: `0 0 18px ${calloutColor}52, inset 0 0 12px ${calloutColor}14`,
          }}
        >
          <AnimatePresence mode="wait">
            <motion.p
              key={activeRow?.id}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.18 }}
              className="text-sm font-bold text-balance sm:text-base"
              style={{ color: calloutColor }}
            >
              {activeRow?.isWarning && (
                <TriangleAlert className="mr-1.5 inline h-4 w-4 align-[-2px]" aria-label="ข้อควรรู้" />
              )}
              {activeRow?.calloutTh}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
