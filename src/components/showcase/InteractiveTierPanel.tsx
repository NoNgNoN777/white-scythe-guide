import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { InteractiveTierShowcase, TierAccent } from '../../types/guide';
import { getItem } from '../../data/items';
import { SuccessBurst } from '../common/SuccessBurst';
import { ItemIcon } from '../icons/ItemIcon';
import { PixelIcon } from '../icons/PixelIcon';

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
        <h3 className="text-xl leading-snug font-bold text-white">
          {showcase.titleTh}
        </h3>
        {showcase.subtitleTh && (
          <p className="mt-1 text-sm leading-relaxed text-parchment-200">
            {showcase.subtitleTh}
          </p>
        )}
      </div>

      {/* Stone-Brick Frame */}
      <div className="stone-brick-frame p-5 sm:p-6">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-[auto_minmax(0,1fr)] md:items-center">
          {/* Left Preview: Main Item + 2 Sub Material Slots */}
          <div className="mx-auto flex flex-col items-center gap-2 border-2 border-[#161410] bg-[#1e1b16]/85 p-3">
            <div
              className="mc-slot-result relative flex h-24 w-24 items-center justify-center"
              style={{ boxShadow: `0 0 0 2px #000, 0 0 0 4px ${tierColor}` }}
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
                      <span className="absolute right-1 bottom-0 text-sm font-bold text-white [text-shadow:2px_2px_0_#000]">
                        {ing.count}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            <span className="max-w-[112px] text-center text-sm leading-snug font-bold text-white">
              {mainItem.nameTh}
            </span>
          </div>

          {/* Right Stacked Tier Rows */}
          <div className="space-y-2 border-2 border-[#161410] bg-[#1b1813]/85 p-2">
            {showcase.rows.map((row, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={row.id}
                  type="button"
                  onClick={() => selectRow(idx)}
                  className={`flex w-full cursor-pointer items-center gap-3.5 border-2 px-3 py-2.5 text-left ${
                    isActive
                      ? 'border-[#f5d56e] bg-[#d9a23b] text-[#1c160c]'
                      : 'border-[#252019] bg-[#453e33]/92 text-[#d8d0bc] hover:border-white'
                  }`}
                >
                  {/* Pixel Badge */}
                  <span
                    className={`flex h-10 w-15 shrink-0 items-center justify-center border-2 text-[15px] font-bold whitespace-nowrap ${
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
                      className={`text-[13px] leading-snug ${isActive ? 'text-[#2e2412]' : 'text-parchment-200'}`}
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

      {/* กล่องอธิบายระดับที่เลือก */}
      <div className="flex justify-center">
        <div
          className="callout-pill w-full max-w-2xl px-5 py-3 text-center"
          style={{ borderColor: calloutColor }}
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
                <PixelIcon name="warn" className="mr-2 inline align-[-3px]" />
              )}
              {activeRow?.calloutTh}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
