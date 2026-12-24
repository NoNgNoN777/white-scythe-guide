import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play, Target } from 'lucide-react';
import type { InteractiveHotspotGuide } from '../../types/guide';
import { ArsSpellbookRealGui, HeartwoodCrossSectionSvg } from './MockupDiagrams';

interface InteractiveHotspotViewerProps {
  guide: InteractiveHotspotGuide;
}

export function InteractiveHotspotViewer({ guide }: InteractiveHotspotViewerProps) {
  const sorted = [...guide.hotspots].sort((a, b) => a.step - b.step);
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);

  const activeSpot = sorted[activeIndex] ?? sorted[0];

  useEffect(() => {
    if (!autoPlay) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % sorted.length);
    }, 3600);
    return () => clearInterval(timer);
  }, [autoPlay, sorted.length]);

  const handleSelect = (idx: number) => {
    setAutoPlay(false);
    setActiveIndex(idx);
  };

  return (
    <div className="rounded-lg border border-obsidian-700 bg-obsidian-950 p-4 md:p-5">
      {/* Header */}
      <div className="flex flex-col gap-3 border-b border-gold-500/20 pb-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-gold-300">
            <Target className="h-4 w-4" />
            <span className="text-xs font-semibold uppercase tracking-wider">
              Interactive Hotspot Guide
            </span>
          </div>
          <h3 className="mt-1 text-lg font-bold text-parchment-50">
            {guide.titleTh}
          </h3>
          {guide.subtitleTh && (
            <p className="mt-1 text-xs text-parchment-300">{guide.subtitleTh}</p>
          )}
        </div>

        <button
          type="button"
          onClick={() => setAutoPlay((p) => !p)}
          className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
            autoPlay
              ? 'border-arcane-400/60 bg-arcane-500/20 text-arcane-200'
              : 'border-gold-400/45 bg-gold-500/15 text-gold-200 hover:bg-gold-500/25'
          }`}
        >
          {autoPlay ? (
            <>
              <Pause className="h-3.5 w-3.5" /> หยุดทัวร์อัตโนมัติ
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5" /> เล่นทัวร์ทีละจุด
            </>
          )}
        </button>
      </div>

      {/* Main Split View: Diagram + Synced Step Panel */}
      <div className="mt-5 grid gap-5 lg:grid-cols-[1.45fr_1fr] lg:items-start">
        {/* Diagram Surface */}
        <div className="relative overflow-hidden rounded-xl border border-gold-500/35 bg-obsidian-950 shadow-[0_12px_28px_rgba(0,0,0,0.6)]">
          <div
            className="relative w-full"
            style={{ aspectRatio: guide.aspectRatio ?? '16/9' }}
          >
            {guide.image ? (
              <img
                src={guide.image}
                alt={guide.titleTh}
                className="h-full w-full object-cover"
              />
            ) : guide.mockupId === 'heartwood-cross-section' ? (
              <HeartwoodCrossSectionSvg />
            ) : guide.mockupId === 'ars-spellbook-gui' ? (
              <ArsSpellbookRealGui />
            ) : null}

            {/* Animated highlight box matching activeSpot.highlightArea */}
            {activeSpot?.highlightArea && (
              <motion.div
                layoutId={`hotspot-box-${guide.id}`}
                transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                style={{
                  left: `${activeSpot.highlightArea.x}%`,
                  top: `${activeSpot.highlightArea.y}%`,
                  width: `${activeSpot.highlightArea.w}%`,
                  height: `${activeSpot.highlightArea.h}%`,
                }}
                className="pointer-events-none absolute z-20 rounded-lg border-2 border-gold-300 bg-gold-400/10 shadow-[0_0_24px_rgba(226,200,120,0.45),inset_0_0_14px_rgba(226,200,120,0.2)]"
              />
            )}

            {/* Pulsing Hotspot Dots */}
            {sorted.map((spot, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => handleSelect(idx)}
                  style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                  className="group absolute z-30 -translate-x-1/2 -translate-y-1/2 cursor-pointer focus:outline-none"
                  aria-label={`จุดที่ ${spot.step}: ${spot.titleTh}`}
                >
                  {isActive && (
                    <motion.span
                      initial={{ scale: 0.9, opacity: 0.85 }}
                      animate={{ scale: 2.1, opacity: 0 }}
                      transition={{ repeat: Infinity, duration: 1.6, ease: 'easeOut' }}
                      className="pointer-events-none absolute inset-0 rounded-full bg-gold-300"
                    />
                  )}
                  <span
                    className={`relative flex h-7 w-7 items-center justify-center rounded-full border-2 font-mono text-xs font-bold transition-all sm:h-8 sm:w-8 ${
                      isActive
                        ? 'scale-110 border-parchment-50 bg-gold-500 text-obsidian-950 shadow-[0_0_18px_rgba(226,200,120,0.85)]'
                        : 'border-gold-300/80 bg-obsidian-950/90 text-gold-200 hover:scale-110 hover:bg-gold-500/85 hover:text-obsidian-950'
                    }`}
                  >
                    {spot.step}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step Details & Selector List */}
        <div className="flex flex-col gap-3">
          {/* Active Step Card */}
          <div className="rounded-xl border border-gold-400/45 bg-obsidian-950/85 p-4 shadow-inner">
            <AnimatePresence mode="wait">
              {activeSpot && (
                <motion.div
                  key={activeSpot.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-2"
                >
                  <div className="flex items-center justify-between text-xs font-mono text-gold-300">
                    <span>
                      STEP {activeSpot.step} / {sorted.length}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() =>
                          handleSelect((activeIndex - 1 + sorted.length) % sorted.length)
                        }
                        className="cursor-pointer rounded border border-obsidian-700 p-1 text-parchment-200 hover:border-gold-400/50 hover:text-gold-200"
                        aria-label="จุดก่อนหน้า"
                      >
                        <ChevronLeft className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSelect((activeIndex + 1) % sorted.length)}
                        className="cursor-pointer rounded border border-obsidian-700 p-1 text-parchment-200 hover:border-gold-400/50 hover:text-gold-200"
                        aria-label="จุดถัดไป"
                      >
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                  <h4 className="text-base font-bold text-gold-200">
                    {activeSpot.titleTh}
                  </h4>
                  <p className="text-sm leading-relaxed text-parchment-200">
                    {activeSpot.descriptionTh}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Clickable Step List */}
          <div className="space-y-1.5 max-h-[260px] overflow-y-auto pr-1">
            {sorted.map((spot, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => handleSelect(idx)}
                  className={`flex w-full cursor-pointer items-center gap-3 rounded-lg border px-3 py-2 text-left text-xs transition-all ${
                    isActive
                      ? 'border-gold-400/60 bg-gold-500/15 text-parchment-50'
                      : 'border-obsidian-700/80 bg-obsidian-900/60 text-parchment-300 hover:border-gold-500/35 hover:text-parchment-100'
                  }`}
                >
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-bold ${
                      isActive
                        ? 'bg-gold-400 text-obsidian-950'
                        : 'bg-obsidian-800 text-gold-300'
                    }`}
                  >
                    {spot.step}
                  </span>
                  <span className="line-clamp-1 font-medium">{spot.titleTh}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
