import { useMemo, useState } from 'react';
import { GitCompareArrows, Wrench } from 'lucide-react';
import type { CraftingRecipeGuide, ItemDef, ItemRarity } from '../../types/guide';
import { getItem } from '../../data/items';
import { ItemIcon } from '../icons/ItemIcon';

const RARITY_TITLE_CLASS: Record<ItemRarity, string> = {
  common: 'text-white',
  uncommon: 'text-yellow-300',
  rare: 'text-cyan-300',
  epic: 'text-fuchsia-300',
};

interface AnimatedCraftingGridProps {
  recipe: CraftingRecipeGuide;
  /** ใช้เมื่อวางหลายตารางเคียงกัน: ย้ายกล่องคำอธิบายไอเทมลงใต้ตาราง */
  compact?: boolean;
  /** ปิดกล่องสรุปวัตถุดิบใต้ตาราง เมื่อหน้านั้นบอกไว้แล้ว */
  showCallout?: boolean;
}

/**
 * Clean, static stone-brick pixel RPG crafting grid matching the reference video style.
 * Shows all ingredients and result immediately — no playback animation.
 */
export function AnimatedCraftingGrid({
  recipe,
  compact = false,
  showCallout = true,
}: AnimatedCraftingGridProps) {
  const [viewOriginal, setViewOriginal] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<{
    item: ItemDef;
    changed?: boolean;
  } | null>(null);

  const activeGrid =
    viewOriginal && recipe.originalGrid ? recipe.originalGrid : recipe.grid;

  const changedSlotSet = useMemo(() => {
    const set = new Set<number>();
    if (!recipe.originalGrid) return set;
    for (let i = 0; i < 9; i++) {
      if (recipe.grid[i] !== recipe.originalGrid[i]) {
        set.add(i);
      }
    }
    return set;
  }, [recipe.grid, recipe.originalGrid]);

  const resultItem = getItem(recipe.result.itemId);

  const handleToggleDiff = (showOriginal: boolean) => {
    setViewOriginal(showOriginal);
    setHoveredItem(null);
  };

  return (
    <div className="space-y-4">
      {/* Header Row */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-bold text-parchment-50">
              {recipe.titleTh}
            </h3>
            {recipe.isKubeJsModified && (
              <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/50 bg-amber-500/15 px-2.5 py-0.5 text-xs font-semibold text-amber-200">
                <Wrench className="h-3 w-3" />
                ปรับสูตรในแพ็กนี้ (KubeJS)
              </span>
            )}
          </div>
          <p className="mt-0.5 text-xs text-parchment-300">
            {recipe.stationLabelTh ?? 'โต๊ะคราฟต์ 3×3'}
          </p>
        </div>

        {/* Instant Before / After Toggle */}
        {recipe.originalGrid && (
          <div className="inline-flex shrink-0 items-center rounded-lg border border-gold-500/35 bg-obsidian-950/90 p-1">
            <button
              type="button"
              onClick={() => handleToggleDiff(false)}
              className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                !viewOriginal
                  ? 'bg-amber-500/25 text-amber-200 shadow-[inset_0_0_0_1px_rgba(245,158,11,0.55)]'
                  : 'text-parchment-300 hover:text-parchment-100'
              }`}
            >
              สูตรแพ็กนี้ (KubeJS)
            </button>
            <button
              type="button"
              onClick={() => handleToggleDiff(true)}
              className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                viewOriginal
                  ? 'bg-arcane-500/25 text-arcane-200 shadow-[inset_0_0_0_1px_rgba(129,140,248,0.55)]'
                  : 'text-parchment-300 hover:text-parchment-100'
              }`}
            >
              สูตรต้นฉบับ
            </button>
          </div>
        )}
      </div>

      {/* Stone-Brick Pixel RPG Crafting Frame */}
      <div className="stone-brick-frame rounded-md p-5 sm:p-6">
        <div
          className={`flex flex-col items-center gap-6 lg:flex-row lg:items-center lg:justify-between ${
            compact ? 'xl:flex-col' : ''
          }`}
        >
          {/* 3x3 Grid -> Ornate Pixel Arrow -> Result Slot */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            {/* 3x3 Grid */}
            <div className="border-2 border-[#161410] bg-[#1e1b16]/90 p-1.5 shadow-[0_6px_18px_rgba(0,0,0,0.65)]">
              <div className="grid grid-cols-3 gap-1">
                {activeGrid.map((itemId, idx) => {
                  const isChanged = changedSlotSet.has(idx);
                  const item = itemId ? getItem(itemId) : null;

                  return (
                    <button
                      key={`${viewOriginal ? 'orig' : 'pack'}-${idx}`}
                      type="button"
                      onMouseEnter={() =>
                        item && setHoveredItem({ item, changed: isChanged })
                      }
                      onMouseLeave={() => setHoveredItem(null)}
                      onFocus={() =>
                        item && setHoveredItem({ item, changed: isChanged })
                      }
                      onBlur={() => setHoveredItem(null)}
                      onClick={() =>
                        item && setHoveredItem({ item, changed: isChanged })
                      }
                      className={`mc-slot-stone relative flex h-16 w-16 sm:h-[72px] sm:w-[72px] items-center justify-center transition-all ${
                        isChanged && !viewOriginal
                          ? 'ring-2 ring-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.45)]'
                          : isChanged && viewOriginal
                            ? 'ring-2 ring-rose-400/80'
                            : ''
                      } ${item ? 'cursor-pointer hover:brightness-115' : 'cursor-default'}`}
                      aria-label={item ? item.nameTh : 'ช่องว่าง'}
                    >
                      {isChanged && (
                        <span
                          className={`absolute top-1 right-1 h-2 w-2 rounded-full ${
                            viewOriginal ? 'bg-rose-400' : 'bg-amber-400'
                          }`}
                          title={
                            viewOriginal
                              ? 'ช่องนี้ถูกเปลี่ยนในแพ็กนี้'
                              : 'ช่องที่ปรับโดย KubeJS'
                          }
                        />
                      )}
                      {item && <ItemIcon item={item} size={46} />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Ornate RPG Pixel Arrow matching reference video */}
            <svg
              viewBox="0 0 64 28"
              className="h-8 w-16 shrink-0 drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)]"
              shapeRendering="crispEdges"
              aria-hidden="true"
            >
              {/* Outer dark shadow */}
              <path
                d="M2 12 H10 L16 6 L24 12 H44 V4 L62 14 L44 24 V16 H24 L16 22 L10 16 H2 Z"
                fill="#1d1812"
              />
              {/* Antique gold-bronze pixel arrow */}
              <path
                d="M4 13 H12 L16 9 L22 13 H46 V7 L58 14 L46 21 V15 H22 L16 19 L12 15 H4 Z"
                fill="#9e8755"
              />
              <path
                d="M14 14 L16 12 L18 14 L16 16 Z"
                fill="#f0c94d"
              />
              <rect x="46" y="13" width="8" height="2" fill="#e2c878" />
            </svg>

            {/* Result Slot */}
            <div className="flex flex-col items-center gap-2">
              <button
                type="button"
                onMouseEnter={() => setHoveredItem({ item: resultItem })}
                onMouseLeave={() => setHoveredItem(null)}
                onClick={() => setHoveredItem({ item: resultItem })}
                className="mc-slot-result relative flex h-24 w-24 cursor-pointer items-center justify-center rounded-sm transition-transform hover:scale-105"
                aria-label={`ผลลัพธ์: ${resultItem.nameTh}`}
              >
                <ItemIcon item={resultItem} size={60} />
                {(recipe.result.count ?? 1) > 1 && (
                  <span className="absolute right-2 bottom-1 font-mono text-base font-bold text-white drop-shadow-[0_2px_2px_rgba(0,0,0,0.95)]">
                    {recipe.result.count}
                  </span>
                )}
              </button>
              <span className="rounded bg-[#161410]/85 px-2 py-0.5 text-center text-xs font-semibold text-gold-200 border border-gold-500/35">
                {resultItem.nameTh}
              </span>
            </div>
          </div>

          {/* Minecraft Tooltip Box */}
          <div className={`w-full lg:w-72 ${compact ? 'xl:w-full' : ''}`}>
            <div className="mc-tooltip min-h-[126px] rounded-md p-3.5">
              {hoveredItem ? (
                <div className="space-y-1">
                  <div
                    className={`text-sm font-bold ${
                      RARITY_TITLE_CLASS[hoveredItem.item.rarity ?? 'common']
                    }`}
                  >
                    {hoveredItem.item.nameTh}
                  </div>
                  <div className="font-mono text-[11px] text-parchment-300">
                    {hoveredItem.item.nameEn}
                  </div>
                  {hoveredItem.changed && (
                    <div className="pt-0.5 text-[11px] font-medium text-amber-300">
                      {viewOriginal
                        ? '• ช่องนี้ถูกปรับเปลี่ยนในแพ็ก White Scythe Magic'
                        : '• วัตถุดิบที่ปรับเพิ่มเติมโดย KubeJS'}
                    </div>
                  )}
                  {hoveredItem.item.loreTh && (
                    <div className="space-y-0.5 pt-1 text-xs leading-snug text-parchment-200">
                      {hoveredItem.item.loreTh.map((line, i) => (
                        <p key={i}>{line}</p>
                      ))}
                    </div>
                  )}
                  <div className="pt-1.5 text-xs italic text-blue-400">
                    {hoveredItem.item.modName}
                  </div>
                </div>
              ) : (
                <div className="flex h-full min-h-[96px] flex-col justify-center space-y-1 text-xs text-parchment-300">
                  <div className="font-semibold text-gold-300">
                    Minecraft Tooltip
                  </div>
                  <p>ชี้เมาส์หรือแตะที่ไอเทมในตารางคราฟต์เพื่อดูชื่อไทย/อังกฤษและรายละเอียด</p>
                  {recipe.originalGrid && (
                    <p className="text-amber-300/90">
                      • จุดสีส้ม = ช่องที่ต่างจากสูตรต้นฉบับ
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Signature Callout Pill below frame (matches reference video) */}
      {showCallout && (recipe.calloutTh || recipe.overrideNoteTh) && (
        <div className="flex justify-center">
          <div className="callout-pill-neutral inline-flex max-w-2xl items-center gap-2 rounded-xl px-5 py-2.5 text-center text-sm font-semibold text-parchment-50">
            {recipe.isKubeJsModified && (
              <GitCompareArrows className="h-4 w-4 shrink-0 text-amber-300" />
            )}
            <span>{recipe.calloutTh ?? recipe.overrideNoteTh}</span>
          </div>
        </div>
      )}
    </div>
  );
}
